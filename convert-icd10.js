const fs = require('fs');

async function convertICD10ToJSON() {
  const inputFile = './icd10cm_order_2026.txt';
  const outputFile = './public/data/icd10-full.json';

  console.log('📖 Reading CMS ICD-10 file...');

  // CMS fixed-width format:
  // 0-4:  order number
  // 6-12: ICD-10 code
  // 14:   valid/billable flag (1 = billable, 0 = header only)
  // 16-75: short description
  // 77+:  long description (use this for search)

  const lines = fs.readFileSync(inputFile, 'utf8').split('\n');
  const codes = [];

  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed) continue;

    const code = trimmed.substring(6, 13).trim();
    const validFlag = trimmed.substring(14, 15).trim();
    const longDesc = trimmed.substring(77).trim();

    // Only include billable codes
    if (validFlag === '1' && /^[A-Z]\d/.test(code) && longDesc.length > 0) {
      codes.push({ code, description: longDesc });
    }
  }

  codes.sort((a, b) => a.code.localeCompare(b.code));

  fs.writeFileSync(outputFile, JSON.stringify(codes));

  const fileSizeMB = (fs.statSync(outputFile).size / 1024 / 1024).toFixed(2);

  console.log(`\n🎉 SUCCESS!`);
  console.log(`   📁 File: ${outputFile}`);
  console.log(`   📊 Codes: ${codes.length.toLocaleString()}`);
  console.log(`   💾 Size: ${fileSizeMB} MB`);
}

convertICD10ToJSON().catch(console.error);

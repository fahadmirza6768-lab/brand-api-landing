const fs = require('fs');
const path = require('path');

const docsDir = path.join(__dirname, 'docs');

const filesToCreate = [
  'reference/brand-api.mdx',
  'reference/brand-api-domain.mdx',
  'reference/brand-api-ticker.mdx',
  'reference/brand-api-isin.mdx',
  'reference/brand-api-crypto.mdx',
  'reference/brand-search-api.mdx',
  'reference/transaction-api.mdx'
];

filesToCreate.forEach(file => {
  const fullPath = path.join(docsDir, file);
  const dir = path.dirname(fullPath);
  
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  
  if (!fs.existsSync(fullPath)) {
    const title = path.basename(file, '.mdx').split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
    const content = `---
title: "${title}"
---

# ${title}

This is the API reference documentation page for ${title}.
`;
    fs.writeFileSync(fullPath, content, 'utf8');
    console.log(`Created: ${file}`);
  }
});
console.log("Done adding reference files.");

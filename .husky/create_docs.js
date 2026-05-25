const fs = require('fs');
const path = require('path');

const docsDir = path.join(__dirname, 'docs');

const filesToCreate = [
  'get-started.mdx',
  'logo-fair-use.mdx',
  'changelog.mdx',
  'brand-api/overview.mdx',
  'brand-api/quotas-and-usage.mdx',
  'brand-api/overage-billing.mdx',
  'logo-api/overview.mdx',
  'logo-api/parameters.mdx',
  'logo-api/guidelines.mdx',
  'logo-api/rate-limits.mdx',
  'brand-search-api/overview.mdx',
  'brand-search-api/guidelines.mdx',
  'brand-search-api/rate-limits.mdx',
  'transaction-api/overview.mdx',
  'webhooks/overview.mdx',
  'webhooks/setup.mdx',
  'webhooks/event-types.mdx',
  'webhooks/delivery-behaviors.mdx',
  'webhooks/best-practices.mdx',
  'support/getting-help.mdx',
  'support/security-soc2.mdx',
  'guides/overview.mdx',
  'guides/customize-logo-api-fallback.mdx',
  'guides/query-brand-api-logos.mdx',
  'guides/subscribe-to-webhook-updates.mdx',
  'guides/access-graphql-api.mdx',
  'migrations/migrate-from-clearbit-logo-api.mdx'
];

filesToCreate.forEach(file => {
  const fullPath = path.join(docsDir, file);
  const dir = path.dirname(fullPath);
  
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  
  if (!fs.existsSync(fullPath)) {
    // Create a basic title from the filename
    const title = path.basename(file, '.mdx').split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
    const content = `---
title: "${title}"
description: "Description for ${title}"
---

# ${title}

This is the documentation page for ${title}.
`;
    fs.writeFileSync(fullPath, content, 'utf8');
    console.log(`Created: ${file}`);
  }
});
console.log("Done.");

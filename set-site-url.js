#!/usr/bin/env node
/* Sets the website URL used in the Open Graph / Twitter tags.
   Usage:  node set-site-url.js https://your-final-domain.com
   Run it again any time the domain changes. No dependencies. */
const fs = require('fs');
const path = require('path');

const arg = process.argv[2];
if (!arg || !/^https?:\/\/[^\s/]+/i.test(arg)) {
  console.error('Usage: node set-site-url.js https://your-final-domain.com');
  process.exit(1);
}
const url = arg.replace(/\/+$/, '');
const file = path.join(__dirname, 'index.html');
let html = fs.readFileSync(file, 'utf8');

// Matches the placeholder or any previously set URL in og:url / og:image / twitter:image
html = html
  .replace(/(property="og:url" content=")[^"]*(")/, `$1${url}/$2`)
  .replace(/(property="og:image" content=")[^"]*(")/, `$1${url}/og-image.jpg$2`)
  .replace(/(name="twitter:image" content=")[^"]*(")/, `$1${url}/og-image.jpg$2`);

fs.writeFileSync(file, html);
console.log('Site URL set to ' + url + '/');

// Puts the Supabase library inside the app, so it works without loading anything from a website.
const fs = require('fs');
const path = require('path');
const from = path.join('node_modules', '@supabase', 'supabase-js', 'dist', 'umd', 'supabase.js');
if (!fs.existsSync(from)) { console.error('Arquivo não encontrado: ' + from); process.exit(1); }
fs.copyFileSync(from, path.join('www', 'supabase.js'));
console.log('supabase.js copiado para www/');

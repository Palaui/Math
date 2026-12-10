const files = process.argv.slice(2);

if (files.length > 0) {
  console.error('\n✖ JavaScript files are not allowed; use TypeScript (.ts) instead:\n');
  for (const file of files) console.error(`  ${file}`);
  console.error('\n  See CODE_GUIDELINES.md for details.\n');
  process.exit(1);
}

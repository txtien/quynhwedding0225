const fs = require('fs');
const path = require('path');

function resolveImports(file, seen = new Set()) {
  const abs = path.resolve(file);
  if (seen.has(abs)) return '';
  seen.add(abs);

  let css = fs.readFileSync(abs, 'utf8');
  css = css.replace(/@import\s+(?:url\()?['"]([^'"]+)['"]\)?\s*;?/g, (_, rel) => {
    return resolveImports(path.join(path.dirname(abs), rel), seen);
  });

  return `${css}\n`;
}

const input = path.join(__dirname, '..', 'assets', 'css', 'app.css');
const output = path.join(__dirname, '..', 'assets', 'css', 'app.min.css');

let css = resolveImports(input);
css = css
  .replace(/\/\*[\s\S]*?\*\//g, '')
  .replace(/\s+/g, ' ')
  .replace(/\s*([{}:;,])\s*/g, '$1')
  .replace(/;}/g, '}')
  .trim();

fs.writeFileSync(output, css);

const bundled = fs.readFileSync(output, 'utf8');
console.log(`Wrote ${output} (${bundled.length} bytes)`);
console.log('site-nav:', bundled.includes('site-nav'));
console.log('fonts:', bundled.match(/url\(\.\.\/fonts\/[^)]+\)/g));

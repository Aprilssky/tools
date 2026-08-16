// 通用静态资源内联脚本
// 用法: node inline-assets.mjs <sourceDir> <outputFile>
// 例:  node ../scripts/inline-assets.mjs . ../md-docs.html  (working-directory=md-docs-src)
// 将 <link rel="stylesheet" href="..."> 与 <script src="...">(相对 srcDir 的本地文件)按出现顺序内联
import { readFileSync, writeFileSync, existsSync } from 'fs';
import { join } from 'path';

const [srcDir, outFile] = process.argv.slice(2);
if (!srcDir || !outFile) {
  console.error('用法: node inline-assets.mjs <sourceDir> <outputFile>');
  process.exit(1);
}

let html = readFileSync(join(srcDir, 'index.html'), 'utf8');
let changed = false;

// 内联 css link(本地相对路径)
const cssRe = /<link[^>]*rel="stylesheet"[^>]*href="([^"]+)"[^>]*>/g;
let m;
while ((m = cssRe.exec(html))) {
  const path = join(srcDir, m[1]);
  if (!existsSync(path)) throw new Error(`未找到 css: ${path}`);
  const css = readFileSync(path, 'utf8');
  html = html.replace(m[0], () => `<style>\n${css}\n</style>`);
  changed = true;
  console.log(`  ✓ 内联 css: ${m[1]}`);
}

// 内联 script src(本地相对路径,排除 CDN/绝对)
const jsRe = /<script[^>]*src="([^"]+)"[^>]*>\s*<\/script>/g;
while ((m = jsRe.exec(html))) {
  const src = m[1];
  if (/^https?:|^\/\//.test(src) || src.startsWith('/')) {
    console.log(`  ⏭️ 跳过外部: ${src}`);
    continue;
  }
  const path = join(srcDir, src);
  if (!existsSync(path)) throw new Error(`未找到 js: ${path}`);
  const js = readFileSync(path, 'utf8')
    .replace(/<\/script>/g, '<\\/script>')
    .replace(/<!--/g, '<\\!--');
  html = html.replace(m[0], () => `<script>\n${js}\n</script>`);
  changed = true;
  console.log(`  ✓ 内联 js: ${src}`);
}

if (!changed) throw new Error('没有内联任何资源');
writeFileSync(outFile, html);
console.log(`✓ ${outFile} (${(html.length / 1024).toFixed(1)} KB)`);

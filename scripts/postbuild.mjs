/**
 * 构建后处理：
 * 1. 复制 index.html 为 404.html，让 GitHub Pages 的 SPA 深链接回退到应用本身；
 * 2. 写入 .nojekyll，避免 Pages 用 Jekyll 处理产物目录（下划线开头的文件会被忽略）。
 */
import { copyFile, writeFile } from 'node:fs/promises'

const dist = new URL('../dist/', import.meta.url)

await copyFile(new URL('index.html', dist), new URL('404.html', dist))
await writeFile(new URL('.nojekyll', dist), '')

console.log('[postbuild] 已生成 404.html 与 .nojekyll')

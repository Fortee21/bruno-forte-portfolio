// Verificação offline do conteúdo gerado, sem dependências externas.
import { readFileSync, readdirSync, existsSync } from 'node:fs'
import { dirname, join, relative, sep } from 'node:path'
import { fileURLToPath } from 'node:url'
import { strict as assert } from 'node:assert'

const root = dirname(fileURLToPath(import.meta.url))
const pages = new Map()
const files = new Set(['.nojekyll'])
function visit(folder) {
  for (const item of readdirSync(folder,{withFileTypes:true})) {
    if (item.name.startsWith('.') || item.name==='node_modules') continue
    const path = join(folder,item.name)
    if (item.isDirectory()) visit(path)
    if (item.isFile() && item.name.endsWith('.html')) {
      const file = relative(root,path).split(sep).join('/')
      const html = readFileSync(path,'utf8')
      const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map(m=>m[1])
      assert.equal(ids.length, new Set(ids).size, 'ID repetido em '+file)
      assert.equal(html.match(/<h1[> ]/g)?.length, 1, 'Título em '+file)
      assert(html.includes('name="description"') && html.includes('property="og:image"'),file)
      assert(!html.includes('undefined'),file)
      files.add(file)
      pages.set(file,{html,ids})
    }
  }
}
visit(root)
let links = 0
for (const [file,{html}] of pages) {
  for (const [,value] of html.matchAll(/\s(?:href|src|poster)="([^"]*)"/g)) {
    assert(value,'Link vazio em '+file)
    const url = new URL(value,'https://local.invalid/'+file)
    if(url.origin!=='https://local.invalid')continue
    const dest = decodeURIComponent(url.pathname.slice(1))
    assert(existsSync(join(root,dest)),file+' → '+value)
    if(url.hash)assert(pages.get(dest)?.ids.includes(url.hash.slice(1)),file+' → '+value)
    files.add(dest)
    links++
  }
  for(const [,value] of html.matchAll(/<meta property="og:image" content="([^"]+)"/g)){
    const dest=value.slice(value.lastIndexOf('assets/'))
    assert(existsSync(join(root,dest)),file+' → '+dest)
    files.add(dest)
  }
}
assert(pages.has('index.html'))
if(process.argv.includes('--arquivos')) console.log([...files].sort().join('\n'))
else console.log(pages.size+' páginas, '+links+' referências locais e '+files.size+' arquivos de publicação verificados.')
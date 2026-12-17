// Os gráficos são gerados localmente a partir dos resultados dos trabalhos.
// O traço do cabeçalho é um elemento de identidade, sem escala experimental.
export const mark = '<path d="M2 18h6L14 5l8 26 6-20 4 7h6" fill="none" stroke="currentColor" stroke-width="3.7" stroke-linecap="round" stroke-linejoin="round"/>'

export function portrait(url, alt) {
  // Contorno em coordenadas da foto original, preservada em assets.
  const contour='M0 371V312 Q9 297 43 287 L116 263 Q127 258 134 247 L154 227 Q163 197 155 170 C147 170 142 154 141 143 C139 129 139 116 149 126 L144 80 Q142 62 153 49 Q175 20 201 17 Q226 6 244 15 Q266 11 277 32 Q301 42 302 72 Q302 94 290 134 C302 123 305 142 298 161 Q290 184 281 178 Q278 188 269 203 Q266 209 264 246 Q274 255 280 269 L355 303 Q382 316 386 333 L390 371Z'
  return `<div class="art">
  <div class="graph" aria-hidden="true"></div>
  <svg class="trace" aria-hidden="true" viewBox="0 0 640 260" fill="none">
    <g stroke="#709afe" stroke-width="1.15">
    <path d="M0 137H59C93 137 93 86 119 86S147 200 176 200S194 39 230 39H409C440 39 439 163 472 163S501 64 527 64S552 137 579 137H640"/>
    <path opacity=".6" d="M0 137H48C76 137 84 99 108 99S143 180 171 180S190 60 226 60H416C448 60 451 181 474 181S510 83 531 83S559 137 590 137H640"/>
    <path opacity=".4" d="M0 137H35C65 137 77 112 100 112S138 164 160 164S187 81 210 81H429C459 81 452 199 479 199S513 99 539 99S566 137 602 137H640"/>
    </g>
    <path stroke="#069f9f" stroke-width="1.6" d="M14 137H58C95 137 89 158 113 158S143 71 165 71S193 175 227 175H407C449 175 438 94 470 94S497 183 521 183S553 137 581 137H630"/>
    <circle cx="119" cy="86" r="4.8" fill="#2259e6"/><circle cx="521" cy="183" r="4.8" fill="#068a92"/>
  </svg>
  <div class="photo">
    <svg viewBox="0 0 409 371" role="img" aria-label="${alt}">
      <defs><clipPath id="contorno"><path d="${contour}"/></clipPath></defs>
      <image href="${url}bruno-portrait.webp" width="409" height="371" clip-path="url(#contorno)"/>
    </svg>
  </div>
</div>`
}

function chart(body) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="510" viewBox="0 0 900 510" fill="#f3f8ff" font-family="Segoe UI, Arial, sans-serif">
  <rect width="900" height="510" fill="#0b2147"/>
  ${body}
</svg>`
}

export function charts({ui,projects}){
  const axis = [70,75,80,85,90,95]
  const y = n => 417 - (n-70)*12
  const data = projects.find(p=>p.slug==='lubrificacao').sections.find(s=>s.table).table.rows
  const names = ['SVM', ui.regression, 'Random Forest', 'XGBoost']
  const groups = data.map((row,i)=>{
    const x=185+i*191
    const bars=row.slice(1).map((score,j)=>{
      const height=y(Number(score.replace(',','.')))
      const left=x-57+j*61
      const color=j?'#58e2cd':'#5289ff'
      return `<rect x="${left}" y="${height}" width="53" height="${417-height}" fill="${color}"/>
      <text x="${left+26.5}" y="${height-13}" font-size="24" font-weight="600">${score}</text>`
    }).join('')
    return `<g text-anchor="middle">${bars}<text x="${x}" y="462" font-size="24">${names[i]}</text></g>`
  }).join('')
  const auroc=chart(`<text x="40" y="58" font-size="29" font-weight="600">AUROC (%)</text>
   <g font-size="24"><rect x="331" y="38" width="22" height="22" fill="#5289ff"/><text x="365" y="57">${ui.chartLegend[0]}</text>
   <rect x="604" y="38" width="22" height="22" fill="#58e2cd"/><text x="638" y="57">${ui.chartLegend[1]}</text></g>
   ${axis.map(n=>`<path stroke="#405271" stroke-width="1.4" d="M90 ${y(n)}H857"/><text fill="#bed1ee" x="41" y="${y(n)+8}" font-size="24">${n}</text>`).join('')}
   ${groups}`)
  const rates=chart(`<text x="64" y="87" font-size="36" font-weight="600">EfficientAD · ${ui.accuracy}</text>
    ${[83.84,37.63].map((rate,i)=>`<g transform="translate(64 ${182+i*157})">
    <text font-size="32">${ui.classes[i]}</text>
    <text font-size="34" font-weight="600" x="772" text-anchor="end">${rate.toFixed(2).replace('.',',')}%</text>
    <rect y="27" width="772" height="47" fill="#2e476d"/>
    <rect y="27" width="${7.72*rate}" height="47" fill="${i?'#5289ff':'#58e2cd'}"/></g>`).join('')}`)
  return {'auroc.svg':auroc,'inspecao.svg':rates}
}
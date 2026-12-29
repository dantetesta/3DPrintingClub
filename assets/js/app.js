const grid=document.getElementById('grid'),busca=document.getElementById('busca'),buscaCatalogo=document.getElementById('buscaCatalogo'),tema=document.getElementById('tema'),tipo=document.getElementById('tipo'),info=document.getElementById('resultadoInfo');
let itens=[];
function label(i){return i.tipo==='artigo'?'Artigo':i.tipo==='ferramenta'?'Ferramenta':'Dica '+String(i.numero).padStart(3,'0')}
function render(){const q=(buscaCatalogo?buscaCatalogo.value:'').toLowerCase().trim(),t=tema.value,tp=tipo?tipo.value:'';
 const lista=itens.filter(i=>(!tp||i.tipo===tp)&&(!t||i.tema===t)&&(!q||(i.titulo+' '+i.resumo+' '+(i.palavras_chave||[]).join(' ')).toLowerCase().includes(q)));
 if(info)info.textContent=lista.length+' itens encontrados';
 grid.innerHTML=lista.map(i=>`<a class="card" href="${i.pagina}"><img src="${i.arte}" alt="${i.titulo}" loading="lazy"><div class="body"><span class="tag">${label(i)} · ${i.tema}</span><h3>${i.titulo}</h3><p>${i.resumo}</p><span class="ler">Ler agora →</span></div></a>`).join('')||'<p>Nenhum item encontrado. Tente outra palavra.</p>';}
function buscar(q){if(busca)busca.value=q;if(buscaCatalogo)buscaCatalogo.value=q;render();document.getElementById('catalogo').scrollIntoView({behavior:'smooth'});}
fetch('catalogo.json').then(r=>r.json()).then(d=>{itens=d.itens;[...new Set(itens.map(i=>i.tema))].forEach(t=>{const o=document.createElement('option');o.value=t;o.textContent=t;tema.appendChild(o);});render();});
if(buscaCatalogo)buscaCatalogo.addEventListener('input',render);tema.addEventListener('change',render);if(tipo)tipo.addEventListener('change',render);
const btn=document.getElementById('buscarBtn');if(btn)btn.addEventListener('click',()=>buscar(busca.value));if(busca)busca.addEventListener('keydown',e=>{if(e.key==='Enter')buscar(busca.value)});
document.querySelectorAll('[data-busca]').forEach(b=>b.addEventListener('click',()=>buscar(b.dataset.busca)));
document.querySelectorAll('[data-tema]').forEach(b=>b.addEventListener('click',()=>{tema.value=b.dataset.tema;if(buscaCatalogo)buscaCatalogo.value='';render();document.getElementById('catalogo').scrollIntoView({behavior:'smooth'});}));

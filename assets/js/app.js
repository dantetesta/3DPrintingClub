const grid=document.getElementById('grid'),busca=document.getElementById('busca'),tema=document.getElementById('tema'),tipo=document.getElementById('tipo');
let itens=[];
function render(){const q=busca.value.toLowerCase().trim(),t=tema.value,tp=tipo?tipo.value:'';
 const lista=itens.filter(i=>(!tp||i.tipo===tp)&&(!t||i.tema===t)&&(!q||(i.titulo+' '+i.resumo+' '+i.palavras_chave.join(' ')).toLowerCase().includes(q)));
 grid.innerHTML=lista.map(i=>`<div class="card"><img src="${i.arte}" alt="${i.titulo}" loading="lazy"><div class="body"><span class="tag">${i.tipo==='artigo'?'Artigo':i.tipo==='ferramenta'?'Ferramenta':('Dica '+String(i.numero).padStart(3,'0'))} · ${i.tema}</span><h2>${i.titulo}</h2><p>${i.resumo}</p><a class="btn" href="${i.pagina}">Ler agora</a></div></div>`).join('')||'<p>Nenhuma dica encontrada. Tente outra palavra.</p>';}
fetch('catalogo.json').then(r=>r.json()).then(d=>{itens=d.itens;
 [...new Set(itens.map(i=>i.tema))].forEach(t=>{const o=document.createElement('option');o.value=t;o.textContent=t;tema.appendChild(o);});
 render();});
busca.addEventListener('input',render);tema.addEventListener('change',render);if(tipo)tipo.addEventListener('change',render);
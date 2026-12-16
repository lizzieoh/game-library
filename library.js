const byId=id=>document.getElementById(id)
const label=(id,txt,role)=>printLabel(byId(id),txt,role)
const tabs=[...document.querySelectorAll('[role=tab]')]
const query=byId('query'),movie=byId('movie'),screenBox=byId('screen'),poster=byId('poster')
const playable=games.filter(g=>g.url).length
let current=null,filter='all',matches=[],timer
printLabel(document.querySelector('h1'),'Game library','h')
label('summary',playable+' playable · '+(games.length-playable)+' previews','m')
for(const x of tabs)printLabel(x,x.textContent)
for(const id of ['hint','play','copy','empty'])label(id,byId(id).textContent,['hint','empty'].includes(id)?'m':'u')
function textNode(cls,txt,face){
 const el=document.createElement('span')
 el.className=cls;printLabel(el,txt,face);return el
}
const items=new Map(games.map(g=>{
 const button=document.createElement('button')
 button.className='choice'
 const media=document.createElement('span'),img=new Image()
 media.className='fal-media';img.src='frames/'+g.id+'.jpg';img.alt='';img.loading='lazy';media.append(img)
 const details=document.createElement('span')
 details.className='description'
 details.append(textNode('name',g.name),textNode('fal-label',g.version,'m'))
 button.append(media,details,textNode('fal-label',g.url?'Play':'Preview','m'))
 if(g.url)printLabel(button.lastChild,'Playable','m')
 button.addEventListener('click',()=>{select(g);if(matchMedia('(max-width:767px)').matches)byId('detail').scrollIntoView({block:'start'})})
 byId('choices').append(button)
 return [g.id,button]
}))
function select(g,scroll=false){
 if(!g)return
 current=g
 history.replaceState(null,'','#'+g.id)
 document.title=g.name+' · Game library'
 items.forEach((btn,id)=>btn.setAttribute('aria-pressed',String(id===g.id)))
 if(scroll){
  const row=items.get(g.id),box=byId('entries')
  if(box.scrollHeight>box.clientHeight)box.scrollTop=row.offsetTop-box.offsetTop-(box.clientHeight-row.offsetHeight)/2
 }
 label('name',g.name)
 label('edition',g.version,'m')
 label('note',g.note,'m')
 label('ordinal',String(games.indexOf(g)+1).padStart(2,'0')+' / '+games.length,'m')
 label('copy','Copy link')
 movie.pause();movie.removeAttribute('src');movie.load();movie.hidden=true
 screenBox.classList.remove('playing')
 poster.src='frames/'+g.id+'.jpg';poster.alt=g.name+' gameplay';poster.hidden=false
 byId('edition').hidden=false
 byId('play').hidden=!g.url
 if(g.url)byId('play').href=g.url
 else byId('play').removeAttribute('href')
 byId('watch').hidden=!!g.url
 label('watch',g.clip?'Watch':'View frame')
}
function search(link){
 const term=query.value.trim().toLowerCase()
 byId('hint').hidden=!!query.value
 byId('clear').hidden=!query.value
 matches=games.filter(g=>(filter==='all'||(filter==='playable')===!!g.url)&&[g.name,g.note,g.version].join(' ').toLowerCase().includes(term))
 for(const g of games)items.get(g.id).hidden=!matches.includes(g)
 byId('empty').hidden=!!matches.length
 for(const id of ['prev','next'])byId(id).disabled=matches.length<2
 if(link&&matches.includes(link))select(link,true)
 else if(!matches.includes(current))select(matches[0],true)
}
function setFilter(t){
 filter=t.id
 for(const button of tabs){button.setAttribute('aria-selected',String(t===button));button.tabIndex=t===button?0:-1}
 byId('entries').setAttribute('aria-labelledby',filter)
 search()
}
tabs.forEach((t,i)=>{
 t.onclick=()=>setFilter(t)
 t.onkeydown=e=>{
  const j={ArrowRight:(i+1)%3,ArrowLeft:(i+2)%3,Home:0,End:2}[e.key]
  if(j!=null){e.preventDefault();tabs[j].focus();setFilter(tabs[j])}
 }
})
query.oninput=()=>search()
byId('clear').onclick=()=>{query.value='';search();query.focus()}
query.onkeydown=e=>{if(e.key==='Escape')byId('clear').click()}
function step(n){select(matches[(matches.indexOf(current)+n+matches.length)%matches.length],true)}
byId('prev').onclick=()=>step(-1)
byId('next').onclick=()=>step(1)
async function enlarge(){
 if(document.fullscreenElement){await document.exitFullscreen();return}
 if(screenBox.requestFullscreen){try{await screenBox.requestFullscreen();return}catch{}}
 screenBox.classList.toggle('large')
}
byId('bigger').onclick=enlarge
screenBox.onclick=()=>{
 if(screenBox.classList.contains('large')||document.fullscreenElement)enlarge()
 else if(current.clip)byId('watch').click()
}
document.addEventListener('keydown',e=>{if(e.key==='Escape')screenBox.classList.remove('large')})
byId('watch').onclick=async()=>{
 if(!current.clip){await enlarge();return}
 if(!movie.paused){movie.pause();label('watch','Watch');return}
 if(!movie.getAttribute('src'))movie.src='frames/'+current.id+'.mp4'
 movie.hidden=false;poster.hidden=true;screenBox.classList.add('playing')
 byId('edition').hidden=true
 try{await movie.play();label('watch','Pause')}
 catch{poster.hidden=false;movie.hidden=true;label('watch','Try again')}
}
movie.onended=()=>label('watch','Replay')
byId('copy').onclick=async()=>{
 try{await navigator.clipboard.writeText(location.href);label('copy','Link copied')}
 catch{window.prompt('Copy link',location.href)}
 clearTimeout(timer);timer=setTimeout(()=>label('copy','Copy link'),1800)
}
function loadHash(){
 const target=games.find(g=>g.id===location.hash.slice(1))||games[0]
 if(!matches.includes(target)){query.value='';setFilter(tabs[0])}
 search(target)
}
loadHash()
window.addEventListener('hashchange',loadHash)

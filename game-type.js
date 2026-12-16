(() => {
 const style=document.createElement('style')
 style.textContent='.impression{display:inline-block;position:relative;height:1em;vertical-align:middle;pointer-events:none;max-width:100%}.impression>span{position:absolute;inset:0;opacity:0;overflow:hidden;white-space:nowrap}.impression>i{position:absolute;display:block;background-color:currentColor;top:50%;left:0;transform:translateY(-50%);width:100%;mask-size:contain;mask-repeat:no-repeat;mask-position:left center}'
 document.head.append(style)
 const apply=()=>{
   for(const el of document.querySelectorAll('h1,h2,h3,button,a,.fal-label,.fal-tab,.fal-badge,.fal-display,.wordmark,.brand')){
    if(el.childElementCount||el.isContentEditable)continue
    const label=el.textContent.trim()
    if(!label||label.length>32)continue
    const style=getComputedStyle(el)
    const role=parseFloat(style.fontSize)>=40?'h':style.fontFamily.includes('Timezone')||el.matches('.fal-label,.fal-badge')?'m':'u'
    if(window.lettering[role+label])printLabel(el,label,role)
   }
 }
 apply()
 document.addEventListener('DOMContentLoaded',apply,{once:true})
 setTimeout(apply,1800)
})()

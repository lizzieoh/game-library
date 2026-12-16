window.printLabel=(el,txt,style='u')=>{
 const glyph=window.lettering[style+txt]
 el.textContent=''
 if(!glyph){el.textContent=txt;return}
 const label=document.createElement('span')
 label.className='impression'
 label.style.width=glyph[0]+'em'
 const type=document.createElement('span')
 type.textContent=txt
 const ink=document.createElement('i')
 ink.ariaHidden='true'
 ink.style.height=glyph[1]+'em'
 ink.style.maskImage='url("data:image/png;base64,'+glyph[2]+'")'
 label.append(type,ink)
 el.append(label)
}

const photos=[
 [0,'חיפוי מרפסת בסנדות'],[7,'פרגולה מול הנוף'],[9,'דק בגינה'],[10,'פרגולה בחצר'],[1,'קירוי בסנדות'],
 [6,'מדרגות עץ'],[8,'דק מדורג'],[4,'רחבת עץ'],[3,'הצללה למטבח חוץ'],[5,'פרגולה בכניסה']
]
const find=s=>document.querySelector(s)
const src=i=>'assets/'+photos[i][0]+'.webp'
const dialog=find('dialog'), cover=find('#cover'), menu=find('#menu')
let slide=0, current=0
function rotate(step){
 slide=(slide+step+5)%5
 cover.src=src(slide)
 cover.alt=photos[slide][1]
 find('.controls span').textContent='0'+(slide+1)
 find('i').style.setProperty('--progress',(slide+1)*20+'%')
}
find('.controls button').onclick=()=>rotate(1)
find('.controls button+button').onclick=()=>rotate(-1)
function toggle(open){
 find('nav').classList.toggle('open',open)
 menu.setAttribute('aria-expanded',open)
 menu.textContent=open?'×':'☰'
}
menu.onclick=()=>toggle(menu.getAttribute('aria-expanded')==='false')
find('nav').onclick=()=>toggle(false)
function show(index){
 current=(index+photos.length)%photos.length
 const img=find('dialog img')
 img.src=src(current)
 img.alt=find('dialog span').textContent=photos[current][1]
 if(!dialog.open)dialog.showModal()
 document.body.style.overflow='hidden'
}
dialog.onclose=()=>document.body.style.overflow=''
find('dialog button').onclick=()=>dialog.close()
find('dialog div button').onclick=()=>show(current-1)
find('dialog button:last-child').onclick=()=>show(current+1)
document.onkeydown=e=>{
 if(e.key==='Escape')toggle(false)
 if(dialog.open && ['ArrowLeft','ArrowRight'].includes(e.key))show(current+(e.key==='ArrowLeft'?1:-1))
}
photos.forEach(([,title],i)=>{
 const card=document.createElement('button')
 card.innerHTML='<img loading="lazy" alt="" src="'+src(i)+'"><span>↖</span>'+title
 card.hidden=i>=6
 card.onclick=()=>show(i)
 find('#grid').append(card)
})
find('#more').onclick=e=>{
 document.querySelectorAll('#grid button').forEach(card=>card.hidden=false)
 e.currentTarget.hidden=true
}
function swipe(el,move){
 let x,y
 el.addEventListener('touchstart',e=>{x=e.touches[0].clientX;y=e.touches[0].clientY})
 el.addEventListener('touchend',e=>{
 const dx=e.changedTouches[0].clientX-x
 if(Math.abs(dx)>50 && Math.abs(dx)>Math.abs(e.changedTouches[0].clientY-y))move(dx<0?1:-1)
 })
}
swipe(find('#home'),rotate)
swipe(dialog,d=>show(current+d))

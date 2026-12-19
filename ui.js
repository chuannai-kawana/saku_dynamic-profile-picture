(()=>{
const w=window,d=w.document,id='saku-motion-v1',root=d.createElement('div'),$=s=>root.querySelector(s)
w[id]?.()
root.id=id
root.className='extension_container'
const options='<option value="local">本地动态</option><option value="ai">AI 动态 · 无缓存时用本地</option><option value="off">静态</option>'
root.innerHTML=`<style>
#${id} .sm-body{padding:8px 5px;display:grid;gap:10px;min-width:0}
#${id} label{display:flex;align-items:center;gap:8px;justify-content:space-between}
#${id} select,#${id} input[type=range]{width:65%;min-width:0;margin:0}
#${id} small{opacity:.82;line-height:1.55;overflow-wrap:anywhere}
#${id} button{width:auto;display:inline-flex;margin:3px}
#${id} summary{cursor:pointer;padding:6px 0}
#chat .avatar img.sm-local{animation:sm-motion var(--sm-t) ease-in-out infinite alternate!important;transform-origin:50% 75%}
@keyframes sm-motion{from{translate:0 0;rotate:0deg;scale:1}to{translate:0 var(--sm-y);rotate:var(--sm-r);scale:var(--sm-s)}}
#${id} .crop{display:block;max-width:100%;max-height:38vh;width:auto;height:auto;margin:8px auto;touch-action:none;cursor:grab;border-radius:5px}
#${id} .edit{padding:8px;border:1px solid #8885;border-radius:10px}
</style><div class="inline-drawer"><div class="inline-drawer-toggle inline-drawer-header"><b>灵动头像 · 2.3</b><div class="inline-drawer-icon fa-solid fa-circle-chevron-down down"></div></div>
<div class="inline-drawer-content" style="display:none"><div class="sm-body">
<label>启用灵动头像<input type="checkbox" name="on"></label>
<label>角色 Char<select name="char">${options}</select></label>
<label>自己 User<select name="user">${options}</select></label>
<label>动作<select name="motion"><option value="mix">呼吸与轻摆</option><option value="breath">呼吸</option><option value="float">浮动</option><option value="tilt">轻摆</option></select></label>
<label>幅度 <output></output><input name="amp" type="range" min="1" max="8"></label>
<label>本地周期 <output></output><input name="period" type="range" min="2" max="10"></label>
<small>设置自动保存。本地动态只移动整张头像，不上传图片。关闭总开关即可恢复原图。</small>
<details><summary>AI 动态与本机缓存</summary>
<small>选取当前聊天中最后一条对应消息的头像。群聊请核对下方预览。仅点生成并确认后才上传这一张图。</small>
<label>对象<select name="who"><option value="char">角色</option><option value="user">自己</option></select></label>
<label><img class="sm-preview" width="56" height="56" style="border-radius:12px;object-fit:cover"><small class="sm-state"></small></label>
<div class="sm-body">
<div class="edit"><b>这张头像的缓存</b><br>
<small class="sm-count">正在读取…</small>
<select class="sm-list" style="width:100%;margin:6px 0"></select>
<div><button type="button" class="menu_button" data-act="preview">预览</button><button type="button" class="menu_button" data-act="use">使用此版</button><button type="button" class="menu_button" data-act="save">导出</button><button type="button" class="menu_button" data-act="del">删除此版</button></div>
<video class="sm-sample" hidden muted playsinline controls preload="none" style="width:100%;max-height:30vh"></video>
<small>生成或导入新视频时自动保留旧版。切换不收费。</small></div>
<div class="edit"><b>发送预览</b>
<div><button type="button" class="menu_button" data-act="pick">相册选图</button><button type="button" class="menu_button" data-act="original">用原头像</button><button type="button" class="menu_button" data-act="reset">重置裁剪</button></div>
<input hidden style="display:none" type="file" class="pick" accept="image/jpeg,image/png,image/webp">
<label>构图<select class="ratio"><option value="0">原比例 · 全图</option><option value="0.75">竖版 3∶4</option><option value="0.5625">竖版 9∶16</option><option value="0.66666667">竖版 2∶3</option><option value="1">方形 1∶1</option><option value="1.77777778">横版 16∶9</option></select></label>
<canvas class="crop" width="1" height="1"></canvas>
<label>缩放<input class="zoom" type="range" min="1" max="5" step="0.01" value="1"></label>
<small class="crop-note"></small><br><small>拖动画面调整位置。只上传预览区域，不改角色卡。切换对象将重置选图。</small></div>
<b>API 配置</b>
<label>连接方式<select name="route"><option value="direct">酒馆服务端 · 默认北京</option><option value="custom">酒馆服务端 · 工作空间</option></select></label>
<div class="sm-direct">
<small>百炼工作空间地址 · 可粘贴 DashScope 或 OpenAI 兼容地址</small>
<input class="text_pole" name="endpoint" type="url" spellcheck="false" autocomplete="off">
<button type="button" class="menu_button" data-act="load">加载模型</button><label>视频模型<select name="model"><option value="wan2.2-i2v-flash">万相 2.2 Flash · 480P</option><option value="wan2.6-i2v-flash">万相 2.6 Flash · 720P</option></select></label>
<label>生成时长<select name="seconds"><option value="2">2 秒</option><option value="3">3 秒</option><option value="4">4 秒</option><option value="5">5 秒</option><option value="6">6 秒</option><option value="7">7 秒</option><option value="8">8 秒</option><option value="9">9 秒</option><option value="10">10 秒</option><option value="11">11 秒</option><option value="12">12 秒</option><option value="13">13 秒</option><option value="14">14 秒</option><option value="15">15 秒</option></select></label>
<small class="duration-info"></small><br><small>百炼的 OpenAI 地址会转换为同域 DashScope 地址。模型目录不代表已开通权限。</small>
</div>
<input class="text_pole" type="password" autocomplete="off" placeholder="API Key">
<small>保存后由酒馆服务端按用户和地址保管。已保存时留空即可。</small>
<div><button type="button" class="menu_button" data-act="test">检测模型接口</button><button type="button" class="menu_button" data-act="remember">保存密钥</button><button type="button" class="menu_button" data-act="forget">忘记密钥</button></div>
<small class="sm-check"></small></div>
<small>动作提示词</small>
<textarea rows="3" class="text_pole" maxlength="600">固定镜头，保持原画风、五官和构图，自然眨眼一次，轻微呼吸，发丝微动，最后回到初始姿势，无运镜无字幕。</textarea>
<small>无声视频。仅确认生成时提交付费任务。由酒馆服务端提交、查询和下载。</small>
<div><button type="button" class="menu_button" data-act="gen">生成新头像</button><button type="button" class="menu_button" data-act="resume">继续查询</button></div>
<div><button type="button" class="menu_button" data-act="purge">清除任务记录</button><button type="button" class="menu_button" data-act="pause">停止查询</button><button type="button" class="menu_button" data-act="import">导入 MP4</button>
<input type="file" accept="video/mp4,.mp4" class="sm-file" style="display:none">
<a class="sm-url" target="_blank" rel="noopener noreferrer" style="display:none;text-decoration:underline">打开本次成片（可另存）</a></div>
<small class="sm-job"></small><small role="status"></small></details></div></div></div>`
const toggle=$('.inline-drawer-toggle')
toggle.onclick=e=>{e.stopPropagation();const box=$('.inline-drawer-content'),show=box.style.display==='none';box.style.display=show?'block':'none';$('.inline-drawer-icon').style.transform=show?'rotate(180deg)':''}
const official='https://dashscope.aliyuncs.com/api/v1'
let cfg={seconds:5,route:'direct',endpoint:official,model:'wan2.2-i2v-flash',on:true,char:'local',user:'local',motion:'mix',amp:3,period:5,who:'char'}
try{Object.assign(cfg,JSON.parse(w.localStorage.getItem(id)))}catch{}
const status=t=>$('[role=status]').textContent=t
const key=i=>{let u=new URL(i.src,d.baseURI);u.searchParams.delete('t');return (i.closest('.mes').getAttribute('is_user')==='true'?'user':'char')+'|'+u.href}
const imgs=()=>[...d.querySelectorAll('#chat .mes[is_user]:not([is_system="true"]) .avatar img[src]')].filter(i=>i.getAttribute('src'))
const target=()=>imgs().reverse().find(i=>key(i).startsWith(cfg.who+'|'))
const clips=new Map,seen=new Set,active=new Map
let stopped=false,timer,busy=false,db
// Reuse the original img so theme selectors, masks and pseudo-elements still apply.
function blankFrame(data){
 let lit=0,sum=0
 for(let i=0;i<data.length;i+=4){
  const y=(data[i]*3+data[i+1]*6+data[i+2])/10
  sum+=y;if(y>22)lit++
 }
 return sum<8*data.length/4&&lit<.025*data.length/4
}
function repairFrames(frames){
 const first=frames.find(Boolean)
 if(!first)throw Error('没有解码出有效画面')
 let last=first
 return frames.map(frame=>{if(frame)last=frame;return last})
}
function packAnimation(frames,width,height,ms){
 const le=(x,n)=>Uint8Array.from({length:n},(_,i)=>(x>>>(8*i))&255)
 function chunk(name,...pieces){
  const body=new Blob(pieces)
  return new Blob([name,le(body.size,4),body,new Uint8Array(body.size%2)])
 }
 const size=(x,y)=>new Blob([le(x-1,3),le(y-1,3)])
 const parts=[chunk('VP8X',le(2,4),size(width,height)),chunk('ANIM',new Uint8Array(6))]
 for(const bytes of frames){
  let bitmap
  for(let p=12;p+8<=bytes.length;){
   const n=new DataView(bytes.buffer,bytes.byteOffset+p+4,4).getUint32(0,true)
   const name=String.fromCharCode(...bytes.slice(p,p+4))
   if(name==='VP8 '||name==='VP8L'){bitmap=chunk(name,bytes.slice(p+8,p+8+n));break}
   p+=8+n+n%2
  }
  if(!bitmap)throw Error('浏览器未能编码 WebP')
  parts.push(chunk('ANMF',new Uint8Array(6),size(width,height),le(ms,3),le(2,1),bitmap))
 }
 return new Blob([chunk('RIFF','WEBP',...parts)],{type:'image/webp'})
}
async function animate(url){
 const v=d.createElement('video'),c=d.createElement('canvas')
 v.muted=true;v.playsInline=true;v.preload='auto'
 const wait=(event,start)=>new Promise((resolve,reject)=>{
  const timer=setTimeout(()=>end(false),15000)
  function end(ok){clearTimeout(timer);v['on'+event]=v.onerror=null;ok?resolve():reject(Error('视频解码失败'))}
  v['on'+event]=()=>end(true);v.onerror=()=>end(false);start()
 })
 try{
  await wait('loadeddata',()=>{v.src=url;v.load()})
  const duration=Math.min(15,v.duration),n=Math.min(90,Math.ceil(duration*12))
  if(!n||!v.videoWidth)throw Error('无有效视频帧')
  const scale=Math.min(1,480/Math.max(v.videoWidth,v.videoHeight))
  c.width=Math.round(v.videoWidth*scale);c.height=Math.round(v.videoHeight*scale)
  const ctx=c.getContext('2d',{alpha:false}),frames=[]
  const probe=d.createElement('canvas')
  probe.width=probe.height=32
  const check=probe.getContext('2d',{willReadFrequently:true})
  function capture(){
   ctx.drawImage(v,0,0,c.width,c.height)
   check.drawImage(c,0,0,32,32)
   return !blankFrame(check.getImageData(0,0,32,32).data)
  }
  for(let j=0;j<n;j++){
   if(stopped)throw Error()
   // Seek even for the first sample. Android may expose an empty surface on loadeddata.
   await wait('seeked',()=>{v.currentTime=duration*(j+.5)/n})
   if(!capture()){
    await wait('seeked',()=>{v.currentTime=duration*(j+.75)/n})
    if(!capture()){frames.push(null);continue}
   }
   const b=await new Promise(ok=>c.toBlob(ok,'image/webp',.82))
   if(!b)throw Error('WebP 编码失败')
   frames.push(new Uint8Array(await b.arrayBuffer()))
  }
  return packAnimation(repairFrames(frames),c.width,c.height,Math.round(duration*1000/n))
 }finally{v.removeAttribute('src');v.load()}
}
const rendered=new Map()
function release(url){
 const e=rendered.get(url)
 if(e?.src)URL.revokeObjectURL(e.src)
 rendered.delete(url);URL.revokeObjectURL(url)
}
function clear(i){
 i.classList.remove('sm-local')
 const e=active.get(i)
 if(e){
  if(e.content)i.style.setProperty('content',e.content,e.priority)
  else i.style.removeProperty('content')
  active.delete(i)
 }
}
function paint(i){
 if(!i.isConnected||!seen.has(i)){clear(i);return}
 const k=key(i),mode=cfg.on&&cfg[k.split('|')[0]],url=mode==='ai'&&clips.get(k)
 if(!mode||mode==='off'){clear(i);return}
 if(url&&active.get(i)?.url===url)return
 clear(i)
 if(!url){i.classList.add('sm-local');return}
 if(!rendered.has(url)){
  const item={}
  rendered.set(url,item)
  animate(url).then(b=>{
   if(stopped||rendered.get(url)!==item)return
   item.src=URL.createObjectURL(b)
   for(const img of seen)if(clips.get(key(img))===url)paint(img)
  }).catch(err=>{if(!stopped&&rendered.has(url))status('本机动图转换失败，已保留原视频。'+err.message)})
 }
 const src=rendered.get(url)?.src
 if(!src)return
 active.set(i,{url,content:i.style.getPropertyValue('content'),priority:i.style.getPropertyPriority('content')})
 i.style.setProperty('content','url("'+src+'")','important')
}
const preview=$('.crop'),ratio=$('.ratio'),zoom=$('.zoom')
let subject='',chosen=null,focusX=.5,focusY=.5,drag=null,ready=false,serial=0
function resetCrop(){
 focusX=focusY=.5;zoom.value=1;drag=null;draw()
}
function cropRect(W,H,R,Z,x,y){
 const sw=Math.min(W,H*R)/Z,sh=sw/R
 return [(W-sw)*x,(H-sh)*y,sw,sh]
}
function draw(){
 ready=false
 const i=target(),pic=chosen||i,ctx=preview.getContext('2d',{alpha:false})
 ctx.clearRect(0,0,preview.width,preview.height)
 if(!i||key(i)!==subject||!pic?.naturalWidth){$('.crop-note').textContent='等待当前头像加载';return}
 const W=pic.naturalWidth,H=pic.naturalHeight,R=Number(ratio.value)||W/H
 const [sx,sy,sw,sh]=cropRect(W,H,R,Number(zoom.value),focusX,focusY)
 const unit=Math.min(720/Math.min(R,1),1400/Math.max(R,1))
 preview.width=Math.round(unit*R);preview.height=Math.round(unit)
 ctx.fillStyle='white';ctx.fillRect(0,0,preview.width,preview.height)
 ctx.drawImage(pic,sx,sy,sw,sh,0,0,preview.width,preview.height)
 $('.crop-note').textContent=(chosen?'相册图片':'当前头像')+' · 实际发送 '+preview.width+' × '+preview.height+' · '+zoom.value+' 倍'
 ready=true
}
function syncCrop(i){
 const next=i?key(i):''
 if(subject!==next){serial++;subject=next;chosen=null;ratio.value='0';resetCrop()}
 else if(!ready&&i?.naturalWidth)draw()
}
d.addEventListener('load',onImage,true)
function onImage(e){if(e.target.tagName==='IMG'&&e.target.closest('#chat .avatar')&&e.target===target())syncCrop(e.target)}
$('.pick').onchange=async e=>{
 const file=e.target.files[0];e.target.value=''
 if(!file)return
 const request=++serial,pic=new Image(),url=URL.createObjectURL(file)
 try{
  pic.src=url;await pic.decode()
  if(request!==serial||!target()||key(target())!==subject)return
  chosen=pic;ratio.value='0';resetCrop()
 }catch{$('.crop-note').textContent='读取失败，请选择 JPG、PNG 或 WebP'}
 finally{URL.revokeObjectURL(url)}
}
ratio.onchange=resetCrop;zoom.oninput=draw
preview.onpointerdown=e=>{
 if(!ready)return
 const pic=chosen||target()
 const [,,sw,sh]=cropRect(pic.naturalWidth,pic.naturalHeight,Number(ratio.value)||pic.naturalWidth/pic.naturalHeight,+zoom.value,0,0)
 const rect=preview.getBoundingClientRect()
 drag={x:e.clientX,y:e.clientY,fx:focusX,fy:focusY,dx:(pic.naturalWidth-sw)*rect.width/sw,dy:(pic.naturalHeight-sh)*rect.height/sh}
 preview.setPointerCapture(e.pointerId)
}
preview.onpointermove=e=>{
 if(!drag)return
 const clamp=x=>Math.max(0,Math.min(1,x))
 if(drag.dx>.01)focusX=clamp(drag.fx-(e.clientX-drag.x)/drag.dx)
 if(drag.dy>.01)focusY=clamp(drag.fy-(e.clientY-drag.y)/drag.dy)
 draw()
}
preview.onpointerup=preview.onpointercancel=preview.onlostpointercapture=()=>{drag=null}
const io=new w.IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)seen.add(e.target);else seen.delete(e.target);paint(e.target)}))
let tracked=new Set
function refresh(){
 const host=d.querySelector('#extensions_settings2')||d.querySelector('#extensions_settings')
 if(host&&!root.isConnected)host.append(root)
 const all=new Set(imgs())
 for(const i of tracked)if(!all.has(i)){io.unobserve(i);seen.delete(i);clear(i)}
 for(const i of all){if(!tracked.has(i))io.observe(i);else paint(i)}
 tracked=all
 const i=target(),pr=$('.sm-preview')
 syncCrop(i);listCache(i?key(i):'');pr.hidden=!i;if(i&&pr.src!==i.src)pr.src=i.src
 $('.sm-state').textContent=!i?'暂无对应消息':clips.has(key(i))?'本机已缓存':'尚未生成'
}
const selectModel=$('[name=model]'),fallback=selectModel.innerHTML
function resetModels(){selectModel.innerHTML=fallback;selectModel.value=cfg.model}
let checking=null,bound='',runningJob=''
const keySlot=id+'.remembered'
function readJob(p){
 try{return JSON.parse(w.localStorage.getItem(p)||'null')}catch{return null}
}
function syncKey(){
 let base=''
 try{base=cfg.route==='helper'?'helper':normalizeEndpoint(cfg.route==='direct'?official:cfg.endpoint)}catch{}
 if(bound===base)return
 bound=base
 $('[type=password]').value=''
 if(!base)return
 bridge({op:'state',base}).then(data=>{if(bound===base)$('.sm-check').textContent='服务端已连接 · '+(data.saved?'已保存密钥，留空即可':'请填写密钥')}).catch(err=>{if(bound===base)$('.sm-check').textContent=err.message})
}
async function bridge(data,signal){
 const ctx=w.SillyTavern?.getContext?.()||{};const headers=ctx.getRequestHeaders?.()||(await import('/script.js')).getRequestHeaders()
 const r=await w.fetch('/api/plugins/saku-avatar/call',{method:'POST',headers,body:JSON.stringify(data),signal})
 if(r.ok&&data.op==='download')return r
 const j=await r.json().catch(()=>null)
 if(!r.ok||!j)throw Error('HTTP '+r.status+' · '+(j?.message||'请确认已安装服务端插件并重启酒馆'))
 return j
}
function showJob(){
 const p=id+'.pending.'+cfg.who,j=readJob(p)||readJob(p+'.last')
 $('.sm-job').textContent=j?'旧任务 '+j.task+' · 可继续查询或直接新建。':'当前对象无待查任务。'
}
function showDuration(){
 const fixed=cfg.model==='wan2.2-i2v-flash',el=$('[name=seconds]')
 el.disabled=fixed;el.value=fixed?'5':String(cfg.seconds)
 $('.duration-info').textContent=fixed?'此模型固定 5 秒，切换 2.6 Flash 可选 2～15 秒。':'仅影响新视频，按秒计费。已有视频保持原时长。'
}
function update(){
 showDuration()
 syncKey()
 showJob()
 $('.sm-url').style.display='none'

 const helper=cfg.route==='helper'
 $('.sm-direct').hidden=helper
 $('[data-act=test]').hidden=helper
 $('[data-act=resume]').hidden=helper
 $('[name=endpoint]').readOnly=cfg.route!=='custom'
 $('[name=endpoint]').value=cfg.route==='direct'?official:cfg.endpoint
 $('[type=password]').placeholder=helper?'Termux 临时配对码':'API Key'

 const a=+cfg.amp,m=cfg.motion,style=d.documentElement.style
 for(const [k,v] of Object.entries({t:cfg.period/2+'s',s:['mix','breath'].includes(m)?1+a/100:1,r:['mix','tilt'].includes(m)?a*.55+'deg':'0deg',y:['mix','float'].includes(m)?-a*.8+'%':'0%'}))style.setProperty('--sm-'+k,v)
 root.querySelectorAll('output').forEach((o,n)=>o.value=n?cfg.period+'秒':a)
 refresh()
}
root.querySelectorAll('[name]').forEach(el=>{
 const k=el.name,prop=k==='on'?'checked':'value';el[prop]=cfg[k]
 el.oninput=()=>{if(['route','endpoint'].includes(k)){resetModels()}cfg[k]=el[prop];try{w.localStorage.setItem(id,JSON.stringify(cfg))}catch{}update()}
})
const observer=new w.MutationObserver(ms=>{if(ms.some(m=>m.type==='attributes'?m.target.matches('#chat .avatar img,.mes'): [...m.addedNodes,...m.removedNodes].some(n=>n.nodeType===1&&!n.matches('.sm-film')&&(n.matches('#chat,.mes,.avatar,img,#extensions_settings2,#extensions_settings')||n.querySelector('.mes,#extensions_settings2,#extensions_settings'))))){clearTimeout(timer);timer=setTimeout(refresh,80)}})
observer.observe(d.body,{childList:true,subtree:true,attributes:true,attributeFilter:['src','is_user']})
if(cfg.route==='helper'){cfg.route='direct';$('[name=route]').value='direct'}
const gallery=$('.sm-list'),sample=$('.sm-sample')
let galleryKey='',revision=0,previewURL='',dbReady=false
const open=w.indexedDB.open(id,2)
update()
open.onupgradeneeded=()=>{
 const database=open.result
 for(const name of ['clips','history'])if(!database.objectStoreNames.contains(name))database.createObjectStore(name)
}
open.onblocked=()=>status('请关闭其他旧版酒馆标签页，然后刷新以启用缓存列表。')
open.onsuccess=()=>{
 db=open.result
 if(stopped)return db.close()
 db.onversionchange=()=>db.close()
 const req=db.transaction('clips').objectStore('clips').openCursor()
 req.onsuccess=()=>{
  if(stopped)return
  const c=req.result
  if(c){clips.set(c.key,w.URL.createObjectURL(c.value));c.continue()}
  else{dbReady=true;refresh()}
 }
}
open.onerror=()=>status('本机缓存不可用，请检查站点存储权限')
function readCache(name,k,keys=false){
 return new Promise((resolve,reject)=>{
  const s=db.transaction(name).objectStore(name)
  const r=keys?s.getAllKeys(w.IDBKeyRange.bound([k,0],[k,Number.MAX_SAFE_INTEGER])):s.get(k)
  r.onsuccess=()=>resolve(r.result)
  r.onerror=()=>reject(r.error)
 })
}
function hideSample(){
 sample.pause();sample.removeAttribute('src');sample.hidden=true
 if(previewURL)URL.revokeObjectURL(previewURL)
 previewURL=''
}
function listCache(k,force=false){
 if(!dbReady||(!force&&galleryKey===k))return
 galleryKey=k;const ticket=++revision
 hideSample();gallery.replaceChildren()
 $('.sm-count').textContent='暂无缓存'
 if(!k)return
 readCache('history',k,true).then(keys=>{
  if(stopped||revision!==ticket)return
  if(clips.has(k))gallery.add(new Option('当前使用的视频','current'))
  for(const [,stamp] of keys.reverse()){
   gallery.add(new Option('归档 · '+new Date(stamp).toLocaleString('zh-CN',{hour12:false}),String(stamp)))
  }
  $('.sm-count').textContent=gallery.length?'共 '+gallery.length+' 个版本 · 只保存在当前浏览器':'暂无缓存'
 }).catch(()=>status('读取本机版本列表失败'))
}
gallery.onchange=()=>{revision++;hideSample()}
function store(k,blob,action='add',stamp=0){
 return new Promise((resolve,reject)=>{
  const tx=db.transaction(['clips','history'],'readwrite')
  const current=tx.objectStore('clips'),history=tx.objectStore('history')
  const original=current.get(k)
  const picked=action==='switch'?history.get([k,stamp]):null
  let result=blob
  tx.oncomplete=()=>resolve(result)
  tx.onabort=()=>reject(Error(tx.error?.name==='QuotaExceededError'?'本机空间不足，原版本已保留。请先导出再清理。':'更新缓存失败，已保留原记录。'))
  if(action==='deleteHistory'){history.delete([k,stamp]);return}
  if(action==='deleteCurrent'){current.delete(k);return}
  function commit(){
   if(picked){
    result=picked.result
    if(!result){tx.abort();return}
    history.delete([k,stamp])
   }
   if(original.result)history.add(original.result,[k,Date.now()])
   current.put(result,k)
  }
  if(picked)picked.onsuccess=commit
  else original.onsuccess=commit
 })
}
async function galleryAction(op,k,who){
 const choice=gallery.value,current=choice==='current',stamp=Number(choice),ticket=revision
 if(!choice||galleryKey!==k)return status('请先选择一条缓存。')
 const old=clips.get(k)
 if(op==='del'){
  if(!w.confirm('仅删除所选的这一个版本？删除后无法自动恢复。'))return
  await store(k,null,current?'deleteCurrent':'deleteHistory',stamp)
  if(current){clips.delete(k);if(old)release(old)}
  refresh();listCache(target()?key(target()):'',true);status('已删除所选版本，其他缓存已保留。');return
 }
 if(op==='use'){
  if(!current){
   const b=await store(k,null,'switch',stamp)
   clips.set(k,URL.createObjectURL(b));if(old)release(old)
  }
  cfg[who]='ai';$('[name='+who+']').value='ai';w.localStorage.setItem(id,JSON.stringify(cfg))
  refresh();listCache(target()?key(target()):'',true);status('已应用。切换版本不调用 API。');return
 }
 const b=await readCache(current?'clips':'history',current?k:[k,stamp])
 if(ticket!==revision||stopped)return
 if(!b)throw Error('版本已变动，请刷新后重试')
 if(op==='save'){
  const a=d.createElement('a');a.href=URL.createObjectURL(b);a.download=who+'-'+choice+'.mp4';a.click()
  setTimeout(()=>URL.revokeObjectURL(a.href),60000);return
 }
 hideSample();previewURL=URL.createObjectURL(b);sample.src=previewURL;sample.hidden=false;sample.muted=true
 sample.play().catch(()=>status('点预览区域的播放键查看原片。'))
}
function normalizeEndpoint(raw){
 const u=new URL(raw.trim())
 if(/^(?:dashscope(?:-intl|-us)?|[a-z0-9-]+\.[a-z0-9-]+\.maas)\.aliyuncs\.com$/i.test(u.hostname)&&!u.port)
 u.pathname=u.pathname==='/'?'/api/v1':u.pathname.replace(/\/compatible-mode\/v1\/?$/,'/api/v1')
 return u.href.replace(/\/+$/,'')
}
$('[name=endpoint]').onchange=e=>{
 try{const next=normalizeEndpoint(e.target.value)
 if(next!==e.target.value){e.target.value=next;e.target.oninput();$('.sm-check').textContent='已规范为 '+next+'，请核对后输入密钥。'}}catch{}
}
async function loadModels(api){
 const ids=new Set()
 let count=0
 for(let p=1;p<=50;p++){
 const out=await api.call('/models?name=wan&page_size=20&page_no='+p)
 if(!Array.isArray(out.models))throw Error('未返回百炼模型目录，请使用工作空间地址。')
 const before=ids.size
 for(const row of out.models)if(typeof row.model==='string')ids.add(row.model)
 count+=out.models.length
 if(!out.models.length||count>=Number(out.total??count))break
 if(ids.size===before||p===50)throw Error('模型分页异常，请稍后再试')
 }
 return [...ids].filter(x=>['wan2.2-i2v-flash','wan2.6-i2v-flash'].includes(x)).sort()
}
function approve(api){return api.base===official||w.confirm('检测会把密钥发送至 '+api.base+'，确认信任该服务？')}
function client(){
 const token=$('[type=password]').value.trim().replace(/^Bearer +/i,''),model=cfg.model
 const base=normalizeEndpoint(cfg.route==='direct'?official:cfg.endpoint)
 async function call(path,payload){
 const j=await bridge({op:'call',path,payload,base,token},checking?.signal)
 return j.output
 }
 return {call,base,model,download:(task,signal)=>bridge({op:'download',base,token,path:'/tasks/'+encodeURIComponent(task)},signal)}
}
async function poll(api,task,pending){
 const ctrl=checking=new w.AbortController()
 runningJob=pending
 try{return await queryTask(api,task,pending,ctrl.signal)}
 catch(err){if(ctrl.signal.aborted)throw Error('本机已停止查询。未取消云端任务。');throw err}
 finally{checking=null;runningJob=''}
}
async function queryTask(api,task,pending,signal){
 for(let n=0;n<120&&!stopped;n++){
 status('正在查询任务 '+task+'，可稍后继续查询')
 const out=await api.call('/tasks/'+encodeURIComponent(task))
 signal.throwIfAborted()
 if(out.task_status==='SUCCEEDED'){
 try{
 const url=new URL(out.video_url)
 if(url.protocol!=='https:')throw Error()
 const link=$('.sm-url');link.href=url.href;link.style.display='block'
 status('已生成，正在保存到本机…')
 const r=await api.download(task,signal)
 const blob=await r.blob();signal.throwIfAborted()
 if(!r.ok||await blob.slice(4,8).text()!=='ftyp')throw Error()
 return blob.slice(0,blob.size,'video/mp4')
 }catch{throw Error('已生成，自动下载失败。请点「打开本次成片」另存，再导入 MP4。任务号 '+task)}
 }
 if(['FAILED','CANCELED','UNKNOWN'].includes(out.task_status)){w.localStorage.removeItem(pending);throw Error('任务状态 '+out.task_status+' '+(out.code||''))}
 await new Promise(resolve=>{const t=setTimeout(done,5000);function done(){clearTimeout(t);signal.removeEventListener('abort',done);resolve()}signal.addEventListener('abort',done,{once:true})})
 signal.throwIfAborted()
 }
 throw Error('已暂停，请继续查询 '+task)
}
$('.sm-file').onchange=async e=>{
 const b=e.target.files[0];e.target.value=''
 if(!b||busy)return
 const i=target(),who=cfg.who
 if(!i||!dbReady)return status('请先打开聊天并等待本机缓存就绪')
 const k=key(i),old=clips.get(k),p=id+'.pending.'+who
 busy=true
 try{
 if(await b.slice(4,8).text()!=='ftyp')throw Error('请选择 MP4 文件')
 if(!w.confirm('把视频应用到当前预览头像？原视频会自动归档。'))return
 await store(k,b);clips.set(k,w.URL.createObjectURL(b));cfg[who]='ai';$('[name='+who+']').value='ai';w.localStorage.setItem(id,JSON.stringify(cfg))
 const job=JSON.parse(w.localStorage.getItem(p)||'null')
 if(job?.k===k&&w.confirm('是否同时解除这张头像的待查任务锁定？不会取消云端任务。'))unlock(p,job)
 refresh();listCache(target()?key(target()):'',true);if(old)release(old);status('已导入，可直接导出')
 }catch(err){status(err.message)}finally{busy=false;showJob()}
}
function unlock(p,j){w.localStorage.setItem(p+'.last',JSON.stringify(j));w.localStorage.removeItem(p)}
root.onclick=async e=>{
 const op=e.target.dataset.act;if(!op)return
 if(op==='pick'){if(!target())return status('请先打开有对应头像的聊天');$('.pick').click();return}
 if(op==='original'){serial++;chosen=null;ratio.value='0';resetCrop();return}
 if(op==='reset'){resetCrop();return}
 if(op==='pause'){
 if(checking)checking.abort();else status('当前没有正在轮询的任务。')
 return
 }
 if(op==='purge'){
 const p=id+'.pending.'+cfg.who
 if(!w.confirm('清除'+(cfg.who==='char'?'角色':'自己')+'的本机任务记录及旧版备份？无法再用本插件找回。保留本地视频，不取消云端任务，也不会发起新生成。'))return
 if(runningJob===p)checking?.abort()
 w.localStorage.removeItem(p);w.localStorage.removeItem(p+'.last')
 $('.sm-url').style.display='none';showJob()
 status('本机任务记录已清除。若有正在提交的请求，返回后会单独记录。');return
 }
 if(op==='forget'||op==='remember'){
 try{
 const {base}=client(),token=$('[type=password]').value.trim().replace(/^Bearer +/i,'')
 if(!w.confirm((op==='forget'?'删除服务端此地址的密钥和旧版浏览器密钥？':'将密钥保存在酒馆主机的私有文件中，并清除旧版浏览器密钥？')+base))return
 await bridge({op,base,token:op==='remember'?token:''})
 w.localStorage.removeItem(keySlot);$('[type=password]').value=''
 $('.sm-check').textContent=op==='remember'?'密钥已保存，后续留空即可':'已忘记密钥'
 }catch(err){$('.sm-check').textContent=err.message}return
 }
 if(busy){status(checking?'查询中，可点击停止查询。':'正在处理请求，请等当前操作结束。');return}
 if(op==='import')return $('.sm-file').click()
 if(op==='load'){
 busy=true
 const note=$('.sm-check')
 try{
 const api=client()
 if(!approve(api)){note.textContent='已取消';return}
 note.textContent='正在读取视频模型目录…'
 const ids=await loadModels(api)
 if(api.base!==client().base)return
 resetModels()
 if(!ids.length){note.textContent='目录未匹配已适配的型号。当前显示内置备选，未验证权限。';return}
 for(const opt of [...selectModel.options])if(!ids.includes(opt.value))opt.remove()
 selectModel.value=ids.includes(cfg.model)?cfg.model:ids[0]
 cfg.model=selectModel.value;showDuration()
 w.localStorage.setItem(id,JSON.stringify(cfg))
 note.textContent='目录匹配 '+ids.length+' 款，已更新下拉列表。生成权限仍需平台开通。'
 }catch(err){note.textContent='加载失败，列表未更新。'+err.message}finally{busy=false}return}
 if(op==='test'){busy=true;const note=$('.sm-check');note.textContent='正在查询百炼模型目录…'
 try{const api=client();if(!approve(api)){note.textContent='已取消';return}
 const result=await api.call('/models?page_no=1&page_size=20')
 if(!Array.isArray(result.models))throw Error('返回内容不是百炼模型目录。')
 note.textContent='模型目录已连通。请点击加载模型。未提交视频任务，生成权限和视频下载未验证。'
 }catch(err){note.textContent=err.message}finally{busy=false}return}
 const i=target();if(!i||!dbReady)return status('请先打开有对应楼层的聊天并等待缓存就绪')
 const k=key(i),old=clips.get(k),who=cfg.who
 busy=true
 try{
 if(['save','del','preview','use'].includes(op))return await galleryAction(op,k,who)
 {
 const api=client()
 const pending=id+'.pending.'+who,job=readJob(pending)
 let b
 if(op==='resume'){
 const prev=job||readJob(pending+'.last')
 if(!api||!prev)throw Error('没有可查询的记录，请确认当前对象和浏览器')
 if(!approve(api))return
 if((prev.k!==k||prev.base!==api.base||old)&&!w.confirm('头像或地址有变化，或已有缓存。使用当前接口查询 '+prev.task+' 并将成功结果应用到当前头像？'))return
 b=await poll(api,prev.task,pending)
 }else{
 if((job||readJob(pending+'.last'))&&!w.confirm('旧任务可能已计费。继续会另建付费任务，不会取消旧任务。确认新建？'))return
 const duration=api.model==='wan2.2-i2v-flash'?5:Number(cfg.seconds)
 if(duration!==5){
 const state=await bridge({op:'state',base:api.base})
 if(!state.variableDuration)throw Error('当前酒馆后端仍固定 5 秒，请更新服务端并重启。未提交生成。')
 }
 const price=duration+' 秒，预计 '+(duration*(api.model==='wan2.2-i2v-flash'?0.10:0.15)).toFixed(2)+' 元，以百炼账单为准'
 if(!ready||subject!==k)throw Error('头像变化，请重新核对预览')
 const imageData=preview.toDataURL('image/jpeg',.92)
 if(imageData.length>2500000)throw Error('图片太大，请缩小裁剪范围')
 if(!w.confirm('发送预览中的 '+preview.width+' × '+preview.height+' 图片和提示词至 '+api.base+'，'+price+'。'+(old?'成功后保留旧视频。':'')+'继续吗？'))return
 status('生成中，请保持页面打开，勿重复提交…')
 const parameters={resolution:api.model==='wan2.2-i2v-flash'?'480P':'720P',duration}
 if(api.model==='wan2.6-i2v-flash')parameters.audio=false
 const out=await api.call('/services/aigc/video-generation/video-synthesis',{model:api.model,input:{img_url:imageData,prompt:$('textarea').value},parameters})
 const task=out.task_id
 if(!task)throw Error('未收到任务号，请先核对账单')
 if(job)w.localStorage.setItem(pending+'.last',JSON.stringify(job))
 w.localStorage.setItem(pending,JSON.stringify({k,base:api.base,task}))
 showJob();b=await poll(api,task,pending)
 }
 await store(k,b);{if(!job&&op==='resume')w.localStorage.removeItem(pending+'.last');else w.localStorage.removeItem(pending)}if(stopped)return
 clips.set(k,w.URL.createObjectURL(b));cfg[who]='ai';$('[name='+who+']').value='ai';w.localStorage.setItem(id,JSON.stringify(cfg));status('已保存，已切换为 AI 动态')
 }
 refresh();listCache(target()?key(target()):'',true);if(old)release(old)
 }catch(err){status(err.message)}finally{busy=false;showJob()}
}
const stop=()=>{stopped=true;hideSample();checking?.abort();clearTimeout(timer);observer.disconnect();io.disconnect();tracked.forEach(clear);clips.forEach(release);d.removeEventListener('load',onImage,true);db?.close();root.remove();for(const k of ['t','s','r','y'])d.documentElement.style.removeProperty('--sm-'+k);if(w[id]===stop)delete w[id]}
w[id]=stop;window.addEventListener('pagehide',e=>{if(!e.persisted)stop()},{once:true})
})()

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
#chat .avatar.sm-holder{overflow:hidden}
#chat .avatar video.sm-film{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;pointer-events:none;border-radius:inherit}
</style><div class="inline-drawer"><div class="inline-drawer-toggle inline-drawer-header"><b>灵动头像 · 2.0</b><div class="inline-drawer-icon fa-solid fa-circle-chevron-down down"></div></div>
<div class="inline-drawer-content" style="display:none"><div class="sm-body">
<label>启用灵动头像<input type="checkbox" name="on"></label>
<label>角色 Char<select name="char">${options}</select></label>
<label>自己 User<select name="user">${options}</select></label>
<label>动作<select name="motion"><option value="mix">呼吸与轻摆</option><option value="breath">呼吸</option><option value="float">浮动</option><option value="tilt">轻摆</option></select></label>
<label>幅度 <output></output><input name="amp" type="range" min="1" max="8"></label>
<label>周期 <output></output><input name="period" type="range" min="2" max="10"></label>
<small>设置自动保存。本地动态只移动整张头像，不上传图片。关闭总开关即可恢复原图。</small>
<details><summary>AI 动态与本机缓存</summary>
<small>选取当前聊天中最后一条对应消息的头像。群聊请核对下方预览。仅点生成并确认后才上传这一张图。</small>
<label>对象<select name="who"><option value="char">角色</option><option value="user">自己</option></select></label>
<label><img class="sm-preview" width="56" height="56" style="border-radius:12px;object-fit:cover"><small class="sm-state"></small></label>
<div class="sm-body">
<b>API 配置</b>
<label>连接方式<select name="route"><option value="direct">酒馆服务端 · 默认北京</option><option value="custom">酒馆服务端 · 工作空间</option></select></label>
<div class="sm-direct">
<small>百炼工作空间地址 · 可粘贴 DashScope 或 OpenAI 兼容地址</small>
<input class="text_pole" name="endpoint" type="url" spellcheck="false" autocomplete="off">
<button type="button" class="menu_button" data-act="load">加载模型</button><label>视频模型<select name="model"><option value="wan2.2-i2v-flash">万相 2.2 Flash · 480P</option><option value="wan2.6-i2v-flash">万相 2.6 Flash · 720P</option></select></label>
<small>百炼的 OpenAI 地址会转换为同域 DashScope 地址。模型目录不代表已开通权限。</small>
</div>
<input class="text_pole" type="password" autocomplete="off" placeholder="API Key">
<small>保存后由酒馆服务端按用户和地址保管。已保存时留空即可。</small>
<div><button type="button" class="menu_button" data-act="test">检测模型接口</button><button type="button" class="menu_button" data-act="remember">保存密钥</button><button type="button" class="menu_button" data-act="forget">忘记密钥</button></div>
<small class="sm-check"></small></div>
<small>动作提示词</small>
<textarea rows="3" class="text_pole" maxlength="600">固定镜头，保持原画风、五官和构图，自然眨眼一次，轻微呼吸，发丝微动，最后回到初始姿势，无运镜无字幕。</textarea>
<small>无声 5 秒。仅确认生成时提交付费任务。由酒馆服务端提交、查询和下载。</small>
<div><button type="button" class="menu_button" data-act="gen">生成新头像</button><button type="button" class="menu_button" data-act="resume">继续查询</button><button type="button" class="menu_button" data-act="save">导出视频</button><button type="button" class="menu_button" data-act="del">删除本地视频</button></div>
<div><button type="button" class="menu_button" data-act="purge">清除任务记录</button><button type="button" class="menu_button" data-act="pause">停止查询</button><button type="button" class="menu_button" data-act="import">导入 MP4</button>
<input type="file" accept="video/mp4,.mp4" class="sm-file" style="display:none">
<a class="sm-url" target="_blank" rel="noopener noreferrer" style="display:none;text-decoration:underline">打开本次成片（可另存）</a></div>
<small class="sm-job"></small><small role="status"></small></details></div></div></div>`
const toggle=$('.inline-drawer-toggle')
toggle.onclick=e=>{e.stopPropagation();const box=$('.inline-drawer-content'),show=box.style.display==='none';box.style.display=show?'block':'none';$('.inline-drawer-icon').style.transform=show?'rotate(180deg)':''}
const official='https://dashscope.aliyuncs.com/api/v1'
let cfg={route:'direct',endpoint:official,model:'wan2.2-i2v-flash',on:true,char:'local',user:'local',motion:'mix',amp:3,period:5,who:'char'}
try{Object.assign(cfg,JSON.parse(w.localStorage.getItem(id)))}catch{}
const status=t=>$('[role=status]').textContent=t
const key=i=>{let u=new URL(i.src,d.baseURI);u.searchParams.delete('t');return (i.closest('.mes').getAttribute('is_user')==='true'?'user':'char')+'|'+u.href}
const imgs=()=>[...d.querySelectorAll('#chat .mes[is_user]:not([is_system="true"]) .avatar img[src]')].filter(i=>i.getAttribute('src'))
const target=()=>imgs().reverse().find(i=>key(i).startsWith(cfg.who+'|'))
const clips=new Map,seen=new Set,active=new Map
let stopped=false,timer,busy=false,db
function clear(i){
 i.classList.remove('sm-local')
 const v=active.get(i)
 if(v){v.remove();active.delete(i);const p=i.parentElement;if(p){p.classList.remove('sm-holder');if(p.dataset.smPosition){p.style.removeProperty('position');delete p.dataset.smPosition}}}
}
function paint(i){
 const k=key(i),mode=cfg.on&&cfg[k.split('|')[0]],url=mode==='ai'&&clips.get(k)
 if(!seen.has(i)||!mode||mode==='off'){clear(i);return}
 if(url&&active.get(i)?.src===url)return
 clear(i)
 if(!url){i.classList.add('sm-local');return}
 const p=i.parentElement,v=d.createElement('video')
 if(w.getComputedStyle(p).position==='static'){p.style.position='relative';p.dataset.smPosition='1'}
 p.classList.add('sm-holder');v.className='sm-film';v.loop=v.muted=v.playsInline=true;v.src=url
 v.style.borderRadius=w.getComputedStyle(i).borderRadius
 active.set(i,v);p.append(v);v.play().catch(()=>{if(active.get(i)===v){clear(i);i.classList.add('sm-local');status('播放失败，已回退本地动态')}})
}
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
 pr.hidden=!i;if(i&&pr.src!==i.src)pr.src=i.src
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
function update(){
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
update()
const open=w.indexedDB.open(id,1)
open.onupgradeneeded=()=>open.result.createObjectStore('clips')
open.onsuccess=()=>{db=open.result;if(stopped)return db.close();const req=db.transaction('clips').objectStore('clips').openCursor();req.onsuccess=()=>{if(stopped)return;const c=req.result;if(c){clips.set(c.key,w.URL.createObjectURL(c.value));c.continue()}else refresh()}}
open.onerror=()=>status('本机缓存不可用')
function store(k,b){return new Promise((yes,no)=>{const tx=db.transaction('clips','readwrite'),s=tx.objectStore('clips');if(b)s.put(b,k);else s.delete(k);tx.oncomplete=yes;tx.onabort=()=>no(Error('缓存写入失败'))})}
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
 if(!i||!db)return status('请先打开聊天并等待本机缓存就绪')
 const k=key(i),old=clips.get(k),p=id+'.pending.'+who
 busy=true
 try{
 if(await b.slice(4,8).text()!=='ftyp')throw Error('请选择 MP4 文件')
 if(!w.confirm('把视频应用到当前预览头像？如有旧缓存将覆盖。'))return
 await store(k,b);clips.set(k,w.URL.createObjectURL(b));cfg[who]='ai';$('[name='+who+']').value='ai';w.localStorage.setItem(id,JSON.stringify(cfg))
 const job=JSON.parse(w.localStorage.getItem(p)||'null')
 if(job?.k===k&&w.confirm('是否同时解除这张头像的待查任务锁定？不会取消云端任务。'))unlock(p,job)
 refresh();if(old)w.URL.revokeObjectURL(old);status('已导入，可直接导出')
 }catch(err){status(err.message)}finally{busy=false;showJob()}
}
function unlock(p,j){w.localStorage.setItem(p+'.last',JSON.stringify(j));w.localStorage.removeItem(p)}
root.onclick=async e=>{
 const op=e.target.dataset.act;if(!op)return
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
 cfg.model=selectModel.value
 w.localStorage.setItem(id,JSON.stringify(cfg))
 note.textContent='目录匹配 '+ids.length+' 款，已更新下拉列表。生成权限仍需平台开通。'
 }catch(err){note.textContent='加载失败，列表未更新。'+err.message}finally{busy=false}return}
 if(op==='test'){busy=true;const note=$('.sm-check');note.textContent='正在查询百炼模型目录…'
 try{const api=client();if(!approve(api)){note.textContent='已取消';return}
 const result=await api.call('/models?page_no=1&page_size=20')
 if(!Array.isArray(result.models))throw Error('返回内容不是百炼模型目录。')
 note.textContent='模型目录已连通。请点击加载模型。未提交视频任务，生成权限和视频下载未验证。'
 }catch(err){note.textContent=err.message}finally{busy=false}return}
 const i=target();if(!i||!db)return status('请先打开有对应楼层的聊天并等待缓存就绪')
 const k=key(i),old=clips.get(k),who=cfg.who
 if(!old&&['save','del'].includes(op))return status('尚无本机视频，请先点继续查询取回成片，或导入 MP4。')
 if(op==='save'){const a=d.createElement('a');a.href=old;a.download=who+'.mp4';a.click();return}
 busy=true
 try{
 if(op==='del'){if(!w.confirm('删除这个头像的本机视频？'))return;await store(k);clips.delete(k);status('已删除')}
 else{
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
 const price=api.base===official?((api.model==='wan2.2-i2v-flash')?'约 0.50 元':'约 0.75 元'):'按服务商价格计费'
 if(!w.confirm('将头像和提示词发送到 '+api.base+'，'+price+'。'+(old?'成功后覆盖旧视频。':'')+'继续吗？'))return
 const c=d.createElement('canvas');c.width=c.height=640
 const size=Math.min(i.naturalWidth,i.naturalHeight);if(!size)throw Error('头像尚未加载')
 c.getContext('2d').drawImage(i,(i.naturalWidth-size)/2,(i.naturalHeight-size)/2,size,size,0,0,640,640)
 status('生成中，请保持页面打开，勿重复提交…')
 const parameters={resolution:api.model==='wan2.2-i2v-flash'?'480P':'720P',duration:5}
 if(api.model==='wan2.6-i2v-flash')parameters.audio=false
 const out=await api.call('/services/aigc/video-generation/video-synthesis',{model:api.model,input:{img_url:c.toDataURL('image/jpeg',.94),prompt:$('textarea').value},parameters})
 const task=out.task_id
 if(!task)throw Error('未收到任务号，请先核对账单')
 if(job)w.localStorage.setItem(pending+'.last',JSON.stringify(job))
 w.localStorage.setItem(pending,JSON.stringify({k,base:api.base,task}))
 showJob();b=await poll(api,task,pending)
 }
 await store(k,b);{if(!job&&op==='resume')w.localStorage.removeItem(pending+'.last');else w.localStorage.removeItem(pending)}if(stopped)return
 clips.set(k,w.URL.createObjectURL(b));cfg[who]='ai';$('[name='+who+']').value='ai';w.localStorage.setItem(id,JSON.stringify(cfg));status('已保存，已切换为 AI 动态')
 }
 refresh();if(old)w.URL.revokeObjectURL(old)
 }catch(err){status(err.message)}finally{busy=false;showJob()}
}
const stop=()=>{stopped=true;checking?.abort();clearTimeout(timer);observer.disconnect();io.disconnect();tracked.forEach(clear);clips.forEach(u=>w.URL.revokeObjectURL(u));db?.close();root.remove();for(const k of ['t','s','r','y'])d.documentElement.style.removeProperty('--sm-'+k);if(w[id]===stop)delete w[id]}
w[id]=stop;window.addEventListener('pagehide',e=>{if(!e.persisted)stop()},{once:true})
})()

import { readFile,writeFile,mkdir,rm } from 'node:fs/promises';
import { join } from 'node:path';
import { homedir } from 'node:os';
import { createHash } from 'node:crypto';
export const info={id:'saku-avatar',name:'灵动头像',description:'Bailian video tasks for SillyTavern'};
export async function exit(){}
const hash=s=>createHash('sha256').update(s).digest('hex');
const okBase=/^https:\/\/(?:dashscope|ws-[a-z0-9-]+\.cn-beijing\.maas)\.aliyuncs\.com\/api\/v1$/;
const submit='/services/aigc/video-generation/video-synthesis';
const task=/^\/tasks\/[a-zA-Z0-9_-]{1,128}$/;
const list=/^\/models\?(?:name=wan&page_size=20&page_no=\d{1,2}|page_no=1&page_size=20)$/;
export async function init(router){
 router.post('/call',async(req,res)=>{
  res.set('Cache-Control','no-store');
  const fail=(message,status=400)=>res.status(status).json({message});
  try{
   const user=req.user?.profile?.handle;
   if(!user)return fail('需要酒馆登录会话',401);
   const {base,op,path,payload,token}=req.body||{};
   if(typeof base!=='string'||!okBase.test(base))return fail('仅接受北京百炼 DashScope 地址');
   const dir=join(homedir(),'.saku-avatar'),file=join(dir,hash(JSON.stringify([process.cwd(),user,base])));
   if(op==='forget'){await rm(file,{force:true});return res.json({saved:false})}
   const saved=await readFile(file,'utf8').catch(e=>{if(e.code==='ENOENT')return '';throw e});
   if(op==='state')return res.json({saved:Boolean(saved),variableDuration:true});
   const key=token||saved;
   if(typeof key!=='string'||!/^sk-[a-zA-Z0-9._-]{6,256}$/.test(key))return fail('请填写有效的百炼密钥或先保存密钥');
   if(op==='remember'){
    if(!token)return fail('请先填写密钥');
    await mkdir(dir,{recursive:true,mode:0o700});
    await writeFile(file,key,{mode:0o600});
    return res.json({saved:true});
   }
   if(typeof path!=='string'||!(task.test(path)||list.test(path)||path===submit))return fail('不支持的请求');
   if(op!=='call'&&!(op==='download'&&task.test(path)))return fail('请求类型错误');
   const headers={Authorization:'Bearer '+key};
   let body;
   if(path===submit){
    const {model,input}=payload||{},pic=input?.img_url,prompt=input?.prompt;
    if(!['wan2.2-i2v-flash','wan2.6-i2v-flash'].includes(model)||typeof pic!=='string'||pic.length>2500000||!/^data:image\/jpeg;base64,[a-zA-Z0-9+/=]+$/.test(pic)||typeof prompt!=='string'||prompt.length>600)return fail('模型、图片或提示词不符合要求');
    const duration=payload?.parameters?.duration??5;
    if(!Number.isInteger(duration)||duration<2||duration>15||(model==='wan2.2-i2v-flash'&&duration!==5))return fail('时长不符合模型要求');
    headers['Content-Type']='application/json';headers['X-DashScope-Async']='enable';
    body=JSON.stringify({model,input:{img_url:pic,prompt},parameters:model==='wan2.2-i2v-flash'?{duration:5,resolution:'480P'}:{duration,resolution:'720P',audio:false}});
   }
   const r=await fetch(base+path,{method:body?'POST':'GET',headers,body,redirect:'error',signal:AbortSignal.timeout(55000)});
   const data=await r.json().catch(()=>null);
   if(!r.ok||!data?.output)return fail([data?.code,data?.message||'百炼未返回任务结果',data?.request_id].filter(Boolean).join(' ').replaceAll(key,'***').slice(0,360),r.ok?502:r.status);
   if(op==='call')return res.json({output:data.output,request_id:data.request_id});
   const out=data.output;
   if(out.task_status!=='SUCCEEDED'||!out.video_url)return fail('没有已完成的视频');
   const url=new URL(out.video_url);
   if(url.protocol!=='https:'||url.port||url.username||url.password||!url.hostname.endsWith('.aliyuncs.com'))return fail('请通过成片链接手动下载');
   const v=await fetch(url,{redirect:'error',signal:AbortSignal.timeout(90000)});
   if(!v.ok)return fail('成片下载失败',502);
   let n=0;const parts=[];
   for await(const chunk of v.body){n+=chunk.length;if(n>64*1024*1024)return fail('视频超过 64 MB');parts.push(chunk)}
   const bytes=Buffer.concat(parts);
   if(bytes.toString('ascii',4,8)!=='ftyp')return fail('视频格式异常');
   res.type('video/mp4').send(bytes);
  }catch(e){return fail('服务端请求异常 '+(e.cause?.code||e.name),502)}
 });
}

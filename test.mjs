import assert from 'node:assert/strict';
import {mkdtemp,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {init} from './saku-avatar.mjs';
const dir=await mkdtemp(join(tmpdir(),'avatar-test-'));process.env.HOME=dir;
let handler;await init({post:(p,h)=>handler=h});
const base='https://ws-test.cn-beijing.maas.aliyuncs.com/api/v1',token='sk-mockonly';
const call=async(body,user='user')=>{
 let code=200,result;
 await handler({user:{profile:{handle:user}},body:{base,...body}},{set(){},status(c){code=c;return this},json(o){result=o},type(){return this},send(b){result=b}});
 return {code,result};
};
let expected=5,submits=0;
global.fetch=async(url,opt)=>{
 if(String(url).startsWith('https://video.oss-cn-beijing.aliyuncs.com/')){assert(!opt.headers);return new Response('1234ftypmock')}
 assert.equal(opt.headers.Authorization,'Bearer '+token);
 if(opt.method==='POST'){submits++;assert.equal(JSON.parse(opt.body).parameters.duration,expected);assert.equal(opt.headers['X-DashScope-Async'],'enable');return Response.json({output:{task_id:'old'}})}
 if(url.includes('/models?'))return Response.json({output:{models:[{model:'wan2.2-i2v-flash'}]}})
 return Response.json({output:{task_status:'SUCCEEDED',video_url:'https://video.oss-cn-beijing.aliyuncs.com/test'}})
};
try{
 assert.equal((await call({op:'remember',token})).result.saved,true);
 assert.equal((await call({op:'state'},'other')).result.saved,false);
 assert.equal((await call({op:'call',path:'/models?page_no=1&page_size=20'})).code,200);
 assert.equal((await call({op:'download',path:'/tasks/old'})).result.toString(),'1234ftypmock');
 assert.equal(submits,0);
 assert.equal((await call({op:'call',path:'/services/aigc/video-generation/video-synthesis',payload:{model:'wan2.2-i2v-flash',input:{img_url:'data:image/jpeg;base64,YQ==',prompt:'test'}}})).code,200);
 assert.equal(submits,1);
 const gen=(duration,model='wan2.6-i2v-flash')=>call({op:'call',path:'/services/aigc/video-generation/video-synthesis',payload:{model,parameters:{duration},input:{img_url:'data:image/jpeg;base64,YQ==',prompt:'test'}}});
 for(expected=2;expected<=15;expected++)assert.equal((await gen(expected)).code,200);
 for(const bad of [1,16,3.5,'9'])assert.equal((await gen(bad)).code,400);
 assert.equal((await gen(10,'wan2.2-i2v-flash')).code,400);
 assert.equal(submits,15);
 assert.equal((await call({op:'state',base:'https://example.net/api/v1'})).code,400);
 assert.equal((await call({op:'forget'})).result.saved,false);
 console.log('OK');
}finally{await rm(dir,{recursive:true,force:true})}

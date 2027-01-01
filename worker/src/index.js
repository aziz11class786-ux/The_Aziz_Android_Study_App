// Cloudflare Worker: secure ICGC Universe AI lecture endpoint.
// Configure OPENAI_API_KEY as a Worker secret and APP_ORIGIN as the exact deployed site origin.
const json=(data,status=200,origin='*')=>new Response(JSON.stringify(data),{status,headers:{'Content-Type':'application/json','Access-Control-Allow-Origin':origin,'Access-Control-Allow-Methods':'POST, OPTIONS','Access-Control-Allow-Headers':'Content-Type','Vary':'Origin'}});
export default {
 async fetch(request,env){
  const origin=request.headers.get('Origin')||'';
  const allowed=env.APP_ORIGIN||'';
  if(!allowed) return json({error:'Server setup is incomplete: APP_ORIGIN must be configured.'},503,'null');
  if(request.method==='OPTIONS') return new Response(null,{status:origin===allowed?204:403,headers:{'Access-Control-Allow-Origin':allowed,'Access-Control-Allow-Methods':'POST, OPTIONS','Access-Control-Allow-Headers':'Content-Type','Vary':'Origin'}});
  if(request.method!=='POST') return json({error:'Use POST /api/lesson.'},405,allowed||origin);
  if(origin!==allowed) return json({error:'This website is not allowed to use this service.'},403,allowed);
  if(!env.OPENAI_API_KEY) return json({error:'AI service is not configured yet.'},503,allowed);
  const length=Number(request.headers.get('Content-Length')||0);
  if(length>12000) return json({error:'Request is too large.'},413,allowed);
  if(!request.headers.get('Content-Type')?.toLowerCase().includes('application/json')) return json({error:'Send a JSON request.'},415,allowed);
  let body; try{body=await request.json()}catch{return json({error:'Invalid JSON request.'},400,allowed)}
  const classLevel=String(body.classLevel||''); const subject=String(body.subject||''); const topic=String(body.topic||'').trim();
  const language=String(body.language||'Simple English'); const goal=String(body.goal||'Beginner-friendly full lecture');
  if(!['11','12'].includes(classLevel)||!['Physics','Chemistry','Biology','English','Physical Education','Mathematics'].includes(subject)||!topic||topic.length>140) return json({error:'Choose a valid class, subject and topic (up to 140 characters).'},400,allowed);
  const instructions='You are a careful, encouraging international secondary-school teacher. Teach accurately at Class 11/12 level. Explain step by step in the requested language. Never claim a topic is in a specific board syllabus unless verified. If uncertain, say so. For science, define terms, explain concepts, include worked examples with units and common mistakes. For English, teach reading/writing/grammar/literature skills with original examples. For Physical Education, explain concepts, safe practice and when professional supervision is needed. Produce a clear lecture with: title, learning objectives, prerequisite knowledge, detailed lesson, examples/activity, key takeaways, 5-question self-test with answers at the end. Do not reproduce copyrighted textbook passages.';
  const input='Create a '+goal+' for Class '+classLevel+', subject '+subject+', topic "'+topic+'". Language: '+language+'. Keep it engaging, structured and useful for students worldwide. Mention that students should check their local syllabus.';
  try{
   const upstream=await fetch('https://api.openai.com/v1/responses',{method:'POST',headers:{'Authorization':'Bearer '+env.OPENAI_API_KEY,'Content-Type':'application/json'},body:JSON.stringify({model:env.OPENAI_MODEL||'gpt-6.3-astra',instructions,input,max_output_tokens:2200,store:false})});
   const result=await upstream.json();
   if(!upstream.ok) return json({error:result.error?.message||'AI provider request failed.'},502,allowed);
   const lesson=(result.output||[]).flatMap(x=>x.content||[]).filter(x=>x.type==='output_text').map(x=>x.text).join('\n').trim();
   if(!lesson) return json({error:'No lesson text was returned.'},502,allowed||origin);
   return json({lesson},200,allowed);
  }catch{return json({error:'Could not reach the AI service. Please try again.'},502,allowed||origin)}
 }
};
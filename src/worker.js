// Public, read-only content API. No cookies or authorization credentials.
const cors={'access-control-allow-origin':'*','access-control-allow-methods':'GET, OPTIONS','access-control-allow-headers':'Content-Type'};
const json=(body,status=200,extra={})=>new Response(JSON.stringify(body),{status,headers:{'content-type':'application/json; charset=utf-8','x-content-type-options':'nosniff','cache-control':'no-store',...cors,...extra}});
const select=`SELECT v.payload FROM lessons l JOIN lesson_versions v ON l.id=v.lesson_id AND l.active_version=v.version WHERE v.status='published'`;
export default {async fetch(req,env){
 const u=new URL(req.url);
 if(!u.pathname.startsWith('/api/'))return json({error:'Not found'},404);
 if(req.method==='OPTIONS')return new Response(null,{status:204,headers:{...cors,'access-control-max-age':'600'}});
 if(req.method!=='GET')return json({error:'Method not allowed'},405,{allow:'GET, OPTIONS'});
 try{
  if(u.pathname==='/api/v1/catalog'){const rows=await env.DB.prepare(select+' ORDER BY l.grade,l.subject,l.id').all();return json({lessons:rows.results.map(r=>JSON.parse(r.payload))},200,{'cache-control':'public,max-age=60'});}
  const m=u.pathname.match(/^\/api\/v1\/lessons\/([a-z0-9-]{1,100})$/);
  if(m){const row=await env.DB.prepare(select+' AND l.id=?').bind(m[1]).first();return row?json(JSON.parse(row.payload),200,{'cache-control':'public,max-age=60'}):json({error:'Chưa có học liệu'},404);}
  return json({error:'Not found'},404);
 }catch{return json({error:'Dịch vụ tạm thời không khả dụng'},503);}
}};

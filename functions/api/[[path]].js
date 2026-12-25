const b64=s=>Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));
const json=s=>JSON.parse(new TextDecoder().decode(b64(s)));
// Verifies the Cloudflare Access login, so the API stays closed if Access is missing
async function allowed(req,env){
  if(env.DEV==='1'&&['localhost','127.0.0.1'].includes(new URL(req.url).hostname))return true;
  try{const [h,p,s]=req.headers.get('Cf-Access-Jwt-Assertion').split('.');
    const {keys}=await (await fetch(env.TEAM_DOMAIN+'/cdn-cgi/access/certs')).json();
    const alg={name:'RSASSA-PKCS1-v1_5',hash:'SHA-256'};
    const key=await crypto.subtle.importKey('jwk',keys.find(k=>k.kid===json(h).kid),alg,false,['verify']);
    const c=json(p);
    return c.exp>Date.now()/1000&&[c.aud].flat().includes(env.AUD)&&await crypto.subtle.verify(alg,key,b64(s),new TextEncoder().encode(h+'.'+p));
  }catch{return false}
}
export async function onRequest({request:req,env}){
  if(!await allowed(req,env))return new Response('Not logged in',{status:403});
  const url=new URL(req.url),id=url.pathname.split('/')[3],db=env.DB,m=req.method;
  if(m==='GET'&&id){const p=await db.prepare('SELECT * FROM posts WHERE id=?').bind(id).first();return p?Response.json(p):new Response('Not found',{status:404})}
  if(m==='GET'){const q='%'+(url.searchParams.get('q')||'')+'%',cat=url.searchParams.get('cat')||'';
    const posts=await db.prepare("SELECT id,title,category,cover,created,substr(text,1,150) excerpt FROM posts WHERE (title LIKE ?1 OR text LIKE ?1) AND (?2='' OR category=?2) ORDER BY created DESC LIMIT 100").bind(q,cat).all();
    const c=await db.prepare('SELECT DISTINCT category FROM posts ORDER BY category').all();
    return Response.json({posts:posts.results,categories:c.results.map(r=>r.category)})}
  if(m==='DELETE'){await db.prepare('DELETE FROM posts WHERE id=?').bind(id).run();return Response.json({})}
  const b=await req.json(),v=[b.title,b.category,b.cover,b.body,b.text];
  if(m==='POST')await db.prepare('INSERT INTO posts(title,category,cover,body,text,created) VALUES(?,?,?,?,?,?)').bind(...v,Date.now()).run();
  else await db.prepare('UPDATE posts SET title=?,category=?,cover=?,body=?,text=? WHERE id=?').bind(...v,id).run();
  return Response.json({});
}

const http = require('http');
const fs = require('fs');
const path = require('path');
const port = process.env.PORT || 4173;
const publicDir = __dirname;
const mime = {'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.json':'application/json','.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.svg':'image/svg+xml'};
const dbFile=path.join(__dirname,'mock-db.json');
function loadDb(){try{return JSON.parse(fs.readFileSync(dbFile,'utf8'))}catch{return {users:[],complaints:[]}}}
function saveDb(db){fs.writeFileSync(dbFile,JSON.stringify(db,null,2))}
function send(res,status,type,body){res.writeHead(status,{'Content-Type':type});res.end(body)}
async function body(req){let data='';for await(const chunk of req)data+=chunk;return data?JSON.parse(data):{}}
function json(res,status,data){send(res,status,mime['.json'],JSON.stringify(data))}
const server=http.createServer(async (req,res)=>{
  const url=new URL(req.url,`http://${req.headers.host||'localhost'}`);
  if(req.method==='GET' && url.pathname==='/api/health') return json(res,200,{ok:true,service:'cyberassist-mock-backend',time:new Date().toISOString()});
  if(req.method==='GET' && url.pathname==='/api/demo') return json(res,200,loadDb());
  if(req.method==='POST' && url.pathname==='/api/auth/login'){
    const b=await body(req); const mobile=String(b.mobile||''); const otp=String(b.otp||'');
    if(!/^\d{10}$/.test(mobile)||otp!=='123456') return json(res,401,{ok:false,error:'Invalid demo credentials'});
    const db=loadDb(); let user=db.users.find(u=>u.mobile===mobile); if(!user){user={id:'user-'+Date.now(),mobile,name:'',fatherName:'',email:'',address:'',aadhaarImported:false};db.users.push(user);saveDb(db)}
    return json(res,200,{ok:true,user});
  }
  if(req.method==='POST' && url.pathname==='/api/users/profile'){
    const b=await body(req); const db=loadDb(); let user=db.users.find(u=>u.mobile===b.mobile); if(!user){user={id:'user-'+Date.now(),mobile:b.mobile};db.users.push(user)} Object.assign(user,b); saveDb(db); return json(res,200,{ok:true,user});
  }
  if(req.method==='POST' && url.pathname==='/api/complaints'){
    const b=await body(req); const db=loadDb(); let complaint=db.complaints.find(x=>x.id===b.id); if(!complaint){complaint={...b,id:b.id||'complaint-'+Date.now(),createdAt:new Date().toISOString(),status:'Draft',ack:''}; db.complaints.push(complaint)} else {Object.assign(complaint,b)} saveDb(db); return json(res,200,{ok:true,complaint});
  }
  if(req.method==='POST' && url.pathname==='/api/complaints/submit'){
    const b=await body(req); const db=loadDb(); let c=db.complaints.find(x=>x.id===b.id); if(!c){c={...b,id:'complaint-'+Date.now()};db.complaints.push(c)} c.status='Acknowledged';c.ack=b.ack||`NCRP-DEMO-${Math.floor(10000000+Math.random()*89999999)}`;c.submittedAt=new Date().toISOString();saveDb(db);return json(res,200,{ok:true,complaint:c});
  }
  if(req.method==='GET' && url.pathname==='/api/complaints') return json(res,200,loadDb().complaints);
  let file=decodeURIComponent(url.pathname); if(file==='/'||file==='') file='/index.html'; const fp=path.join(publicDir,file); if(fp.startsWith(publicDir)&&fs.existsSync(fp)&&fs.statSync(fp).isFile()){return send(res,200,mime[path.extname(fp)]||'application/octet-stream',fs.readFileSync(fp))}
  send(res,404,'text/plain; charset=utf-8','Not found');
});
server.listen(port,()=>console.log(`CyberAssist demo running at http://localhost:${port}`));

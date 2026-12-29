// node probe.js id ph0 ph1 n : per phase, the planted weight of each hand and the forearm world direction (chrome woman)
const {chromium}=require('playwright');
(async()=>{const [id,a,b2,n]=process.argv.slice(2);const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const p=await b.newPage();
await p.route('http://app.test/',r=>r.fulfill({path:process.env.APPF||'/home/user/fitness-app/standalone/index.html'}));
await p.route('https://cdn.jsdelivr.net/**',r=>r.fulfill({path:__dirname+'/vendor/package/build/three.min.js',contentType:'application/javascript'}));
await p.addInitScript(()=>{localStorage.setItem('liftbook-figure',JSON.stringify('chromeF'));localStorage.setItem('liftbook-figure-v','3')});
await p.goto('http://app.test/');await p.waitForTimeout(300);
const out=await p.evaluate(async([id,a,b2,n])=>{glInit();glStyle();await proLoad();const c=document.createElement('canvas');c.width=300;c.height=300;document.body.appendChild(c);const r=[];
 for(let i=0;i<=n;i++){const ph=a+(b2-a)*i/n;glDraw(c,id,ph,-40,[]);const q={};for(const s of['Left','Right']){const bn=PRO.bones.find(x=>x.name.endsWith(s+'ForeArm')),h=PRO.bones.find(x=>x.name.endsWith(s+'Hand'));const w=new THREE.Quaternion();bn.getWorldQuaternion(w);const hp=h.getWorldPosition(new THREE.Vector3());q[s]=[+(PRO.planted?.[s]??-1).toFixed(2),[w.x,w.y,w.z,w.w].map(v=>+v.toFixed(2)),[hp.x,hp.y,hp.z].map(v=>+v.toFixed(1))];}r.push([+ph.toFixed(4),q]);}
 return r;},[id,+a,+b2,+n]);
for(const [ph,q] of out)console.log(ph,JSON.stringify(q));await b.close();})();

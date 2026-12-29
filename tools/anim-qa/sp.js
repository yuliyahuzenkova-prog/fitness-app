// node sp.js '<pose expr>' ... : prints the sketch points (wrist, shoulder, hip, knee, ankle, toe) of each pose, no rendering
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage();
await p.route('http://app.test/',r=>r.fulfill({path:'/home/user/fitness-app/standalone/index.html'}));
await p.route('https://cdn.jsdelivr.net/**',r=>r.fulfill({path:__dirname+'/vendor/package/build/three.min.js',contentType:'application/javascript'}));
await p.goto('http://app.test/');await p.waitForTimeout(300);
for(const e of process.argv.slice(2)){const o=await p.evaluate((e)=>{const P=sidePoints(eval('('+e+')'));const r={};for(const k of Object.keys(P)){const v=P[k];if(Array.isArray(v)&&typeof v[0]==='number')r[k]=v.map(x=>Math.round(x*10)/10);}return r;},e);console.log(e.slice(0,60),JSON.stringify(o));}
await b.close();})();

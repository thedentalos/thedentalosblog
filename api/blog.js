const {read,seed}=require('../archive')
const e=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const home='https://thedentalos.com'
function offer(p){
 const topic=p.category.toLowerCase()
 const focus=/review|seo|visibility/.test(topic)?'local search visibility':/booking|reminder|communication|loyalty/.test(topic)?'WhatsApp booking and follow-up':/social|marketing/.test(topic)?'patient acquisition':'clinic growth'
 return '<aside><small>DentalOS for clinics in Pakistan</small><h2>Need help with '+focus+'?</h2><p>See how DentalOS helps clinics attract patients and follow up on enquiries. <a href="'+home+'/results">Read clinic case studies</a>.</p><a class="button" href="'+home+'/services">Explore DentalOS services →</a> <a href="'+home+'/pricing">Compare plans</a></aside>'
}
const tag=p=>'<small>'+e(p.category)+(p.id?' &nbsp; / &nbsp; '+p.id.slice(0,10):'')+'</small>'
module.exports=async(req,res)=>{
 const posts=[...(await read()).posts,...seed],{slug}=req.query,p=posts.find(a=>a.slug===slug)
 if(slug&&!p)return res.status(404).send('Article not found')
 const [lead,...rest]=posts
 const card=(a,i)=>`<a class="card" href="/articles/${a.slug}"><div class="art a${i%3}"><div class="sheet">${['<b>✓</b><i></i><i></i><i></i>','<b>⌖</b><i></i><i></i>','<b>↗</b><i></i><i></i>'][i%3]}</div></div><section>${tag(a)}<h2>${e(a.title)}</h2><p>${e(a.intro)}</p><strong>Read article &nbsp; →</strong></section></a>`
 res.setHeader('Content-Type','text/html; charset=utf-8')
 res.send(`<!doctype html><html lang=en-PK><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"><title>${e(p?.title||'Dental Growth Journal')} | DentalOS</title><meta name=description content="${e(p?.intro.slice(0,160).replace(/\s+\S*$/, "")||'Practical marketing and revenue guides for dental clinics in Pakistan.')}"><link rel=icon href=/logo.svg><link rel=stylesheet href=/style.css>
 <header><nav><a class=logo href="${home}"><img width=36 src=/logo.svg>Dental<span>OS</span></a><a href="/">Journal</a><a href="${home}/services">Services</a><a href="${home}/results">Case studies</a><a class=button href="https://wa.me/923320942094?text=I%20would%20like%20a%20free%20clinic%20audit">Free clinic audit ↗</a></nav></header>
 <main>${p?`<article><a href="/">← All articles</a><br><br>${tag(p)}<h1>${e(p.title)}</h1><p>${e(p.intro)}</p>${p.body.map((s,i)=>i%2?'<p>'+e(s)+'</p>':'<h2>'+e(s)+'</h2>').join('')}${p.pmid?'<a href="https://pubmed.ncbi.nlm.nih.gov/'+p.pmid+'/">Research source · PubMed ↗</a>':''}${offer(p)}</article>`:`
 <h1>Dental Growth <span>Journal</span></h1><p>Marketing, patient bookings and revenue tips for dental clinics in Pakistan.</p>
 <div class=hero>${card(lead,0)}</div><h2>More articles</h2><div class=grid>${rest.map((a,i)=>card(a,i+1)).join('')}</div>`}</main><footer><a href="${home}">© DentalOS · Islamabad, Pakistan ↗</a></footer></html>`)
}

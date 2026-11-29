const sectors = [
["NGO & Social Development","Project Manager, Program Coordinator, Social Worker, Field Officer, Fundraising, CSR, Documentation"],
["Skill Development & Training","Centre Head, Training Manager, ToT Trainer, Domain Trainer, Mobilizer, Placement Officer, MIS, Assessor"],
["IT & Software","Software Developer, Web Developer, Data Analyst, AI/ML, Cybersecurity, Cloud, IT Support"],
["BPO & Customer Support","Telecaller, Voice, Non-Voice, Chat Support, Team Leader, Quality Analyst, KPO"],
["HR & Recruitment","HR Executive, Recruiter, Talent Acquisition, Payroll, HR Operations, Compliance"],
["Education & EdTech","Teacher, Lecturer, Academic Coordinator, Counsellor, Content Developer, Tutor"],
["Healthcare & Medical","Doctor, Nurse, Lab Technician, Pharmacist, Physiotherapist, Hospital Administrator"],
["Construction & Infrastructure","Civil Engineer, Site Supervisor, Mason, Carpenter, Electrician, Plumber, Painter"],
["Finance, Accounts & Banking","Accountant, Auditor, GST, Finance Manager, Banking, Loan Officer, Analyst"],
["Sales & Marketing","Sales Executive, Business Development, Digital Marketing, SEO, Brand Manager"],
["Government & PSU","UPSC, SSC, Railways, Banking, Defence, State Government, PSU"],
["Manufacturing & Industrial","Production, CNC Operator, Machine Operator, Quality, Maintenance"],
["Automotive & EV","EV Technician, CNG Technician, Mechanic, Service Advisor, Battery Technician"],
["Logistics & Supply Chain","Warehouse, Delivery, Fleet, Inventory, Dispatch, Transport"],
["Hospitality & Tourism","Hotel Manager, Chef, Front Office, Housekeeping, Travel Consultant"],
["Agriculture & Rural Development","Agriculture Officer, Farm Manager, Agronomist, Dairy, Field Coordinator"],
["Legal & Compliance","Legal Executive, Advocate, Company Secretary, Labour Law, POSH"],
["Telecom & Networking","Network Engineer, Fiber Technician, RF Engineer, NOC, Telecom"],
["Media & Creative","Graphic Designer, Video Editor, Content Writer, Journalist, Animator"],
["Security & Facility Management","Security Guard, Facility Manager, Fire Safety, Maintenance"],
["Research & Development","Research Analyst, Scientist, Lab Assistant, Field Researcher"],
["Consulting & Business Services","Business Consultant, Project Consultant, Business Analyst, Operations"],
["CSR & Sustainability","CSR Manager, ESG Analyst, Social Impact, Sustainability Officer"],
["Disability Inclusion & Rehabilitation","Special Educator, Rehabilitation Officer, Sign Language, Accessibility"],
["Environment & Renewable Energy","Environmental Engineer, Solar Technician, Waste Management, ESG"],
["Insurance & Financial Services","Insurance Advisor, Claims, Underwriter, Risk Analyst, Financial Planner"]
];
function sectorCard(s,i){return `<article class="sector-card"><span class="sector-number">${String(i+1).padStart(2,"0")}</span><h3>${s[0]}</h3><p>${s[1]}</p><a href="candidate.html">Explore opportunities <b>→</b></a></article>`}
const grid=document.getElementById("sectorGrid"); if(grid) grid.innerHTML=sectors.slice(0,8).map(sectorCard).join("");
const all=document.getElementById("allSectors"); if(all) all.innerHTML=sectors.map(sectorCard).join("");
const countries=[
["🇦🇪","United Arab Emirates","AE","AED"],["🇸🇦","Saudi Arabia","SA","SAR"],["🇶🇦","Qatar","QA","QAR"],["🇰🇼","Kuwait","KW","KWD"],["🇴🇲","Oman","OM","OMR"],["🇧🇭","Bahrain","BH","BHD"],
["🇸🇬","Singapore","SG","SGD"],["🇲🇾","Malaysia","MY","MYR"],["🇯🇵","Japan","JP","JPY"],["🇰🇷","South Korea","KR","KRW"],["🇲🇻","Maldives","MV","MVR"],["🇭🇰","Hong Kong","HK","HKD"],
["🇩🇪","Germany","DE","EUR"],["🇵🇱","Poland","PL","PLN"],["🇷🇴","Romania","RO","RON"],["🇭🇷","Croatia","HR","EUR"],["🇮🇹","Italy","IT","EUR"],["🇫🇷","France","FR","EUR"],["🇳🇱","Netherlands","NL","EUR"],["🇵🇹","Portugal","PT","EUR"],["🇮🇪","Ireland","IE","EUR"],["🇬🇧","United Kingdom","GB","GBP"],["🇳🇴","Norway","NO","NOK"],["🇸🇪","Sweden","SE","SEK"],["🇨🇭","Switzerland","CH","CHF"],
["🇦🇺","Australia","AU","AUD"],["🇳🇿","New Zealand","NZ","NZD"],["🇨🇦","Canada","CA","CAD"],["🇺🇸","United States","US","USD"],["🇿🇦","South Africa","ZA","ZAR"]
];
const countryGrid=document.getElementById("countryGrid");
if(countryGrid){
 countryGrid.innerHTML=countries.map((c,i)=>`<article class="country-card"><div class="country-head"><span class="flag">${c[0]}</span><div><h3>${c[1]}</h3><small>${c[3]} · ${c[2]}</small></div></div><div class="rate" id="rate-${i}">Loading INR rate…</div><small class="rate-time" id="time-${i}">Indicative exchange rate</small><div class="role-chips"><span>Drivers</span><span>Construction</span><span>Technicians</span><span>Hospitality</span><span>Healthcare</span></div><a class="text-link" href="candidate.html">View job categories →</a></article>`).join("");
 countries.forEach(async(c,i)=>{
   const el=document.getElementById(`rate-${i}`), tm=document.getElementById(`time-${i}`);
   try{
     const r=await fetch(`https://api.frankfurter.dev/v1/latest?base=${c[3]}&symbols=INR`);
     if(!r.ok) throw new Error("rate unavailable");
     const d=await r.json(); const v=d.rates.INR;
     el.textContent=`1 ${c[3]} ≈ ₹${Number(v).toLocaleString("en-IN",{maximumFractionDigits:2})}`;
     tm.textContent=`Rate date: ${d.date} · Indicative`;
   }catch(e){el.textContent="INR rate temporarily unavailable";tm.textContent="Please check again later";}
 });
}
const form=document.getElementById("jobSearch"); if(form) form.addEventListener("submit",e=>{e.preventDefault();const q=document.getElementById("keyword").value.trim();const a=document.getElementById("jobArea").value;location.href=q||a?`sectors.html?search=${encodeURIComponent(q)}&area=${encodeURIComponent(a)}`:"sectors.html";});
const y=document.getElementById("year"); if(y)y.textContent=new Date().getFullYear();
const mt=document.getElementById("menuToggle");if(mt)mt.addEventListener("click",()=>document.getElementById("mainNav").classList.toggle("open"));

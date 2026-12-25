const search=document.querySelector("#search");const rows=[...document.querySelectorAll("#plan-table tbody tr")];const empty=document.querySelector("#empty");search.addEventListener("input",()=>{const q=search.value.trim().toLowerCase();let visible=0;rows.forEach(row=>{const match=(row.dataset.search||row.textContent).toLowerCase().includes(q);row.hidden=!match;if(match)visible++;});empty.hidden=visible!==0;});document.querySelector("#year").textContent=new Date().getFullYear();

const plans=[
{name:"YS-AUBA Multi-Sport Watch",amount:560,rate:3.04,cycle:12,bonus:20,commission:39,points:0,totalReturn:784,currency:"USDT"},
{name:"YS - Gloves",amount:100,rate:1.05,cycle:5,bonus:10,commission:7,points:1},
{name:"YS - Glasses",amount:320,rate:1.09,cycle:10,bonus:35,commission:22.4,points:1},
{name:"YS - Helmet",amount:700,rate:.94,cycle:15,bonus:60,commission:49,points:3},
{name:"YS - Bike Computer",amount:900,rate:.89,cycle:20,bonus:100,commission:63,points:3},
{name:"YS - Heart Rate Strap",amount:1550,rate:1.17,cycle:32,bonus:130,commission:108.5,points:4},
{name:"YS - Action Camera",amount:2200,rate:1.13,cycle:45,bonus:210,commission:154,points:6},
{name:"YS - Shared Power Bank",amount:4000,rate:1.29,cycle:60,bonus:350,commission:280,points:10},
{name:"YS - Shared Wheelchair",amount:7500,rate:1.20,cycle:80,bonus:700,commission:525,points:15},
{name:"YS - Shared Massage Chair",amount:12000,rate:1.33,cycle:100,bonus:1150,commission:840,points:30},
{name:"YS - Shared EV Charging Pile",amount:16400,rate:1.21,cycle:155,bonus:1480,commission:1148,points:35},
{name:"YS - Shared Car",amount:28700,rate:1.31,cycle:220,bonus:2600,commission:2009,points:50}
];
const productSelect=document.querySelector("#calc-product"),quantityInput=document.querySelector("#calc-quantity"),startInput=document.querySelector("#calc-start-date"),feeSelect=document.querySelector("#calc-fee");
const money=v=>new Intl.NumberFormat("en-US",{style:"currency",currency:"USD"}).format(v);
const dateFmt=new Intl.DateTimeFormat("en-GB",{weekday:"long",day:"2-digit",month:"long",year:"numeric"});
function dateInputValue(d){return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;}
function parseLocalDate(v){const [y,m,d]=v.split("-").map(Number);return new Date(y,m-1,d,12);}
startInput.value=dateInputValue(new Date());
function setText(id,value){document.querySelector("#"+id).textContent=value;}
function updateCalculator(){
 const plan=plans[Number(productSelect.value)]||plans[0],quantity=Math.max(1,Math.min(1000,Math.floor(Number(quantityInput.value)||1)));
 quantityInput.value=quantity;
 const start=parseLocalDate(startInput.value||dateInputValue(new Date())),end=new Date(start);end.setDate(end.getDate()+plan.cycle);
 const principal=plan.amount*quantity,bonus=plan.bonus*quantity,profit=(plan.totalReturn-plan.amount-plan.bonus)*quantity;
 const income=bonus+profit,gross=(plan.totalReturn|| (principal+income/quantity))*quantity,fee=feeSelect.value==="yes"?gross*.05:0,net=gross-fee;
 const today=parseLocalDate(dateInputValue(new Date()));
 const days=Math.round((Date.UTC(end.getFullYear(),end.getMonth(),end.getDate())-Date.UTC(today.getFullYear(),today.getMonth(),today.getDate()))/86400000);
 const status=days>0?`${days} calendar day(s) from today until the estimated end date.`:days===0?"The estimated end date is today.":`The estimated end date was ${Math.abs(days)} calendar day(s) ago.`;
 setText("calc-start-label",dateFmt.format(start));setText("calc-cycle",`${plan.cycle} calendar days`);setText("calc-end-label",dateFmt.format(end));setText("calc-weekday",new Intl.DateTimeFormat("en-US",{weekday:"long"}).format(end));setText("calc-status",status);renderProjectCalendar(start,end,plan.cycle);
 setText("result-product",plan.name);setText("result-quantity",String(quantity));setText("result-investment",`${plan.currency||"USD"} ${principal.toFixed(2)}`);setText("result-bonus",`${plan.currency||"USD"} ${bonus.toFixed(2)}`);setText("result-profit",`${plan.currency||"USD"} ${profit.toFixed(2)}`);setText("result-income",`${plan.currency||"USD"} ${income.toFixed(2)}`);setText("result-commission",`${plan.currency||"USD"} ${(plan.commission*quantity).toFixed(2)}`);setText("result-points",String(plan.points*quantity));setText("result-gross",`${plan.currency||"USD"} ${gross.toFixed(2)}`);setText("result-fee",`${plan.currency||"USD"} ${fee.toFixed(2)}`);setText("result-net",`${plan.currency||"USD"} ${net.toFixed(2)}`);
 setText("fee-help",feeSelect.value==="yes"?"When included, the 5% fee is deducted from the projected gross total return.":"The projected amount is shown without deducting the illustrative 5% withdrawal fee.");
}
let calendarMonth=null;
function renderProjectCalendar(start,end,cycle){
 if(calendarMonth===null)calendarMonth=new Date(start.getFullYear(),start.getMonth(),1);
 const year=calendarMonth.getFullYear(),month=calendarMonth.getMonth(),firstDay=new Date(year,month,1).getDay(),daysInMonth=new Date(year,month+1,0).getDate();
 setText("calendar-month-label",new Intl.DateTimeFormat("en-US",{month:"long",year:"numeric"}).format(calendarMonth));
 const grid=document.querySelector("#calendar-grid");grid.innerHTML="";
 for(let i=0;i<firstDay;i++){const blank=document.createElement("div");blank.className="calendar-cell empty";blank.setAttribute("aria-hidden","true");grid.appendChild(blank);}
 for(let day=1;day<=daysInMonth;day++){
  const date=new Date(year,month,day,12),cell=document.createElement("div");cell.className="calendar-cell";
  const t=Date.UTC(year,month,day),s=Date.UTC(start.getFullYear(),start.getMonth(),start.getDate()),e=Date.UTC(end.getFullYear(),end.getMonth(),end.getDate());
  if(t>s&&t<e)cell.classList.add("in-cycle");
  if(t===s)cell.classList.add("is-start");
  if(t===e)cell.classList.add("is-end");
  const number=document.createElement("span");number.textContent=day;cell.appendChild(number);
  if(t===s||t===e){const tag=document.createElement("small");tag.textContent=t===s&&t===e?"START / END":t===s?"START":"END";cell.appendChild(tag);}
  cell.setAttribute("role","gridcell");cell.setAttribute("aria-label",dateFmt.format(date)+(t===s?" project start":t===e?" estimated end":""));grid.appendChild(cell);
 }
 setText("calendar-start-detail",dateFmt.format(start));setText("calendar-end-detail",dateFmt.format(end));setText("calendar-cycle-detail",cycle+" calendar days");
}
document.querySelector("#calendar-prev").addEventListener("click",()=>{calendarMonth.setMonth(calendarMonth.getMonth()-1);const plan=plans[Number(productSelect.value)]||plans[0],s=parseLocalDate(startInput.value),e=new Date(s);e.setDate(e.getDate()+plan.cycle);renderProjectCalendar(s,e,plan.cycle);});
document.querySelector("#calendar-next").addEventListener("click",()=>{calendarMonth.setMonth(calendarMonth.getMonth()+1);const plan=plans[Number(productSelect.value)]||plans[0],s=parseLocalDate(startInput.value),e=new Date(s);e.setDate(e.getDate()+plan.cycle);renderProjectCalendar(s,e,plan.cycle);});
[productSelect,quantityInput,startInput,feeSelect].forEach(el=>el.addEventListener("change",updateCalculator));quantityInput.addEventListener("input",updateCalculator);updateCalculator();

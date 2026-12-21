// Demo records live here; replace these small accessors with API calls later.
const events = [
  { id:'EV-01', name:'Robo Rumble', description:'Autonomous robotics arena.', fee:250, date:'2027-02-18', time:'10:00', venue:'Innovation Lab', type:'Team', min:2, max:4, open:true },
  { id:'EV-02', name:'Code Breakers', description:'Competitive programming sprint.', fee:150, date:'2027-02-18', time:'11:30', venue:'Lab 204', type:'Both', min:1, max:3, open:true },
  { id:'EV-03', name:'Pixel Perfect', description:'Digital art and design challenge.', fee:100, date:'2027-02-19', time:'09:30', venue:'Design Studio', type:'Solo', min:1, max:1, open:false },
  { id:'EV-04', name:'Battle of Bands', description:'Live campus music showcase.', fee:400, date:'2027-02-19', time:'14:00', venue:'Open Air Theatre', type:'Team', min:3, max:6, open:true },
  { id:'EV-05', name:'Startup Circuit', description:'Pitch your next big idea.', fee:200, date:'2027-02-20', time:'10:30', venue:'Auditorium', type:'Both', min:1, max:4, open:true },
  { id:'EV-06', name:'Circuit Quest', description:'An electronics puzzle challenge.', fee:0, date:'2027-02-20', time:'13:00', venue:'Electronics Lab', type:'Solo', min:1, max:1, open:true },
];
const people = [
  ['Aarav Mehta','aarav.mehta@example.com','9876501201','XI-A'],['Ananya Sharma','ananya.sharma@example.com','9876501202','XII-B'],['Kabir Rao','kabir.rao@example.com','9876501203','XI-C'],['Diya Kapoor','diya.kapoor@example.com','9876501204','XII-A'],['Ishaan Verma','ishaan.verma@example.com','9876501205','XI-B'],['Myra Singh','myra.singh@example.com','9876501206','XII-C'],['Arjun Nair','arjun.nair@example.com','9876501207','XI-A'],['Saanvi Iyer','saanvi.iyer@example.com','9876501208','XII-B'],['Reyansh Gupta','reyansh.gupta@example.com','9876501209','XI-C'],['Aadhya Joshi','aadhya.joshi@example.com','9876501210','XII-A'],['Vivaan Das','vivaan.das@example.com','9876501211','XI-B'],['Kiara Malhotra','kiara.malhotra@example.com','9876501212','XII-C'],['Advik Khanna','advik.khanna@example.com','9876501213','XI-A'],['Pari Bansal','pari.bansal@example.com','9876501214','XII-B'],['Rudra Pillai','rudra.pillai@example.com','9876501215','XI-C'],['Tara Menon','tara.menon@example.com','9876501216','XII-A'],['Neil Chawla','neil.chawla@example.com','9876501217','XI-B'],['Zoya Ali','zoya.ali@example.com','9876501218','XII-C'],
];
const registrations = people.map((p,i) => {
  const event=events[(i*5+Math.floor(i/3))%events.length], team=i%3===0;
  const mode=i%2===0?'Online':'Cash';
  return { id:`TS27-${String(2401+i).padStart(4,'0')}`, name:p[0],email:p[1],phone:p[2],course:['BCA','BBA','BJMC','MCA','MBA'][i%5],eventId:event.id,event:event.name,type:team?'Team':'Solo',members:team?[p[0],people[(i+2)%people.length][0],people[(i+5)%people.length][0]]:[p[0]],date:`2026-11-${String(12+(i*3)%24).padStart(2,'0')}`,amount:event.fee*(team?3:1),mode,status:i%6===0?'Pending':i%11===0?'Rejected':'Verified',transactionId:`TXN-TS-${String(91001+i)}` };
});
const payments=registrations.slice(0,15).map((r,i)=>({...r,id:r.transactionId,dateTime:`${r.date} ${['09:14','10:42','12:06','14:20'][i%4]}`}));
const coordinators=[
 {id:'CO-01',name:'Riya Malhotra',email:'riya.m@technosapiens.in',events:['EV-01','EV-02'],permissions:['view registrations','edit registrations','export CSV','open/close registration']},
 {id:'CO-02',name:'Dev Patel',email:'dev.p@technosapiens.in',events:['EV-03','EV-05'],permissions:['view registrations','export CSV','view payments']},
 {id:'CO-03',name:'Nisha Roy',email:'nisha.r@technosapiens.in',events:['EV-04','EV-06'],permissions:['view registrations','edit registrations','view payments']},
];
export const adminMockData={events,registrations,payments,coordinators};
// Replace these helpers individually with API methods; components depend on this shape only.
export const adminDataApi={
  getEvents:()=>adminMockData.events,
  getRegistrations:()=>adminMockData.registrations,
  getPayments:()=>adminMockData.payments,
  getCoordinators:()=>adminMockData.coordinators,
  saveRegistration:(rows,row)=>rows.some(x=>x.id===row.id)?rows.map(x=>x.id===row.id?row:x):[row,...rows],
  toggleRegistration:(rows,id)=>rows.map(e=>e.id===id?{...e,open:!e.open}:e),
};

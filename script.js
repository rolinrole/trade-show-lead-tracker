let leads = [
{
company:"KeHE Distributors",
contact:"John Smith",
email:"john@kehe.com",
status:"Qualified"
},
{
company:"INFRA",
contact:"Lisa Johnson",
email:"lisa@infra.org",
status:"Follow Up"
},
{
company:"Sysco",
contact:"David Brown",
email:"david@sysco.com",
status:"Contacted"
}
];

const leadTable = document.getElementById("leadTable");
const searchInput = document.getElementById("searchInput");

function displayLeads(data){

leadTable.innerHTML="";

data.forEach((lead,index)=>{

let statusClass="";

if(lead.status==="New Lead") statusClass="status-new";
if(lead.status==="Contacted") statusClass="status-contacted";
if(lead.status==="Follow Up") statusClass="status-follow";
if(lead.status==="Qualified") statusClass="status-qualified";
if(lead.status==="Closed") statusClass="status-closed";

const row=document.createElement("tr");

row.innerHTML=`
<td>${lead.company}</td>
<td>${lead.contact}</td>
<td>${lead.email}</td>
<td class="${statusClass}">${lead.status}</td>
<td><button onclick="deleteLead(${index})">Delete</button></td>
`;

leadTable.appendChild(row);

});

}

function addLead(){

const company=document.getElementById("company").value;
const contact=document.getElementById("contact").value;
const email=document.getElementById("email").value;
const status=document.getElementById("status").value;

if(company==="" || contact==="" || email===""){
alert("Please complete all fields");
return;
}

leads.push({
company,
contact,
email,
status
});

document.getElementById("company").value="";
document.getElementById("contact").value="";
document.getElementById("email").value="";

displayLeads(leads);

}

function deleteLead(index){
leads.splice(index,1);
displayLeads(leads);
}

searchInput.addEventListener("input",function(){

const search=this.value.toLowerCase();

const filtered=leads.filter(lead=>

lead.company.toLowerCase().includes(search) ||
lead.contact.toLowerCase().includes(search) ||
lead.email.toLowerCase().includes(search) ||
lead.status.toLowerCase().includes(search)

);

displayLeads(filtered);

});

displayLeads(leads);
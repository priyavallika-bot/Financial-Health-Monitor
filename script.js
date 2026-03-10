let income = 0;
let expenses = [];
let chart;


/* Add income */

function addIncome(){

let value = prompt("Enter your income");

if(value === null || value === "") return;

income = parseFloat(value);

updateDashboard();

}


/* Save expenses */

function saveExpenses(){

let text = document.getElementById("expenseText").value.trim();

if(text === ""){
alert("Please enter expenses");
return;
}

expenses = [];

let lines = text.split("\n");

lines.forEach(line => {

let parts = line.split(" ");

let name = parts[0];
let amount = parseFloat(parts[1]);

if(!isNaN(amount)){

expenses.push({
name:name,
amount:amount
});

}

});

updateDashboard();

}


/* Update dashboard */

function updateDashboard(){

let totalExpense = 0;

expenses.forEach(e => totalExpense += e.amount);

let savings = income - totalExpense;

if(savings < 0) savings = 0;


/* Update values */

document.getElementById("incomeValue").innerText = "₹" + income;

document.getElementById("expenseValue").innerText = "₹" + totalExpense;

document.getElementById("savingValue").innerText = "₹" + savings;


/* Financial health */

let score = 0;

if(income > 0){
score = ((savings / income) * 100).toFixed(0);
}

document.getElementById("healthScore").innerText = score + "%";


/* Store savings for health monitor */

localStorage.setItem("savingValue", savings);


/* Draw chart */

drawChart();

}


/* Pie Chart */

function drawChart(){

let labels = expenses.map(e => e.name);
let values = expenses.map(e => e.amount);

if(chart){
chart.destroy();
}

chart = new Chart(document.getElementById("expenseChart"),{

type:"pie",

data:{
labels:labels,
datasets:[{
data:values
}]
},

options:{
responsive:true,
maintainAspectRatio:false
}

});

}


/* Open Health Monitor */

function openHealthMonitor(){

window.location.href = "health-monitor.html";

}

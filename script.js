const API_KEY = "YOUR_API_KEY";

const API_URL =
`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${API_KEY}`;

// NAVIGATION

function showSection(id){

document
.querySelectorAll(".section")
.forEach(section=>{

section.classList.add("hidden");

});

document
.getElementById(id)
.classList.remove("hidden");

}

// THEME

function toggleTheme(){

document.body.classList.toggle("light");

}

// QUIZ

let quizScore = 0;
let currentQuestion = 0;
let time = 15;
let timerInterval;

const quiz = [

{
q:"Solve x²+5x+6=0",
options:["x=-2,-3","x=2,3","x=1,6"],
correct:0
},

{
q:"What is discriminant?",
options:["b²-4ac","a²+b²","2a+b"],
correct:0
},

{
q:"Degree of quadratic equation?",
options:["1","2","3"],
correct:1
},

{
q:"Roots of x²-9=0",
options:["±3","±9","0"],
correct:0
},

{
q:"Shape of quadratic graph?",
options:["Line","Circle","Parabola"],
correct:2
},

{
q:"Quadratic formula contains?",
options:["Square root","Cube root","Log"],
correct:0
},

{
q:"Value of D if roots are equal?",
options:["0","1","-1"],
correct:0
},

{
q:"Coefficient of x²?",
options:["a","b","c"],
correct:0
},

{
q:"x²-4=0 roots?",
options:["±2","±4","0"],
correct:0
},

{
q:"Graph opens upward if?",
options:["a>0","a<0","b>0"],
correct:0
}

];

function loadQuiz(){

clearInterval(timerInterval);

time = 15;

document.getElementById("timer").innerText =
`Time: ${time}`;

timerInterval = setInterval(()=>{

time--;

document.getElementById("timer").innerText =
`Time: ${time}`;

if(time <= 0){

clearInterval(timerInterval);

checkQuiz(-1);

}

},1000);

document.getElementById("question").innerText =

`Question ${currentQuestion+1}/${quiz.length}

${quiz[currentQuestion].q}`;

for(let i=0;i<3;i++){

document.getElementById(`op${i}`).innerText =
quiz[currentQuestion].options[i];

}

}

function checkQuiz(index){

clearInterval(timerInterval);

if(index === quiz[currentQuestion].correct){

quizScore++;

}

currentQuestion++;

if(currentQuestion >= quiz.length){

let percent =
Math.round((quizScore/quiz.length)*100);

document.getElementById("scoreText").innerText =
`Final Score: ${percent}%`;

saveProgress(percent);

if(percent >= 80){

alert("🎉 Excellent Work!");

}

return;

}

document.getElementById("scoreText").innerText =
`Score: ${quizScore}`;

loadQuiz();

}

// SOLVER

function solve(){

let a =
parseFloat(document.getElementById("a").value);

let b =
parseFloat(document.getElementById("b").value);

let c =
parseFloat(document.getElementById("c").value);

let d =
(b*b)-(4*a*c);

let steps =

`Step 1:
D = b² - 4ac

Step 2:
D = (${b})² - 4(${a})(${c})

Step 3:
D = ${d}

`;

if(d > 0){

let x1 =
((-b)+Math.sqrt(d))/(2*a);

let x2 =
((-b)-Math.sqrt(d))/(2*a);

steps +=

`Two Real Roots

x₁ = ${x1}

x₂ = ${x2}`;

}

else if(d === 0){

let x =
(-b)/(2*a);

steps +=

`Equal Roots

x = ${x}`;

}

else{

steps +=
`Imaginary Roots`;

}

document.getElementById("solution").innerText =
steps;

}

// RANDOM EQUATION

function generateEquation(){

let a =
Math.floor(Math.random()*5)+1;

let b =
Math.floor(Math.random()*20)-10;

let c =
Math.floor(Math.random()*20)-10;

document.getElementById("a").value = a;
document.getElementById("b").value = b;
document.getElementById("c").value = c;

}

// AI FALLBACK

function fallbackAnswer(q){

q = q.toLowerCase();

if(q.includes("quadratic")){

return "Quadratic equation is ax² + bx + c = 0";
}

if(q.includes("discriminant")){

return "Discriminant formula is b² - 4ac";
}

if(q.includes("factorization")){

return "Factorization means splitting into factors.";
}

if(q.includes("formula")){

return "Quadratic Formula: x = (-b ± √(b²-4ac))/2a";
}

return "Offline mode supports only quadratic equation topics.";

}

// TYPING EFFECT

function typeText(text, elementId){

let i = 0;

document.getElementById(elementId).innerHTML = "";

function typing(){

if(i < text.length){

document.getElementById(elementId).innerHTML +=
text.charAt(i);

i++;

setTimeout(typing,20);

}

}

typing();

}

// AI

async function askAI(){

let q =
document.getElementById("aiInput").value;

const prompt = `

You are a Math Tutor AI specialized in quadratic equations.

Explain clearly with steps.

Question:
${q}

`;

try{

const response =
await fetch(API_URL,{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({

contents:[
{
parts:[
{text:prompt}
]
}
]

})

});

const data =
await response.json();

if(data.candidates){

document.getElementById("aiStatus").innerText =
"🟢 AI Connected";

let answer =
data.candidates[0]
.content.parts[0]
.text;

typeText(answer,"output");

}

else{

document.getElementById("aiStatus").innerText =
"🔴 Offline Mode";

typeText(
fallbackAnswer(q),
"output"
);

}

}

catch{

document.getElementById("aiStatus").innerText =
"🔴 Offline Mode";

typeText(
fallbackAnswer(q),
"output"
);

}

}

// VOICE INPUT

function startVoice(){

const recognition =
new webkitSpeechRecognition();

recognition.onresult = function(event){

document.getElementById("aiInput").value =
event.results[0][0].transcript;

};

recognition.start();

}

// GRAPH

let chart;

function drawGraph(){

let a =
parseFloat(document.getElementById("graphA").value);

let b =
parseFloat(document.getElementById("graphB").value);

let c =
parseFloat(document.getElementById("graphC").value);

let labels = [];
let values = [];

for(let x=-10;x<=10;x++){

labels.push(x);

values.push((a*x*x)+(b*x)+c);

}

if(chart){

chart.destroy();

}

const ctx =
document.getElementById("graph");

chart = new Chart(ctx,{

type:"line",

data:{

labels:labels,

datasets:[{

label:`y=${a}x²+${b}x+${c}`,

data:values,

borderColor:"cyan",
borderWidth:3,
fill:false,
tension:0.4

}]

},

options:{

responsive:true,

animation:{
duration:2000
}

}

});

}

// PROGRESS

function saveProgress(percent){

localStorage.setItem(
"progress",
percent
);

updateProgress();

}

function updateProgress(){

let p =
localStorage.getItem("progress") || 0;

let level = "Beginner";

if(p >= 40){

level = "Intermediate";

}

if(p >= 80){

level = "Advanced";

}

document.getElementById("level").innerText =
`${level} (${p}%)`;

document.getElementById("progressFill").style.width =
`${p}%`;

}

updateProgress();

loadQuiz();
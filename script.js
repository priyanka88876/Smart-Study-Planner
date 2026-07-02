let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

let completed = 0;

displayTasks();

function addTask() {

let mood = document.getElementById("mood").value;
let subject = document.getElementById("subject").value;
let priority = document.getElementById("priority").value;
let time = document.getElementById("time").value;

if(subject==""){
alert("Please Enter Subject");
return;
}

tasks.push({
subject,
mood,
priority,
time,
done:false
});

localStorage.setItem("tasks",JSON.stringify(tasks));

document.getElementById("subject").value="";

displayTasks();

}

function displayTasks(){

let list=document.getElementById("taskList");

list.innerHTML="";

completed=0;

tasks.forEach((task,index)=>{

if(task.done) completed++;

let li=document.createElement("li");

li.innerHTML=`
<div>
<b>${task.subject}</b><br>
${task.mood} | ${task.priority} Priority | ${task.time}
</div>

<button class="complete" onclick="completeTask(${index})">
${task.done ? "✔ Done":"Complete"}
</button>
`;

list.appendChild(li);

});

updateProgress();

}

function completeTask(index){

tasks[index].done=true;

localStorage.setItem("tasks",JSON.stringify(tasks));

displayTasks();

}

function updateProgress(){

let percent=0;

if(tasks.length>0){

percent=(completed/tasks.length)*100;

}

document.getElementById("bar").style.width=percent+"%";

document.getElementById("percent").innerHTML=Math.round(percent)+"%";

}

let btn=document.getElementById("themeBtn");

btn.onclick=function(){

document.body.classList.toggle("dark");

};
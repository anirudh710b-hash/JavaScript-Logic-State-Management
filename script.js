const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const filterBtns = document.querySelectorAll(".filter");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "all";

renderTasks();

addBtn.addEventListener("click", addTask);

taskInput.addEventListener("keypress", (e)=>{
    if(e.key==="Enter") addTask();
});

function addTask(){

    const text = taskInput.value.trim();

    if(text==="") return;

    tasks.push({
        id:Date.now(),
        text,
        completed:false
    });

    saveTasks();
    renderTasks();

    taskInput.value="";
}

function saveTasks(){
    localStorage.setItem("tasks",JSON.stringify(tasks));
}

function renderTasks(){

    taskList.innerHTML="";

    let filtered = tasks;

    if(currentFilter==="active"){
        filtered = tasks.filter(t=>!t.completed);
    }

    if(currentFilter==="completed"){
        filtered = tasks.filter(t=>t.completed);
    }

    filtered.forEach(task=>{

        const li=document.createElement("li");

        li.className=`task ${task.completed ? "completed" : ""}`;

        li.innerHTML=`
        <span>${task.text}</span>

        <div class="actions">
            <button class="complete" data-id="${task.id}">
                ✓
            </button>

            <button class="edit" data-id="${task.id}">
                Edit
            </button>

            <button class="delete" data-id="${task.id}">
                Delete
            </button>
        </div>
        `;

        taskList.appendChild(li);
    });
}

taskList.addEventListener("click",(e)=>{

    const id = Number(e.target.dataset.id);

    if(e.target.classList.contains("delete")){

        tasks = tasks.filter(task=>task.id!==id);
    }

    if(e.target.classList.contains("complete")){

        tasks = tasks.map(task=>{
            if(task.id===id){
                task.completed=!task.completed;
            }
            return task;
        });
    }

    if(e.target.classList.contains("edit")){

        const newText = prompt("Edit Task");

        if(newText){

            tasks = tasks.map(task=>{
                if(task.id===id){
                    task.text=newText;
                }
                return task;
            });
        }
    }

    saveTasks();
    renderTasks();
});

filterBtns.forEach(btn=>{

    btn.addEventListener("click",()=>{

        document
        .querySelector(".filter.active")
        .classList.remove("active");

        btn.classList.add("active");

        currentFilter = btn.dataset.filter;

        renderTasks();
    });
});

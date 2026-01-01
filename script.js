function openFeatures() {
    let allElems = document.querySelectorAll(".elem");
    let allFullElem = document.querySelectorAll(".fullElem");
    let allFullElemBackBtn = document.querySelectorAll(".fullElem .back")

    allElems.forEach(function (elem) {
        elem.addEventListener("click", function () {
            allFullElem[elem.id].style.display = "block";
        })
    })

    allFullElemBackBtn.forEach(function (back) {
        back.addEventListener("click", function () {
            allFullElem[back.id].style.display = "none";
        })
    })
}

// openFeatures()

function todoList(){
var currentTask = [];

if (localStorage.getItem('currentTask')) {
    currentTask = JSON.parse(localStorage.getItem('currentTask'))
}
else {
    console.log("task list is vacant");
}

function renderTask(){
    currentTask = JSON.parse(localStorage.getItem('currentTask'));
    var allTask = document.querySelector(".allTask");
    var clutter = ``;
    currentTask.forEach(function(elem,idx) {
        clutter += ` <div class="task">
                        <h4>${elem.task} <span class = ${elem.imp}>imp</span></h4>
                        <button id = ${idx}>Mark as completed</button>
                    </div>`
    });
    allTask.innerHTML = clutter; 
}
renderTask();

let form = document.querySelector(".addTask form")
let taskInput = document.querySelector(".addTask form #task-input")
let taskDetailsInput = document.querySelector(".addTask form textarea");
let taskCheckbox = document.querySelector(".addTask form #check");

form.addEventListener("submit", function (e) {
    e.preventDefault()
    currentTask.push({
        task: taskInput.value,
        details: taskDetailsInput.value, 
        imp: taskCheckbox.checked
    })
    localStorage.setItem("currentTask", JSON.stringify(currentTask));
    taskInput.value = ''
    taskDetailsInput.value = ''
    taskCheckbox.checked = false
    renderTask()
})


document.querySelector(".allTask")
.addEventListener("click", function(e){
    if(e.target.tagName === "BUTTON"){
        let index = e.target.id;

        currentTask.splice(index, 1);
        localStorage.setItem("currentTask", JSON.stringify(currentTask));
        renderTask();
    }
});
}

// todoList()
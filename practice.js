function openFeatures() {
    let allElems = document.querySelectorAll(".elem");
    let allfullElem = document.querySelectorAll(".fullElem")
    let allFullElemBackBtn = document.querySelectorAll(".back")
    allElems.forEach(function (elem) {
        elem.addEventListener("click", function () {
            allfullElem[elem.id].style.display = "block"
        })
        allFullElemBackBtn.forEach(function (back) {
            back.addEventListener("click", function () {
                allfullElem[elem.id].style.display = "none"
            })
        })
    })
}
openFeatures();

function todoList(){
    var tasklist = []

if(localStorage.getItem("tasklist")){
    tasklist = JSON.parse(localStorage.getItem("tasklist"))
}
else{
    console.log("kuch nhi hai list me")
}

function render() {
tasklist = JSON.parse(localStorage.getItem("tasklist")) || [];
    console.log(tasklist);
    let allTask = document.querySelector(".allTask");
    var sum = ``;
    tasklist.forEach(function(elem,idx) {
        sum += `<div class="task">
                        <h4>${elem.task} <span class = ${elem.imp}>imp</span></h4>
                        <button id = ${idx}>Mark as completed</button>
                    </div>`
    });
    allTask.innerHTML = sum;
}
// render()

let form = document.querySelector(".addTask form")
let taskInput = document.querySelector(".addTask form #task-input")
let taskDetailsInput = document.querySelector(".addTask form textarea");
let taskCheckbox = document.querySelector(".addTask form #check");

form.addEventListener("submit", function (e) {
    e.preventDefault();
    tasklist.push({
        task: taskInput.value,
        description: taskDetailsInput.value,
        imp: taskCheckbox.checked
    }
    )
    localStorage.setItem("tasklist", JSON.stringify(tasklist));
    taskInput.value = ``
    taskDetailsInput.value = ``
    taskCheckbox.checked = false;  
    render()
})


let markCompleted = document.querySelector("#check");
document.querySelector(".allTask").addEventListener("click",function(e){
    if(e.target.TagName = "BUTTON"){
        let index = e.target.id;
        tasklist.splice(index,1);
        localStorage.setItem("tasklist",JSON.stringify(tasklist));
        render();
    }   
})
}
todoList();
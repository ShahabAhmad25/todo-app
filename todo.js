
const input = document.getElementById("input");
const showList = document.querySelector(".show-list");


function AddTask() {

    if (input.value.trim() === "") {
        alert("Enter the input to list")
    }
    else {
        const taskDiv = document.createElement("div")
        taskDiv.classList.add("task-row")

        const para = document.createElement("p")
        para.classList.add("task-text")
        para.textContent = input.value;

        const checkbox = document.createElement("input")
        checkbox.setAttribute("type", "checkbox");
        checkbox.classList.add("check-box")
        checkbox.addEventListener("change", () => {
            if (checkbox.checked) {
                para.style.textDecoration = "line-through";
                para.style.color = "Gray"
            }
            else {
                para.style.textDecoration = "none";
                para.style.color = "none"
            }
        })
      
        const deleteIcon = document.createElement("img")
        deleteIcon.src = "./icons/del icon.svg";
        deleteIcon.classList.add("del-icon")
        deleteIcon.addEventListener("click", () => {
            taskDiv.remove();
        })

        taskDiv.appendChild(checkbox)
        taskDiv.appendChild(para)
        taskDiv.appendChild(deleteIcon)
        showList.appendChild(taskDiv)
        
    }
    input.value = "";
}
input.addEventListener("keydown",(e)=>{
    if(e.key=="Enter"){
        AddTask();
    }
})





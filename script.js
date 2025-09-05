const inputTask = document.querySelector("#taskValue");
const btn = document.querySelector("#btn");
const taskList = document.querySelector(".task");
const error = document.querySelector(".error"); // element create 

const addTask = () => {
    if (inputTask.value == "") {
        error.innerHTML = "Please Enter a Task"
    }
    else {
        error.innerHTML = '';
        let li = document.createElement('li');
        // let span = document.createElement('span');
        // span.classList.add('deleteBtn')
        // span.innerHTML = `<i class="fa-solid fa-trash"></i>  `
        // console.log(deleteBtn);
        li.innerHTML = inputTask.value;
        taskList.appendChild(li);
        // li.append(span);
        // console.log(taskList);
        inputTask.value = '';
        deleteTask(li)

    }
}

const deleteTask = (li) => {
    let span = document.createElement('span');
    span.classList.add('deleteBtn');
    span.innerHTML = `<i class="fa-solid fa-trash"></i>  `;
    li.appendChild(span);
    span.onclick = function(){
        li.remove();
    }
    
}

btn.addEventListener("click", addTask);





const todoList = [];

const todoForm = document.forms["todoForm"];

// function untuk menghapus firstChild dari tbody
function clearTodoList(){
    const tBodyList = document.getElementById("tBodyList");
    while(tBodyList.firstChild){
        tBodyList.removeChild(tBodyList.firstChild);
    }
}

function removeTodoList(index){
    todoList.splice(index, 1)
    console.info(index);
    displayTodoList();
}

function addTodoList(index, todo){
    // untuk membuat display button Done
    const tr = document.createElement("tr");
    const tdButton = document.createElement("td");
    tr.appendChild(tdButton);

    const buttonDone = document.createElement("input");
    buttonDone.type = "submit";
    buttonDone.value = "Done";
    buttonDone.addEventListener("click", function(){
        removeTodoList(index);
    })
    tdButton.appendChild(buttonDone);

    // untuk membuat display description
    const tdTodo = document.createElement("td");
    tdTodo.textContent = todo;
    tr.appendChild(tdTodo);

    // untuk menambahkan baris tabel ke tabel body
    const tBodyList = document.getElementById("tBodyList");
    tBodyList.appendChild(tr);
    }


// function untuk menampilkan display todolist 
function displayTodoList(){

    clearTodoList();

    for (let i = 0; i < todoList.length; i++){

        const todo = todoList[i];

        const searchTodo = document.getElementById("search").value.toLowerCase();

        if(todo.toLowerCase().includes(searchTodo)){

            addTodoList(i, todo);
            // console.info(addTodoList(i, todo));
        }

       
      
    }
}


todoForm.addEventListener("submit", function(event){
    event.preventDefault();

    const todoValue = document.forms["todoForm"]["todo"].value;
    todoList.push(todoValue);

    document.forms["todoForm"].reset();

    console.info(todoList);

    // function untuk menampilkan display todolist

    displayTodoList();
    
})

const searchTodo = document.getElementById("search");

searchTodo.addEventListener("keyup", function(){
    console.info("keyup");
    displayTodoList();
})
searchTodo.addEventListener("keydown", function(){
    console.info("keydown");
    displayTodoList();
})

displayTodoList();

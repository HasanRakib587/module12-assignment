
const form = document.getElementById('todo-form');
const input = document.getElementById('todo-input');
const todoList = document.getElementById('todo-list');

const taskCounter = document.getElementById('task-count');

let todoTasks = [];

// Load from localStorage
function loadTodos() {
    const saved = localStorage.getItem('todos');
    todoTasks = saved ? JSON.parse(saved) : [];
}

// Save to localStorage
function saveTodos() {
    localStorage.setItem('todos', JSON.stringify(todoTasks));
}

function renderTodos(){
    todoList.innerHTML = '';
    todoTasks.forEach((task, index) => {
        
        //Create li element for every TODO tasks
        const li = document.createElement('li');
        li.className = 'list-group-item d-flex justify-content-between align-items-center';
        li.classList.toggle('text-decoration-line-through', task.completed)
        li.textContent = task.todoText;

        //Create the container that holds the button elements
        const btnContainer = document.createElement('div');
        btnContainer.className = 'ms-auto';

        // Done / Undo button
        const doneButton = document.createElement('button');
        doneButton.className = 'btn btn-outline-success me-2';
        doneButton.textContent = task.completed ? 'Undo' : 'Done';
        doneButton.onclick = () => {
            task.completed = !task.completed;            
            saveTodos();
            renderTodos();
        };

        const deleteButton = document.createElement('button');
        deleteButton.className = 'btn btn-outline-danger';
        deleteButton.textContent = 'Delete';
        deleteButton.onclick = () => {
            deletedTask = todoTasks[index].todoText;
            todoTasks.splice(index, 1);            
            saveTodos();
            renderTodos();           
            
            displayAlert('alert-danger', `Task "${deletedTask}" has been deleted!`);
        };
        
        todoList.appendChild(li);
        li.appendChild(btnContainer);
        btnContainer.appendChild(doneButton);        
        btnContainer.appendChild(deleteButton);        

        
    });
    taskCounter.textContent = 'Total Task: ' + todoTasks.length;
}

function addTodo(todoText) {
    if (todoText.trim() === ''){
        displayAlert('alert-primary', 'Task Cannot be Empty');        
        return;
    }

    displayAlert('alert-info', todoText + " has been added successfully");
    
    todoTasks.push( { todoText: todoText.trim(), completed: false });
    saveTodos();
    renderTodos();    
    input.value = '';    
}

function displayAlert(cssClass, message){
    const alert = document.querySelector('.alert');
    const alertText = document.querySelector('.alert-text');
    const closeBtn = document.querySelector('.btn-close');


    alert.classList.add(cssClass);
    alertText.textContent = message;    
    alert.classList.remove('d-none');

    closeBtn.onclick = () =>{
        alert.classList.add('d-none');
        alert.classList.remove(cssClass);
    };

    setTimeout(function () {
        alert.classList.add('d-none');
        alert.classList.remove(cssClass);
    }, 2000);
}
    
    

form.addEventListener('submit', (e) => {
    e.preventDefault();
    addTodo(input.value);
});

loadTodos();
renderTodos();
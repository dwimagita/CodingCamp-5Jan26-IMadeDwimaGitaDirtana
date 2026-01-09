//array to store todos
let todos = [];

//function to add todo
function addTodo() {
    const todoInput = document.getElementById('todo-input');
    const todoDate = document.getElementById('todo-date');

    // Validasi input
    if (todoInput.value === '' || todoDate.value === '') {
        alert('Please fill in both the todo item and the date.');
        return;
    }

    const newTodo = {
        task: todoInput.value,
        date: todoDate.value
    };

    // Add todo ke array
    todos.push(newTodo);

    showTodos();

    // Reset input
    todoInput.value = '';
    todoDate.value = '';
}

//function to show todo list
function showTodos(filteredTodos = todos) {
    const todoList = document.getElementById('todo-list');
    todoList.innerHTML = '';

    // Jika tidak ada todo
    if (filteredTodos.length === 0) {
        todoList.innerHTML = '<li>No todos available</li>';
        return;
    }

    filteredTodos.forEach((todo, index) => {
        todoList.innerHTML += `
        <li class="flex justify-between items-center">
            <p class="text-lg">
                ${todo.task}
                <span class="text-sm text-gray-500">(${todo.date})</span>
            </p>
            <button
                onclick="removeTodo(${index})"
                class="bg-red-500 text-white px-2 py-1 rounded"
            >
                Delete
            </button>
        </li>
        <hr />
        `;
    });
}

//function to remove todo
function removeTodo(index) {
    todos.splice(index, 1);
    showTodos();
}

//function to remove all todo
function removeAllTodo() {
    todos = [];
    showTodos();
}

//filter todo today
function filterTodo(type) {
    if (type === 'today') {
        const today = new Date().toISOString().split('T')[0];
        const filtered = todos.filter(todo => todo.date === today);
        showTodos(filtered);
    } else {
        showTodos();
    }
}


// Carrega tarefas do localStorage
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// Filtro atual (todas, pendentes, concluidas)
let filter = "all";

// Salva tarefas no navegador
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Adiciona nova tarefa
function addTask() {
    const input = document.getElementById("taskInput");
    const text = input.value.trim();

    // Validação
    if (!text) return alert("Digite uma tarefa!");

    // Adiciona no array
    tasks.push({ text, completed: false });

    // Limpa input
    input.value = "";

    // Salva e atualiza tela
    saveTasks();
    render();
}

// Marca/desmarca tarefa como concluída
function toggleTask(index) {
    tasks[index].completed = !tasks[index].completed;
    saveTasks();
    render();
}

// Remove tarefa
function deleteTask(index) {
    tasks.splice(index, 1);
    saveTasks();
    render();
}

// Edita tarefa
function editTask(index) {
    const newText = prompt("Editar tarefa:", tasks[index].text);

    if (newText !== null && newText.trim() !== "") {
        tasks[index].text = newText.trim();
        saveTasks();
        render();
    }
}

// Remove todas tarefas concluídas
function clearCompleted() {
    tasks = tasks.filter(task => !task.completed);
    saveTasks();
    render();
}

// Define filtro (todas / pendentes / concluídas)
function setFilter(newFilter, event) {
    filter = newFilter;

    // Remove classe ativa de todos os botões
    document.querySelectorAll(".filters button").forEach(btn => btn.classList.remove("active"));

    // Adiciona no botão clicado
    event.target.classList.add("active");

    render();
}

function render() {
    const list = document.getElementById("taskList");
    const count = document.getElementById("taskCount");

    // Limpa lista antes de renderizar
    list.innerHTML = "";

    // Aplica filtro
    let filteredTasks = tasks.filter(task => {
        if (filter === "pending") return !task.completed;
        if (filter === "completed") return task.completed;
        return true;
    });

    // Cria elementos na tela
    filteredTasks.forEach((task, index) => {

        const li = document.createElement("li");
        li.className = "list-group-item d-flex justify-content-between align-items-center";

        // Texto da tarefa
        const span = document.createElement("span");
        span.textContent = task.text;

        // Se concluída, aplica estilo
        if (task.completed) span.classList.add("completed");

        const div = document.createElement("div");

        // Botão concluir
        const completeBtn = document.createElement("button");
        completeBtn.className = "btn btn-outline-success btn-sm me-1";
        completeBtn.innerHTML = '<i class="bi bi-check-lg"></i>';
        completeBtn.onclick = () => toggleTask(index);

        // Botão editar
        const editBtn = document.createElement("button");
        editBtn.className = "btn btn-outline-warning btn-sm me-1";
        editBtn.innerHTML = '<i class="bi bi-pencil"></i>';
        editBtn.onclick = () => editTask(index);

        // Botão excluir
        const deleteBtn = document.createElement("button");
        deleteBtn.className = "btn btn-outline-danger btn-sm";
        deleteBtn.innerHTML = '<i class="bi bi-trash"></i>';
        deleteBtn.onclick = () => deleteTask(index);

        // Monta estrutura
        div.appendChild(completeBtn);
        div.appendChild(editBtn);
        div.appendChild(deleteBtn);

        li.appendChild(span);
        li.appendChild(div);

        list.appendChild(li);
    });

    // Atualiza contador
    count.textContent = `${tasks.length} tarefa(s)`;
}

// Inicializa aplicação
render();
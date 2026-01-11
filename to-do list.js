let tasks = [];

        const taskInput = document.getElementById('taskInput');
        const taskList = document.getElementById('taskList');

        function loadTasks() {
            const savedTasks = localStorage.getItem('tasks');
            tasks = savedTasks ? JSON.parse(savedTasks) : [];
            renderTasks();
        }

        function addTask() {
            const taskText = taskInput.value.trim();
            if(taskText === '') {
                alert('Enter a task!');
                return;
            }

            const task = {
                id: Date.now(),
                text: taskText,
                completed: false
            }

            tasks.push(task);

            saveTasks();

            renderTasks();
            
            taskInput.value = '';
            taskInput.focus()
        }

        function saveTasks() {
            localStorage.setItem('tasks', JSON.stringify(tasks))
        }

        function toggleComplete(id) {
            const taskId = Number(id);
            const taskIndex = tasks.findIndex(task => task.id === taskId);

            if(taskIndex !== -1) {
                tasks[taskIndex].completed = !tasks[taskIndex].completed
                saveTasks();
                renderTasks();
            }
        }

        function deleteTask(id) {
            const taskId = Number(id);
            const taskIndex = tasks.findIndex(task => task.id === taskId);

            if(taskIndex !== -1) {
                tasks.splice(taskIndex, 1);
                saveTasks();
                renderTasks();
            }
        }

        function renderTasks() {
            taskList.innerHTML = '';

            if(tasks.length === 0) {
                taskList.innerHTML = '<li class="empty-message">Input a task!</li>';
                return;
            }

            tasks.forEach(task => {
                const taskItem = document.createElement('li');
                taskItem.className = 'task-item';
                if(task.completed) {
                    taskItem.classList.add('completed');
                }

                const taskSpan = document.createElement('span');
                taskSpan.className = 'task-text';
                taskSpan.textContent = task.text;

                const actionDiv = document.createElement('div');
                actionDiv.className = 'task-actions';

                const completeBtn = document.createElement('button');
                completeBtn.className = 'task-btn complete-btn';
                completeBtn.textContent = task.completed ? 'Undo' : 'Complete';
                completeBtn.onclick = () => toggleComplete(task.id);

                const deleteBtn = document.createElement('button');
                deleteBtn.className = 'task-btn delete-btn';
                deleteBtn.textContent = 'Delete';
                deleteBtn.onclick = () => deleteTask(task.id);

                actionDiv.appendChild(completeBtn);
                actionDiv.appendChild(deleteBtn);

                taskItem.appendChild(taskSpan);
                taskItem.appendChild(actionDiv);

                taskList.appendChild(taskItem);
            })
        }

        loadTasks();
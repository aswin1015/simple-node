document.addEventListener('DOMContentLoaded', () => {
    const taskForm = document.getElementById('task-form');
    const taskInput = document.getElementById('task-input');
    const taskList = document.getElementById('task-list');
    const emptyState = document.getElementById('empty-state');
    const loadingSpinner = document.getElementById('loading-spinner');

    // Fetch and render tasks on load
    fetchTasks();

    // Event Listener for adding a task
    taskForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const title = taskInput.value.trim();
        if (!title) return;

        taskInput.value = ''; // Clear input
        await addTask(title);
    });

    async function fetchTasks() {
        showLoading(true);
        try {
            const response = await fetch('/api/tasks');
            if (!response.ok) throw new Error('Failed to fetch tasks');
            const tasks = await response.json();
            renderTasks(tasks);
        } catch (error) {
            console.error('Error:', error);
            // In a real app, show a toast notification here
        } finally {
            showLoading(false);
        }
    }

    async function addTask(title) {
        try {
            const response = await fetch('/api/tasks', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ title })
            });
            if (!response.ok) throw new Error('Failed to add task');
            const newTask = await response.json();
            
            // Add to DOM without full re-fetch for better UX
            appendTaskToDOM(newTask);
            updateEmptyState();
        } catch (error) {
            console.error('Error:', error);
        }
    }

    async function toggleTask(id, liElement) {
        try {
            const response = await fetch(`/api/tasks/${id}`, {
                method: 'PUT'
            });
            if (!response.ok) throw new Error('Failed to toggle task');
            const updatedTask = await response.json();
            
            // Update DOM
            if (updatedTask.completed) {
                liElement.classList.add('completed');
            } else {
                liElement.classList.remove('completed');
            }
        } catch (error) {
            console.error('Error:', error);
            // Revert checkbox state on error
            const checkbox = liElement.querySelector('.task-checkbox');
            checkbox.checked = !checkbox.checked;
        }
    }

    async function deleteTask(id, liElement) {
        // Add a nice exit animation
        liElement.style.animation = 'fadeIn 0.3s ease-out reverse both';
        
        setTimeout(async () => {
            try {
                const response = await fetch(`/api/tasks/${id}`, {
                    method: 'DELETE'
                });
                if (!response.ok) throw new Error('Failed to delete task');
                
                // Remove from DOM
                liElement.remove();
                updateEmptyState();
            } catch (error) {
                console.error('Error:', error);
                // Revert animation on error
                liElement.style.animation = 'fadeIn 0.3s ease-out both';
            }
        }, 300); // Wait for animation to finish
    }

    function renderTasks(tasks) {
        taskList.innerHTML = ''; // Clear list
        if (tasks.length === 0) {
            updateEmptyState(true);
        } else {
            updateEmptyState(false);
            tasks.forEach(task => appendTaskToDOM(task));
        }
    }

    function appendTaskToDOM(task) {
        const li = document.createElement('li');
        li.className = `task-item ${task.completed ? 'completed' : ''}`;
        li.dataset.id = task.id;

        li.innerHTML = `
            <input type="checkbox" class="task-checkbox" ${task.completed ? 'checked' : ''}>
            <span class="task-title">${escapeHTML(task.title)}</span>
            <button class="btn-delete" aria-label="Delete task">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <polyline points="3 6 5 6 21 6"></polyline>
                    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                    <line x1="10" y1="11" x2="10" y2="17"></line>
                    <line x1="14" y1="11" x2="14" y2="17"></line>
                </svg>
            </button>
        `;

        // Event Listeners for the new element
        const checkbox = li.querySelector('.task-checkbox');
        checkbox.addEventListener('change', () => toggleTask(task.id, li));

        const deleteBtn = li.querySelector('.btn-delete');
        deleteBtn.addEventListener('click', () => deleteTask(task.id, li));

        // Insert at top
        taskList.insertBefore(li, taskList.firstChild);
        updateEmptyState(false);
    }

    function updateEmptyState(forceEmpty) {
        const hasTasks = taskList.children.length > 0;
        if (forceEmpty || !hasTasks) {
            emptyState.classList.remove('hidden');
            taskList.classList.add('hidden');
        } else {
            emptyState.classList.add('hidden');
            taskList.classList.remove('hidden');
        }
    }

    function showLoading(show) {
        if (show) {
            loadingSpinner.classList.remove('hidden');
            taskList.classList.add('hidden');
            emptyState.classList.add('hidden');
        } else {
            loadingSpinner.classList.add('hidden');
            // updateEmptyState will handle showing the list or empty state
        }
    }

    // Basic XSS protection for task titles
    function escapeHTML(str) {
        return str.replace(/[&<>'"]/g, 
            tag => ({
                '&': '&amp;',
                '<': '&lt;',
                '>': '&gt;',
                "'": '&#39;',
                '"': '&quot;'
            }[tag] || tag)
        );
    }
});

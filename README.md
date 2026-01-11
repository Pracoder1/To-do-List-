# To-Do List Application

A simple, functional to-do list application built with vanilla JavaScript, HTML, and CSS. Features persistent storage, task management, and a clean user interface.

## ✨ Features

- Add Tasks: Easily add new tasks to your list
- Mark Complete: Toggle tasks between complete/incomplete status
- Delete Tasks: Remove tasks you no longer need
- Persistent Storage: Tasks are saved in browser's localStorage
- Responsive Design: Clean and modern interface
- Keyboard Support: Add tasks using Enter key

## 🚀 Live Demo

Open the HTML file in any modern browser to use the application.

## 🛠️ How to Use

1. Type your task in the input field
2. Click "Add" or press Enter to add the task
3. Use "Complete" button to mark tasks as done
4. Use "Undo" button to unmark completed tasks
5. Use "Delete" button to remove tasks
6. All tasks are automatically saved in your browser


## 🧩 Code Structure

### HTML Components
- Input field for adding new tasks
- Dynamic list container for tasks
- Individual task items with action buttons

### JavaScript Functions
- `addTask()` - Add new tasks to the list
- `toggleComplete(id)` - Mark tasks as complete/incomplete
- `deleteTask(id)` - Remove tasks from the list
- `renderTasks()` - Update the DOM with current tasks
- `saveTasks()` - Save tasks to localStorage
- `loadTasks()` - Load saved tasks on page load

### CSS Classes
- `.task-item` - Individual task container
- `.completed` - Styling for completed tasks
- `.task-actions` - Container for action buttons
- `.complete-btn` - Complete/Undo button styling
- `.delete-btn` - Delete button styling

## 🔧 Key JavaScript Concepts Used

- Array Methods: `findIndex()`, `splice()`, `push()`, `forEach()`
- DOM Manipulation: `createElement()`, `appendChild()`, `innerHTML`
- Local Storage: `getItem()`, `setItem()`, `JSON.stringify()`, `JSON.parse()`
- Event Handling: Click events, keypress events
- Conditional Logic: Ternary operators, if-else statements

## 🎨 Styling Features

- Clean, modern design with card-based layout
- Visual distinction between completed and pending tasks
- Hover effects on buttons
- Responsive layout for different screen sizes
- Smooth animations and transitions

## 🐛 Known Issues

- None currently identified

## 🚧 Future Enhancements

- Task categories/tags
- Due dates for tasks
- Task editing functionality
- Dark/light mode toggle
- Import/export tasks

## 🤝 Contributing

Feel free to fork this repository and submit pull requests for improvements.

## 📄 License

This project is open source and available under the MIT License.

## 👨‍💻 Author

Built with vanilla JavaScript to demonstrate core programming concepts including DOM manipulation, array methods, local storage, and event handling.

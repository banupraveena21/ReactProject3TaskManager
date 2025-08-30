import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import TaskItem from './TaskItem';
 import './index.css'

const TaskList = () => {
  // Initial task list state
  const [tasks, setTasks] = useState([
    { id: 1, taskName: 'Learn React', isCompleted: false },
    { id: 2, taskName: 'Complete Project', isCompleted: false },
    { id: 3, taskName: 'Attend Meeting', isCompleted: true },
    { id: 4, taskName: 'Buy Groceries', isCompleted: false },
  ]);

  // Callback function to mark task as done
  const markTaskAsDone = (taskId) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === taskId ? { ...task, isCompleted: true } : task
      )
    );
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-semibold mb-6 text-center">Task Manager</h2>
      <div>
        {tasks.map((task) => (
          <TaskItem
            key={task.id}
            taskName={task.taskName}
            isCompleted={task.isCompleted}
            onMarkAsDone={() => markTaskAsDone(task.id)} // Passing function as prop
          />
        ))}
      </div>
    </div>
  );
};

export default TaskList;
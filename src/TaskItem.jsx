import React from 'react';

const TaskItem = ({ taskName, isCompleted, onMarkAsDone }) => {
  return (
    <div className="flex items-center justify-between bg-white p-4 rounded-lg shadow-md mb-4">
      <span className={`text-lg ${isCompleted ? 'line-through text-green-500' : 'text-gray-800'}`}>
        {taskName}
      </span>
      <div className="flex items-center space-x-4">
        {/* Conditional Rendering for task status */}
        <span className={`${isCompleted ? 'text-green-500' : 'text-red-500'}`}>
          {isCompleted ? '✔️' : '❌'}
        </span>
        {/* Button to mark the task as done */}
        {!isCompleted && (
          <button 
            onClick={onMarkAsDone} 
            className="bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600"
          >
            Mark as Done
          </button>
        )}
      </div>
    </div>
  );
};

export default TaskItem;

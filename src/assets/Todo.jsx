import React, { useState } from 'react';

const Todo = () => {
  const [task, setTask] = useState('');
  const [tasks, setTasks] = useState([]);

  // Task add cheyyadaniki
  const addTask = () => {
    if (task.trim() !== "") {
      setTasks([...tasks, { name: task, status: "Not Completed" }]);
      setTask('');
    }
  };

  // Status update cheyyadaniki
  const updateStatus = (index, status) => {
    const newTasks = [...tasks];
    newTasks[index].status = status;
    setTasks(newTasks);
  };

  return (
    <div>
      <h1 style={{ backgroundColor: "pink", padding: "10px" }}>Student TO-DO LIST</h1>
      <form>
        <input 
          type="text" 
          value={task} 
          onChange={e => setTask(e.target.value)} 
        />
        <input 
          type="button" 
          onClick={addTask} 
          value="ADD" 
        />

        <ol>
          {tasks.map((element, index) => (
            <li key={index}>
              {element.name}{" "}
              <span 
                style={{ 
                  marginLeft: "10px", 
                  color: element.status === "Completed" ? "green" : "red" 
                }}
              >
                {element.status}
              </span>
              {element.status === "Completed" && <span> ✅</span>}

              <div style={{ marginTop: "5px" }}>
                <button type="button" onClick={() => updateStatus(index, "Completed")}>
                  Completed
                </button>
                <button type="button" onClick={() => updateStatus(index, "Not Completed")}>
                  Not Completed
                </button>
              </div>
            </li>
          ))}
        </ol>
      </form>
    </div>
  );
};

export default Todo;
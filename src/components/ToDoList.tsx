import {useState} from 'react';

interface Task {
  id: number;
  description: string;
  done: boolean;
}

function ToDoList(){
     const [tasks, setTasks] = useState<Task[]>([
    { id: 1, description: "Learn React Basics", done: true },
    { id: 2, description: "Learn React Hooks", done: false },
    { id: 3, description: "Build a todo app", done: false },
  ]);
    const [input, setInput] = useState<string>("");
    const [editingId,setEditingId] = useState<number | null>(null);
    const [editText, setEditText] = useState<string>("");

    const addTask = () => {
        if(!input.trim()) return;
        setTasks([...tasks,{id : Date.now(), description:input.trim(),done:false }]);
        setInput("");
        }

    const editTask = (task :Task) => {
        setEditingId(task.id);
        setEditText(task.description);
        }
        
    const saveEditTask =(id : number) => {
        if(!editText.trim()) return;
        setTasks(tasks.map((t) => t.id === id ? {...t, description : editText.trim()} : t));
        setEditingId(null);
        setEditText("");
    }
    const deleteTask = (id : number) =>{
        const newTasks = tasks.filter((t) => t.id !== id)
        setTasks(newTasks);
        }
 
return(
    <>
    <h1>My ToDo List</h1>
    <div>
        <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Add a new task"
        style={{ flex: 1, padding: "6px 8px", borderRadius: 6, border: "1px solid #ccc",width: "40em",height:"2em" }}
        />
        <button onClick ={addTask} style ={{padding : "8px 16px", margin: "5px", borderRadius: 6, border: "none", background: "#2563eb", color: "#fff",}}>Add</button>        
    </div>
    <div>
        <ul style={{ listStyle: "none", padding: "3em" , margin:"20px"}}>
            {tasks.map((task) =>(                
                <li
                key ={task.id}
                style={{
              display: "flex",              
              gap: 10,
              padding: "8px 15px",
              marginBottom: 8,
              border: "1px solid #e5e5e5",
              borderRadius: 8,
              background: task.done ? "#f0fdf4" : "#fff",
              color: "#080365",
              width : "45em",
              textAlign:"left"            
            }}>
                    {editingId === task.id ? (
              <input
                type="text"
                value={editText}
                onChange={(e) => setEditText(e.target.value)}
                autoFocus
                style={{ flex: 1, padding: "6px 8px", borderRadius: 6, border: "1px solid #fff" }}
              />
            ) : (
              <span
                style={{
                  flex: 1,
                 
                  //textDecoration: task.done ? "line-through" : "none"                 
                }}
              >
                {task.description}
              </span>
            )}
            { editingId === task.id ? 
            (<button 
                onClick={() => saveEditTask(task.id)}
                style ={{padding : "8px 16px", margin: "5px", borderRadius: 6, border: "none", background: "#eab308", color: "#fff",}}>
                Save
            </button>)
            :
            ( <button 
                onClick ={() => editTask(task)}
                style ={{padding : "8px 16px", margin: "5px", borderRadius: 6, border: "none", background: "#eab308", color: "#fff",}}>
                Edit
              </button>) 
            }                    
                    <button 
                    onClick={()=>deleteTask(task.id)}
                    style ={{padding : "8px 16px", margin: "5px", borderRadius: 6, border: "none", background: "#ef4242", color: "#fff",}}>
                    Remove
                    </button>
                </li>
            ))}
        </ul>
    </div>
    </>
)

}
export default ToDoList
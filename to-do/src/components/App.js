
import React,{useState,useEffect} from "react";
import Main from './Main';
import AddItems from'./AddItems';
import AddItemList from './AddItemList';

function App() {
  const LOCAL_STORAGE_KEY= "tasks";
  const [tasks, setTasks]=useState(
    JSON.parse(localStorage.getItem(LOCAL_STORAGE_KEY)) ?? []
  );
  const addTask = (task) => {
    if (!task.trim()) {
      alert("Task cannot be empty");
      return;
    }
    setTasks([...tasks, task]);
    // console.log("Updated tasks:", [...tasks, task]);
  };
  const editTasks=(tasktoedit,newTaskValue)=>
  {
    const newEditList=tasks.map((task)=> task===tasktoedit?newTaskValue:task);
    setTasks(newEditList);
  }
 const removeTasks = (taskToDelete) => {
  const newItemList = tasks.filter((task) => task !== taskToDelete);
  setTasks(newItemList);
};

   useEffect(()=>
  {
   const retrivetasks=JSON.parse( localStorage.getItem(LOCAL_STORAGE_KEY));
  
// if(retrivetasks)setTasks(retrivetasks);
  },[])
  useEffect(()=>
  {
    localStorage.setItem(LOCAL_STORAGE_KEY,JSON.stringify(tasks));
    

  },[tasks])
  return (
    <div>
   <Main/>
   <AddItems onAdd={addTask} /> 
   <AddItemList tasks={tasks} getTasks={removeTasks}  editHandler={editTasks} />

    </div>
  );
}

export default App;

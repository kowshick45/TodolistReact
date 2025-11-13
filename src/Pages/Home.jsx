import React from 'react'
import Components from '../components/Components'
import { Link } from 'react-router-dom'
import { useState } from 'react'

function Pages() {
      
     const [Task,setTask]=useState('')
     const [Datetime,setDateTime] = useState('')
     const [Tasklist,setTasklist]=useState([])
     const [deletetask,setdeletetask]=useState([])
     function addtask(){
     if (Task === "" || Datetime === "")
     {
      alert("enter the Task and time");
      return;
     }
  
     const newTask={taskname:Task ,datetime:Datetime }
     setTasklist([...Tasklist,newTask])
    }

    function Deletetask(index) {
      const deleted = Tasklist[index];
      setdeletetask([...deletetask,deleted]);
    const updatedList = [...Tasklist]; 
    updatedList.splice(index, 1);     
    setTasklist(updatedList);
    }
     
  return (
    <div>

      <Components/>
      <h1>home</h1>
      <h3>Enter the appoinment</h3>
     <input  type ="text" placeholder="Add a task" onChange={(e) => setTask(e.target.value)}></input>
     <p>Enter the time and date of your appoinment</p>
     <input type="datetime-local" placeholder='Add the time and date' onChange={(e) => setDateTime(e.target.value)}></input>
     <button onClick={addtask}>Add Task</button>
     <ul>
       {Tasklist.map((item,index) => (
        <li key={index}>Task:{item.taskname}
                        date & time:{item.datetime}<button onClick={Deletetask}>Deletetask</button></li>))}




     </ul>
     </div>
  )
}

export default Pages
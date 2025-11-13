import React from 'react'
import Components from './Components';
import { useNavigate } from 'react-router-dom';
import { Link } from 'react-router-dom';

function Intro() {

    const Navigate = useNavigate();
   function Home(){
  
       Navigate('/Home');
   }

   function History(){
    Navigate('/History');
   }

   function ongoing(){
    Navigate('/ongoing-task');
   }
  return (
    <div>
       <Components/>

      <p> HI! this is a simple task manager where you can set your task and appoinments</p>
       <button  onClick={Home}>Go to home</button>
       <p>by clicking the button you can go to the history page</p>
       <button onClick={History}>History</button>
       <p>if you want to see your current tasks you can click on this button</p>
       <button onClick={ongoing}>Current-task</button>


    </div>
  )
}

export default Intro
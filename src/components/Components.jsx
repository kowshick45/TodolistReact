import React from 'react'
import { Link, Navigate, useNavigate} from 'react-router-dom';
import './Components.css'

function Components() {
   
  return (
    <div>
        <nav id="Navbar">
           <h1>personal task manager</h1>
           <ul  id='navbuttons'>
           <Link to = "/">intro</Link>
           <Link to = "/Home">Home</Link>
           <Link to = "/History">History</Link>
           <Link to = "/ongoing-task">current-task</Link>
           </ul>
        </nav>
       

    </div>
  )
}

export default Components
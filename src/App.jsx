import { useState } from 'react'
import Components from './components/Components'
import History from './Pages/History.jsx'
import Home from './Pages/Home.jsx'
import Current from './Pages/Ongoing.jsx'
import Intro from './components/intro.jsx'
import { BrowserRouter,Routes,Route } from 'react-router-dom'

function App() {
  

  return (
    <>
     <BrowserRouter><Routes>
        <Route path='/' element={<Intro/>}/>
        <Route path='/Home' element={<Home/>}/>
        <Route path='/History'element={<History/>}/>
        <Route path='/Ongoing-task' element={<Current/>}/>
      </Routes></BrowserRouter>
    </>
  )
}

export default App

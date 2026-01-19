import './App.css'
import {Routes, Route,} from 'react-router-dom'
import { Home } from './Pages/Home.jsx'
import { About } from './Pages/About.jsx'
import { Contact } from './Pages/Contact.jsx'
import { Task } from './Pages/Task.jsx'
import { Todo} from './Pages/Todo.jsx'

import { Nav } from './Components/Nav.jsx'




function App() {
 
  return (
    <>
   <Nav/>

    <Routes>
      <Route path='/' element = {<Home/>}/>
      <Route path='/about' element = {<About/>}/>
      <Route path='/contact' element = {<Contact/>}/>
      <Route path='/task' element = {<Task/>}/>
      <Route path='/todo' element = {<Todo/>}/>
    </Routes>

    </>

  )
}

export default App

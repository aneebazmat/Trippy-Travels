import {Routes, Route} from 'react-router-dom'
import './App.css'
import Navbar from './components/Navbar'
import About from './routes/About'
import Home from './routes/Home'
import Services from './routes/Services'
import Contact from './routes/Contact'

function App() {
  return (
    <>

    <Routes>

      <Route path='/' element={<Home/>}/>
      <Route path='/about' element={<About/>}/>
      <Route path='/service' element={<Services/>}/>
      <Route path='/contact' element={<Contact/>}/>

    </Routes>

     
  
     
    
     
    </>
  )
}

export default App

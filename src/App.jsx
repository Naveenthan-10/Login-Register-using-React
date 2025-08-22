import { useState } from 'react'
import './App.css'
import Login from './assets/login'
import Register from './register'

function App() {
    const [isLogin,setLogin]=useState(true)

  return (
    <div> 
      <div className='naxx'>      
         <button onClick={()=>setLogin(true)} >Login</button>
      
      <button onClick={()=>setLogin(false)}>Register</button>
 </div>
      <div>
        {isLogin?<Login></Login> :<Register></Register> }
      </div>
    </div> 

    
  )
}

export default App

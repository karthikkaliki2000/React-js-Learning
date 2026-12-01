import React from 'react'
import { useNavigate } from 'react-router-dom'
import Home from './Home';

const Success = () => {

    const navigate=useNavigate();
  return (
    <div>Success
    <button onClick={()=>navigate("/")}>Back To Home</button>
    
    </div>
  )
}

export default Success
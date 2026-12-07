import React from 'react'
import { useNavigate } from 'react-router-dom'
import Success from './Success';
import { useAuth } from '../context/Auth';

const Home = () => {

  const data=useAuth();

  const navigate=useNavigate();

  const navigateToSuccess=()=>{
    navigate("/success");
  }
  return (
    <div>
    Home

    <button onClick={navigateToSuccess}>Submit</button>
    
    </div>
  )
}

export default Home
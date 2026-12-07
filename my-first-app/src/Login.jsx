import { useState } from "react";
import { useAuth } from "./context/Auth";
import {replace, useNavigate} from 'react-router-dom'

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [user, setUser] = useState({ username: '', password: '' });


  const handleLogin = () => {
    // Simulate a successful login
    const userData = { username: user.username, password: user.password };
    login(userData);
    navigate('/',replace); // Redirect to home page after login
  };

  return (
    <div>
      <h2>Login</h2>
      <input type="text" placeholder="Username" onChange={(e) => setUser({ ...user, username: e.target.value })} />
      <input type="password" placeholder="Password" onChange={(e) => setUser({ ...user, password: e.target.value })}     />
      <br />
      <button onClick={handleLogin}>Login</button>
    </div>
  );
};

export default Login;
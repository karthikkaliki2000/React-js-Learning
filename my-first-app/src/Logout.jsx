import { useAuth } from "./context/Auth";
import { useNavigate } from "react-router-dom";

const Logout = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/', { replace: true }); // Redirect to home page after logout
  };

  return (
    <div>
        <h2>Logged out successfully!</h2>
     
    </div>
  );
};

export default Logout;

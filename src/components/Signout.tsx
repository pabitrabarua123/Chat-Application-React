import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const Signout = () => {
  const { setUser } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await fetch("http://localhost:5000/api/user/logout", {
        method: "POST",
        credentials: "include", // REQUIRED for jwt token to recieve in cookie from backend
      });

      // Clear user from context
      setUser(null);

      // Redirect to login
      navigate("/signin");
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  return (
    <button 
      onClick={handleLogout}
      className="w-full cursor-pointer px-5 py-2 bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors duration-200">
        Logout
    </button>
  )
};

export default Signout;
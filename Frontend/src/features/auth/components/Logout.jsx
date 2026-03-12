import React from "react";
import { useAuth } from "../hooks/useAuth";
import { useNavigate } from "react-router";
import "../style/logout.scss";


const Logout = () => {
  const { handleLogout } = useAuth();
  const navigate = useNavigate();

  async function handleLogoutClick() {
    try {
      const success = await handleLogout();

      if (success) {
        navigate("/login");
      }
    } catch (error) {
      console.error(error);
    }
  }

  return (
    <div className="logout-wrapper">
      <button className="logout-btn" onClick={handleLogoutClick}>
        Logout
      </button>
    </div>
  );
};

export default Logout;

import { NavLink } from "react-router-dom";
import LoginModel from "../pages/LoginModel";
import { useState } from "react";
import Login from "../pages/Login";
import '../App.css'

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  const token = localStorage.getItem("token");
  const isLoggedIn = !!token; // true if token exists

  const toggleLogin = () => {
    if (isLoggedIn) {
      // logout
      localStorage.removeItem("token");
      window.location.reload(); // refresh UI
    } else {
      // open login popup
      setIsOpen(true);
    }
  };

  return (
    <>
      <header>
        <h1>Food Recipe</h1>

        <nav style={{ display: "flex", gap: "20px", padding: "15px" }}>
          <NavLink to="/">Home</NavLink>
          <NavLink to="/myrecipe">My Recipe</NavLink>
          <NavLink to="/favourites">Favourite</NavLink>
        </nav>

        <button onClick={toggleLogin}>
          {isLoggedIn ? "Logout" : "Login"}
        </button>
      </header>

      {isOpen && (
        <LoginModel onClose={() => setIsOpen(false)}>
          <Login setIsOpen={setIsOpen} />
        </LoginModel>
      )}
    </>
  );
};

export default Header;

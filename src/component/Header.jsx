import { NavLink } from "react-router-dom";
import LoginModel from "../pages/LoginModel";
import { useState } from "react";
import Login from "../pages/Login";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleLogin = () => {
    setIsOpen(prev => !prev);   // 🔥 toggle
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
          {isOpen ? "Close" : "Login"}
        </button>
      </header>

      {isOpen && <LoginModel onClose={() => setIsOpen(false)}><Login></Login></LoginModel>}
    </>
  );
};

export default Header;

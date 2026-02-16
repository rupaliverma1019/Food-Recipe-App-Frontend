import { NavLink } from "react-router-dom";

const Header = () => {
  return (
    <>
  <h1>Food Recipe</h1>
    <nav style={{ display: "flex", gap: "20px", padding: "15px" }}>
        <NavLink to="/">Home</NavLink>
        <NavLink to="/myrecipe">My Recipe</NavLink>
        <NavLink to="/favourites">Favourite</NavLink>
        <NavLink to="/login">Login</NavLink>
      </nav>

    </>
    
  );
};

export default Header;

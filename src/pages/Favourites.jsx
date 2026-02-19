import { useEffect, useState } from "react";

const Favourites = () => {
  const [favourites, setFavourites] = useState([]);

  useEffect(() => {
    const savedFav = JSON.parse(localStorage.getItem("favourites")) || [];
    setFavourites(savedFav);
  }, []);

  return (
    <div className="recipe-card">
      <h2>My Favourite Recipes ❤️</h2>

      {favourites.length === 0 ? (
        <p>No favourites yet</p>
      ) : (
        favourites.map((recipe) => (
          <div key={recipe._id} className="card">
            <img
              src={`http://localhost:5000/images/${recipe.image}`}
              alt={recipe.title}
              width="200"
            />
            <h3>{recipe.title}</h3>
            <p>{recipe.ingrediants}</p>
          </div>
        ))
      )}
    </div>
  );
};

export default Favourites;

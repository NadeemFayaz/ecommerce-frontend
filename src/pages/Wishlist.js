import React, { useContext } from "react";
import { StoreContext } from "../context/StoreContext";

const Wishlist = () => {
  const { wishlist, removeFromWishlist } = useContext(StoreContext);

  return (
    <div className="wishlist-page">
      <h2>Your Wishlist</h2>
      {wishlist.length === 0 ? <p>No items in wishlist</p> : null}
      {wishlist.map((item) => (
        <div key={item.id} className="wishlist-item">
          <img src={item.image} alt={item.title} />
          <div>
            <h4>{item.title}</h4>
            <p>${item.price}</p>
          </div>
          <button onClick={() => removeFromWishlist(item.id)}>❌ Remove</button>
        </div>
      ))}
    </div>
  );
};

export default Wishlist;

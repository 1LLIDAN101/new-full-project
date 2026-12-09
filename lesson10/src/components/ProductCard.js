import React from "react";
import { Link } from "react-router-dom";
export default function ProductCard({ elem, addToCart }) {
  const handleRemoveProduct = async (id) => {
    try {
      const response = await fetch(
        `http://localhost:5000/api/product/deleteproduct/${id}`,
        {
          method: "DELETE",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(data),
        },
      );

      if(response.ok){
        alert("Товар удален")

      }else{
        alert("Ошибка при удалении товара")

      }


    } catch (err) {
      console.log("ошибка вервера - " + err);
      
    }
  };

  return (
    <>
      <Link to={`/product/${elem._id}`}>
        <div className="card">
          <div className="card_top">
            <img src={elem.image} />
          </div>
          <div className="card_bottom">
            <h2>{elem.title}</h2>
            <p>{elem.price}₽</p>
          </div>
        </div>
      </Link>
      <button onClick={() => addToCart(elem)}>Add to cart</button>
      <button onClick={() => addToCart(elem)}>Add to cart</button>

    </>
  );
}

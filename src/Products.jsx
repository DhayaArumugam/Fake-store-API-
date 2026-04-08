import React, { useEffect, useState } from "react";

function Products() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
      })
      .catch((error) => {
        console.log("Error:", error);
      });
  }, []);

  return (
    <div className="p-5 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold text-center mb-6 bg-light">Products</h1>

     
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {products.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-2xl shadow-md hover:shadow-xl transition duration-300 p-4"
          >
            <img
              src={item.image}
              alt={item.title}
              className="h-40 mx-auto object-contain mb-4 hover:scale-110"
            />

            <h2 className="text-lg font-semibold text-center  mb-2 line-clamp-2">
              {item.title}
            </h2>

            <p className="text-blue-600 font-bold text-lg text-center">
              ₹{item.price}
            </p>
             <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 mx-7 rounded">
              Add to Cart
              </button>
              <button className="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 mx-7  mt-5  rounded">
                Buy Now
              </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Products;
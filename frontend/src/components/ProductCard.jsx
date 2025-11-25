import React from "react";

export default function ProductCard({ product }) {
  return (
    <div className="bg-white rounded-xl shadow p-4 text-center">
      <img
        src={product.image}
        alt={product.name}
        className="h-40 w-full object-cover rounded mb-4"
        onError={(e) => (e.target.src = "https://via.placeholder.com/200")}
      />
      <h2 className="text-lg font-semibold mb-2">{product.name}</h2>
      <p className="text-gray-700 font-bold mb-2">₹{product.price}</p>
      <button className="bg-blue-600 text-white px-4 py-2 rounded">
        Add to Cart
      </button>
    </div>
  );
}

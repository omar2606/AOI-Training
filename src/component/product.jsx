import React from "react";
import { useState , useEffect } from "react";
import './products.css'


export default function product() {

    const[data , setData] =useState([])

   async function getdata() {
  try {
    const response = await fetch("https://dummyjson.com/products");

    if (!response.ok) {
      throw new Error("Failed to fetch products");
    }

    const result = await response.json();

    // Get the products array
    setData(result.products);
  } catch (error) {
    console.error("Fetch error:", error);
    setData([]);
  }
}
    useEffect(() => {
        getdata();
    }, []);
    
    console.log("Data state:", data);


 return (
  <div className="container">
    <h1 className="title">Products</h1>

    <div className="table-container">
      <table className="product-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Title</th>
            <th>Description</th>
            <th>Price</th>
            <th>Discount %</th>
            <th>Rating</th>
            <th>Stock</th>
            <th>Brand</th>
            <th>Category</th>
          </tr>
        </thead>

        <tbody>
          {data.map((item) => (
            <tr key={item.id}>
              <td>{item.id}</td>
              <td>{item.title}</td>
              <td>{item.description}</td>
              <td>${item.price}</td>
              <td>{item.discountPercentage}%</td>
              <td>⭐ {item.rating}</td>
              <td>{item.stock}</td>
              <td>{item.brand}</td>
              <td>{item.category}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);
}
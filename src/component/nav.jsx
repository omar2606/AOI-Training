import React from "react";
import './nav.css'
export default function Nav() {


  return (
    <nav className="navbar">
     <ul className="nav-links">
        <li><a href="/">Home</a></li>
        <li><a href="/about">About</a></li>
        <li><a href="/product">Product</a></li>
        <li><a href="/customers">Customers</a></li>
      </ul>
    </nav>
  );
}

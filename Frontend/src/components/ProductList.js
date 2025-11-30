import React from "react";
import iphoneImg from "../assets/iphone15.jpg";
import s23Img from "../assets/samsungs23.jpg";
import oneplusImg from "../assets/oneplus11.jpg";
import macbookImg from "../assets/macbookairm2.jpg";
import dellImg from "../assets/dellxps13.jpg";
import sonyImg from "../assets/sonywh.jpg";
import airpodsImg from "../assets/airpod2.jpg";
import watchImg from "../assets/applewatch9.jpg";
import ipadImg from "../assets/appleipod2.jpg";
import lenovoImg from "../assets/lenovolegion5.jpg";
import hpImg from "../assets/hpspectre360.jpg";
import canonImg from "../assets/canoncarera.jpg";
import nikonImg from "../assets/nikoncam.jpg";
import goproImg from "../assets/gopro1.jpg";
import xiaomiImg from "../assets/xiomipad6.jpg";
import asusImg from "../assets/rogmobile.jpg";
import msiImg from "../assets/msigamlp.jpg";
import samsungTabImg from "../assets/samsungtabs9.jpg";
import lgImg from "../assets/lgtv55.jpg";
import ps5Img from "../assets/ps5console.jpg";

const products = [
  { _id: "1", name: "iPhone 15", price: 79999, image: iphoneImg },
  { _id: "2", name: "Samsung Galaxy S23", price: 74999, image: s23Img },
  { _id: "3", name: "OnePlus 11", price: 58999, image: oneplusImg },
  { _id: "4", name: "MacBook Air M2", price: 114999, image: macbookImg },
  { _id: "5", name: "Dell XPS 13", price: 99999, image: dellImg },
  { _id: "6", name: "Sony WH-1000XM5", price: 29999, image: sonyImg },
  { _id: "7", name: "AirPods Pro 2", price: 26999, image: airpodsImg },
  { _id: "8", name: "Apple Watch Series 9", price: 41999, image: watchImg },
  { _id: "9", name: "iPad Pro 12.9", price: 112999, image: ipadImg },
  { _id: "10", name: "Lenovo Legion 5", price: 89999, image: lenovoImg },
  { _id: "11", name: "HP Spectre x360", price: 105999, image: hpImg },
  { _id: "12", name: "Canon EOS R10", price: 84999, image: canonImg },
  { _id: "13", name: "Nikon Z50", price: 79999, image: nikonImg },
  { _id: "14", name: "GoPro Hero 12", price: 45999, image: goproImg },
  { _id: "15", name: "Xiaomi Pad 6", price: 29999, image: xiaomiImg },
  { _id: "16", name: "Asus ROG Phone 7", price: 72999, image: asusImg },
  { _id: "17", name: "MSI Gaming Laptop", price: 124999, image: msiImg },
  { _id: "18", name: "Samsung Galaxy Tab S9", price: 92999, image: samsungTabImg },
  { _id: "19", name: "LG OLED TV 55\"", price: 154999, image: lgImg },
  { _id: "20", name: "PS5 Console", price: 49999, image: ps5Img },
];

const ProductList = ({ addToCart }) => {
  return (
    <div style={{ padding: 20 }}>
      <div className="grid">
        {products.map((product) => (
          <div key={product._id} className="card">
            <img src={product.image} alt={product.name} />
            <h3>{product.name}</h3>
            <p>₹{product.price}</p>
            <button onClick={() => addToCart(product)}>
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductList;

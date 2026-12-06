import React ,{useState} from "react";
import Productitem from "./Productitem";


const Shop = () => {
    let [product, setProduct] = useState({
    name: "Iphone8",
    price: 100000,
    description: "8GB RAM with 128GB",
  });
  
  return (
    <div>
      <h1>Welcome To My Shop</h1>
      <Productitem product={product}/>
    </div>
  );
};

export default Shop;

import React from 'react'
import Productdeepitem from './Productdeepitem';

const Productitem = ({product}) => {
    // console.log(props);
   console.log(product);
   
   
    
  return (
    <div>
        <h1>Dispalying Product Items</h1>
         <Productdeepitem
         deepname={product.name}
         deepprice={product.price}
         deepdesc={product.description}
         />
    </div>
  )
}

export default Productitem
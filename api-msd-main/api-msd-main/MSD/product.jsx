import React, { useEffect, useState } from 'react';
import axios from 'axios';

const Products = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios.get('https://api.simplecommerce.com/v1/products')
      .then(response => setProducts(response.data.products))
      .catch(error => console.error(error));
  }, []);

  return (
    <div className="product-page">
      {products.map(product => (
        <div key={product.id} className="product">
          <h4>{product.name}</h4>
          <p>${product.price}</p>
          <button>Add to Cart</button>
        </div>
      ))}
    </div>
  );
};

export default Products;

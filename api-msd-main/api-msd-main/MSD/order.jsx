import React, { useState } from 'react';
import axios from 'axios';

const Orders = () => {
  const [order, setOrder] = useState(null);

  const createOrder = () => {
    const newOrder = {
      customer_id: 501,
      items: [{ product_id: 101, quantity: 1 }],
      shipping_address: "123 Green Street, NY"
    };

    axios.post('https://api.simplecommerce.com/v1/orders', newOrder)
      .then(response => setOrder(response.data))
      .catch(error => console.error(error));
  };

  return (
    <div>
      <button onClick={createOrder}>Place Order</button>
      {order && (
        <div>
          <p>Order ID: {order.order_id}</p>
          <p>Status: {order.status}</p>
        </div>
      )}
    </div>
  );
};

export default Orders;

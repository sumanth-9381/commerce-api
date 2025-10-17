import React, { useEffect, useState } from 'react';
import axios from 'axios';

const OrderStatus = ({ orderId }) => {
  const [status, setStatus] = useState(null);

  useEffect(() => {
    axios.get(`https://api.simplecommerce.com/v1/orders/${orderId}/status`)
      .then(response => setStatus(response.data))
      .catch(error => console.error(error));
  }, [orderId]);

  if (!status) return <p>Loading...</p>;

  return (
    <div>
      <h3>Order #{status.order_id}</h3>
      <p>Status: {status.status}</p>
      <p>Estimated Delivery: {status.estimated_delivery}</p>
    </div>
  );
};

export default OrderStatus;

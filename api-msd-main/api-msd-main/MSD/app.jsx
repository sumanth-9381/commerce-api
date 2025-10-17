import React from 'react';
import Products from './components/Products';
import Orders from './components/Orders';
import OrderStatus from './components/OrderStatus';

function App() {
  return (
    <div>
      <h1>Simple Commerce</h1>
      <Products />
      <Orders />
      <OrderStatus orderId={9876} />
    </div>
  );
}

export default App;
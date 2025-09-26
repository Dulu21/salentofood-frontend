import React, { useEffect, useState } from 'react';

export default function ManageOrders() {
  const [orders, setOrders] = useState([]);

  // Funzione per fetchare gli ordini
  const fetchOrders = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/orders', {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (response.ok) {
        const data = await response.json();
        setOrders(data); 
      } else {
        console.error('Failed to fetch orders');
      }
    } catch (error) {
      console.error('Server error', error);
    }
  };

  useEffect(() => {
    fetchOrders(); 
  }, []);
  
  return (
    <div>
      <h2>Orders List</h2>
      <table>
        <thead>
          <tr>
            <th>Order ID</th>
            <th>User ID</th>
            <th>Address ID</th>
            <th>Total</th>
            <th>Status</th>
            <th>Order Date</th>
          </tr>
        </thead>
        <tbody>
          {orders.length > 0 ? (
            orders.map(order => (
              <tr key={order.id}>
                <td>{order.id}</td>
                <td>{order.utente_id}</td>
                <td>{order.indirizzo_id}</td>
                <td>{order.totale}</td>
                <td>{order.stato}</td>
                <td>{order.data_ordine}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="6">No orders available</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}  

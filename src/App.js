import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  // 1. Initial Product Data List
  const [products, setProducts] = useState([
    { _id: "1", title: "Wireless Mouse", description: "High precision optical wireless mouse.", price: 499, stock: 10 },
    { _id: "2", title: "Mechanical Keyboard", description: "RGB backlit mechanical gaming keyboard.", price: 1999, stock: 5 },
    { _id: "3", title: "Gaming Headphones", description: "Over-ear headphones with noise cancellation.", price: 1499, stock: 8 }
  ]);
  
  const [cart, setCart] = useState([]);
  const [orders, setOrders] = useState([
    { id: "ORD1024", total: 2498, status: "Shipped", items: "Wireless Mouse, Mechanical Keyboard" }
  ]);
  
  const [isAdmin, setIsAdmin] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newPrice, setNewPrice] = useState('');
  const [newDesc, setNewDesc] = useState('');

  // 2. Fetch from backend safely (No warnings here pa!)
  useEffect(() => {
    axios.get('http://localhost:5000/api/products')
      .then(res => {
        if (res.data && res.data.length > 0) {
          setProducts(res.data);
        }
      })
      .catch(err => console.log("Backend offline or no data, using local list."));
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // 3. User & Admin Actions
  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  const handleCheckout = () => {
    if (cart.length === 0) return alert("Your cart is empty!");
    
    const totalAmount = cart.reduce((sum, item) => sum + item.price, 0);
    const newOrder = {
      id: "ORD" + Math.floor(Math.random() * 9000 + 1000),
      total: totalAmount,
      status: "Pending",
      items: cart.map(i => i.title).join(", ")
    };

    setOrders([...orders, newOrder]);
    setCart([]); 
    alert("🎉 Order Placed Successfully! Your order is being tracked.");
  };

  const handleAddProduct = (e) => {
    e.preventDefault();
    if (!newTitle || !newPrice) return alert("Please fill details");

    const addedProduct = {
      _id: String(products.length + 1),
      title: newTitle,
      description: newDesc || "No description provided.",
      price: Number(newPrice),
      stock: 5
    };

    setProducts([...products, addedProduct]);
    setNewTitle('');
    setNewPrice('');
    setNewDesc('');
    alert("📦 Product added to catalog safely!");
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif', maxWidth: '1200px', margin: '0 auto' }}>
      
      {/* 💳 Top Header */}
      <header style={{ 
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        background: '#0056b3', color: 'white', padding: '15px 30px', borderRadius: '8px'
      }}>
        <h2 style={{ margin: 0 }}>Thiranex E-Commerce Platform</h2>
        <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
          <button 
            onClick={() => setIsAdmin(!isAdmin)}
            style={{ background: '#ffc107', color: '#333', border: 'none', padding: '8px 12px', borderRadius: '5px', fontWeight: 'bold', cursor: 'pointer' }}
          >
            Switch to {isAdmin ? "User View" : "Admin Dashboard"}
          </button>
          <h3 style={{ margin: 0 }}>🛒 Cart ({cart.length})</h3>
        </div>
      </header>

      {/* 🛑 Conditional Rendering Layout */}
      {!isAdmin ? (
        <main style={{ marginTop: '30px' }}>
          <h3 style={{ borderBottom: '2px solid #0056b3', paddingBottom: '10px' }}>Product Catalog</h3>
          <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap', marginTop: '20px' }}>
            {products.map(p => (
              <div key={p._id} style={{ border: '1px solid #ddd', padding: '20px', borderRadius: '8px', width: '220px', background: '#f9f9f9' }}>
                <h4>{p.title}</h4>
                <p style={{ color: '#666', fontSize: '14px' }}>{p.description}</p>
                <p style={{ fontWeight: 'bold', color: '#0056b3' }}>₹{p.price}</p>
                <button onClick={() => addToCart(p)} style={{ background: '#28a745', color: 'white', border: 'none', padding: '8px 12px', borderRadius: '5px', cursor: 'pointer', width: '100%' }}>
                  Add to Cart
                </button>
              </div>
            ))}
          </div>

          {/* Checkout Button Layout */}
          {cart.length > 0 && (
            <div style={{ marginTop: '40px', padding: '20px', background: '#e9ecef', borderRadius: '8px' }}>
              <h4>Review Order Items</h4>
              <ul>
                {cart.map((item, index) => <li key={index}>{item.title} - ₹{item.price}</li>)}
              </ul>
              <button onClick={handleCheckout} style={{ background: '#0056b3', color: 'white', border: 'none', padding: '12px 20px', borderRadius: '5px', fontSize: '16px', fontWeight: 'bold', cursor: 'pointer' }}>
                Place Order & Track
              </button>
            </div>
          )}
        </main>
      ) : (
        <main style={{ marginTop: '30px' }}>
          <h3 style={{ borderBottom: '2px solid #dc3545', color: '#dc3545', paddingBottom: '10px' }}>Admin Panel - Product & Order Management</h3>
          
          {/* Add Product Form */}
          <div style={{ background: '#f8f9fa', padding: '20px', borderRadius: '8px', marginBottom: '30px', border: '1px solid #dc3545' }}>
            <h4>Add New Product (Admin Dashboard Action)</h4>
            <div style={{ display: 'flex', gap: '15px', flexWrap: 'wrap' }}>
              <input type="text" placeholder="Product Title" value={newTitle} onChange={e => setNewTitle(e.target.value)} style={{ padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }} />
              <input type="number" placeholder="Price" value={newPrice} onChange={e => setNewPrice(e.target.value)} style={{ padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }} />
              <input type="text" placeholder="Description" value={newDesc} onChange={e => setNewDesc(e.target.value)} style={{ padding: '8px', borderRadius: '4px', border: '1px solid #ccc', width: '300px' }} />
              <button onClick={handleAddProduct} style={{ background: '#dc3545', color: 'white', border: 'none', padding: '8px 15px', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}>Save Product</button>
            </div>
          </div>

          {/* Live Order Tracking Table */}
          <h4>Live Order Tracking Screen</h4>
          <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '10px' }}>
            <thead>
              <tr style={{ background: '#343a40', color: 'white', textAlign: 'left' }}>
                <th style={{ padding: '10px' }}>Order ID</th>
                <th style={{ padding: '10px' }}>Items</th>
                <th style={{ padding: '10px' }}>Total Price</th>
                <th style={{ padding: '10px' }}>Live Status</th>
              </tr>
            </thead>
            <tbody>
              {orders.map(o => (
                <tr key={o.id} style={{ borderBottom: '1px solid #ddd' }}>
                  <td style={{ padding: '10px' }}>{o.id}</td>
                  <td style={{ padding: '10px' }}>{o.items}</td>
                  <td style={{ padding: '10px' }}>₹{o.total}</td>
                  <td style={{ padding: '10px' }}><span style={{ background: o.status === 'Pending' ? '#ffc107' : '#28a745', color: 'white', padding: '3px 8px', borderRadius: '3px', fontSize: '12px' }}>{o.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </main>
      )}
    </div>
  );
}

export default App;
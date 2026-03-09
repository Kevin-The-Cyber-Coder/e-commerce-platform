import { useState, useEffect } from 'react';
import axios from 'axios';

function Home() {
  const [products, setProducts] = useState([]);
  const [page, setPage] = useState(1);

  useEffect(() => {
    axios.get(`http://localhost:5000/products?page=${page}`).then(res => setProducts(res.data));
  }, [page]);

  return (
    <div>
      <h1>Products</h1>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)' }}>
        {products.map(p => (
          <div key={p._id}>
            <img src={p.imageUrl} alt={p.name} width="200" />
            <h3>{p.name}</h3>
            <p>${p.price}</p>
            <button onClick={() => addToCart(p._id)}>Add to Cart</button>
          </div>
        ))}
      </div>
      <button onClick={() => setPage(page - 1)} disabled={page === 1}>Prev</button>
      <button onClick={() => setPage(page + 1)}>Next</button>
    </div>
  );
}

// Helper (move to separate file later)
async function addToCart(productId) {
  const token = localStorage.getItem('token');
  if (!token) return alert('Login first');
  await axios.post('http://localhost:5000/cart/add', { productId, quantity: 1 }, { headers: { Authorization: `Bearer ${token}` } });
}

export default Home;
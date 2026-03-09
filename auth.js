import { useState } from 'react';
import axios from 'axios';

function Auth() {
  const [isLogin, setIsLogin] = useState(true);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = async () => {
    const endpoint = isLogin ? '/login' : '/signup';
    try {
      const res = await axios.post(`http://localhost:5000${endpoint}`, { username, password });
      if (res.data.token) localStorage.setItem('token', res.data.token); // Save token
      window.location.href = '/dashboard';
    } catch (err) {
      alert('Error');
    }
  };

  return (
    <div>
      <h2>{isLogin ? 'Login' : 'Signup'}</h2>
      <input placeholder="Username" onChange={e => setUsername(e.target.value)} />
      <input type="password" placeholder="Password" onChange={e => setPassword(e.target.value)} />
      <button onClick={handleSubmit}>Submit</button>
      <button onClick={() => setIsLogin(!isLogin)}>Toggle to {isLogin ? 'Signup' : 'Login'}</button>
    </div>
  );
}
export default Auth;
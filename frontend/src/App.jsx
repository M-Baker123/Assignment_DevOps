import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import axios from 'axios';
import './App.css';

const API = 'http://localhost:5000/api';

export default function App() {
  const [user, setUser] = useState(null);

  return (
    <Router>
      <Routes>
        <Route path="/" element={user ? <Navigate to="/counter" replace /> : <Login setUser={setUser} />} />
        <Route path="/login" element={user ? <Navigate to="/counter" replace /> : <Login setUser={setUser} />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/counter" element={user ? <TextCounter user={user} setUser={setUser} /> : <Navigate to="/login" replace />} />
        <Route path="*" element={<Navigate to={user ? "/counter" : "/login"} replace />} />
      </Routes>
    </Router>
  );
}

function Login({ setUser }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const res = await axios.post(`${API}/login`, { username, password });
      setUser(res.data.user);
      navigate('/counter', { replace: true });
    } catch (err) {
      setError(err.response?.data?.error || 'Login failed');
    }
  };

  return (
    <div className="card">
      <h1>Login</h1>
      <p>Sign in to continue</p>
      {error && <div className="error">{error}</div>}
      <form onSubmit={handleSubmit}>
        <input placeholder="Username" value={username} onChange={(e) => setUsername(e.target.value)} required />
        <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        <button type="submit">Log In</button>
      </form>
      <button className="secondary" onClick={() => navigate('/signup')}>No account? Sign Up</button>
    </div>
  );
}

function Signup() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await axios.post(`${API}/signup`, { username, password });
      navigate('/login');
    } catch (err) {
      setError(err.response?.data?.error || 'Signup failed');
    }
  };

  return (
    <div className="card">
      <h1>Sign Up</h1>
      <p>Create a new account</p>
      {error && <div className="error">{error}</div>}
      <form onSubmit={handleSubmit}>
        <input placeholder="Choose Username" value={username} onChange={(e) => setUsername(e.target.value)} required />
        <input type="password" placeholder="Choose Password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        <button type="submit">Create Account</button>
      </form>
      <button className="secondary" onClick={() => navigate('/login')}>Have an account? Login</button>
    </div>
  );
}

function TextCounter({ user, setUser }) {
  const [text, setText] = useState('');
  const navigate = useNavigate();

  const trimmed = text.trim();
  const wordCount = trimmed ? trimmed.split(/\s+/).length : 0;
  const lineCount = text.length === 0 ? 0 : text.split(/\r\n|\r|\n/).length;

  const handleLogout = () => {
    setUser(null);
    navigate('/login', { replace: true });
  };

  return (
    <div className="card">
      <h1>Text Analyzer</h1>
      <p>Logged in as {user.username} — paste your text below</p>
      <textarea
        rows={6}
        placeholder="Paste or type text here..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        style={{
          width: '100%',
          padding: '0.7rem',
          borderRadius: '6px',
          border: '1px solid #475569',
          background: '#0f172a',
          color: '#f8fafc',
          resize: 'vertical',
          marginBottom: '1rem',
        }}
      />
      <div style={{ display: 'flex', justifyContent: 'space-around', marginBottom: '1.25rem' }}>
        <div>
          <strong>Words</strong>
          <div>{wordCount}</div>
        </div>
        <div>
          <strong>Lines</strong>
          <div>{lineCount}</div>
        </div>
      </div>
      <button className="secondary" onClick={handleLogout}>Log Out</button>
    </div>
  );
}
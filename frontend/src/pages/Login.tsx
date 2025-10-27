// src/pages/Login.tsx
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import api from './axiosConfig';

export default function Login() {
  const nav = useNavigate();
  const [user, setUser] = useState('');
  const [pass, setPass] = useState('');
  const [err, setErr] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErr(null);
    const basic = btoa(`${user}:${pass}`);
    try {
      await api.get('/api/auth/validar', {
        headers: { Authorization: `Basic ${basic}` },
      });
      localStorage.setItem('auth', basic);
      nav('/', { replace: true });
    } catch {
      setErr('Usuario o contraseña incorrectos');
      localStorage.removeItem('auth');
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ display:'grid', gap:8, maxWidth:280 }}>
      <input value={user} onChange={e=>setUser(e.target.value)} placeholder="Usuario" />
      <input value={pass} onChange={e=>setPass(e.target.value)} placeholder="Contraseña" type="password" />
      <button type="submit">Ingresar</button>
      {err && <small style={{ color:'red' }}>{err}</small>}
    </form>
  );
}

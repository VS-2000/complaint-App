import React, { useState, useContext } from 'react';
import API from '../api/api';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
export default function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const { login } = useContext(AuthContext);
    const navigate = useNavigate();
    const submit = async (e) => {
        e.preventDefault();
        try {
            const res = await API.post('/auth/login', { email, password });
            login(res.data.token, res.data.user);
            // redirect to role-based dashboard
            if (res.data.user.role === 'admin') navigate('/admin'); else navigate('/student');

        } catch (err) { alert(err.response?.data?.msg || 'Login failed'); }
    };
    return (
        <form onSubmit={submit}>
            <h2>Login</h2>
            <input value={email} onChange={e => setEmail(e.target.value)}
                placeholder="email" />
            <input value={password} onChange={e => setPassword(e.target.value)}
                placeholder="password" type="password" />
            <button>Login</button>
        </form>
    );
}

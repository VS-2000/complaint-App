import React, { useState, useContext } from 'react';
import API from '../api/api';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
export default function Register() {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const { login } = useContext(AuthContext);
    const navigate = useNavigate();
    const submit = async (e) => {
        e.preventDefault();
        try {
            const res = await API.post('/auth/register', { name, email, password });
            login(res.data.token, res.data.user);
            navigate('/student');
        } catch (err) { alert(err.response?.data?.msg || 'Register failed'); }
    };
    return (
        <form onSubmit={submit}>
            <h2>Register</h2>
            <input value={name} onChange={e => setName(e.target.value)}
                placeholder="Name" />
            <input value={email} onChange={e => setEmail(e.target.value)}
                placeholder="Email" />
            <input value={password} onChange={e => setPassword(e.target.value)}

placeholder="Password" type="password" />
            <button>Register</button>
        </form>
    );
}
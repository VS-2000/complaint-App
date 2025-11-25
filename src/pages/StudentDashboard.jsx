import React, { useEffect, useState, useContext } from 'react';
import API from '../api/api';
import { AuthContext } from '../context/AuthContext';
export default function StudentDashboard(){
const { user } = useContext(AuthContext);
const [complaints, setComplaints] = useState([]);
const [title,setTitle]=useState('');
const [desc,setDesc]=useState('');
const load = async ()=>{
const res = await API.get('/complaints');
setComplaints(res.data);
};
useEffect(()=>{ if(user) load(); }, [user]);
const create = async (e)=>{
e.preventDefault();
const res = await API.post('/complaints', { title, description: desc });
setComplaints(prev => [res.data, ...prev]);
setTitle(''); setDesc('');
};
return (
<div>
<h2>Welcome {user?.name}</h2>
<form onSubmit={create}>
<input value={title} onChange={e=>setTitle(e.target.value)}
placeholder="Title" />
<textarea value={desc} onChange={e=>setDesc(e.target.value)}
placeholder="Description" />
<button>Create Complaint</button>
</form>
<h3>Your Complaints</h3>
{complaints.map(c => (
<div key={c._id}>
<h4>{c.title} — {c.status}</h4>
<p>{c.description}</p>
11
</div>
))}
</div>
);
}

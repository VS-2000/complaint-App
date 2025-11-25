import React, { useEffect, useState } from 'react';
import API from '../api/api';
export default function AdminDashboard(){
const [complaints, setComplaints] = useState([]);
const load = async ()=>{
const res = await API.get('/complaints');
setComplaints(res.data);
};
useEffect(()=>{ load(); }, []);
const updateStatus = async (id, status) => {
await API.put(`/complaints/${id}`, { status });
load();
};
return (
<div>
<h2>Admin Dashboard</h2>
{complaints.map(c => (
<div key={c._id}>
<h4>{c.title} — {c.status}</h4>
<p>{c.description}</p>
<button onClick={()=>updateStatus(c._id,'in-progress')}>In Progress</
button>
<button onClick={()=>updateStatus(c._id,'resolved')}>Resolve</button>
</div>
))}
</div>
);
}

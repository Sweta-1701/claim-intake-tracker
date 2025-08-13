import { useState } from 'react';
export default function ClaimForm() {
  const [form, setForm] = useState({ name: '', issueType: '', description: '', status: '' });
  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = async e => {
    e.preventDefault();
    await fetch('/api/claims', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) });
    alert('Claim submitted!');
  };
  return (
    <form onSubmit={handleSubmit}>
      <input name="name" placeholder="Name" onChange={handleChange} required />
      <input name="issueType" placeholder="Issue Type" onChange={handleChange} required />
      <textarea name="description" placeholder="Description" onChange={handleChange} required />
      <select name="status" onChange={handleChange} required>
        <option value="">Select Status</option>
        <option value="Open">Open</option>
        <option value="Resolved">Resolved</option>
        <option value="Pending">Pending</option>
      </select>
      <button type="submit">Submit</button>
    </form>
  );
}

import { useState } from "react";

export default function Login({ onLogin }) {
  const [form, setForm] = useState({ name: "", email: "" });

  const submit = e => {
    e.preventDefault();
    if (!form.name ||!form.email) return alert("Fill both fields");
    onLogin(form);
  };

  return (
    <section className="section center">
      <form className="card" onSubmit={submit}>
        <h2>Login</h2>
        <input placeholder="Name" value={form.name} onChange={e => setForm({...form, name: e.target.value})} />
        <input placeholder="Email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} />
        <button type="submit">Enter</button>
      </form>
    </section>
  );
}
// src/pages/Form.jsx
import React, { useState } from "react";

export default function FormPage() {
  const [form, setForm] = useState({ username: "", email: "", phone: "" });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const e = {};
    if (!form.username.trim()) e.username = "Name is required";
    if (!form.email.trim()) e.email = "Email is required";
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = "Invalid email";
    if (!form.phone.trim()) e.phone = "Phone is required";
    else if (!/^\d{10}$/.test(form.phone)) e.phone = "Phone must be 10 digits";
    return e;
  };

  const onChange = (k) => (ev) => {
    setForm(prev => ({ ...prev, [k]: ev.target.value }));
    setErrors(prev => ({ ...prev, [k]: undefined }));
  };

  const onSubmit = (ev) => {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length === 0) {
      setSubmitted(true);
    } else {
      setSubmitted(false);
    }
  };

  return (
    <div className="max-w-xl">
      <h2 className="text-2xl font-bold mb-4">User Form</h2>

      {submitted && (
        <div className="mb-4 p-3 bg-green-100 border border-green-300 rounded">
          Form submitted successfully!
        </div>
      )}

      <form onSubmit={onSubmit} className="space-y-3 bg-white p-4 rounded shadow">
        <div>
          <label className="block mb-1">Name</label>
          <input value={form.username} onChange={onChange("username")} className="w-full p-2 border rounded" />
          {errors.username && <div className="text-red-600 text-sm mt-1">{errors.username}</div>}
        </div>

        <div>
          <label className="block mb-1">Email</label>
          <input value={form.email} onChange={onChange("email")} className="w-full p-2 border rounded" />
          {errors.email && <div className="text-red-600 text-sm mt-1">{errors.email}</div>}
        </div>

        <div>
          <label className="block mb-1">Phone</label>
          <input value={form.phone} onChange={onChange("phone")} className="w-full p-2 border rounded" />
          {errors.phone && <div className="text-red-600 text-sm mt-1">{errors.phone}</div>}
        </div>

        <div className="flex gap-2">
          <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded">Submit</button>
          <button type="button" onClick={() => { setForm({ username: "", email: "", phone: "" }); setErrors({}); setSubmitted(false); }} className="px-4 py-2 bg-gray-300 rounded">Reset</button>
        </div>
      </form>
    </div>
  );
}

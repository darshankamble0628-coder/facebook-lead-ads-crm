import { useState } from "react";

function LeadForm({ addLead }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [status, setStatus] = useState("New");

  const handleSubmit = () => {
    if (!name || !email || !phone) {
      alert("Please fill all fields");
      return;
    }

    const newLead = {
      id: Date.now(),
      name,
      email,
      phone,
      status,
    };

    addLead(newLead);

    setName("");
    setEmail("");
    setPhone("");
    setStatus("New");
  };

  return (
    <div id="add-lead"
     className="lead-form">
      <h2>Add New Lead</h2>

      <input
        type="text"
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        type="text"
        placeholder="Phone"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
      />

      <select
        value={status}
        onChange={(e) => setStatus(e.target.value)}
      >
        <option>New</option>
        <option>Contacted</option>
        <option>Converted</option>
      </select>

      <button onClick={handleSubmit}>Add Lead</button>
    </div>
  );
}

export default LeadForm;
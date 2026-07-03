import { useState } from "react";
import Navbar from "../components/Navbar";
import LeadForm from "../components/LeadForm";
import LeadTable from "../components/LeadTable";
import "../styles/Dashboard.css";

function Dashboard() {
  const [leads, setLeads] = useState([
  
  {
    id: 1,
    name: "Rahul Patil",
    email: "rahul@gmail.com",
    phone: "9876543210",
    status: "New",
  },
  {
    id: 2,
    name: "Priya Sharma",
    email: "priya@gmail.com",
    phone: "9876543211",
    status: "Contacted",
  },
  {
    id: 3,
    name: "Amit Verma",
    email: "amit@gmail.com",
    phone: "9876543212",
    status: "Converted",
  },
  {
    id: 4,
    name: "Sneha Joshi",
    email: "sneha@gmail.com",
    phone: "9876543213",
    status: "New",
  },
  {
    id: 5,
    name: "Rohan Kulkarni",
    email: "rohan@gmail.com",
    phone: "9876543214",
    status: "Contacted",
  },
  {
    id: 6,
    name: "Anjali Desai",
    email: "anjali@gmail.com",
    phone: "9876543215",
    status: "Converted",
  },
  {
    id: 7,
    name: "Karan Singh",
    email: "karan@gmail.com",
    phone: "9876543216",
    status: "New",
  },
  {
    id: 8,
    name: "Neha Patil",
    email: "neha@gmail.com",
    phone: "9876543217",
    status: "Contacted",
  },
  {
    id: 9,
    name: "Vikas Mehta",
    email: "vikas@gmail.com",
    phone: "9876543218",
    status: "Converted",
  },
  {
    id: 10,
    name: "Pooja Nair",
    email: "pooja@gmail.com",
    phone: "9876543219",
    status: "New",
  },
]);


  // Search State
  const [search, setSearch] = useState("");

  // Add Lead
  const addLead = (newLead) => {
    setLeads([...leads, newLead]);
  };

  // Delete Lead
  const deleteLead = (id) => {
    setLeads(leads.filter((lead) => lead.id !== id));
  };

  // Edit Lead
  const editLead = (id, updatedLead) => {
    setLeads(
      leads.map((lead) =>
        lead.id === id ? { ...lead, ...updatedLead } : lead
      )
    );
  };

  // Search Filter
  const filteredLeads = leads.filter((lead) => {
    const text = search.toLowerCase();

    return (
      lead.name.toLowerCase().includes(text) ||
      lead.email.toLowerCase().includes(text) ||
      lead.phone.includes(search) ||
      lead.status.toLowerCase().includes(text)
    );
  });

  return (
    <>
      <Navbar />

      <div className="dashboard">
        <h1>Dashboard</h1>

        {/* Dashboard Cards */}
        <div className="card">
          <h2>{leads.length}</h2>
          <p>Total Leads</p>
        </div>

        <div className="card">
          <h2>{leads.filter((lead) => lead.status === "New").length}</h2>
          <p>New Leads</p>
        </div>

        <div className="card">
          <h2>{leads.filter((lead) => lead.status === "Contacted").length}</h2>
          <p>Contacted</p>
        </div>

        <div className="card">
          <h2>{leads.filter((lead) => lead.status === "Converted").length}</h2>
          <p>Converted</p>
        </div>

        <LeadForm addLead={addLead} />

        <br />

        {/* Lead List Header + Search */}
        <div className="lead-header">
         

          <input
            type="text"
            placeholder="🔍 Search Lead..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="search-box"
          />
        </div>

        <LeadTable
          leads={filteredLeads}
          deleteLead={deleteLead}
          editLead={editLead}
        />
      </div>
    </>
  );
}

export default Dashboard;
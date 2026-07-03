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
  ]);

  const addLead = (newLead) => {
    setLeads([...leads, newLead]);
  };

  const deleteLead = (id) => {
    setLeads(leads.filter((lead) => lead.id !== id));
  };
  const editLead = (id, updatedLead) => {
    setLeads(
        leads.map((lead) => lead.id === id ?
    { ...lead, ...updatedLead } : lead
   )
 );
  };
  
  return (
    <>
      <Navbar />

      <div className="dashboard">
        <h1>Dashboard</h1>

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

        <LeadTable leads={leads} deleteLead={deleteLead} editLead={editLead} />
      </div>
    </>
  );
}

export default Dashboard;
import React, { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-hot-toast";
import { Pie } from "react-chartjs-2";
import { CheckCircle, Clock3, Mail } from "lucide-react";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";
import AdminPage, { AdminSection } from "../../components/Admin/AdminPage";

ChartJS.register(ArcElement, Tooltip, Legend);

function ContactAnalysis() {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const token = localStorage.getItem("token");

  const fetchContacts = async () => {
    try {
      const res = await axios.get(
        `${import.meta.env.VITE_BACKEND_URL}/api/contact`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      if (res.data.success) {
        setContacts(res.data.contacts);
      } else {
        toast.error("Failed to fetch contacts");
      }
    } catch (err) {
      console.error(err);
      toast.error("Server error while fetching contacts");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchContacts();
  }, []);

  const total = contacts.length;
  const resolved = contacts.filter((c) => c.resolved).length;
  const pending = total - resolved;

  const data = {
    labels: ["Pending", "Resolved"],
    datasets: [
      {
        label: "# of Messages",
        data: [pending, resolved],
        backgroundColor: ["#F87171", "#34D399"],
        borderColor: ["#F87171", "#34D399"],
        borderWidth: 1,
      },
    ],
  };

  return (
    <AdminPage
      title="Contact message analysis"
      description="A quick view of unresolved vs resolved messages so support load is visible from inside the admin workspace."
      stats={[
        { icon: Mail, label: "Total messages", value: total, hint: "all time" },
        { icon: CheckCircle, label: "Resolved", value: resolved, hint: "handled" },
        { icon: Clock3, label: "Pending", value: pending, hint: "needs response" },
      ]}
    >
      <AdminSection title="Status distribution" description="This chart updates from the live contact records already used in the admin contact manager.">
        {loading ? (
          <p className="text-[#6d5f4b]">Loading analysis...</p>
        ) : (
          <div className="mx-auto max-w-2xl premium-panel p-6">
            <h2 className="mb-4 text-xl font-semibold text-primary">Message Status Distribution</h2>
            <Pie data={data} />
          </div>
        )}
      </AdminSection>
    </AdminPage>
  );
}

export default ContactAnalysis;

// Components/SuperAdmin/Pages/AffiliatesAdmin.jsx
import { useEffect, useState, useContext } from "react";
import axios from "axios";
import { AppContext } from "../../../../Context/Global_Context";
import { motion } from "framer-motion";
import toast from "react-hot-toast";

export default function AffiliatesAdmin() {
  const { backendUrl } = useContext(AppContext);
  const [loading, setLoading] = useState(false);
  const [affiliates, setAffiliates] = useState([]);
  const [payouts, setPayouts] = useState([]);

  const fetchAll = async () => {
    setLoading(true);
    try {
      const [a, p] = await Promise.all([
        axios.get(`${backendUrl}/api/affiliate/client/affiliates`, { withCredentials: true }),
        axios.get(`${backendUrl}/api/affiliate/client/payouts`, { withCredentials: true }),
      ]);
      setAffiliates(a.data.affiliates || []);
      setPayouts(p.data.payouts || []);
    } catch (e) {
      toast.error("Failed to load affiliates");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchAll(); }, []);

  const approve = async (id) => {
    await axios.patch(`${backendUrl}/api/affiliate/client/affiliates/${id}/approve`, {}, { withCredentials: true });
    toast.success("Approved");
    fetchAll();
  };
  const reject = async (id) => {
    await axios.patch(`${backendUrl}/api/affiliate/client/affiliates/${id}/reject`, {}, { withCredentials: true });
    toast.success("Rejected");
    fetchAll();
  };

  const payNow = async (affiliateId) => {
    const amount = prompt("Pay amount (₹)");
    if (!amount) return;
    await axios.post(`${backendUrl}/api/affiliate/client/payouts`, {
      affiliateId, amount: Number(amount), method: "manual", reference: `OS4U-${Date.now()}`
    }, { withCredentials: true });
    toast.success("Payout recorded");
    fetchAll();
  };

  return (
    <div className="p-6 space-y-8">
      <h1 className="text-2xl font-bold">Affiliates</h1>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Stat label="Total Affiliates" value={affiliates.length} />
        <Stat label="Approved" value={affiliates.filter(a=>a.status==="approved").length} />
        <Stat label="Pending" value={affiliates.filter(a=>a.status==="pending").length} />
        <Stat label="Payouts" value={payouts.length} />
      </div>

      <div className="bg-white rounded-xl border shadow-sm overflow-hidden">
        <div className="px-4 py-3 border-b font-semibold">Affiliate List</div>
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead className="bg-gray-50">
              <tr>
                <Th>User</Th><Th>Code</Th><Th>Status</Th>
                <Th>Clicks</Th><Th>Signups</Th><Th>Orders</Th>
                <Th>Revenue</Th><Th>Unpaid</Th><Th>Actions</Th>
              </tr>
            </thead>
            <tbody>
              {affiliates.map(a => (
                <tr key={a._id} className="border-t">
                  <Td>{a.userId?.firstname} <div className="text-gray-500">{a.userId?.email}</div></Td>
                  <Td><code className="px-2 py-1 bg-gray-100 rounded">{a.referralCode}</code></Td>
                  <Td>
                    <span className={`px-2 py-1 rounded text-xs ${a.status==="approved"?"bg-green-100 text-green-700":a.status==="pending"?"bg-yellow-100 text-yellow-700":"bg-red-100 text-red-700"}`}>
                      {a.status}
                    </span>
                  </Td>
                  <Td>{a.clicks}</Td>
                  <Td>{a.signups}</Td>
                  <Td>{a.orders}</Td>
                  <Td>₹{a.revenueAttributed}</Td>
                  <Td>₹{a.earnings}</Td>
                  <Td className="space-x-2">
                    {a.status==="pending" && (
                      <>
                        <Btn onClick={()=>approve(a._id)} color="green">Approve</Btn>
                        <Btn onClick={()=>reject(a._id)} color="red">Reject</Btn>
                      </>
                    )}
                    {a.status==="approved" && (
                      <Btn onClick={()=>payNow(a._id)} color="indigo">Pay</Btn>
                    )}
                  </Td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Payout table */}
      <div className="bg-white rounded-xl border shadow-sm overflow-hidden">
        <div className="px-4 py-3 border-b font-semibold">Payouts</div>
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead className="bg-gray-50">
              <tr><Th>ID</Th><Th>Affiliate</Th><Th>Amount</Th><Th>Status</Th><Th>Reference</Th><Th>Date</Th></tr>
            </thead>
            <tbody>
              {payouts.map(p=>(
                <tr key={p._id} className="border-t">
                  <Td>{p._id.slice(-6)}</Td>
                  <Td>{p.affiliateId?.referralCode}</Td>
                  <Td>₹{p.amount}</Td>
                  <Td>{p.status}</Td>
                  <Td>{p.reference}</Td>
                  <Td>{new Date(p.createdAt).toLocaleString()}</Td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}

const Stat = ({ label, value }) => (
  <motion.div initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} className="p-4 bg-white rounded-xl border shadow-sm">
    <div className="text-gray-500 text-sm">{label}</div>
    <div className="text-2xl font-bold">{value}</div>
  </motion.div>
);

const Th = ({ children }) => <th className="text-left px-4 py-2 font-semibold">{children}</th>;
const Td = ({ children }) => <td className="px-4 py-2 align-top">{children}</td>;
const Btn = ({ children, color="gray", ...rest }) => (
  <button
    {...rest}
    className={`px-3 py-1 rounded-md text-white bg-${color}-600 hover:bg-${color}-700`}
  >
    {children}
  </button>
);

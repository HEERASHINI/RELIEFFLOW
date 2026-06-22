import { motion } from 'framer-motion';
import { StatCard } from '@/components/StatCard';
import { useData } from '@/contexts/DataContext';
import { useAuth } from '@/contexts/AuthContext';
import { Package, Heart, Users, CheckCircle, ClipboardList, Building2 } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const COLORS = ['hsl(160,84%,39%)', 'hsl(38,92%,50%)', 'hsl(210,100%,52%)', 'hsl(0,84%,60%)'];

export default function AdminDashboard() {
  const { donations, inventory, tasks, distributions } = useData();
  const { users } = useAuth();

  const pendingUsers = users.filter(u => u.approvalStatus === 'pending').length;
  const totalReceived = inventory.reduce((s, i) => s + i.totalReceived, 0);
  const totalDistributed = inventory.reduce((s, i) => s + i.distributed, 0);

  const categoryData = inventory.reduce((acc, item) => {
    const existing = acc.find(a => a.name === item.category);
    if (existing) { existing.value += item.totalReceived; }
    else { acc.push({ name: item.category, value: item.totalReceived }); }
    return acc;
  }, [] as { name: string; value: number }[]);

  const barData = [
    { name: 'Received', value: totalReceived },
    { name: 'Distributed', value: totalDistributed },
    { name: 'Remaining', value: totalReceived - totalDistributed },
  ];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold font-display">Admin Dashboard</h1>
        <p className="text-muted-foreground">Overview of relief operations</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total Donations" value={donations.length} icon={Heart} color="accent" />
        <StatCard title="Inventory Items" value={totalReceived} icon={Package} color="primary" />
        <StatCard title="Distributions" value={distributions.length} icon={CheckCircle} color="info" />
        <StatCard title="Pending Approvals" value={pendingUsers} icon={Users} color="destructive" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-card rounded-xl border p-6">
          <h3 className="font-display font-semibold mb-4">Inventory Overview</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={barData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(220,13%,91%)" />
              <XAxis dataKey="name" fontSize={12} />
              <YAxis fontSize={12} />
              <Tooltip />
              <Bar dataKey="value" fill="hsl(160,84%,39%)" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="bg-card rounded-xl border p-6">
          <h3 className="font-display font-semibold mb-4">By Category</h3>
          {categoryData.length > 0 ? (
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie data={categoryData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={90} label>
                  {categoryData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-[250px] flex items-center justify-center text-muted-foreground">No data yet</div>
          )}
        </div>
      </div>
    </motion.div>
  );
}

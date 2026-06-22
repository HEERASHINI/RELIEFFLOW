import { useData } from '@/contexts/DataContext';
import { useAuth } from '@/contexts/AuthContext';
import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts';

const COLORS = ['hsl(160,84%,39%)', 'hsl(38,92%,50%)', 'hsl(210,100%,52%)', 'hsl(0,84%,60%)', 'hsl(280,70%,50%)'];

export default function AdminAnalytics() {
  const { donations, inventory, tasks, distributions } = useData();
  const { users } = useAuth();

  const receivedVsDistributed = inventory.map(i => ({
    name: i.itemName,
    received: i.totalReceived,
    distributed: i.distributed,
  }));

  const tasksByStatus = [
    { name: 'Assigned', value: tasks.filter(t => t.status === 'assigned').length },
    { name: 'Accepted', value: tasks.filter(t => t.status === 'accepted').length },
    { name: 'Completed', value: tasks.filter(t => t.status === 'completed').length },
  ].filter(t => t.value > 0);

  const roleBreakdown = [
    { name: 'Donors', value: users.filter(u => u.role === 'donor').length },
    { name: 'Volunteers', value: users.filter(u => u.role === 'volunteer').length },
    { name: 'Managers', value: users.filter(u => u.role === 'manager').length },
  ].filter(r => r.value > 0);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold font-display">Analytics</h1>
        <p className="text-muted-foreground">Detailed insights into relief operations</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-card rounded-xl border p-6">
          <h3 className="font-display font-semibold mb-4">Received vs Distributed</h3>
          {receivedVsDistributed.length > 0 ? (
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={receivedVsDistributed}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(220,13%,91%)" />
                <XAxis dataKey="name" fontSize={12} />
                <YAxis fontSize={12} />
                <Tooltip />
                <Bar dataKey="received" fill="hsl(160,84%,39%)" name="Received" radius={[4, 4, 0, 0]} />
                <Bar dataKey="distributed" fill="hsl(38,92%,50%)" name="Distributed" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          ) : <div className="h-[280px] flex items-center justify-center text-muted-foreground">No inventory data</div>}
        </div>

        <div className="bg-card rounded-xl border p-6">
          <h3 className="font-display font-semibold mb-4">Users by Role</h3>
          {roleBreakdown.length > 0 ? (
            <ResponsiveContainer width="100%" height={280}>
              <PieChart>
                <Pie data={roleBreakdown} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={100} label>
                  {roleBreakdown.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          ) : <div className="h-[280px] flex items-center justify-center text-muted-foreground">No user data</div>}
        </div>

        <div className="bg-card rounded-xl border p-6">
          <h3 className="font-display font-semibold mb-4">Task Progress</h3>
          {tasksByStatus.length > 0 ? (
            <ResponsiveContainer width="100%" height={280}>
              <PieChart>
                <Pie data={tasksByStatus} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={60} outerRadius={100} label>
                  {tasksByStatus.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          ) : <div className="h-[280px] flex items-center justify-center text-muted-foreground">No tasks yet</div>}
        </div>

        <div className="bg-card rounded-xl border p-6">
          <h3 className="font-display font-semibold mb-4">Summary</h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center p-3 rounded-lg bg-muted">
              <span className="text-sm">Total Donations</span>
              <span className="font-bold font-display">{donations.length}</span>
            </div>
            <div className="flex justify-between items-center p-3 rounded-lg bg-muted">
              <span className="text-sm">Total Distributions</span>
              <span className="font-bold font-display">{distributions.length}</span>
            </div>
            <div className="flex justify-between items-center p-3 rounded-lg bg-muted">
              <span className="text-sm">Active Volunteers</span>
              <span className="font-bold font-display">{users.filter(u => u.role === 'volunteer' && u.approvalStatus === 'approved').length}</span>
            </div>
            <div className="flex justify-between items-center p-3 rounded-lg bg-muted">
              <span className="text-sm">Beneficiaries Served</span>
              <span className="font-bold font-display">{distributions.length}</span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

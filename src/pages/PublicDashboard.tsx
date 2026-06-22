import { useData } from '@/contexts/DataContext';
import { StatCard } from '@/components/StatCard';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Shield, Heart, Package, Users, Building2, CheckCircle, BarChart3 } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Button } from '@/components/ui/button';

const COLORS = ['hsl(160,84%,39%)', 'hsl(38,92%,50%)', 'hsl(210,100%,52%)', 'hsl(0,84%,60%)'];

export default function PublicDashboard() {
  const { donations, inventory, distributions } = useData();

  const totalReceived = inventory.reduce((s, i) => s + i.totalReceived, 0);
  const totalDistributed = inventory.reduce((s, i) => s + i.distributed, 0);
  const totalRemaining = totalReceived - totalDistributed;

  const categoryData = inventory.reduce((acc, item) => {
    const existing = acc.find(a => a.name === item.category);
    if (existing) existing.value += item.totalReceived;
    else acc.push({ name: item.category, value: item.totalReceived });
    return acc;
  }, [] as { name: string; value: number }[]);

  const barData = [
    { name: 'Received', value: totalReceived },
    { name: 'Distributed', value: totalDistributed },
    { name: 'Remaining', value: totalRemaining },
  ];

  // Count unique relief centers
  const reliefCenters = new Set(distributions.map(d => d.reliefCenter)).size;

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <header className="gradient-hero text-primary-foreground relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 right-20 w-96 h-96 rounded-full bg-primary blur-3xl" />
          <div className="absolute bottom-10 left-20 w-64 h-64 rounded-full bg-accent blur-3xl" />
        </div>
        <div className="container mx-auto px-4 py-8 relative z-10">
          <nav className="flex items-center justify-between mb-16">
            <div className="flex items-center gap-2">
              <Shield className="h-8 w-8 text-primary" />
              <span className="text-xl font-bold font-display">ReliefFlow</span>
            </div>
            <Link to="/auth">
              <Button variant="outline" className="border-primary/30 text-primary-foreground hover:bg-primary/10">
                Sign In
              </Button>
            </Link>
          </nav>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h1 className="text-4xl md:text-5xl font-bold font-display mb-4">
              Transparent Relief Distribution
            </h1>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Real-time tracking of disaster relief operations. Every donation counted, every distribution verified.
            </p>
          </motion.div>
        </div>
      </header>

      {/* Stats */}
      <section className="container mx-auto px-4 -mt-8 relative z-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
            <StatCard title="Total Donations" value={donations.length} icon={Heart} color="accent" />
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            <StatCard title="Items Received" value={totalReceived} icon={Package} color="primary" />
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
            <StatCard title="Distributed" value={totalDistributed} icon={CheckCircle} color="info" />
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
            <StatCard title="Beneficiaries" value={distributions.length} icon={Users} color="accent" />
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
            <StatCard title="Relief Centers" value={reliefCenters} icon={Building2} color="primary" />
          </motion.div>
        </div>
      </section>

      {/* Charts */}
      <section className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="bg-card rounded-xl border p-6"
          >
            <h3 className="font-display font-semibold mb-4 flex items-center gap-2">
              <BarChart3 className="h-5 w-5 text-primary" /> Inventory Overview
            </h3>
            {totalReceived > 0 ? (
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={barData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(220,13%,91%)" />
                  <XAxis dataKey="name" fontSize={12} />
                  <YAxis fontSize={12} />
                  <Tooltip />
                  <Bar dataKey="value" fill="hsl(160,84%,39%)" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-[300px] flex items-center justify-center text-muted-foreground">
                Data will appear when donations are processed
              </div>
            )}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="bg-card rounded-xl border p-6"
          >
            <h3 className="font-display font-semibold mb-4">Distribution by Category</h3>
            {categoryData.length > 0 ? (
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie data={categoryData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={110} label>
                    {categoryData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-[300px] flex items-center justify-center text-muted-foreground">
                Category data will appear here
              </div>
            )}
          </motion.div>
        </div>
      </section>

      {/* Remaining Stock */}
      <section className="container mx-auto px-4 pb-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="bg-card rounded-xl border p-6"
        >
          <h3 className="font-display font-semibold mb-4">Current Stock Levels</h3>
          {inventory.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {inventory.map(item => (
                <div key={item.id} className="p-4 rounded-lg bg-muted">
                  <div className="text-sm text-muted-foreground capitalize">{item.category}</div>
                  <div className="font-semibold font-display">{item.itemName}</div>
                  <div className="mt-2 flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">Remaining</span>
                    <span className="font-bold text-primary">{item.remaining}</span>
                  </div>
                  <div className="mt-1 h-2 bg-muted-foreground/20 rounded-full overflow-hidden">
                    <div
                      className="h-full gradient-primary rounded-full transition-all"
                      style={{ width: `${item.totalReceived > 0 ? (item.remaining / item.totalReceived) * 100 : 0}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center text-muted-foreground py-8">No inventory data yet</div>
          )}
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="gradient-hero text-primary-foreground py-8">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-2 mb-2">
            <Shield className="h-5 w-5 text-primary" />
            <span className="font-display font-semibold">ReliefFlow</span>
          </div>
          <p className="text-sm text-muted-foreground">
            Ensuring transparency, fairness, and accountability in disaster relief.
          </p>
        </div>
      </footer>
    </div>
  );
}

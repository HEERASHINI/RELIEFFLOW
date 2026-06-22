import { StatCard } from '@/components/StatCard';
import { useData } from '@/contexts/DataContext';
import { useAuth } from '@/contexts/AuthContext';
import { ScanFace, CheckCircle, Package } from 'lucide-react';
import { motion } from 'framer-motion';

export default function ManagerDashboard() {
  const { distributions, inventory } = useData();
  const { user } = useAuth();
  const myDistributions = distributions.filter(d => d.managerId === user?.id);
  const totalRemaining = inventory.reduce((s, i) => s + i.remaining, 0);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold font-display">Manager Dashboard</h1>
        <p className="text-muted-foreground">Relief center operations</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard title="My Distributions" value={myDistributions.length} icon={CheckCircle} color="primary" />
        <StatCard title="Face Verified" value={myDistributions.filter(d => d.faceDescriptor).length} icon={ScanFace} color="info" />
        <StatCard title="Stock Available" value={totalRemaining} icon={Package} color="accent" />
      </div>
    </motion.div>
  );
}

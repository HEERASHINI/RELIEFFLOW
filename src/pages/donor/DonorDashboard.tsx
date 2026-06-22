import { StatCard } from '@/components/StatCard';
import { useData } from '@/contexts/DataContext';
import { useAuth } from '@/contexts/AuthContext';
import { Heart, CheckCircle, Clock } from 'lucide-react';
import { motion } from 'framer-motion';

export default function DonorDashboard() {
  const { donations } = useData();
  const { user } = useAuth();
  const myDonations = donations.filter(d => d.donorId === user?.id);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold font-display">Donor Dashboard</h1>
        <p className="text-muted-foreground">Track your contributions</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard title="Total Donations" value={myDonations.length} icon={Heart} color="accent" />
        <StatCard title="Approved" value={myDonations.filter(d => d.status === 'approved').length} icon={CheckCircle} color="primary" />
        <StatCard title="Pending" value={myDonations.filter(d => d.status === 'pending').length} icon={Clock} color="info" />
      </div>
    </motion.div>
  );
}

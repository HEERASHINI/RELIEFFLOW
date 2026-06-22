import { StatCard } from '@/components/StatCard';
import { useData } from '@/contexts/DataContext';
import { useAuth } from '@/contexts/AuthContext';
import { ClipboardList, CheckCircle, Clock } from 'lucide-react';
import { motion } from 'framer-motion';

export default function VolunteerDashboard() {
  const { tasks } = useData();
  const { user } = useAuth();
  const myTasks = tasks.filter(t => t.volunteerId === user?.id);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold font-display">Volunteer Dashboard</h1>
        <p className="text-muted-foreground">Your assigned tasks</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard title="Total Tasks" value={myTasks.length} icon={ClipboardList} color="info" />
        <StatCard title="Completed" value={myTasks.filter(t => t.status === 'completed').length} icon={CheckCircle} color="primary" />
        <StatCard title="Pending" value={myTasks.filter(t => t.status === 'assigned').length} icon={Clock} color="accent" />
      </div>
    </motion.div>
  );
}

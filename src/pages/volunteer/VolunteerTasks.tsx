import { useData } from '@/contexts/DataContext';
import { useAuth } from '@/contexts/AuthContext';
import { StatusBadge } from '@/components/StatusBadge';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { toast } from 'sonner';
import { motion } from 'framer-motion';

export default function VolunteerTasks() {
  const { tasks, updateTaskStatus } = useData();
  const { user } = useAuth();
  const myTasks = tasks.filter(t => t.volunteerId === user?.id);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold font-display">My Tasks</h1>
        <p className="text-muted-foreground">View and update your assigned tasks</p>
      </div>
      <div className="bg-card rounded-xl border overflow-hidden">
        <Table>
          <TableHeader><TableRow><TableHead>Task</TableHead><TableHead>Location</TableHead><TableHead>Status</TableHead><TableHead>Actions</TableHead></TableRow></TableHeader>
          <TableBody>
            {myTasks.length === 0 ? (
              <TableRow><TableCell colSpan={4} className="text-center text-muted-foreground py-8">No tasks assigned yet</TableCell></TableRow>
            ) : myTasks.map(t => (
              <TableRow key={t.id}>
                <TableCell className="font-medium">{t.description}</TableCell>
                <TableCell>{t.location}</TableCell>
                <TableCell><StatusBadge status={t.status} /></TableCell>
                <TableCell>
                  {t.status === 'assigned' && <Button size="sm" onClick={() => { updateTaskStatus(t.id, 'accepted'); toast.success('Task accepted'); }}>Accept</Button>}
                  {t.status === 'accepted' && <Button size="sm" className="gradient-primary" onClick={() => { updateTaskStatus(t.id, 'completed'); toast.success('Task completed!'); }}>Complete</Button>}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </motion.div>
  );
}

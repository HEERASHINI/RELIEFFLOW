import { useState } from 'react';
import { useData } from '@/contexts/DataContext';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { StatusBadge } from '@/components/StatusBadge';
import { toast } from 'sonner';
import { motion } from 'framer-motion';
import { Plus } from 'lucide-react';

export default function AdminTasks() {
  const { tasks, addTask } = useData();
  const { users } = useAuth();
  const volunteers = users.filter(u => u.role === 'volunteer' && u.approvalStatus === 'approved');
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ volunteerId: '', description: '', location: '' });

  const handleAssign = () => {
    if (!form.volunteerId || !form.description) { toast.error('Fill required fields'); return; }
    const vol = volunteers.find(v => v.id === form.volunteerId);
    addTask({ ...form, volunteerName: vol?.name || 'Unknown' });
    toast.success('Task assigned');
    setForm({ volunteerId: '', description: '', location: '' });
    setOpen(false);
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold font-display">Task Management</h1>
          <p className="text-muted-foreground">Assign tasks to volunteers</p>
        </div>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button className="gradient-primary"><Plus className="h-4 w-4 mr-2" />Assign Task</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader><DialogTitle>Assign Task</DialogTitle></DialogHeader>
            <div className="space-y-4">
              <div><Label>Volunteer</Label>
                <Select value={form.volunteerId} onValueChange={v => setForm(f => ({ ...f, volunteerId: v }))}>
                  <SelectTrigger><SelectValue placeholder="Select volunteer" /></SelectTrigger>
                  <SelectContent>
                    {volunteers.length === 0 ? <SelectItem value="none" disabled>No approved volunteers</SelectItem> :
                      volunteers.map(v => <SelectItem key={v.id} value={v.id}>{v.name}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div><Label>Task Description</Label><Input value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} /></div>
              <div><Label>Location</Label><Input value={form.location} onChange={e => setForm(f => ({ ...f, location: e.target.value }))} /></div>
              <Button onClick={handleAssign} className="w-full gradient-primary">Assign</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>
      <div className="bg-card rounded-xl border overflow-hidden">
        <Table>
          <TableHeader><TableRow><TableHead>Volunteer</TableHead><TableHead>Task</TableHead><TableHead>Location</TableHead><TableHead>Status</TableHead></TableRow></TableHeader>
          <TableBody>
            {tasks.length === 0 ? (
              <TableRow><TableCell colSpan={4} className="text-center text-muted-foreground py-8">No tasks assigned</TableCell></TableRow>
            ) : tasks.map(t => (
              <TableRow key={t.id}>
                <TableCell className="font-medium">{t.volunteerName}</TableCell>
                <TableCell>{t.description}</TableCell>
                <TableCell>{t.location}</TableCell>
                <TableCell><StatusBadge status={t.status} /></TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </motion.div>
  );
}

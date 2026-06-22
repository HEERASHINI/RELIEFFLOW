import { useAuth } from '@/contexts/AuthContext';
import { StatusBadge } from '@/components/StatusBadge';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { toast } from 'sonner';
import { motion } from 'framer-motion';

export default function AdminUsers() {
  const { users, updateUserStatus } = useAuth();
  const nonAdmins = users.filter(u => u.role !== 'admin');

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold font-display">User Management</h1>
        <p className="text-muted-foreground">Approve or reject user registrations</p>
      </div>
      <div className="bg-card rounded-xl border overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Role</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {nonAdmins.length === 0 ? (
              <TableRow><TableCell colSpan={5} className="text-center text-muted-foreground py-8">No users registered yet</TableCell></TableRow>
            ) : nonAdmins.map(u => (
              <TableRow key={u.id}>
                <TableCell className="font-medium">{u.name}</TableCell>
                <TableCell>{u.email}</TableCell>
                <TableCell className="capitalize">{u.role}</TableCell>
                <TableCell><StatusBadge status={u.approvalStatus} /></TableCell>
                <TableCell>
                  {u.approvalStatus === 'pending' && (
                    <div className="flex gap-2">
                      <Button size="sm" onClick={() => { updateUserStatus(u.id, 'approved'); toast.success(`${u.name} approved`); }}>Approve</Button>
                      <Button size="sm" variant="destructive" onClick={() => { updateUserStatus(u.id, 'rejected'); toast.error(`${u.name} rejected`); }}>Reject</Button>
                    </div>
                  )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </motion.div>
  );
}

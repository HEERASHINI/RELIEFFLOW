import { useData } from '@/contexts/DataContext';
import { useAuth } from '@/contexts/AuthContext';
import { StatusBadge } from '@/components/StatusBadge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { motion } from 'framer-motion';

export default function DonorHistory() {
  const { donations } = useData();
  const { user } = useAuth();
  const myDonations = donations.filter(d => d.donorId === user?.id);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold font-display">My Donations</h1>
        <p className="text-muted-foreground">Track your donation status</p>
      </div>
      <div className="bg-card rounded-xl border overflow-hidden">
        <Table>
          <TableHeader><TableRow><TableHead>Item</TableHead><TableHead>Qty</TableHead><TableHead>Category</TableHead><TableHead>Location</TableHead><TableHead>Status</TableHead><TableHead>Date</TableHead></TableRow></TableHeader>
          <TableBody>
            {myDonations.length === 0 ? (
              <TableRow><TableCell colSpan={6} className="text-center text-muted-foreground py-8">No donations yet</TableCell></TableRow>
            ) : myDonations.map(d => (
              <TableRow key={d.id}>
                <TableCell className="font-medium">{d.itemName}</TableCell>
                <TableCell>{d.quantity}</TableCell>
                <TableCell className="capitalize">{d.category}</TableCell>
                <TableCell>{d.location}</TableCell>
                <TableCell><StatusBadge status={d.status} /></TableCell>
                <TableCell>{new Date(d.createdAt).toLocaleDateString()}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </motion.div>
  );
}

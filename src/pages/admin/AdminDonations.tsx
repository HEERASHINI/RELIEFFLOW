import { useData } from '@/contexts/DataContext';
import { StatusBadge } from '@/components/StatusBadge';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { toast } from 'sonner';
import { motion } from 'framer-motion';

export default function AdminDonations() {
  const { donations, updateDonationStatus, addInventoryItem } = useData();

  const handleApprove = (d: typeof donations[0]) => {
    updateDonationStatus(d.id, 'approved');
    addInventoryItem({
      itemName: d.itemName,
      category: d.category,
      totalReceived: d.quantity,
      distributed: 0,
      remaining: d.quantity,
    });
    toast.success(`Donation approved and added to inventory`);
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold font-display">Donation Management</h1>
        <p className="text-muted-foreground">Review and approve donor submissions</p>
      </div>
      <div className="bg-card rounded-xl border overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Donor</TableHead>
              <TableHead>Item</TableHead>
              <TableHead>Qty</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Location</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {donations.length === 0 ? (
              <TableRow><TableCell colSpan={7} className="text-center text-muted-foreground py-8">No donations yet</TableCell></TableRow>
            ) : donations.map(d => (
              <TableRow key={d.id}>
                <TableCell className="font-medium">{d.donorName}</TableCell>
                <TableCell>{d.itemName}</TableCell>
                <TableCell>{d.quantity}</TableCell>
                <TableCell className="capitalize">{d.category}</TableCell>
                <TableCell>{d.location}</TableCell>
                <TableCell><StatusBadge status={d.status} /></TableCell>
                <TableCell>
                  {d.status === 'pending' && (
                    <div className="flex gap-2">
                      <Button size="sm" onClick={() => handleApprove(d)}>Approve</Button>
                      <Button size="sm" variant="outline" onClick={() => { updateDonationStatus(d.id, 'collected'); toast.info('Marked as collected'); }}>Collected</Button>
                    </div>
                  )}
                  {d.status === 'approved' && (
                    <Button size="sm" variant="outline" onClick={() => { updateDonationStatus(d.id, 'collected'); toast.info('Marked as collected'); }}>Mark Collected</Button>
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

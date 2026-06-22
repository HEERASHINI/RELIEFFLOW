import { useData } from '@/contexts/DataContext';
import { useAuth } from '@/contexts/AuthContext';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { motion } from 'framer-motion';

export default function ManagerHistory() {
  const { distributions } = useData();
  const { user } = useAuth();
  const myDistributions = distributions.filter(d => d.managerId === user?.id);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold font-display">Distribution History</h1>
        <p className="text-muted-foreground">Your distribution records</p>
      </div>
      <div className="bg-card rounded-xl border overflow-hidden">
        <Table>
          <TableHeader><TableRow><TableHead>Beneficiary</TableHead><TableHead>Items</TableHead><TableHead>Center</TableHead><TableHead>Date</TableHead><TableHead>Verified</TableHead></TableRow></TableHeader>
          <TableBody>
            {myDistributions.length === 0 ? (
              <TableRow><TableCell colSpan={5} className="text-center text-muted-foreground py-8">No distributions yet</TableCell></TableRow>
            ) : myDistributions.map(d => (
              <TableRow key={d.id}>
                <TableCell className="font-medium">{d.beneficiaryName}</TableCell>
                <TableCell>{d.items.map(i => `${i.name} (${i.quantity})`).join(', ')}</TableCell>
                <TableCell>{d.reliefCenter}</TableCell>
                <TableCell>{new Date(d.timestamp).toLocaleDateString()}</TableCell>
                <TableCell>{d.faceDescriptor ? <span className="badge-approved">✓</span> : <span className="badge-pending">—</span>}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </motion.div>
  );
}

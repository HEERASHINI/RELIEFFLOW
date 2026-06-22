import { useData } from '@/contexts/DataContext';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { motion } from 'framer-motion';

export default function AdminDistributions() {
  const { distributions } = useData();

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold font-display">Distribution Logs</h1>
        <p className="text-muted-foreground">All relief distributions</p>
      </div>
      <div className="bg-card rounded-xl border overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Beneficiary</TableHead>
              <TableHead>Items</TableHead>
              <TableHead>Relief Center</TableHead>
              <TableHead>Manager</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Face Verified</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {distributions.length === 0 ? (
              <TableRow><TableCell colSpan={6} className="text-center text-muted-foreground py-8">No distributions yet</TableCell></TableRow>
            ) : distributions.map(d => (
              <TableRow key={d.id}>
                <TableCell className="font-medium">{d.beneficiaryName}</TableCell>
                <TableCell>{d.items.map(i => `${i.name} (${i.quantity})`).join(', ')}</TableCell>
                <TableCell>{d.reliefCenter}</TableCell>
                <TableCell>{d.managerName}</TableCell>
                <TableCell>{new Date(d.timestamp).toLocaleDateString()}</TableCell>
                <TableCell>{d.faceDescriptor ? <span className="badge-approved">✓ Verified</span> : <span className="badge-pending">No face</span>}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </motion.div>
  );
}

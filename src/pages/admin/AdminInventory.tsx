import { useState } from 'react';
import { useData } from '@/contexts/DataContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { toast } from 'sonner';
import { motion } from 'framer-motion';
import { Plus } from 'lucide-react';

const categories = ['food', 'medical', 'clothing', 'shelter', 'hygiene', 'other'];

export default function AdminInventory() {
  const { inventory, addInventoryItem } = useData();
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ itemName: '', category: 'food', totalReceived: 0 });

  const handleAdd = () => {
    if (!form.itemName || form.totalReceived <= 0) { toast.error('Fill all fields'); return; }
    addInventoryItem({ ...form, distributed: 0, remaining: form.totalReceived });
    toast.success('Item added to inventory');
    setForm({ itemName: '', category: 'food', totalReceived: 0 });
    setOpen(false);
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold font-display">Inventory</h1>
          <p className="text-muted-foreground">Track stock levels</p>
        </div>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button className="gradient-primary"><Plus className="h-4 w-4 mr-2" />Add Stock</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader><DialogTitle>Add Inventory Item</DialogTitle></DialogHeader>
            <div className="space-y-4">
              <div><Label>Item Name</Label><Input value={form.itemName} onChange={e => setForm(f => ({ ...f, itemName: e.target.value }))} /></div>
              <div><Label>Category</Label>
                <Select value={form.category} onValueChange={v => setForm(f => ({ ...f, category: v }))}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>{categories.map(c => <SelectItem key={c} value={c} className="capitalize">{c}</SelectItem>)}</SelectContent>
                </Select>
              </div>
              <div><Label>Quantity</Label><Input type="number" value={form.totalReceived} onChange={e => setForm(f => ({ ...f, totalReceived: Number(e.target.value) }))} /></div>
              <Button onClick={handleAdd} className="w-full gradient-primary">Add to Inventory</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>
      <div className="bg-card rounded-xl border overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Item</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Received</TableHead>
              <TableHead>Distributed</TableHead>
              <TableHead>Remaining</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {inventory.length === 0 ? (
              <TableRow><TableCell colSpan={5} className="text-center text-muted-foreground py-8">No inventory items</TableCell></TableRow>
            ) : inventory.map(i => (
              <TableRow key={i.id}>
                <TableCell className="font-medium">{i.itemName}</TableCell>
                <TableCell className="capitalize">{i.category}</TableCell>
                <TableCell>{i.totalReceived}</TableCell>
                <TableCell>{i.distributed}</TableCell>
                <TableCell className="font-semibold">{i.remaining}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </motion.div>
  );
}

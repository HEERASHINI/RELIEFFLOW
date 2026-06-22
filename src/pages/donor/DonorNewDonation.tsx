import { useState } from 'react';
import { useData } from '@/contexts/DataContext';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from 'sonner';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const categories = ['food', 'medical', 'clothing', 'shelter', 'hygiene', 'other'];

export default function DonorNewDonation() {
  const { addDonation } = useData();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ itemName: '', quantity: 1, category: 'food', location: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.itemName || !form.location) { toast.error('Please fill all fields'); return; }
    addDonation({
      donorId: user!.id,
      donorName: user!.name,
      ...form,
    });
    toast.success('Donation submitted! Awaiting admin approval.');
    navigate('/donor/history');
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-lg space-y-6">
      <div>
        <h1 className="text-2xl font-bold font-display">Submit Donation</h1>
        <p className="text-muted-foreground">Fill in your donation details</p>
      </div>
      <form onSubmit={handleSubmit} className="bg-card rounded-xl border p-6 space-y-4">
        <div><Label>Item Name</Label><Input value={form.itemName} onChange={e => setForm(f => ({ ...f, itemName: e.target.value }))} required placeholder="e.g. Rice bags" /></div>
        <div><Label>Quantity</Label><Input type="number" min={1} value={form.quantity} onChange={e => setForm(f => ({ ...f, quantity: Number(e.target.value) }))} required /></div>
        <div><Label>Category</Label>
          <Select value={form.category} onValueChange={v => setForm(f => ({ ...f, category: v }))}>
            <SelectTrigger><SelectValue /></SelectTrigger>
            <SelectContent>{categories.map(c => <SelectItem key={c} value={c} className="capitalize">{c}</SelectItem>)}</SelectContent>
          </Select>
        </div>
        <div><Label>Pickup Location</Label><Input value={form.location} onChange={e => setForm(f => ({ ...f, location: e.target.value }))} required placeholder="Address or area" /></div>
        <Button type="submit" className="w-full gradient-primary">Submit Donation</Button>
      </form>
    </motion.div>
  );
}

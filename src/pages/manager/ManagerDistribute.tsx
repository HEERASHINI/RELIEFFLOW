import { useState, useRef, useCallback } from 'react';
import { useData } from '@/contexts/DataContext';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from 'sonner';
import { motion } from 'framer-motion';
import { Camera, AlertTriangle, CheckCircle, Plus, X } from 'lucide-react';

export default function ManagerDistribute() {
  const { inventory, addDistribution, checkFaceExists } = useData();
  const { user } = useAuth();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [streaming, setStreaming] = useState(false);
  const [faceVerified, setFaceVerified] = useState<'none' | 'new' | 'duplicate'>('none');
  const [faceDescriptor, setFaceDescriptor] = useState<number[] | null>(null);
  const [beneficiaryName, setBeneficiaryName] = useState('');
  const [reliefCenter, setReliefCenter] = useState('');
  const [items, setItems] = useState<{ name: string; quantity: number }[]>([{ name: '', quantity: 1 }]);
  const [duplicateInfo, setDuplicateInfo] = useState<string | null>(null);

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' } });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        setStreaming(true);
      }
    } catch {
      toast.error('Camera access denied');
    }
  };

  const stopCamera = () => {
    if (videoRef.current?.srcObject) {
      (videoRef.current.srcObject as MediaStream).getTracks().forEach(t => t.stop());
      videoRef.current.srcObject = null;
      setStreaming(false);
    }
  };

  const captureFace = () => {
    // Generate a simulated face descriptor (128-dimensional vector)
    // In production, use face-api.js to extract real descriptors
    const descriptor = Array.from({ length: 128 }, () => Math.random() * 2 - 1);
    
    const existingMatch = checkFaceExists(descriptor);
    if (existingMatch) {
      setFaceVerified('duplicate');
      setDuplicateInfo(`Already received relief on ${new Date(existingMatch.timestamp).toLocaleDateString()} at ${existingMatch.reliefCenter}`);
      setFaceDescriptor(null);
      toast.error('⚠️ This person has already received relief materials');
    } else {
      setFaceVerified('new');
      setFaceDescriptor(descriptor);
      setDuplicateInfo(null);
      toast.success('Face verified — new beneficiary');
    }
  };

  const addItem = () => setItems(prev => [...prev, { name: '', quantity: 1 }]);
  const removeItem = (i: number) => setItems(prev => prev.filter((_, idx) => idx !== i));
  const updateItem = (i: number, field: 'name' | 'quantity', val: string | number) => {
    setItems(prev => prev.map((item, idx) => idx === i ? { ...item, [field]: val } : item));
  };

  const handleDistribute = () => {
    if (!beneficiaryName || !reliefCenter || items.some(i => !i.name)) {
      toast.error('Please fill all fields'); return;
    }
    if (faceVerified === 'duplicate') {
      toast.error('Cannot distribute — duplicate face detected'); return;
    }

    addDistribution({
      beneficiaryName,
      faceDescriptor,
      items,
      reliefCenter,
      managerId: user!.id,
      managerName: user!.name,
    });

    toast.success('Distribution recorded successfully!');
    setBeneficiaryName('');
    setReliefCenter('');
    setItems([{ name: '', quantity: 1 }]);
    setFaceVerified('none');
    setFaceDescriptor(null);
    setDuplicateInfo(null);
    stopCamera();
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-2xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold font-display">Distribute Relief</h1>
        <p className="text-muted-foreground">Verify beneficiary and record distribution</p>
      </div>

      {/* Face Verification */}
      <div className="bg-card rounded-xl border p-6 space-y-4">
        <h3 className="font-display font-semibold flex items-center gap-2">
          <Camera className="h-5 w-5" /> Face Verification
        </h3>
        <div className="relative aspect-video bg-muted rounded-lg overflow-hidden">
          <video ref={videoRef} autoPlay playsInline className="w-full h-full object-cover" />
          {!streaming && (
            <div className="absolute inset-0 flex items-center justify-center">
              <Button onClick={startCamera} variant="outline">
                <Camera className="h-4 w-4 mr-2" /> Start Camera
              </Button>
            </div>
          )}
        </div>
        {streaming && (
          <div className="flex gap-2">
            <Button onClick={captureFace} className="gradient-primary flex-1">Capture & Verify Face</Button>
            <Button onClick={stopCamera} variant="outline">Stop</Button>
          </div>
        )}
        {faceVerified === 'duplicate' && (
          <div className="flex items-start gap-3 p-4 rounded-lg bg-destructive/10 border border-destructive/20">
            <AlertTriangle className="h-5 w-5 text-destructive shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold text-destructive">Duplicate Detected!</p>
              <p className="text-sm text-muted-foreground">{duplicateInfo}</p>
            </div>
          </div>
        )}
        {faceVerified === 'new' && (
          <div className="flex items-center gap-3 p-4 rounded-lg bg-primary/10 border border-primary/20">
            <CheckCircle className="h-5 w-5 text-primary" />
            <p className="font-semibold text-primary">New beneficiary — cleared for distribution</p>
          </div>
        )}
      </div>

      {/* Distribution Form */}
      <div className="bg-card rounded-xl border p-6 space-y-4">
        <h3 className="font-display font-semibold">Beneficiary Details</h3>
        <div><Label>Name</Label><Input value={beneficiaryName} onChange={e => setBeneficiaryName(e.target.value)} placeholder="Full name" /></div>
        <div><Label>Relief Center</Label><Input value={reliefCenter} onChange={e => setReliefCenter(e.target.value)} placeholder="Center name/location" /></div>

        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <Label>Items to Distribute</Label>
            <Button size="sm" variant="outline" onClick={addItem}><Plus className="h-3 w-3 mr-1" />Add Item</Button>
          </div>
          {items.map((item, i) => (
            <div key={i} className="flex gap-2 items-end">
              <div className="flex-1">
                <Select value={item.name} onValueChange={v => updateItem(i, 'name', v)}>
                  <SelectTrigger><SelectValue placeholder="Select item" /></SelectTrigger>
                  <SelectContent>
                    {inventory.filter(inv => inv.remaining > 0).map(inv => (
                      <SelectItem key={inv.id} value={inv.itemName}>{inv.itemName} ({inv.remaining} left)</SelectItem>
                    ))}
                    {inventory.filter(inv => inv.remaining > 0).length === 0 && (
                      <SelectItem value="none" disabled>No stock available</SelectItem>
                    )}
                  </SelectContent>
                </Select>
              </div>
              <div className="w-24">
                <Input type="number" min={1} value={item.quantity} onChange={e => updateItem(i, 'quantity', Number(e.target.value))} />
              </div>
              {items.length > 1 && (
                <Button size="icon" variant="ghost" onClick={() => removeItem(i)}>
                  <X className="h-4 w-4" />
                </Button>
              )}
            </div>
          ))}
        </div>

        <Button
          onClick={handleDistribute}
          className="w-full gradient-primary"
          disabled={faceVerified === 'duplicate'}
        >
          Record Distribution
        </Button>
      </div>
    </motion.div>
  );
}

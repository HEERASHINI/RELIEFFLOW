import React, { createContext, useContext, useState, useCallback } from 'react';

export type DonationStatus = 'pending' | 'approved' | 'collected';
export type TaskStatus = 'assigned' | 'accepted' | 'completed';

export interface Donation {
  id: string;
  donorId: string;
  donorName: string;
  itemName: string;
  quantity: number;
  category: string;
  location: string;
  status: DonationStatus;
  createdAt: string;
}

export interface InventoryItem {
  id: string;
  itemName: string;
  category: string;
  totalReceived: number;
  distributed: number;
  remaining: number;
  lastUpdated: string;
}

export interface Task {
  id: string;
  volunteerId: string;
  volunteerName: string;
  description: string;
  location: string;
  status: TaskStatus;
  assignedAt: string;
}

export interface Distribution {
  id: string;
  beneficiaryName: string;
  faceDescriptor: number[] | null;
  items: { name: string; quantity: number }[];
  reliefCenter: string;
  managerId: string;
  managerName: string;
  timestamp: string;
}

interface DataContextType {
  donations: Donation[];
  inventory: InventoryItem[];
  tasks: Task[];
  distributions: Distribution[];
  addDonation: (d: Omit<Donation, 'id' | 'status' | 'createdAt'>) => void;
  updateDonationStatus: (id: string, status: DonationStatus) => void;
  addInventoryItem: (item: Omit<InventoryItem, 'id' | 'lastUpdated'>) => void;
  updateInventory: (id: string, updates: Partial<InventoryItem>) => void;
  addTask: (t: Omit<Task, 'id' | 'status' | 'assignedAt'>) => void;
  updateTaskStatus: (id: string, status: TaskStatus) => void;
  addDistribution: (d: Omit<Distribution, 'id' | 'timestamp'>) => void;
  checkFaceExists: (descriptor: number[]) => Distribution | null;
}

const DataContext = createContext<DataContextType | null>(null);

function load<T>(key: string, fallback: T[]): T[] {
  try {
    const d = localStorage.getItem(`reliefflow_${key}`);
    return d ? JSON.parse(d) : fallback;
  } catch { return fallback; }
}
function save<T>(key: string, data: T[]) {
  localStorage.setItem(`reliefflow_${key}`, JSON.stringify(data));
}

export function DataProvider({ children }: { children: React.ReactNode }) {
  const [donations, setDonations] = useState<Donation[]>(() => load('donations', []));
  const [inventory, setInventory] = useState<InventoryItem[]>(() => load('inventory', []));
  const [tasks, setTasks] = useState<Task[]>(() => load('tasks', []));
  const [distributions, setDistributions] = useState<Distribution[]>(() => load('distributions', []));

  const addDonation = useCallback((d: Omit<Donation, 'id' | 'status' | 'createdAt'>) => {
    setDonations(prev => {
      const next = [...prev, { ...d, id: crypto.randomUUID(), status: 'pending' as DonationStatus, createdAt: new Date().toISOString() }];
      save('donations', next);
      return next;
    });
  }, []);

  const updateDonationStatus = useCallback((id: string, status: DonationStatus) => {
    setDonations(prev => {
      const next = prev.map(d => d.id === id ? { ...d, status } : d);
      save('donations', next);
      return next;
    });
  }, []);

  const addInventoryItem = useCallback((item: Omit<InventoryItem, 'id' | 'lastUpdated'>) => {
    setInventory(prev => {
      const existing = prev.find(i => i.itemName === item.itemName && i.category === item.category);
      let next: InventoryItem[];
      if (existing) {
        next = prev.map(i => i.id === existing.id ? {
          ...i,
          totalReceived: i.totalReceived + item.totalReceived,
          remaining: i.remaining + item.totalReceived,
          lastUpdated: new Date().toISOString()
        } : i);
      } else {
        next = [...prev, { ...item, id: crypto.randomUUID(), lastUpdated: new Date().toISOString() }];
      }
      save('inventory', next);
      return next;
    });
  }, []);

  const updateInventory = useCallback((id: string, updates: Partial<InventoryItem>) => {
    setInventory(prev => {
      const next = prev.map(i => i.id === id ? { ...i, ...updates, lastUpdated: new Date().toISOString() } : i);
      save('inventory', next);
      return next;
    });
  }, []);

  const addTask = useCallback((t: Omit<Task, 'id' | 'status' | 'assignedAt'>) => {
    setTasks(prev => {
      const next = [...prev, { ...t, id: crypto.randomUUID(), status: 'assigned' as TaskStatus, assignedAt: new Date().toISOString() }];
      save('tasks', next);
      return next;
    });
  }, []);

  const updateTaskStatus = useCallback((id: string, status: TaskStatus) => {
    setTasks(prev => {
      const next = prev.map(t => t.id === id ? { ...t, status } : t);
      save('tasks', next);
      return next;
    });
  }, []);

  const addDistribution = useCallback((d: Omit<Distribution, 'id' | 'timestamp'>) => {
    setDistributions(prev => {
      const next = [...prev, { ...d, id: crypto.randomUUID(), timestamp: new Date().toISOString() }];
      save('distributions', next);
      return next;
    });
    // Reduce inventory
    d.items.forEach(item => {
      setInventory(prev => {
        const next = prev.map(inv => {
          if (inv.itemName.toLowerCase() === item.name.toLowerCase()) {
            return { ...inv, distributed: inv.distributed + item.quantity, remaining: inv.remaining - item.quantity, lastUpdated: new Date().toISOString() };
          }
          return inv;
        });
        save('inventory', next);
        return next;
      });
    });
  }, []);

  const checkFaceExists = useCallback((descriptor: number[]): Distribution | null => {
    for (const dist of distributions) {
      if (dist.faceDescriptor) {
        const distance = euclideanDistance(descriptor, dist.faceDescriptor);
        if (distance < 0.6) return dist;
      }
    }
    return null;
  }, [distributions]);

  return (
    <DataContext.Provider value={{
      donations, inventory, tasks, distributions,
      addDonation, updateDonationStatus,
      addInventoryItem, updateInventory,
      addTask, updateTaskStatus,
      addDistribution, checkFaceExists
    }}>
      {children}
    </DataContext.Provider>
  );
}

function euclideanDistance(a: number[], b: number[]): number {
  if (a.length !== b.length) return Infinity;
  let sum = 0;
  for (let i = 0; i < a.length; i++) {
    sum += (a[i] - b[i]) ** 2;
  }
  return Math.sqrt(sum);
}

export function useData() {
  const ctx = useContext(DataContext);
  if (!ctx) throw new Error('useData must be used within DataProvider');
  return ctx;
}

import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth, UserRole } from '@/contexts/AuthContext';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from 'sonner';
import { Shield, Heart, Users, Building2 } from 'lucide-react';

const roleIcons: Record<string, React.ReactNode> = {
  donor: <Heart className="h-5 w-5" />,
  volunteer: <Users className="h-5 w-5" />,
  manager: <Building2 className="h-5 w-5" />,
};

const roleDescriptions: Record<string, string> = {
  donor: 'Contribute relief materials',
  volunteer: 'Help distribute relief (requires approval)',
  manager: 'Manage relief centers (requires approval)',
};

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [role, setRole] = useState<UserRole>('donor');
  const [loading, setLoading] = useState(false);
  const { login, signup } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (isLogin) {
        const user = await login(email, password);
        toast.success(`Welcome back, ${user.name}!`);
        navigate(`/${user.role}`);
      } else {
        const user = await signup({ email, password, name, role });
        if (user.approvalStatus === 'pending') {
          toast.info('Account created! Awaiting admin approval.');
        } else {
          toast.success('Account created successfully!');
          navigate(`/${user.role}`);
        }
      }
    } catch (err: any) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* Left panel */}
      <div className="hidden lg:flex lg:w-1/2 gradient-hero items-center justify-center p-12 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 w-64 h-64 rounded-full bg-primary blur-3xl" />
          <div className="absolute bottom-20 right-20 w-48 h-48 rounded-full bg-accent blur-3xl" />
        </div>
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 text-center"
        >
          <div className="flex items-center justify-center gap-3 mb-6">
            <Shield className="h-12 w-12 text-primary" />
            <h1 className="text-4xl font-bold font-display text-primary-foreground">ReliefFlow</h1>
          </div>
          <p className="text-lg text-muted-foreground max-w-md">
            Transparent Disaster Relief Distribution Tracking System
          </p>
          <div className="mt-12 grid grid-cols-3 gap-6 text-center">
            {[
              { label: 'Transparency', value: '100%' },
              { label: 'Real-time', value: 'Live' },
              { label: 'Face Verified', value: 'AI' },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + i * 0.15 }}
                className="bg-sidebar-accent/50 rounded-lg p-4"
              >
                <div className="text-2xl font-bold text-primary font-display">{stat.value}</div>
                <div className="text-sm text-muted-foreground mt-1">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Right panel */}
      <div className="flex-1 flex items-center justify-center p-8">
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-md"
        >
          <div className="lg:hidden flex items-center gap-2 mb-8 justify-center">
            <Shield className="h-8 w-8 text-primary" />
            <span className="text-2xl font-bold font-display">ReliefFlow</span>
          </div>

          <h2 className="text-2xl font-bold font-display mb-2">
            {isLogin ? 'Welcome back' : 'Create account'}
          </h2>
          <p className="text-muted-foreground mb-8">
            {isLogin ? 'Sign in to your account' : 'Join the relief effort'}
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            {!isLogin && (
              <>
                <div>
                  <Label htmlFor="name">Full Name</Label>
                  <Input id="name" value={name} onChange={e => setName(e.target.value)} required placeholder="Your full name" />
                </div>
                <div>
                  <Label htmlFor="role">Role</Label>
                  <Select value={role} onValueChange={v => setRole(v as UserRole)}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      {(['donor', 'volunteer', 'manager'] as UserRole[]).map(r => (
                        <SelectItem key={r} value={r}>
                          <div className="flex items-center gap-2">
                            {roleIcons[r]}
                            <div>
                              <div className="font-medium capitalize">{r}</div>
                              <div className="text-xs text-muted-foreground">{roleDescriptions[r]}</div>
                            </div>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </>
            )}
            <div>
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" value={email} onChange={e => setEmail(e.target.value)} required placeholder="you@example.com" />
            </div>
            <div>
              <Label htmlFor="password">Password</Label>
              <Input id="password" type="password" value={password} onChange={e => setPassword(e.target.value)} required placeholder="••••••••" minLength={6} />
            </div>
            <Button type="submit" className="w-full gradient-primary" disabled={loading}>
              {loading ? 'Please wait...' : isLogin ? 'Sign In' : 'Create Account'}
            </Button>
          </form>

          <div className="mt-6 text-center text-sm">
            <span className="text-muted-foreground">
              {isLogin ? "Don't have an account? " : 'Already have an account? '}
            </span>
            <button onClick={() => setIsLogin(!isLogin)} className="text-primary font-medium hover:underline">
              {isLogin ? 'Sign up' : 'Sign in'}
            </button>
          </div>

          {isLogin && (
            <div className="mt-4 p-3 rounded-lg bg-muted text-xs text-muted-foreground flex items-center justify-between gap-2">
              <span><strong>Demo Admin:</strong> admin@reliefflow.org / admin123</span>
              <button
                type="button"
                onClick={() => { setEmail('admin@reliefflow.org'); setPassword('admin123'); }}
                className="text-primary font-medium hover:underline whitespace-nowrap"
              >
                Fill
              </button>
            </div>
          )}

          <div className="mt-4 text-center">
            <Link to="/public" className="text-sm text-primary hover:underline">
              View Public Dashboard →
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

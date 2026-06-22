import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider } from "@/contexts/AuthContext";
import { DataProvider } from "@/contexts/DataContext";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import DashboardLayout from "@/components/DashboardLayout";

import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import AuthPage from "./pages/AuthPage";
import PublicDashboard from "./pages/PublicDashboard";

import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminUsers from "./pages/admin/AdminUsers";
import AdminDonations from "./pages/admin/AdminDonations";
import AdminInventory from "./pages/admin/AdminInventory";
import AdminTasks from "./pages/admin/AdminTasks";
import AdminDistributions from "./pages/admin/AdminDistributions";
import AdminAnalytics from "./pages/admin/AdminAnalytics";

import DonorDashboard from "./pages/donor/DonorDashboard";
import DonorNewDonation from "./pages/donor/DonorNewDonation";
import DonorHistory from "./pages/donor/DonorHistory";

import VolunteerDashboard from "./pages/volunteer/VolunteerDashboard";
import VolunteerTasks from "./pages/volunteer/VolunteerTasks";

import ManagerDashboard from "./pages/manager/ManagerDashboard";
import ManagerDistribute from "./pages/manager/ManagerDistribute";
import ManagerHistory from "./pages/manager/ManagerHistory";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <DataProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/auth" element={<AuthPage />} />
              <Route path="/public" element={<PublicDashboard />} />

              {/* Admin Routes */}
              <Route element={<ProtectedRoute allowedRoles={['admin']} />}>
                <Route element={<DashboardLayout />}>
                  <Route path="/admin" element={<AdminDashboard />} />
                  <Route path="/admin/users" element={<AdminUsers />} />
                  <Route path="/admin/donations" element={<AdminDonations />} />
                  <Route path="/admin/inventory" element={<AdminInventory />} />
                  <Route path="/admin/tasks" element={<AdminTasks />} />
                  <Route path="/admin/distributions" element={<AdminDistributions />} />
                  <Route path="/admin/analytics" element={<AdminAnalytics />} />
                </Route>
              </Route>

              {/* Donor Routes */}
              <Route element={<ProtectedRoute allowedRoles={['donor']} />}>
                <Route element={<DashboardLayout />}>
                  <Route path="/donor" element={<DonorDashboard />} />
                  <Route path="/donor/new" element={<DonorNewDonation />} />
                  <Route path="/donor/history" element={<DonorHistory />} />
                </Route>
              </Route>

              {/* Volunteer Routes */}
              <Route element={<ProtectedRoute allowedRoles={['volunteer']} />}>
                <Route element={<DashboardLayout />}>
                  <Route path="/volunteer" element={<VolunteerDashboard />} />
                  <Route path="/volunteer/tasks" element={<VolunteerTasks />} />
                </Route>
              </Route>

              {/* Manager Routes */}
              <Route element={<ProtectedRoute allowedRoles={['manager']} />}>
                <Route element={<DashboardLayout />}>
                  <Route path="/manager" element={<ManagerDashboard />} />
                  <Route path="/manager/distribute" element={<ManagerDistribute />} />
                  <Route path="/manager/history" element={<ManagerHistory />} />
                </Route>
              </Route>

              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </TooltipProvider>
      </DataProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;

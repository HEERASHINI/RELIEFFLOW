import {
  LayoutDashboard, Package, Users, ClipboardList, Heart, CheckCircle,
  BarChart3, Building2, ScanFace, Eye
} from 'lucide-react';
import { NavLink } from '@/components/NavLink';
import { useAuth } from '@/contexts/AuthContext';
import {
  Sidebar, SidebarContent, SidebarGroup, SidebarGroupContent,
  SidebarGroupLabel, SidebarMenu, SidebarMenuButton, SidebarMenuItem, useSidebar,
} from '@/components/ui/sidebar';

const menuByRole: Record<string, { title: string; url: string; icon: any }[]> = {
  admin: [
    { title: 'Dashboard', url: '/admin', icon: LayoutDashboard },
    { title: 'Users', url: '/admin/users', icon: Users },
    { title: 'Donations', url: '/admin/donations', icon: Heart },
    { title: 'Inventory', url: '/admin/inventory', icon: Package },
    { title: 'Tasks', url: '/admin/tasks', icon: ClipboardList },
    { title: 'Distributions', url: '/admin/distributions', icon: CheckCircle },
    { title: 'Analytics', url: '/admin/analytics', icon: BarChart3 },
  ],
  donor: [
    { title: 'Dashboard', url: '/donor', icon: LayoutDashboard },
    { title: 'New Donation', url: '/donor/new', icon: Heart },
    { title: 'My Donations', url: '/donor/history', icon: ClipboardList },
  ],
  volunteer: [
    { title: 'Dashboard', url: '/volunteer', icon: LayoutDashboard },
    { title: 'My Tasks', url: '/volunteer/tasks', icon: ClipboardList },
  ],
  manager: [
    { title: 'Dashboard', url: '/manager', icon: LayoutDashboard },
    { title: 'Distribute', url: '/manager/distribute', icon: ScanFace },
    { title: 'History', url: '/manager/history', icon: ClipboardList },
  ],
};

export function AppSidebar() {
  const { user } = useAuth();
  const { state } = useSidebar();
  const collapsed = state === 'collapsed';
  const items = user ? menuByRole[user.role] || [] : [];

  return (
    <Sidebar collapsible="icon">
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>{collapsed ? '' : user?.role?.toUpperCase()}</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map(item => (
                <SidebarMenuItem key={item.url}>
                  <SidebarMenuButton asChild>
                    <NavLink to={item.url} end className="hover:bg-sidebar-accent/50" activeClassName="bg-sidebar-accent text-sidebar-primary font-medium">
                      <item.icon className="mr-2 h-4 w-4" />
                      {!collapsed && <span>{item.title}</span>}
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}

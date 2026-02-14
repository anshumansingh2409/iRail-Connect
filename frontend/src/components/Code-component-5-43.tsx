import React from 'react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { useUser } from './UserContext';
import { 
  Map, 
  Train, 
  AlertTriangle, 
  BarChart3, 
  Users, 
  Activity, 
  FileText,
  Settings,
  Shield,
  Radio,
  Cloud,
  Zap,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

interface SidebarProps {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  activeView: string;
  setActiveView: (view: string) => void;
}

export function Sidebar({ isOpen, setIsOpen, activeView, setActiveView }: SidebarProps) {
  const { user } = useUser();

  const menuItems = [
    {
      id: 'map',
      label: 'Railway Map',
      icon: Map,
      description: 'India-wide network view',
      permissions: ['all', 'view_all', 'view_division', 'view_station'],
      badge: 'Live'
    },
    {
      id: 'operations',
      label: 'Train Operations',
      icon: Train,
      description: 'Real-time train control',
      permissions: ['all', 'view_all', 'view_division', 'control_trains'],
      badge: '247'
    },
    {
      id: 'incidents',
      label: 'Incidents',
      icon: AlertTriangle,
      description: 'Emergency management',
      permissions: ['all', 'view_all', 'view_division', 'view_station'],
      badge: '12'
    },
    {
      id: 'analytics',
      label: 'Analytics',
      icon: BarChart3,
      description: 'Performance metrics',
      permissions: ['all', 'view_all', 'view_division'],
      badge: null
    },
    {
      id: 'communication',
      label: 'Communication',
      icon: Radio,
      description: 'Secure messaging',
      permissions: ['all', 'view_all', 'view_division', 'view_station'],
      badge: '5'
    },
    {
      id: 'weather',
      label: 'Weather',
      icon: Cloud,
      description: 'Weather monitoring',
      permissions: ['all', 'view_all', 'view_division', 'view_station'],
      badge: 'Alert'
    },
    {
      id: 'users',
      label: 'User Management',
      icon: Users,
      description: 'Manage system users',
      permissions: ['all'],
      badge: null
    },
    {
      id: 'system',
      label: 'System Health',
      icon: Activity,
      description: 'Infrastructure status',
      permissions: ['all'],
      badge: '99%'
    },
    {
      id: 'audit',
      label: 'Audit Logs',
      icon: FileText,
      description: 'System activity logs',
      permissions: ['all', 'view_all'],
      badge: null
    }
  ];

  const hasPermission = (itemPermissions: string[]) => {
    return user?.permissions.some(permission => itemPermissions.includes(permission));
  };

  const getBadgeVariant = (badge: string | null) => {
    if (!badge) return null;
    if (badge === 'Live' || badge === 'Alert') return 'destructive';
    if (badge === '99%') return 'secondary';
    return 'default';
  };

  return (
    <div className={`${isOpen ? 'w-64' : 'w-16'} bg-slate-800 border-r border-slate-700 transition-all duration-300 ease-in-out flex flex-col`}>
      {/* Header */}
      <div className="p-4 border-b border-slate-700">
        <div className="flex items-center justify-between">
          {isOpen && (
            <div>
              <h2 className="text-white font-bold text-lg">Railway Control</h2>
              <p className="text-slate-400 text-sm">Zone: {user?.zone || 'All India'}</p>
            </div>
          )}
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsOpen(!isOpen)}
            className="text-slate-400 hover:text-white hover:bg-slate-700"
          >
            {isOpen ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
          </Button>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-2 space-y-1">
        {menuItems.map((item) => {
          if (!hasPermission(item.permissions)) return null;
          
          const Icon = item.icon;
          const isActive = activeView === item.id;
          
          return (
            <Button
              key={item.id}
              variant={isActive ? "secondary" : "ghost"}
              className={`w-full justify-start text-left ${
                isActive 
                  ? 'bg-blue-600 text-white hover:bg-blue-700' 
                  : 'text-slate-300 hover:text-white hover:bg-slate-700'
              }`}
              onClick={() => setActiveView(item.id)}
            >
              <Icon className={`w-5 h-5 ${isOpen ? 'mr-3' : ''}`} />
              {isOpen && (
                <div className="flex-1 flex items-center justify-between">
                  <div>
                    <div className="font-medium">{item.label}</div>
                    <div className="text-xs opacity-75">{item.description}</div>
                  </div>
                  {item.badge && (
                    <Badge 
                      variant={getBadgeVariant(item.badge) as any} 
                      className="text-xs ml-2"
                    >
                      {item.badge}
                    </Badge>
                  )}
                </div>
              )}
            </Button>
          );
        })}
      </nav>

      {/* Status Panel */}
      {isOpen && (
        <div className="p-4 border-t border-slate-700 space-y-3">
          <div className="text-slate-400 text-sm font-medium">System Status</div>
          
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-300">Network</span>
              <Badge variant="secondary" className="text-xs">Online</Badge>
            </div>
            
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-300">GPS Sync</span>
              <Badge variant="secondary" className="text-xs">Active</Badge>
            </div>
            
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-300">Emergency</span>
              <Badge variant={user?.emergencyMode ? 'destructive' : 'secondary'} className="text-xs">
                {user?.emergencyMode ? 'Active' : 'Normal'}
              </Badge>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="pt-2 border-t border-slate-700">
            <div className="text-slate-400 text-sm font-medium mb-2">Quick Actions</div>
            <div className="space-y-1">
              <Button variant="outline" size="sm" className="w-full justify-start text-xs">
                <Zap className="w-3 h-3 mr-2" />
                Emergency Alert
              </Button>
              <Button variant="outline" size="sm" className="w-full justify-start text-xs">
                <Shield className="w-3 h-3 mr-2" />
                Security Lock
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
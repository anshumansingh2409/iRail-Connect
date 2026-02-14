import React, { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback } from './ui/avatar';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuSeparator, 
  DropdownMenuTrigger 
} from './ui/dropdown-menu';
import { useUser } from './UserContext';
import { 
  Menu, 
  Search, 
  Bell, 
  AlertTriangle, 
  CheckCircle, 
  Clock,
  User,
  LogOut,
  Settings,
  Shield,
  Sun,
  Moon
} from 'lucide-react';
import { toast } from 'sonner@2.0.3';

interface HeaderProps {
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
  activeView: string;
}

export function Header({ sidebarOpen, setSidebarOpen, activeView }: HeaderProps) {
  const { user, logout } = useUser();
  const [searchQuery, setSearchQuery] = useState('');
  const [currentTime, setCurrentTime] = useState(new Date());
  const [notifications, setNotifications] = useState([
    { id: 1, type: 'warning', message: 'Train 12345 delayed by 15 minutes', time: '2 min ago' },
    { id: 2, type: 'info', message: 'New weather alert for Northern Zone', time: '5 min ago' },
    { id: 3, type: 'critical', message: 'Track maintenance scheduled at Delhi-Gurgaon', time: '10 min ago' }
  ]);
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const getViewTitle = () => {
    const titles: { [key: string]: string } = {
      map: 'Railway Network Map',
      operations: 'Train Operations',
      incidents: 'Incident Management',
      analytics: 'Performance Analytics',
      users: 'User Management',
      system: 'System Health',
      audit: 'Audit Logs'
    };
    return titles[activeView] || 'Dashboard';
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      toast.success(`Searching for: ${searchQuery}`);
      // Implement search functionality
    }
  };

  const handleLogout = () => {
    logout();
    toast.success('Logged out successfully');
  };

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'critical':
        return <AlertTriangle className="w-4 h-4 text-red-500" />;
      case 'warning':
        return <Clock className="w-4 h-4 text-yellow-500" />;
      default:
        return <CheckCircle className="w-4 h-4 text-blue-500" />;
    }
  };

  return (
    <header className="bg-slate-800 border-b border-slate-700 px-4 py-3">
      <div className="flex items-center justify-between">
        {/* Left Section */}
        <div className="flex items-center space-x-4">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="text-slate-300 hover:text-white hover:bg-slate-700"
          >
            <Menu className="w-5 h-5" />
          </Button>
          
          <div className="flex items-center space-x-2">
            <h1 className="text-white text-lg font-semibold">{getViewTitle()}</h1>
            <Badge variant="outline" className="text-xs">
              Live
            </Badge>
          </div>
        </div>

        {/* Center Section - Search */}
        <div className="flex-1 max-w-md mx-8">
          <form onSubmit={handleSearch} className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
            <Input
              type="text"
              placeholder="Search trains, stations, users..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 bg-slate-700 border-slate-600 text-white placeholder-slate-400"
            />
          </form>
        </div>

        {/* Right Section */}
        <div className="flex items-center space-x-4">
          {/* Time Display */}
          <div className="text-slate-300 text-sm">
            <div className="font-mono">{currentTime.toLocaleTimeString()}</div>
            <div className="text-xs text-slate-400">{currentTime.toLocaleDateString()}</div>
          </div>

          {/* Emergency Status */}
          <Badge variant={user?.emergencyMode ? 'destructive' : 'secondary'} className="text-xs">
            {user?.emergencyMode ? 'EMERGENCY' : 'NORMAL'}
          </Badge>

          {/* Notifications */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm" className="relative text-slate-300 hover:text-white">
                <Bell className="w-5 h-5" />
                {notifications.length > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    {notifications.length}
                  </span>
                )}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-80 bg-slate-800 border-slate-700">
              <div className="p-3 border-b border-slate-700">
                <h3 className="text-white font-semibold">Notifications</h3>
              </div>
              {notifications.map((notification) => (
                <DropdownMenuItem key={notification.id} className="p-3 text-slate-300 hover:bg-slate-700">
                  <div className="flex items-start space-x-3">
                    {getNotificationIcon(notification.type)}
                    <div className="flex-1">
                      <p className="text-sm">{notification.message}</p>
                      <p className="text-xs text-slate-400">{notification.time}</p>
                    </div>
                  </div>
                </DropdownMenuItem>
              ))}
              <DropdownMenuSeparator className="bg-slate-700" />
              <DropdownMenuItem className="text-blue-400 hover:bg-slate-700 text-center p-3">
                View All Notifications
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* User Menu */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="flex items-center space-x-2 text-slate-300 hover:text-white">
                <Avatar className="w-8 h-8">
                  <AvatarFallback className="bg-slate-600 text-white">
                    {user?.name.split(' ').map(n => n[0]).join('').substring(0, 2)}
                  </AvatarFallback>
                </Avatar>
                <div className="text-left hidden md:block">
                  <div className="text-sm font-medium">{user?.name}</div>
                  <div className="text-xs text-slate-400">{user?.role.toUpperCase()}</div>
                </div>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56 bg-slate-800 border-slate-700">
              <div className="p-3 border-b border-slate-700">
                <div className="text-white font-medium">{user?.name}</div>
                <div className="text-slate-400 text-sm">{user?.username}</div>
                <div className="text-slate-400 text-xs mt-1">
                  {user?.zone && `Zone: ${user.zone}`}
                  {user?.division && ` • Division: ${user.division}`}
                  {user?.station && ` • Station: ${user.station}`}
                </div>
              </div>
              
              <DropdownMenuItem className="text-slate-300 hover:bg-slate-700">
                <User className="w-4 h-4 mr-2" />
                Profile
              </DropdownMenuItem>
              
              <DropdownMenuItem className="text-slate-300 hover:bg-slate-700">
                <Settings className="w-4 h-4 mr-2" />
                Settings
              </DropdownMenuItem>
              
              <DropdownMenuItem className="text-slate-300 hover:bg-slate-700">
                <Shield className="w-4 h-4 mr-2" />
                Security
              </DropdownMenuItem>
              
              <DropdownMenuItem 
                className="text-slate-300 hover:bg-slate-700"
                onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              >
                {theme === 'dark' ? <Sun className="w-4 h-4 mr-2" /> : <Moon className="w-4 h-4 mr-2" />}
                {theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
              </DropdownMenuItem>
              
              <DropdownMenuSeparator className="bg-slate-700" />
              
              <DropdownMenuItem 
                className="text-red-400 hover:bg-red-900/20"
                onClick={handleLogout}
              >
                <LogOut className="w-4 h-4 mr-2" />
                Logout
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
}
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Label } from './ui/label';
import { Switch } from './ui/switch';
import { Avatar, AvatarFallback } from './ui/avatar';
import { 
  Users, 
  Plus, 
  Search, 
  Filter,
  Shield,
  Clock,
  MapPin,
  Edit,
  Trash2,
  UserCheck,
  UserX,
  RefreshCw,
  Download,
  AlertTriangle
} from 'lucide-react';
import { toast } from 'sonner@2.0.3';

interface User {
  id: string;
  username: string;
  name: string;
  email: string;
  role: 'admin' | 'hq' | 'controller' | 'station_master';
  zone?: string;
  division?: string;
  station?: string;
  permissions: string[];
  isActive: boolean;
  lastLogin: Date | null;
  createdAt: Date;
  deviceInfo?: string;
  ipAddress?: string;
  shift?: string;
  loginHistory: LoginRecord[];
}

interface LoginRecord {
  timestamp: Date;
  ip: string;
  device: string;
  status: 'success' | 'failed' | 'blocked';
  location?: string;
}

export function UserManagement() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRole, setSelectedRole] = useState('all');
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [showNewUser, setShowNewUser] = useState(false);
  const [showUserDetails, setShowUserDetails] = useState(false);

  const [users, setUsers] = useState<User[]>([
    {
      id: 'admin-001',
      username: 'ADMIN-001',
      name: 'System Administrator',
      email: 'admin@railway.gov.in',
      role: 'admin',
      permissions: ['all'],
      isActive: true,
      lastLogin: new Date(Date.now() - 2 * 60 * 60 * 1000),
      createdAt: new Date('2024-01-01'),
      deviceInfo: 'Chrome/Windows',
      ipAddress: '192.168.1.100',
      shift: 'General',
      loginHistory: [
        {
          timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
          ip: '192.168.1.100',
          device: 'Chrome/Windows',
          status: 'success',
          location: 'New Delhi'
        }
      ]
    },
    {
      id: 'hq-nr-001',
      username: 'HQ-NR-001',
      name: 'Rajesh Kumar',
      email: 'rajesh.kumar@nr.railway.gov.in',
      role: 'hq',
      zone: 'Northern Railway',
      permissions: ['view_all', 'manage_zone', 'issue_advisory'],
      isActive: true,
      lastLogin: new Date(Date.now() - 30 * 60 * 1000),
      createdAt: new Date('2024-01-15'),
      deviceInfo: 'Firefox/Linux',
      ipAddress: '10.0.1.45',
      shift: 'Day',
      loginHistory: [
        {
          timestamp: new Date(Date.now() - 30 * 60 * 1000),
          ip: '10.0.1.45',
          device: 'Firefox/Linux',
          status: 'success',
          location: 'New Delhi'
        }
      ]
    },
    {
      id: 'ctl-wr-mum-001',
      username: 'CTL-WR-MUM-001',
      name: 'Priya Sharma',
      email: 'priya.sharma@wr.railway.gov.in',
      role: 'controller',
      zone: 'Western Railway',
      division: 'Mumbai',
      permissions: ['view_division', 'control_trains', 'issue_advisory'],
      isActive: true,
      lastLogin: new Date(Date.now() - 1 * 60 * 60 * 1000),
      createdAt: new Date('2024-02-01'),
      deviceInfo: 'Chrome/Windows',
      ipAddress: '172.16.1.25',
      shift: 'Night',
      loginHistory: [
        {
          timestamp: new Date(Date.now() - 1 * 60 * 60 * 1000),
          ip: '172.16.1.25',
          device: 'Chrome/Windows',
          status: 'success',
          location: 'Mumbai'
        }
      ]
    },
    {
      id: 'sm-ndls-001',
      username: 'SM-NDLS-001',
      name: 'Amit Singh',
      email: 'amit.singh@nr.railway.gov.in',
      role: 'station_master',
      zone: 'Northern Railway',
      division: 'Delhi',
      station: 'New Delhi',
      permissions: ['view_station', 'manage_platform'],
      isActive: false,
      lastLogin: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
      createdAt: new Date('2024-01-20'),
      deviceInfo: 'Safari/Mac',
      ipAddress: '10.0.2.15',
      shift: 'Day',
      loginHistory: [
        {
          timestamp: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
          ip: '10.0.2.15',
          device: 'Safari/Mac',
          status: 'success',
          location: 'New Delhi'
        },
        {
          timestamp: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000),
          ip: '192.168.100.50',
          device: 'Chrome/Android',
          status: 'failed',
          location: 'Unknown'
        }
      ]
    }
  ]);

  const [newUser, setNewUser] = useState({
    name: '',
    email: '',
    role: 'station_master' as const,
    zone: '',
    division: '',
    station: '',
    shift: 'Day'
  });

  const filteredUsers = users.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         user.username.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesRole = selectedRole === 'all' || user.role === selectedRole;
    return matchesSearch && matchesRole;
  });

  const generateUsername = (role: string, zone?: string, division?: string) => {
    const rolePrefix = {
      admin: 'ADMIN',
      hq: 'HQ',
      controller: 'CTL',
      station_master: 'SM'
    }[role];

    const zoneCode = zone ? zone.split(' ')[0].substring(0, 2).toUpperCase() : '';
    const divCode = division ? division.substring(0, 3).toUpperCase() : '';
    
    const count = users.filter(u => u.role === role).length + 1;
    const countStr = String(count).padStart(3, '0');

    if (role === 'admin') return `${rolePrefix}-${countStr}`;
    if (role === 'hq') return `${rolePrefix}-${zoneCode}-${countStr}`;
    if (role === 'controller') return `${rolePrefix}-${zoneCode}-${divCode}-${countStr}`;
    return `${rolePrefix}-${divCode}-${countStr}`;
  };

  const getRolePermissions = (role: string) => {
    const permissions = {
      admin: ['all'],
      hq: ['view_all', 'manage_zone', 'issue_advisory'],
      controller: ['view_division', 'control_trains', 'issue_advisory'],
      station_master: ['view_station', 'manage_platform']
    };
    return permissions[role as keyof typeof permissions] || [];
  };

  const handleCreateUser = () => {
    if (!newUser.name || !newUser.email) {
      toast.error('Please fill in all required fields');
      return;
    }

    const username = generateUsername(newUser.role, newUser.zone, newUser.division);
    const user: User = {
      id: `user-${Date.now()}`,
      username,
      name: newUser.name,
      email: newUser.email,
      role: newUser.role,
      zone: newUser.zone || undefined,
      division: newUser.division || undefined,
      station: newUser.station || undefined,
      permissions: getRolePermissions(newUser.role),
      isActive: true,
      lastLogin: null,
      createdAt: new Date(),
      shift: newUser.shift,
      loginHistory: []
    };

    setUsers(prev => [user, ...prev]);
    setNewUser({ name: '', email: '', role: 'station_master', zone: '', division: '', station: '', shift: 'Day' });
    setShowNewUser(false);
    toast.success(`User ${username} created successfully. Default password: password123`);
  };

  const toggleUserStatus = (userId: string) => {
    setUsers(prev => prev.map(user => {
      if (user.id === userId) {
        const newStatus = !user.isActive;
        toast.success(`User ${user.username} ${newStatus ? 'activated' : 'deactivated'}`);
        return { ...user, isActive: newStatus };
      }
      return user;
    }));
  };

  const resetPassword = (userId: string) => {
    const user = users.find(u => u.id === userId);
    toast.success(`Password reset for ${user?.username}. New password: password123`);
  };

  const deleteUser = (userId: string) => {
    const user = users.find(u => u.id === userId);
    setUsers(prev => prev.filter(u => u.id !== userId));
    toast.success(`User ${user?.username} deleted successfully`);
  };

  const getRoleBadgeColor = (role: string) => {
    const colors = {
      admin: 'bg-red-500',
      hq: 'bg-blue-500',
      controller: 'bg-green-500',
      station_master: 'bg-yellow-500'
    };
    return colors[role as keyof typeof colors] || 'bg-gray-500';
  };

  const getLastLoginText = (lastLogin: Date | null) => {
    if (!lastLogin) return 'Never';
    const now = new Date();
    const diff = now.getTime() - lastLogin.getTime();
    const minutes = Math.floor(diff / (1000 * 60));
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);

    if (days > 0) return `${days} days ago`;
    if (hours > 0) return `${hours} hours ago`;
    if (minutes > 0) return `${minutes} minutes ago`;
    return 'Just now';
  };

  const getUserStats = () => {
    const total = users.length;
    const active = users.filter(u => u.isActive).length;
    const online = users.filter(u => u.lastLogin && 
      new Date().getTime() - u.lastLogin.getTime() < 30 * 60 * 1000).length;
    const admins = users.filter(u => u.role === 'admin').length;
    
    return { total, active, online, admins };
  };

  const stats = getUserStats();

  return (
    <div className="p-6 space-y-6">
      {/* Header Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-slate-800 border-slate-700">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm">Total Users</p>
                <p className="text-white text-2xl font-bold">{stats.total}</p>
              </div>
              <Users className="w-8 h-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-slate-800 border-slate-700">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm">Active Users</p>
                <p className="text-white text-2xl font-bold">{stats.active}</p>
              </div>
              <UserCheck className="w-8 h-8 text-green-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-slate-800 border-slate-700">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm">Online Now</p>
                <p className="text-white text-2xl font-bold">{stats.online}</p>
              </div>
              <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                <div className="w-4 h-4 bg-white rounded-full animate-pulse" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-slate-800 border-slate-700">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm">Administrators</p>
                <p className="text-white text-2xl font-bold">{stats.admins}</p>
              </div>
              <Shield className="w-8 h-8 text-red-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* User List */}
        <div className="lg:col-span-2 space-y-4">
          {/* Controls */}
          <Card className="bg-slate-800 border-slate-700">
            <CardContent className="p-4">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
                    <Input
                      placeholder="Search users..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10 bg-slate-700 border-slate-600 text-white"
                    />
                  </div>
                </div>

                <Select value={selectedRole} onValueChange={setSelectedRole}>
                  <SelectTrigger className="w-full sm:w-40 bg-slate-700 border-slate-600 text-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-slate-700 border-slate-600">
                    <SelectItem value="all">All Roles</SelectItem>
                    <SelectItem value="admin">Admin</SelectItem>
                    <SelectItem value="hq">HQ Officer</SelectItem>
                    <SelectItem value="controller">Controller</SelectItem>
                    <SelectItem value="station_master">Station Master</SelectItem>
                  </SelectContent>
                </Select>

                <Dialog open={showNewUser} onOpenChange={setShowNewUser}>
                  <DialogTrigger asChild>
                    <Button className="whitespace-nowrap">
                      <Plus className="w-4 h-4 mr-2" />
                      Add User
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="bg-slate-800 border-slate-700">
                    <DialogHeader>
                      <DialogTitle className="text-white">Create New User</DialogTitle>
                    </DialogHeader>
                    <div className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label className="text-slate-300">Full Name</Label>
                          <Input
                            value={newUser.name}
                            onChange={(e) => setNewUser(prev => ({ ...prev, name: e.target.value }))}
                            className="bg-slate-700 border-slate-600 text-white"
                            placeholder="Enter full name"
                          />
                        </div>
                        <div>
                          <Label className="text-slate-300">Email</Label>
                          <Input
                            type="email"
                            value={newUser.email}
                            onChange={(e) => setNewUser(prev => ({ ...prev, email: e.target.value }))}
                            className="bg-slate-700 border-slate-600 text-white"
                            placeholder="user@railway.gov.in"
                          />
                        </div>
                      </div>

                      <div>
                        <Label className="text-slate-300">Role</Label>
                        <Select 
                          value={newUser.role} 
                          onValueChange={(value: any) => setNewUser(prev => ({ ...prev, role: value }))}
                        >
                          <SelectTrigger className="bg-slate-700 border-slate-600 text-white">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent className="bg-slate-700 border-slate-600">
                            <SelectItem value="admin">Administrator</SelectItem>
                            <SelectItem value="hq">HQ Officer</SelectItem>
                            <SelectItem value="controller">Controller</SelectItem>
                            <SelectItem value="station_master">Station Master</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      {newUser.role !== 'admin' && (
                        <div>
                          <Label className="text-slate-300">Zone</Label>
                          <Select 
                            value={newUser.zone} 
                            onValueChange={(value) => setNewUser(prev => ({ ...prev, zone: value }))}
                          >
                            <SelectTrigger className="bg-slate-700 border-slate-600 text-white">
                              <SelectValue placeholder="Select zone" />
                            </SelectTrigger>
                            <SelectContent className="bg-slate-700 border-slate-600">
                              <SelectItem value="Northern Railway">Northern Railway</SelectItem>
                              <SelectItem value="Western Railway">Western Railway</SelectItem>
                              <SelectItem value="Southern Railway">Southern Railway</SelectItem>
                              <SelectItem value="Eastern Railway">Eastern Railway</SelectItem>
                              <SelectItem value="Central Railway">Central Railway</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      )}

                      {(newUser.role === 'controller' || newUser.role === 'station_master') && (
                        <div>
                          <Label className="text-slate-300">Division</Label>
                          <Input
                            value={newUser.division}
                            onChange={(e) => setNewUser(prev => ({ ...prev, division: e.target.value }))}
                            className="bg-slate-700 border-slate-600 text-white"
                            placeholder="e.g., Delhi, Mumbai, Chennai"
                          />
                        </div>
                      )}

                      {newUser.role === 'station_master' && (
                        <div>
                          <Label className="text-slate-300">Station</Label>
                          <Input
                            value={newUser.station}
                            onChange={(e) => setNewUser(prev => ({ ...prev, station: e.target.value }))}
                            className="bg-slate-700 border-slate-600 text-white"
                            placeholder="e.g., New Delhi, Mumbai Central"
                          />
                        </div>
                      )}

                      <div>
                        <Label className="text-slate-300">Shift</Label>
                        <Select 
                          value={newUser.shift} 
                          onValueChange={(value) => setNewUser(prev => ({ ...prev, shift: value }))}
                        >
                          <SelectTrigger className="bg-slate-700 border-slate-600 text-white">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent className="bg-slate-700 border-slate-600">
                            <SelectItem value="Day">Day (6 AM - 6 PM)</SelectItem>
                            <SelectItem value="Night">Night (6 PM - 6 AM)</SelectItem>
                            <SelectItem value="General">General (24/7)</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="flex space-x-2">
                        <Button onClick={handleCreateUser} className="flex-1">
                          Create User
                        </Button>
                        <Button 
                          variant="outline" 
                          onClick={() => setShowNewUser(false)}
                          className="flex-1 border-slate-600"
                        >
                          Cancel
                        </Button>
                      </div>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
            </CardContent>
          </Card>

          {/* User Cards */}
          <div className="space-y-3">
            {filteredUsers.map((user) => (
              <Card 
                key={user.id} 
                className={`bg-slate-800 border-slate-700 cursor-pointer transition-all hover:bg-slate-750 ${
                  selectedUser?.id === user.id ? 'ring-2 ring-blue-500' : ''
                }`}
                onClick={() => {
                  setSelectedUser(user);
                  setShowUserDetails(true);
                }}
              >
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-3">
                      <Avatar className="w-10 h-10">
                        <AvatarFallback className="bg-slate-600 text-white">
                          {user.name.split(' ').map(n => n[0]).join('').substring(0, 2)}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <h3 className="text-white font-semibold">{user.name}</h3>
                        <p className="text-slate-400 text-sm font-mono">{user.username}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge className={`${getRoleBadgeColor(user.role)} text-white text-xs`}>
                        {user.role.replace('_', ' ').toUpperCase()}
                      </Badge>
                      <Badge variant={user.isActive ? "secondary" : "destructive"} className="text-xs">
                        {user.isActive ? 'Active' : 'Inactive'}
                      </Badge>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm mb-3">
                    <div>
                      <p className="text-slate-400">Email</p>
                      <p className="text-white">{user.email}</p>
                    </div>
                    <div>
                      <p className="text-slate-400">Location</p>
                      <p className="text-white">
                        {user.station || user.division || user.zone || 'All India'}
                      </p>
                    </div>
                    <div>
                      <p className="text-slate-400">Last Login</p>
                      <p className="text-white">{getLastLoginText(user.lastLogin)}</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4 text-sm">
                      <span className="text-slate-400">
                        <Clock className="w-4 h-4 inline mr-1" />
                        {user.shift}
                      </span>
                      {user.ipAddress && (
                        <span className="text-slate-400">
                          <MapPin className="w-4 h-4 inline mr-1" />
                          {user.ipAddress}
                        </span>
                      )}
                    </div>
                    
                    <div className="flex space-x-2">
                      <Button
                        size="sm"
                        variant="outline"
                        className="border-slate-600 text-slate-300 hover:bg-slate-700"
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleUserStatus(user.id);
                        }}
                      >
                        {user.isActive ? <UserX className="w-3 h-3" /> : <UserCheck className="w-3 h-3" />}
                      </Button>
                      
                      <Button
                        size="sm"
                        variant="outline"
                        className="border-slate-600 text-slate-300 hover:bg-slate-700"
                        onClick={(e) => {
                          e.stopPropagation();
                          resetPassword(user.id);
                        }}
                      >
                        <RefreshCw className="w-3 h-3" />
                      </Button>
                      
                      <Button
                        size="sm"
                        variant="destructive"
                        onClick={(e) => {
                          e.stopPropagation();
                          deleteUser(user.id);
                        }}
                      >
                        <Trash2 className="w-3 h-3" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* User Details Panel */}
        <div className="space-y-4">
          {selectedUser ? (
            <>
              <Card className="bg-slate-800 border-slate-700">
                <CardHeader>
                  <CardTitle className="text-white flex items-center justify-between">
                    <span>User Details</span>
                    <Button variant="outline" size="sm" className="border-slate-600">
                      <Edit className="w-3 h-3 mr-1" />
                      Edit
                    </Button>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <Avatar className="w-12 h-12">
                      <AvatarFallback className="bg-slate-600 text-white">
                        {selectedUser.name.split(' ').map(n => n[0]).join('').substring(0, 2)}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <h4 className="text-white font-medium">{selectedUser.name}</h4>
                      <p className="text-slate-400 text-sm">{selectedUser.username}</p>
                    </div>
                  </div>

                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-slate-400">Email:</span>
                      <span className="text-white">{selectedUser.email}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Role:</span>
                      <span className="text-white">{selectedUser.role.replace('_', ' ')}</span>
                    </div>
                    {selectedUser.zone && (
                      <div className="flex justify-between">
                        <span className="text-slate-400">Zone:</span>
                        <span className="text-white">{selectedUser.zone}</span>
                      </div>
                    )}
                    {selectedUser.division && (
                      <div className="flex justify-between">
                        <span className="text-slate-400">Division:</span>
                        <span className="text-white">{selectedUser.division}</span>
                      </div>
                    )}
                    {selectedUser.station && (
                      <div className="flex justify-between">
                        <span className="text-slate-400">Station:</span>
                        <span className="text-white">{selectedUser.station}</span>
                      </div>
                    )}
                    <div className="flex justify-between">
                      <span className="text-slate-400">Shift:</span>
                      <span className="text-white">{selectedUser.shift}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Created:</span>
                      <span className="text-white">{selectedUser.createdAt.toLocaleDateString()}</span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <h5 className="text-white font-medium">Permissions</h5>
                    <div className="flex flex-wrap gap-1">
                      {selectedUser.permissions.map(permission => (
                        <Badge key={permission} variant="outline" className="text-xs">
                          {permission.replace('_', ' ')}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-slate-800 border-slate-700">
                <CardHeader>
                  <CardTitle className="text-white text-sm">Login History</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {selectedUser.loginHistory.map((login, index) => (
                    <div key={index} className="border-l-2 border-slate-600 pl-3">
                      <div className="flex items-center justify-between">
                        <span className="text-white text-sm">
                          {login.timestamp.toLocaleString()}
                        </span>
                        <Badge 
                          variant={login.status === 'success' ? 'secondary' : 'destructive'}
                          className="text-xs"
                        >
                          {login.status}
                        </Badge>
                      </div>
                      <p className="text-slate-400 text-xs">{login.device}</p>
                      <p className="text-slate-400 text-xs">{login.ip} • {login.location}</p>
                    </div>
                  ))}
                  {selectedUser.loginHistory.length === 0 && (
                    <p className="text-slate-400 text-sm">No login history available</p>
                  )}
                </CardContent>
              </Card>
            </>
          ) : (
            <Card className="bg-slate-800 border-slate-700">
              <CardContent className="p-8 text-center">
                <Users className="w-12 h-12 mx-auto text-slate-400 mb-4" />
                <p className="text-slate-400">Select a user to view details</p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
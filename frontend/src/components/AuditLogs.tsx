import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Alert, AlertDescription } from './ui/alert';
import { 
  FileText, 
  Search, 
  Filter,
  Download,
  Calendar,
  User,
  Clock,
  Shield,
  AlertTriangle,
  CheckCircle,
  XCircle,
  RefreshCw,
  Eye,
  Lock
} from 'lucide-react';
import { toast } from 'sonner@2.0.3';

interface AuditLog {
  id: string;
  timestamp: Date;
  userId: string;
  username: string;
  action: string;
  category: 'auth' | 'train_control' | 'incident' | 'user_mgmt' | 'system' | 'security';
  description: string;
  ipAddress: string;
  userAgent: string;
  success: boolean;
  severity: 'low' | 'medium' | 'high' | 'critical';
  resourceId?: string;
  resourceType?: string;
  location?: string;
  additionalData?: Record<string, any>;
}

export function AuditLogs() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedSeverity, setSelectedSeverity] = useState('all');
  const [selectedUser, setSelectedUser] = useState('all');
  const [dateRange, setDateRange] = useState('24h');
  const [selectedLog, setSelectedLog] = useState<AuditLog | null>(null);

  const [auditLogs] = useState<AuditLog[]>([
    {
      id: 'LOG001',
      timestamp: new Date(Date.now() - 30 * 60 * 1000),
      userId: 'admin-001',
      username: 'ADMIN-001',
      action: 'user_created',
      category: 'user_mgmt',
      description: 'Created new user CTL-WR-MUM-002',
      ipAddress: '192.168.1.100',
      userAgent: 'Chrome/119.0.0.0',
      success: true,
      severity: 'medium',
      resourceId: 'ctl-wr-mum-002',
      resourceType: 'user',
      location: 'New Delhi',
      additionalData: {
        newUserRole: 'controller',
        newUserZone: 'Western Railway'
      }
    },
    {
      id: 'LOG002',
      timestamp: new Date(Date.now() - 45 * 60 * 1000),
      userId: 'ctl-wr-mum-001',
      username: 'CTL-WR-MUM-001',
      action: 'train_emergency_stop',
      category: 'train_control',
      description: 'Emergency stop issued for train 12345 due to signal failure',
      ipAddress: '172.16.1.25',
      userAgent: 'Firefox/118.0.0.0',
      success: true,
      severity: 'critical',
      resourceId: '12345',
      resourceType: 'train',
      location: 'Mumbai',
      additionalData: {
        trainNumber: '12345',
        reason: 'signal_failure',
        location: 'Mathura Junction'
      }
    },
    {
      id: 'LOG003',
      timestamp: new Date(Date.now() - 1 * 60 * 60 * 1000),
      userId: 'hq-nr-001',
      username: 'HQ-NR-001',
      action: 'incident_escalated',
      category: 'incident',
      description: 'Escalated incident INC003 to admin level',
      ipAddress: '10.0.1.45',
      userAgent: 'Chrome/119.0.0.0',
      success: true,
      severity: 'high',
      resourceId: 'INC003',
      resourceType: 'incident',
      location: 'New Delhi',
      additionalData: {
        incidentType: 'infrastructure',
        previousLevel: 'hq',
        newLevel: 'admin'
      }
    },
    {
      id: 'LOG004',
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
      userId: 'unknown',
      username: 'unknown',
      action: 'login_failed',
      category: 'auth',
      description: 'Failed login attempt for user SM-NDLS-001',
      ipAddress: '203.0.113.1',
      userAgent: 'Chrome/118.0.0.0',
      success: false,
      severity: 'medium',
      resourceId: 'sm-ndls-001',
      resourceType: 'user',
      location: 'Unknown',
      additionalData: {
        failureReason: 'invalid_password',
        attemptCount: 3
      }
    },
    {
      id: 'LOG005',
      timestamp: new Date(Date.now() - 3 * 60 * 60 * 1000),
      userId: 'admin-001',
      username: 'ADMIN-001',
      action: 'system_backup',
      category: 'system',
      description: 'Initiated manual system backup',
      ipAddress: '192.168.1.100',
      userAgent: 'Chrome/119.0.0.0',
      success: true,
      severity: 'low',
      resourceType: 'system',
      location: 'New Delhi',
      additionalData: {
        backupType: 'full',
        size: '2.4TB'
      }
    },
    {
      id: 'LOG006',
      timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000),
      userId: 'sm-ndls-001',
      username: 'SM-NDLS-001',
      action: 'login_success',
      category: 'auth',
      description: 'Successful login with multi-factor authentication',
      ipAddress: '10.0.2.15',
      userAgent: 'Safari/17.0',
      success: true,
      severity: 'low',
      resourceId: 'sm-ndls-001',
      resourceType: 'user',
      location: 'New Delhi',
      additionalData: {
        mfaMethod: 'otp',
        deviceType: 'mobile'
      }
    },
    {
      id: 'LOG007',
      timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000),
      userId: 'system',
      username: 'SYSTEM',
      action: 'security_scan',
      category: 'security',
      description: 'Automated security vulnerability scan completed',
      ipAddress: '127.0.0.1',
      userAgent: 'Security-Scanner/1.0',
      success: true,
      severity: 'medium',
      resourceType: 'system',
      location: 'Server',
      additionalData: {
        vulnerabilitiesFound: 2,
        scanDuration: '45 minutes',
        nextScan: new Date(Date.now() + 24 * 60 * 60 * 1000)
      }
    },
    {
      id: 'LOG008',
      timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000),
      userId: 'ctl-wr-mum-001',
      username: 'CTL-WR-MUM-001',
      action: 'advisory_rejected',
      category: 'train_control',
      description: 'Rejected AI advisory for train speed reduction',
      ipAddress: '172.16.1.25',
      userAgent: 'Firefox/118.0.0.0',
      success: true,
      severity: 'medium',
      resourceId: 'A002',
      resourceType: 'advisory',
      location: 'Mumbai',
      additionalData: {
        advisoryType: 'speed_change',
        trainNumber: '22470',
        reason: 'manual_override'
      }
    }
  ]);

  const filteredLogs = auditLogs.filter(log => {
    const matchesSearch = log.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         log.username.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         log.action.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || log.category === selectedCategory;
    const matchesSeverity = selectedSeverity === 'all' || log.severity === selectedSeverity;
    const matchesUser = selectedUser === 'all' || log.username === selectedUser;
    
    // Date range filter
    const now = new Date();
    const logAge = now.getTime() - log.timestamp.getTime();
    const dateFilters = {
      '1h': 60 * 60 * 1000,
      '24h': 24 * 60 * 60 * 1000,
      '7d': 7 * 24 * 60 * 60 * 1000,
      '30d': 30 * 24 * 60 * 60 * 1000,
      'all': Infinity
    };
    const matchesDate = logAge <= dateFilters[dateRange as keyof typeof dateFilters];
    
    return matchesSearch && matchesCategory && matchesSeverity && matchesUser && matchesDate;
  });

  const getCategoryColor = (category: string) => {
    const colors = {
      auth: 'bg-blue-500',
      train_control: 'bg-green-500',
      incident: 'bg-red-500',
      user_mgmt: 'bg-purple-500',
      system: 'bg-gray-500',
      security: 'bg-orange-500'
    };
    return colors[category as keyof typeof colors] || 'bg-gray-500';
  };

  const getSeverityColor = (severity: string) => {
    const colors = {
      low: 'text-green-500',
      medium: 'text-yellow-500',
      high: 'text-orange-500',
      critical: 'text-red-500'
    };
    return colors[severity as keyof typeof colors];
  };

  const getActionIcon = (category: string, success: boolean) => {
    if (!success) return <XCircle className="w-4 h-4 text-red-500" />;
    
    const icons = {
      auth: <User className="w-4 h-4 text-blue-500" />,
      train_control: <CheckCircle className="w-4 h-4 text-green-500" />,
      incident: <AlertTriangle className="w-4 h-4 text-yellow-500" />,
      user_mgmt: <User className="w-4 h-4 text-purple-500" />,
      system: <Shield className="w-4 h-4 text-gray-500" />,
      security: <Lock className="w-4 h-4 text-orange-500" />
    };
    return icons[category as keyof typeof icons] || <CheckCircle className="w-4 h-4 text-green-500" />;
  };

  const exportLogs = () => {
    const csvData = filteredLogs.map(log => ({
      Timestamp: log.timestamp.toISOString(),
      User: log.username,
      Action: log.action,
      Category: log.category,
      Description: log.description,
      IP: log.ipAddress,
      Success: log.success,
      Severity: log.severity
    }));
    
    // In a real app, this would generate and download a CSV file
    console.log('Exporting logs:', csvData);
    toast.success('Audit logs exported successfully');
  };

  const getLogStats = () => {
    const total = filteredLogs.length;
    const successful = filteredLogs.filter(log => log.success).length;
    const failed = filteredLogs.filter(log => !log.success).length;
    const critical = filteredLogs.filter(log => log.severity === 'critical').length;
    
    return { total, successful, failed, critical };
  };

  const stats = getLogStats();
  const uniqueUsers = [...new Set(auditLogs.map(log => log.username))];

  return (
    <div className="p-6 space-y-6">
      {/* Header Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-slate-800 border-slate-700">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm">Total Events</p>
                <p className="text-white text-2xl font-bold">{stats.total}</p>
              </div>
              <FileText className="w-8 h-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-slate-800 border-slate-700">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm">Successful</p>
                <p className="text-white text-2xl font-bold">{stats.successful}</p>
              </div>
              <CheckCircle className="w-8 h-8 text-green-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-slate-800 border-slate-700">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm">Failed</p>
                <p className="text-white text-2xl font-bold">{stats.failed}</p>
              </div>
              <XCircle className="w-8 h-8 text-red-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-slate-800 border-slate-700">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm">Critical</p>
                <p className="text-white text-2xl font-bold">{stats.critical}</p>
              </div>
              <AlertTriangle className="w-8 h-8 text-red-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Audit Log List */}
        <div className="lg:col-span-2 space-y-4">
          {/* Filters */}
          <Card className="bg-slate-800 border-slate-700">
            <CardContent className="p-4">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 mb-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
                  <Input
                    placeholder="Search logs..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 bg-slate-700 border-slate-600 text-white"
                  />
                </div>

                <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                  <SelectTrigger className="bg-slate-700 border-slate-600 text-white">
                    <SelectValue placeholder="Category" />
                  </SelectTrigger>
                  <SelectContent className="bg-slate-700 border-slate-600">
                    <SelectItem value="all">All Categories</SelectItem>
                    <SelectItem value="auth">Authentication</SelectItem>
                    <SelectItem value="train_control">Train Control</SelectItem>
                    <SelectItem value="incident">Incidents</SelectItem>
                    <SelectItem value="user_mgmt">User Management</SelectItem>
                    <SelectItem value="system">System</SelectItem>
                    <SelectItem value="security">Security</SelectItem>
                  </SelectContent>
                </Select>

                <Select value={selectedSeverity} onValueChange={setSelectedSeverity}>
                  <SelectTrigger className="bg-slate-700 border-slate-600 text-white">
                    <SelectValue placeholder="Severity" />
                  </SelectTrigger>
                  <SelectContent className="bg-slate-700 border-slate-600">
                    <SelectItem value="all">All Severities</SelectItem>
                    <SelectItem value="critical">Critical</SelectItem>
                    <SelectItem value="high">High</SelectItem>
                    <SelectItem value="medium">Medium</SelectItem>
                    <SelectItem value="low">Low</SelectItem>
                  </SelectContent>
                </Select>

                <Select value={selectedUser} onValueChange={setSelectedUser}>
                  <SelectTrigger className="bg-slate-700 border-slate-600 text-white">
                    <SelectValue placeholder="User" />
                  </SelectTrigger>
                  <SelectContent className="bg-slate-700 border-slate-600">
                    <SelectItem value="all">All Users</SelectItem>
                    {uniqueUsers.map(user => (
                      <SelectItem key={user} value={user}>{user}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <Select value={dateRange} onValueChange={setDateRange}>
                  <SelectTrigger className="bg-slate-700 border-slate-600 text-white">
                    <SelectValue placeholder="Time Range" />
                  </SelectTrigger>
                  <SelectContent className="bg-slate-700 border-slate-600">
                    <SelectItem value="1h">Last Hour</SelectItem>
                    <SelectItem value="24h">Last 24 Hours</SelectItem>
                    <SelectItem value="7d">Last 7 Days</SelectItem>
                    <SelectItem value="30d">Last 30 Days</SelectItem>
                    <SelectItem value="all">All Time</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-slate-400 text-sm">
                  Showing {filteredLogs.length} of {auditLogs.length} events
                </span>
                <Button variant="outline" size="sm" className="border-slate-600" onClick={exportLogs}>
                  <Download className="w-4 h-4 mr-2" />
                  Export Logs
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Log Entries */}
          <div className="space-y-2">
            {filteredLogs.map((log) => (
              <Card 
                key={log.id} 
                className={`bg-slate-800 border-slate-700 cursor-pointer transition-all hover:bg-slate-750 ${
                  selectedLog?.id === log.id ? 'ring-2 ring-blue-500' : ''
                }`}
                onClick={() => setSelectedLog(log)}
              >
                <CardContent className="p-4">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center space-x-3">
                      {getActionIcon(log.category, log.success)}
                      <div>
                        <h4 className="text-white font-medium">{log.action.replace(/_/g, ' ').toUpperCase()}</h4>
                        <p className="text-slate-400 text-sm">{log.description}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge className={`${getCategoryColor(log.category)} text-white text-xs`}>
                        {log.category.replace('_', ' ').toUpperCase()}
                      </Badge>
                      <Badge 
                        variant="outline" 
                        className={`text-xs ${getSeverityColor(log.severity)} border-current`}
                      >
                        {log.severity.toUpperCase()}
                      </Badge>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-xs text-slate-400">
                    <div>
                      <span className="block">User</span>
                      <span className="text-white font-mono">{log.username}</span>
                    </div>
                    <div>
                      <span className="block">Time</span>
                      <span className="text-white">{log.timestamp.toLocaleString()}</span>
                    </div>
                    <div>
                      <span className="block">IP Address</span>
                      <span className="text-white font-mono">{log.ipAddress}</span>
                    </div>
                    <div>
                      <span className="block">Location</span>
                      <span className="text-white">{log.location || 'Unknown'}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}

            {filteredLogs.length === 0 && (
              <Card className="bg-slate-800 border-slate-700">
                <CardContent className="p-8 text-center">
                  <FileText className="w-12 h-12 mx-auto text-slate-400 mb-4" />
                  <p className="text-slate-400">No audit logs match your current filters</p>
                </CardContent>
              </Card>
            )}
          </div>
        </div>

        {/* Log Details Panel */}
        <div className="space-y-4">
          {selectedLog ? (
            <>
              <Card className="bg-slate-800 border-slate-700">
                <CardHeader>
                  <CardTitle className="text-white flex items-center justify-between">
                    <span>Log Details</span>
                    <Badge 
                      variant={selectedLog.success ? "secondary" : "destructive"}
                      className="text-xs"
                    >
                      {selectedLog.success ? 'SUCCESS' : 'FAILED'}
                    </Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="text-white font-medium mb-2">{selectedLog.action.replace(/_/g, ' ').toUpperCase()}</h4>
                    <p className="text-slate-300 text-sm">{selectedLog.description}</p>
                  </div>

                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-slate-400">Log ID:</span>
                      <span className="text-white font-mono">{selectedLog.id}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Timestamp:</span>
                      <span className="text-white">{selectedLog.timestamp.toISOString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">User:</span>
                      <span className="text-white">{selectedLog.username}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Category:</span>
                      <span className="text-white">{selectedLog.category.replace('_', ' ')}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Severity:</span>
                      <span className={getSeverityColor(selectedLog.severity)}>
                        {selectedLog.severity.toUpperCase()}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">IP Address:</span>
                      <span className="text-white font-mono">{selectedLog.ipAddress}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">User Agent:</span>
                      <span className="text-white text-xs">{selectedLog.userAgent}</span>
                    </div>
                    {selectedLog.resourceId && (
                      <div className="flex justify-between">
                        <span className="text-slate-400">Resource:</span>
                        <span className="text-white">{selectedLog.resourceType}: {selectedLog.resourceId}</span>
                      </div>
                    )}
                  </div>

                  {selectedLog.additionalData && Object.keys(selectedLog.additionalData).length > 0 && (
                    <div>
                      <h5 className="text-white font-medium mb-2">Additional Data</h5>
                      <div className="bg-slate-900 p-3 rounded text-xs">
                        <pre className="text-slate-300 whitespace-pre-wrap">
                          {JSON.stringify(selectedLog.additionalData, null, 2)}
                        </pre>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Related Logs */}
              <Card className="bg-slate-800 border-slate-700">
                <CardHeader>
                  <CardTitle className="text-white text-sm">Related Activities</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {auditLogs
                      .filter(log => 
                        log.id !== selectedLog.id && 
                        (log.userId === selectedLog.userId || 
                         log.resourceId === selectedLog.resourceId)
                      )
                      .slice(0, 5)
                      .map(log => (
                        <div key={log.id} className="p-2 bg-slate-900 rounded text-sm">
                          <div className="flex items-center justify-between">
                            <span className="text-white">{log.action.replace(/_/g, ' ')}</span>
                            <span className="text-slate-400 text-xs">
                              {log.timestamp.toLocaleTimeString()}
                            </span>
                          </div>
                          <p className="text-slate-400 text-xs">{log.description}</p>
                        </div>
                      ))}
                  </div>
                </CardContent>
              </Card>
            </>
          ) : (
            <Card className="bg-slate-800 border-slate-700">
              <CardContent className="p-8 text-center">
                <Eye className="w-12 h-12 mx-auto text-slate-400 mb-4" />
                <p className="text-slate-400">Select a log entry to view details</p>
              </CardContent>
            </Card>
          )}

          {/* Security Alert */}
          <Card className="bg-slate-800 border-slate-700">
            <CardHeader>
              <CardTitle className="text-white text-sm flex items-center">
                <Shield className="w-4 h-4 mr-2" />
                Security Notice
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Alert className="border-blue-500 bg-blue-500/10">
                <Lock className="h-4 w-4 text-blue-500" />
                <AlertDescription className="text-blue-200">
                  All audit logs are tamper-proof and encrypted. Retention period: 7 years as per railway security guidelines.
                </AlertDescription>
              </Alert>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
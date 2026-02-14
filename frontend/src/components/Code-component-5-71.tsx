import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Progress } from './ui/progress';
import { Alert, AlertDescription } from './ui/alert';
import { 
  Activity, 
  Server, 
  Database, 
  Wifi, 
  Shield, 
  HardDrive,
  Cpu,
  MemoryStick,
  Zap,
  RefreshCw,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Clock,
  Download
} from 'lucide-react';

interface SystemMetric {
  name: string;
  value: number;
  unit: string;
  status: 'good' | 'warning' | 'critical';
  threshold: { warning: number; critical: number };
  icon: React.ComponentType<any>;
}

interface ServiceStatus {
  name: string;
  status: 'online' | 'offline' | 'degraded';
  uptime: number;
  lastCheck: Date;
  responseTime: number;
  endpoint: string;
}

export function SystemHealth() {
  const [lastUpdate, setLastUpdate] = useState(new Date());
  const [autoRefresh, setAutoRefresh] = useState(true);

  const [systemMetrics] = useState<SystemMetric[]>([
    {
      name: 'CPU Usage',
      value: 67,
      unit: '%',
      status: 'warning',
      threshold: { warning: 70, critical: 90 },
      icon: Cpu
    },
    {
      name: 'Memory Usage',
      value: 45,
      unit: '%',
      status: 'good',
      threshold: { warning: 75, critical: 90 },
      icon: MemoryStick
    },
    {
      name: 'Disk Usage',
      value: 82,
      unit: '%',
      status: 'warning',
      threshold: { warning: 80, critical: 95 },
      icon: HardDrive
    },
    {
      name: 'Network I/O',
      value: 234,
      unit: 'MB/s',
      status: 'good',
      threshold: { warning: 500, critical: 800 },
      icon: Wifi
    }
  ]);

  const [services] = useState<ServiceStatus[]>([
    {
      name: 'Main Database',
      status: 'online',
      uptime: 99.8,
      lastCheck: new Date(Date.now() - 30000),
      responseTime: 45,
      endpoint: 'postgresql://main-db:5432'
    },
    {
      name: 'Redis Cache',
      status: 'online',
      uptime: 99.9,
      lastCheck: new Date(Date.now() - 15000),
      responseTime: 12,
      endpoint: 'redis://cache:6379'
    },
    {
      name: 'API Gateway',
      status: 'degraded',
      uptime: 98.2,
      lastCheck: new Date(Date.now() - 45000),
      responseTime: 156,
      endpoint: 'https://api.railway.gov.in'
    },
    {
      name: 'GPS Tracking Service',
      status: 'online',
      uptime: 99.5,
      lastCheck: new Date(Date.now() - 20000),
      responseTime: 89,
      endpoint: 'https://gps.railway.gov.in'
    },
    {
      name: 'Weather API',
      status: 'online',
      uptime: 97.8,
      lastCheck: new Date(Date.now() - 10000),
      responseTime: 234,
      endpoint: 'https://weather-api.imd.gov.in'
    },
    {
      name: 'Backup System',
      status: 'offline',
      uptime: 0,
      lastCheck: new Date(Date.now() - 300000),
      responseTime: 0,
      endpoint: 'backup://storage-secondary'
    }
  ]);

  const [infrastructureStatus] = useState([
    {
      component: 'Northern Zone Network',
      status: 'online',
      connectivity: 98,
      lastUpdate: new Date(Date.now() - 60000)
    },
    {
      component: 'Western Zone Network',
      status: 'degraded',
      connectivity: 87,
      lastUpdate: new Date(Date.now() - 120000)
    },
    {
      component: 'Signal Systems',
      status: 'online',
      connectivity: 96,
      lastUpdate: new Date(Date.now() - 30000)
    },
    {
      component: 'CCTV Network',
      status: 'online',
      connectivity: 92,
      lastUpdate: new Date(Date.now() - 45000)
    },
    {
      component: 'Communication Towers',
      status: 'warning',
      connectivity: 78,
      lastUpdate: new Date(Date.now() - 180000)
    }
  ]);

  const [securityStatus] = useState({
    lastScan: new Date(Date.now() - 3600000),
    threatsDetected: 0,
    vulnerabilities: 2,
    firewallStatus: 'active',
    intrusionPrevention: 'active',
    certificateExpiry: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)
  });

  const [backupStatus] = useState({
    lastBackup: new Date(Date.now() - 2 * 3600000),
    backupSize: '2.4 TB',
    success: true,
    nextScheduled: new Date(Date.now() + 22 * 60 * 60 * 1000),
    retention: '30 days'
  });

  useEffect(() => {
    if (autoRefresh) {
      const interval = setInterval(() => {
        setLastUpdate(new Date());
      }, 30000); // Refresh every 30 seconds

      return () => clearInterval(interval);
    }
  }, [autoRefresh]);

  const getStatusColor = (status: string) => {
    const colors = {
      online: 'text-green-500',
      offline: 'text-red-500',
      degraded: 'text-yellow-500',
      warning: 'text-orange-500',
      good: 'text-green-500',
      critical: 'text-red-500',
      active: 'text-green-500'
    };
    return colors[status as keyof typeof colors] || 'text-gray-500';
  };

  const getStatusBadge = (status: string) => {
    const variants = {
      online: 'secondary',
      offline: 'destructive',
      degraded: 'destructive',
      warning: 'destructive',
      good: 'secondary',
      critical: 'destructive',
      active: 'secondary'
    };
    return variants[status as keyof typeof variants] || 'default';
  };

  const getStatusIcon = (status: string) => {
    const icons = {
      online: CheckCircle,
      offline: XCircle,
      degraded: AlertTriangle,
      warning: AlertTriangle,
      good: CheckCircle,
      critical: XCircle,
      active: Shield
    };
    const Icon = icons[status as keyof typeof icons] || AlertTriangle;
    return <Icon className={`w-4 h-4 ${getStatusColor(status)}`} />;
  };

  const getOverallHealth = () => {
    const onlineServices = services.filter(s => s.status === 'online').length;
    const totalServices = services.length;
    const healthPercentage = (onlineServices / totalServices) * 100;
    
    if (healthPercentage >= 90) return { status: 'good', color: 'text-green-500' };
    if (healthPercentage >= 70) return { status: 'warning', color: 'text-yellow-500' };
    return { status: 'critical', color: 'text-red-500' };
  };

  const overallHealth = getOverallHealth();

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-white text-2xl font-bold">System Health Monitor</h1>
          <p className="text-slate-400">Real-time infrastructure and service monitoring</p>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="flex items-center space-x-2">
            <Activity className={`w-5 h-5 ${overallHealth.color}`} />
            <span className={`font-medium ${overallHealth.color}`}>
              System {overallHealth.status.toUpperCase()}
            </span>
          </div>
          
          <Button
            variant="outline"
            size="sm"
            className="border-slate-600"
            onClick={() => setLastUpdate(new Date())}
          >
            <RefreshCw className="w-4 h-4 mr-2" />
            Refresh
          </Button>
          
          <Button
            variant={autoRefresh ? "default" : "outline"}
            size="sm"
            className={autoRefresh ? "" : "border-slate-600"}
            onClick={() => setAutoRefresh(!autoRefresh)}
          >
            {autoRefresh ? 'Auto: ON' : 'Auto: OFF'}
          </Button>
        </div>
      </div>

      {/* System Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {systemMetrics.map((metric) => {
          const Icon = metric.icon;
          return (
            <Card key={metric.name} className="bg-slate-800 border-slate-700">
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <Icon className="w-6 h-6 text-blue-500" />
                  <Badge variant={getStatusBadge(metric.status) as any} className="text-xs">
                    {metric.status.toUpperCase()}
                  </Badge>
                </div>
                <h3 className="text-slate-400 text-sm">{metric.name}</h3>
                <div className="flex items-baseline space-x-1 mb-2">
                  <span className="text-white text-2xl font-bold">{metric.value}</span>
                  <span className="text-slate-400 text-sm">{metric.unit}</span>
                </div>
                <Progress 
                  value={metric.value} 
                  className="h-2"
                />
                <div className="flex justify-between text-xs text-slate-400 mt-1">
                  <span>Warning: {metric.threshold.warning}{metric.unit}</span>
                  <span>Critical: {metric.threshold.critical}{metric.unit}</span>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Services Status */}
      <Card className="bg-slate-800 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white flex items-center">
            <Server className="w-5 h-5 mr-2" />
            Service Status
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {services.map((service) => (
              <div key={service.name} className="p-4 bg-slate-900 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="text-white font-medium">{service.name}</h4>
                  <div className="flex items-center space-x-2">
                    {getStatusIcon(service.status)}
                    <Badge variant={getStatusBadge(service.status) as any} className="text-xs">
                      {service.status.toUpperCase()}
                    </Badge>
                  </div>
                </div>
                
                <div className="grid grid-cols-3 gap-4 text-sm">
                  <div>
                    <p className="text-slate-400">Uptime</p>
                    <p className="text-white">{service.uptime}%</p>
                  </div>
                  <div>
                    <p className="text-slate-400">Response</p>
                    <p className="text-white">{service.responseTime}ms</p>
                  </div>
                  <div>
                    <p className="text-slate-400">Last Check</p>
                    <p className="text-white">
                      {Math.floor((Date.now() - service.lastCheck.getTime()) / 60000)}m ago
                    </p>
                  </div>
                </div>
                
                <p className="text-slate-400 text-xs mt-2 font-mono">{service.endpoint}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Infrastructure Status */}
      <Card className="bg-slate-800 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white flex items-center">
            <Zap className="w-5 h-5 mr-2" />
            Infrastructure Status
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {infrastructureStatus.map((component) => (
              <div key={component.component} className="flex items-center justify-between p-3 bg-slate-900 rounded-lg">
                <div className="flex-1">
                  <h4 className="text-white font-medium">{component.component}</h4>
                  <div className="flex items-center space-x-4 mt-1">
                    <span className="text-slate-400 text-sm">
                      Connectivity: {component.connectivity}%
                    </span>
                    <span className="text-slate-400 text-sm">
                      Updated {Math.floor((Date.now() - component.lastUpdate.getTime()) / 60000)}m ago
                    </span>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4">
                  <Progress value={component.connectivity} className="w-24 h-2" />
                  <Badge variant={getStatusBadge(component.status) as any} className="text-xs">
                    {component.status.toUpperCase()}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Security & Backup Status */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Security Status */}
        <Card className="bg-slate-800 border-slate-700">
          <CardHeader>
            <CardTitle className="text-white flex items-center">
              <Shield className="w-5 h-5 mr-2" />
              Security Status
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-slate-400 text-sm">Last Security Scan</p>
                <p className="text-white">{securityStatus.lastScan.toLocaleString()}</p>
              </div>
              <div>
                <p className="text-slate-400 text-sm">Threats Detected</p>
                <p className="text-white">{securityStatus.threatsDetected}</p>
              </div>
              <div>
                <p className="text-slate-400 text-sm">Vulnerabilities</p>
                <p className="text-white">{securityStatus.vulnerabilities}</p>
              </div>
              <div>
                <p className="text-slate-400 text-sm">Certificate Expiry</p>
                <p className="text-white">{Math.ceil((securityStatus.certificateExpiry.getTime() - Date.now()) / (24 * 60 * 60 * 1000))} days</p>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-slate-400">Firewall</span>
                <Badge variant="secondary" className="text-xs">
                  {securityStatus.firewallStatus.toUpperCase()}
                </Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-400">Intrusion Prevention</span>
                <Badge variant="secondary" className="text-xs">
                  {securityStatus.intrusionPrevention.toUpperCase()}
                </Badge>
              </div>
            </div>

            {securityStatus.vulnerabilities > 0 && (
              <Alert className="border-yellow-500 bg-yellow-500/10">
                <AlertTriangle className="h-4 w-4 text-yellow-500" />
                <AlertDescription className="text-yellow-200">
                  {securityStatus.vulnerabilities} security vulnerabilities require attention
                </AlertDescription>
              </Alert>
            )}
          </CardContent>
        </Card>

        {/* Backup Status */}
        <Card className="bg-slate-800 border-slate-700">
          <CardHeader>
            <CardTitle className="text-white flex items-center">
              <Database className="w-5 h-5 mr-2" />
              Backup Status
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-slate-400 text-sm">Last Backup</p>
                <p className="text-white">{backupStatus.lastBackup.toLocaleString()}</p>
              </div>
              <div>
                <p className="text-slate-400 text-sm">Backup Size</p>
                <p className="text-white">{backupStatus.backupSize}</p>
              </div>
              <div>
                <p className="text-slate-400 text-sm">Next Scheduled</p>
                <p className="text-white">{backupStatus.nextScheduled.toLocaleString()}</p>
              </div>
              <div>
                <p className="text-slate-400 text-sm">Retention Period</p>
                <p className="text-white">{backupStatus.retention}</p>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-slate-400">Last Backup Status</span>
              <Badge variant={backupStatus.success ? "secondary" : "destructive"} className="text-xs">
                {backupStatus.success ? 'SUCCESS' : 'FAILED'}
              </Badge>
            </div>

            <div className="flex space-x-2">
              <Button size="sm" variant="outline" className="flex-1 border-slate-600">
                <Download className="w-3 h-3 mr-1" />
                Download Logs
              </Button>
              <Button size="sm" variant="outline" className="flex-1 border-slate-600">
                Test Backup
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* System Information */}
      <Card className="bg-slate-800 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white">System Information</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
            <div>
              <h4 className="text-white font-medium mb-3">Server Details</h4>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-slate-400">OS Version:</span>
                  <span className="text-white">Ubuntu 22.04 LTS</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Kernel:</span>
                  <span className="text-white">5.15.0-91</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Uptime:</span>
                  <span className="text-white">47 days, 12 hours</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Architecture:</span>
                  <span className="text-white">x86_64</span>
                </div>
              </div>
            </div>

            <div>
              <h4 className="text-white font-medium mb-3">Application</h4>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-slate-400">Version:</span>
                  <span className="text-white">v2.1.4</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Build:</span>
                  <span className="text-white">#2024.12.11</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Environment:</span>
                  <span className="text-white">Production</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">License:</span>
                  <span className="text-white">Valid until 2025</span>
                </div>
              </div>
            </div>

            <div>
              <h4 className="text-white font-medium mb-3">Monitoring</h4>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-slate-400">Last Update:</span>
                  <span className="text-white">{lastUpdate.toLocaleTimeString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Refresh Rate:</span>
                  <span className="text-white">30 seconds</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Data Retention:</span>
                  <span className="text-white">90 days</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Auto Refresh:</span>
                  <span className="text-white">{autoRefresh ? 'Enabled' : 'Disabled'}</span>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
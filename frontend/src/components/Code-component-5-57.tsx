import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Alert, AlertDescription } from './ui/alert';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Label } from './ui/label';
import { 
  AlertTriangle, 
  Plus, 
  Clock, 
  MapPin, 
  Users, 
  Zap,
  Phone,
  MessageSquare,
  ArrowUp,
  CheckCircle,
  XCircle,
  Eye,
  Filter,
  Search
} from 'lucide-react';
import { toast } from 'sonner@2.0.3';

interface Incident {
  id: string;
  title: string;
  type: 'accident' | 'breakdown' | 'weather' | 'security' | 'infrastructure' | 'medical' | 'fire' | 'flood';
  severity: 'low' | 'medium' | 'high' | 'critical';
  status: 'reported' | 'investigating' | 'responding' | 'resolved' | 'escalated';
  location: string;
  coordinates: { lat: number; lng: number };
  description: string;
  reportedBy: string;
  reportedAt: Date;
  estimatedResolution: Date | null;
  affectedTrains: string[];
  affectedPassengers: number;
  assignedTeam: string[];
  updates: IncidentUpdate[];
  escalationLevel: number; // 0: Station Master, 1: Controller, 2: HQ, 3: Admin
}

interface IncidentUpdate {
  id: string;
  timestamp: Date;
  author: string;
  message: string;
  type: 'status_change' | 'escalation' | 'assignment' | 'resolution' | 'comment';
}

export function IncidentManagement() {
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedIncident, setSelectedIncident] = useState<Incident | null>(null);
  const [showNewIncident, setShowNewIncident] = useState(false);

  const [incidents, setIncidents] = useState<Incident[]>([
    {
      id: 'INC001',
      title: 'Track blockage due to fallen tree',
      type: 'infrastructure',
      severity: 'high',
      status: 'responding',
      location: 'Between Mathura-Agra, KM 45.2',
      coordinates: { lat: 27.4924, lng: 77.6737 },
      description: 'Large tree fallen across both tracks due to strong winds. Blocking all train movement on this section.',
      reportedBy: 'SM-Mathura-001',
      reportedAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
      estimatedResolution: new Date(Date.now() + 3 * 60 * 60 * 1000),
      affectedTrains: ['12345', '12002', '22470'],
      affectedPassengers: 2500,
      assignedTeam: ['Engineering Team Alpha', 'Emergency Response Unit'],
      escalationLevel: 2,
      updates: [
        {
          id: 'U001',
          timestamp: new Date(Date.now() - 30 * 60 * 1000),
          author: 'Controller-NCR-001',
          message: 'Emergency response team dispatched with chainsaw equipment',
          type: 'assignment'
        },
        {
          id: 'U002',
          timestamp: new Date(Date.now() - 15 * 60 * 1000),
          author: 'Engineering Team Alpha',
          message: 'On site. Tree removal in progress. Estimated 2 hours for clearance.',
          type: 'status_change'
        }
      ]
    },
    {
      id: 'INC002',
      title: 'Passenger medical emergency',
      type: 'medical',
      severity: 'medium',
      status: 'resolved',
      location: 'Train 12345, Coach B4',
      coordinates: { lat: 27.1767, lng: 78.0081 },
      description: 'Passenger suffering from chest pain. Train stopped at Agra Cantt for medical assistance.',
      reportedBy: 'TTE-12345-B4',
      reportedAt: new Date(Date.now() - 4 * 60 * 60 * 1000),
      estimatedResolution: new Date(Date.now() - 3 * 60 * 60 * 1000),
      affectedTrains: ['12345'],
      affectedPassengers: 1,
      assignedTeam: ['Railway Medical Team', 'Local Hospital'],
      escalationLevel: 1,
      updates: [
        {
          id: 'U003',
          timestamp: new Date(Date.now() - 3.5 * 60 * 60 * 1000),
          author: 'SM-Agra-001',
          message: 'Ambulance called to platform 2',
          type: 'assignment'
        },
        {
          id: 'U004',
          timestamp: new Date(Date.now() - 3 * 60 * 60 * 1000),
          author: 'Medical Officer',
          message: 'Patient stabilized and shifted to hospital. Train cleared to proceed.',
          type: 'resolution'
        }
      ]
    },
    {
      id: 'INC003',
      title: 'Signal failure at junction',
      type: 'infrastructure',
      severity: 'critical',
      status: 'investigating',
      location: 'Mumbai Central Yard, Signal Box 4',
      coordinates: { lat: 18.9690, lng: 72.8205 },
      description: 'All signals showing red. Electronic interlocking system malfunction suspected.',
      reportedBy: 'Signalman-MC-004',
      reportedAt: new Date(Date.now() - 1 * 60 * 60 * 1000),
      estimatedResolution: null,
      affectedTrains: ['22470', '12002', '11456', '19024'],
      affectedPassengers: 4500,
      assignedTeam: ['Signal & Telecom Team', 'Control Office'],
      escalationLevel: 3,
      updates: [
        {
          id: 'U005',
          timestamp: new Date(Date.now() - 45 * 60 * 1000),
          author: 'Controller-WR-001',
          message: 'Switched to manual block system. Traffic moving slowly.',
          type: 'status_change'
        },
        {
          id: 'U006',
          timestamp: new Date(Date.now() - 30 * 60 * 1000),
          author: 'HQ-WR-001',
          message: 'Escalated to admin level. Backup signaling equipment being mobilized.',
          type: 'escalation'
        }
      ]
    },
    {
      id: 'INC004',
      title: 'Heavy rain and flooding',
      type: 'weather',
      severity: 'high',
      status: 'escalated',
      location: 'Konkan Railway Section, Ratnagiri-Khed',
      coordinates: { lat: 16.9902, lng: 73.3120 },
      description: 'Heavy monsoon rains causing waterlogging on tracks. Visibility severely reduced.',
      reportedBy: 'Weather Monitoring System',
      reportedAt: new Date(Date.now() - 6 * 60 * 60 * 1000),
      estimatedResolution: new Date(Date.now() + 12 * 60 * 60 * 1000),
      affectedTrains: ['16345', '10103', '10111'],
      affectedPassengers: 1800,
      assignedTeam: ['Disaster Management Team', 'Local Administration'],
      escalationLevel: 3,
      updates: [
        {
          id: 'U007',
          timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000),
          author: 'Disaster Management',
          message: 'All trains halted. Passengers being provided with food and water.',
          type: 'status_change'
        },
        {
          id: 'U008',
          timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
          author: 'Admin-KR-001',
          message: 'Bus services arranged for stranded passengers. Monitoring water levels.',
          type: 'assignment'
        }
      ]
    }
  ]);

  const [newIncident, setNewIncident] = useState({
    title: '',
    type: 'infrastructure' as const,
    severity: 'medium' as const,
    location: '',
    description: '',
    estimatedTime: ''
  });

  const filteredIncidents = incidents.filter(incident => {
    const matchesFilter = selectedFilter === 'all' || 
                         incident.status === selectedFilter || 
                         incident.severity === selectedFilter ||
                         incident.type === selectedFilter;
    const matchesSearch = incident.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         incident.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         incident.id.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const getSeverityColor = (severity: string) => {
    const colors = {
      low: 'text-green-500 border-green-500',
      medium: 'text-yellow-500 border-yellow-500',
      high: 'text-orange-500 border-orange-500',
      critical: 'text-red-500 border-red-500'
    };
    return colors[severity as keyof typeof colors];
  };

  const getStatusColor = (status: string) => {
    const colors = {
      reported: 'bg-blue-500',
      investigating: 'bg-yellow-500',
      responding: 'bg-orange-500',
      resolved: 'bg-green-500',
      escalated: 'bg-red-500'
    };
    return colors[status as keyof typeof colors];
  };

  const getTypeIcon = (type: string) => {
    const icons = {
      accident: '🚨',
      breakdown: '🔧',
      weather: '🌧️',
      security: '🔒',
      infrastructure: '🏗️',
      medical: '🏥',
      fire: '🔥',
      flood: '🌊'
    };
    return icons[type as keyof typeof icons] || '⚠️';
  };

  const handleCreateIncident = () => {
    if (!newIncident.title || !newIncident.location || !newIncident.description) {
      toast.error('Please fill in all required fields');
      return;
    }

    const incident: Incident = {
      id: `INC${String(incidents.length + 1).padStart(3, '0')}`,
      title: newIncident.title,
      type: newIncident.type,
      severity: newIncident.severity,
      status: 'reported',
      location: newIncident.location,
      coordinates: { lat: 0, lng: 0 }, // Would be geocoded in real system
      description: newIncident.description,
      reportedBy: 'Current User',
      reportedAt: new Date(),
      estimatedResolution: newIncident.estimatedTime ? new Date(Date.now() + parseInt(newIncident.estimatedTime) * 60 * 60 * 1000) : null,
      affectedTrains: [],
      affectedPassengers: 0,
      assignedTeam: [],
      escalationLevel: 0,
      updates: [{
        id: 'U001',
        timestamp: new Date(),
        author: 'Current User',
        message: 'Incident reported',
        type: 'status_change'
      }]
    };

    setIncidents(prev => [incident, ...prev]);
    setNewIncident({ title: '', type: 'infrastructure', severity: 'medium', location: '', description: '', estimatedTime: '' });
    setShowNewIncident(false);
    toast.success('Incident reported successfully');
  };

  const handleEscalateIncident = (incidentId: string) => {
    setIncidents(prev => prev.map(incident => {
      if (incident.id === incidentId && incident.escalationLevel < 3) {
        const newLevel = incident.escalationLevel + 1;
        const levels = ['Station Master', 'Controller', 'HQ', 'Admin'];
        toast.success(`Incident escalated to ${levels[newLevel]}`);
        
        return {
          ...incident,
          escalationLevel: newLevel,
          status: 'escalated' as const,
          updates: [
            ...incident.updates,
            {
              id: `U${Date.now()}`,
              timestamp: new Date(),
              author: 'Current User',
              message: `Escalated to ${levels[newLevel]} level`,
              type: 'escalation' as const
            }
          ]
        };
      }
      return incident;
    }));
  };

  const handleUpdateStatus = (incidentId: string, newStatus: Incident['status']) => {
    setIncidents(prev => prev.map(incident => {
      if (incident.id === incidentId) {
        return {
          ...incident,
          status: newStatus,
          updates: [
            ...incident.updates,
            {
              id: `U${Date.now()}`,
              timestamp: new Date(),
              author: 'Current User',
              message: `Status changed to ${newStatus}`,
              type: 'status_change' as const
            }
          ]
        };
      }
      return incident;
    }));
    toast.success(`Incident status updated to ${newStatus}`);
  };

  const getIncidentStats = () => {
    const total = incidents.length;
    const critical = incidents.filter(i => i.severity === 'critical').length;
    const active = incidents.filter(i => i.status !== 'resolved').length;
    const escalated = incidents.filter(i => i.escalationLevel >= 2).length;
    
    return { total, critical, active, escalated };
  };

  const stats = getIncidentStats();

  return (
    <div className="p-6 space-y-6">
      {/* Header Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-slate-800 border-slate-700">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm">Total Incidents</p>
                <p className="text-white text-2xl font-bold">{stats.total}</p>
              </div>
              <AlertTriangle className="w-8 h-8 text-blue-500" />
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
              <Zap className="w-8 h-8 text-red-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-slate-800 border-slate-700">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm">Active</p>
                <p className="text-white text-2xl font-bold">{stats.active}</p>
              </div>
              <Clock className="w-8 h-8 text-yellow-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-slate-800 border-slate-700">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm">Escalated</p>
                <p className="text-white text-2xl font-bold">{stats.escalated}</p>
              </div>
              <ArrowUp className="w-8 h-8 text-orange-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Incident List */}
        <div className="lg:col-span-2 space-y-4">
          {/* Controls */}
          <Card className="bg-slate-800 border-slate-700">
            <CardContent className="p-4">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
                    <Input
                      placeholder="Search incidents..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10 bg-slate-700 border-slate-600 text-white"
                    />
                  </div>
                </div>

                <Select value={selectedFilter} onValueChange={setSelectedFilter}>
                  <SelectTrigger className="w-full sm:w-40 bg-slate-700 border-slate-600 text-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-slate-700 border-slate-600">
                    <SelectItem value="all">All Incidents</SelectItem>
                    <SelectItem value="critical">Critical</SelectItem>
                    <SelectItem value="high">High Priority</SelectItem>
                    <SelectItem value="reported">Reported</SelectItem>
                    <SelectItem value="investigating">Investigating</SelectItem>
                    <SelectItem value="responding">Responding</SelectItem>
                    <SelectItem value="escalated">Escalated</SelectItem>
                  </SelectContent>
                </Select>

                <Dialog open={showNewIncident} onOpenChange={setShowNewIncident}>
                  <DialogTrigger asChild>
                    <Button className="whitespace-nowrap">
                      <Plus className="w-4 h-4 mr-2" />
                      Report Incident
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="bg-slate-800 border-slate-700">
                    <DialogHeader>
                      <DialogTitle className="text-white">Report New Incident</DialogTitle>
                    </DialogHeader>
                    <div className="space-y-4">
                      <div>
                        <Label className="text-slate-300">Title</Label>
                        <Input
                          value={newIncident.title}
                          onChange={(e) => setNewIncident(prev => ({ ...prev, title: e.target.value }))}
                          className="bg-slate-700 border-slate-600 text-white"
                          placeholder="Brief description of the incident"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label className="text-slate-300">Type</Label>
                          <Select 
                            value={newIncident.type} 
                            onValueChange={(value: any) => setNewIncident(prev => ({ ...prev, type: value }))}
                          >
                            <SelectTrigger className="bg-slate-700 border-slate-600 text-white">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent className="bg-slate-700 border-slate-600">
                              <SelectItem value="infrastructure">Infrastructure</SelectItem>
                              <SelectItem value="accident">Accident</SelectItem>
                              <SelectItem value="breakdown">Breakdown</SelectItem>
                              <SelectItem value="weather">Weather</SelectItem>
                              <SelectItem value="security">Security</SelectItem>
                              <SelectItem value="medical">Medical</SelectItem>
                              <SelectItem value="fire">Fire</SelectItem>
                              <SelectItem value="flood">Flood</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>

                        <div>
                          <Label className="text-slate-300">Severity</Label>
                          <Select 
                            value={newIncident.severity} 
                            onValueChange={(value: any) => setNewIncident(prev => ({ ...prev, severity: value }))}
                          >
                            <SelectTrigger className="bg-slate-700 border-slate-600 text-white">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent className="bg-slate-700 border-slate-600">
                              <SelectItem value="low">Low</SelectItem>
                              <SelectItem value="medium">Medium</SelectItem>
                              <SelectItem value="high">High</SelectItem>
                              <SelectItem value="critical">Critical</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>

                      <div>
                        <Label className="text-slate-300">Location</Label>
                        <Input
                          value={newIncident.location}
                          onChange={(e) => setNewIncident(prev => ({ ...prev, location: e.target.value }))}
                          className="bg-slate-700 border-slate-600 text-white"
                          placeholder="Exact location or KM marker"
                        />
                      </div>

                      <div>
                        <Label className="text-slate-300">Description</Label>
                        <Textarea
                          value={newIncident.description}
                          onChange={(e) => setNewIncident(prev => ({ ...prev, description: e.target.value }))}
                          className="bg-slate-700 border-slate-600 text-white"
                          placeholder="Detailed description of the incident"
                          rows={3}
                        />
                      </div>

                      <div>
                        <Label className="text-slate-300">Estimated Resolution Time (hours)</Label>
                        <Input
                          type="number"
                          value={newIncident.estimatedTime}
                          onChange={(e) => setNewIncident(prev => ({ ...prev, estimatedTime: e.target.value }))}
                          className="bg-slate-700 border-slate-600 text-white"
                          placeholder="Optional"
                        />
                      </div>

                      <div className="flex space-x-2">
                        <Button 
                          onClick={handleCreateIncident}
                          className="flex-1"
                        >
                          Report Incident
                        </Button>
                        <Button 
                          variant="outline" 
                          onClick={() => setShowNewIncident(false)}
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

          {/* Incident Cards */}
          <div className="space-y-3">
            {filteredIncidents.map((incident) => (
              <Card 
                key={incident.id} 
                className={`bg-slate-800 border-slate-700 cursor-pointer transition-all hover:bg-slate-750 ${
                  selectedIncident?.id === incident.id ? 'ring-2 ring-blue-500' : ''
                }`}
                onClick={() => setSelectedIncident(incident)}
              >
                <CardContent className="p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-start space-x-3">
                      <span className="text-2xl">{getTypeIcon(incident.type)}</span>
                      <div>
                        <h3 className="text-white font-semibold">{incident.title}</h3>
                        <p className="text-slate-400 text-sm">{incident.id}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge 
                        variant="outline" 
                        className={getSeverityColor(incident.severity)}
                      >
                        {incident.severity.toUpperCase()}
                      </Badge>
                      <Badge className={`${getStatusColor(incident.status)} text-white`}>
                        {incident.status.toUpperCase()}
                      </Badge>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm mb-3">
                    <div>
                      <p className="text-slate-400">Location</p>
                      <p className="text-white">{incident.location}</p>
                    </div>
                    <div>
                      <p className="text-slate-400">Reported</p>
                      <p className="text-white">{incident.reportedAt.toLocaleString()}</p>
                    </div>
                    <div>
                      <p className="text-slate-400">Affected Trains</p>
                      <p className="text-white">{incident.affectedTrains.length || 'None'}</p>
                    </div>
                  </div>

                  <p className="text-slate-300 text-sm mb-3 line-clamp-2">
                    {incident.description}
                  </p>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4 text-sm">
                      <span className="text-slate-400">
                        <MapPin className="w-4 h-4 inline mr-1" />
                        Level {incident.escalationLevel + 1}
                      </span>
                      {incident.affectedPassengers > 0 && (
                        <span className="text-slate-400">
                          <Users className="w-4 h-4 inline mr-1" />
                          {incident.affectedPassengers} passengers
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
                          setSelectedIncident(incident);
                        }}
                      >
                        <Eye className="w-3 h-3 mr-1" />
                        View
                      </Button>
                      
                      {incident.status !== 'resolved' && (
                        <Button
                          size="sm"
                          variant="destructive"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleEscalateIncident(incident.id);
                          }}
                        >
                          <ArrowUp className="w-3 h-3 mr-1" />
                          Escalate
                        </Button>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Incident Details */}
        <div className="space-y-4">
          {selectedIncident ? (
            <>
              <Card className="bg-slate-800 border-slate-700">
                <CardHeader>
                  <CardTitle className="text-white flex items-center justify-between">
                    <span>Incident Details</span>
                    <Badge className={`${getStatusColor(selectedIncident.status)} text-white`}>
                      {selectedIncident.status.toUpperCase()}
                    </Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="text-white font-medium mb-2">{selectedIncident.title}</h4>
                    <p className="text-slate-300 text-sm">{selectedIncident.description}</p>
                  </div>

                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-slate-400">Type:</span>
                      <div className="text-white">{selectedIncident.type}</div>
                    </div>
                    <div>
                      <span className="text-slate-400">Severity:</span>
                      <div className={getSeverityColor(selectedIncident.severity).split(' ')[0]}>
                        {selectedIncident.severity.toUpperCase()}
                      </div>
                    </div>
                    <div>
                      <span className="text-slate-400">Reported by:</span>
                      <div className="text-white">{selectedIncident.reportedBy}</div>
                    </div>
                    <div>
                      <span className="text-slate-400">Escalation Level:</span>
                      <div className="text-white">Level {selectedIncident.escalationLevel + 1}</div>
                    </div>
                  </div>

                  {selectedIncident.estimatedResolution && (
                    <div className="text-sm">
                      <span className="text-slate-400">Est. Resolution:</span>
                      <div className="text-white">{selectedIncident.estimatedResolution.toLocaleString()}</div>
                    </div>
                  )}

                  <div className="space-y-2">
                    <h5 className="text-white font-medium">Quick Actions</h5>
                    <div className="grid grid-cols-2 gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        className="border-slate-600"
                        onClick={() => handleUpdateStatus(selectedIncident.id, 'investigating')}
                      >
                        Investigate
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        className="border-slate-600"
                        onClick={() => handleUpdateStatus(selectedIncident.id, 'responding')}
                      >
                        Respond
                      </Button>
                      <Button
                        size="sm"
                        className="bg-green-600 hover:bg-green-700"
                        onClick={() => handleUpdateStatus(selectedIncident.id, 'resolved')}
                      >
                        <CheckCircle className="w-3 h-3 mr-1" />
                        Resolve
                      </Button>
                      <Button
                        size="sm"
                        variant="destructive"
                        onClick={() => handleEscalateIncident(selectedIncident.id)}
                      >
                        <ArrowUp className="w-3 h-3 mr-1" />
                        Escalate
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Updates Timeline */}
              <Card className="bg-slate-800 border-slate-700">
                <CardHeader>
                  <CardTitle className="text-white text-sm">Updates Timeline</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {selectedIncident.updates.map((update) => (
                    <div key={update.id} className="border-l-2 border-slate-600 pl-3">
                      <div className="flex items-center justify-between">
                        <span className="text-white text-sm font-medium">{update.author}</span>
                        <span className="text-slate-400 text-xs">
                          {update.timestamp.toLocaleTimeString()}
                        </span>
                      </div>
                      <p className="text-slate-300 text-sm">{update.message}</p>
                      <Badge variant="outline" className="text-xs mt-1">
                        {update.type.replace('_', ' ')}
                      </Badge>
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Communication */}
              <Card className="bg-slate-800 border-slate-700">
                <CardHeader>
                  <CardTitle className="text-white text-sm">Emergency Communication</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <Button size="sm" className="w-full" variant="destructive">
                    <Phone className="w-4 h-4 mr-2" />
                    Emergency Call
                  </Button>
                  <Button size="sm" className="w-full" variant="outline" className="border-slate-600">
                    <MessageSquare className="w-4 h-4 mr-2" />
                    Broadcast Alert
                  </Button>
                  <Button size="sm" className="w-full" variant="outline" className="border-slate-600">
                    <Zap className="w-4 h-4 mr-2" />
                    SOS Alert
                  </Button>
                </CardContent>
              </Card>
            </>
          ) : (
            <Card className="bg-slate-800 border-slate-700">
              <CardContent className="p-8 text-center">
                <AlertTriangle className="w-12 h-12 mx-auto text-slate-400 mb-4" />
                <p className="text-slate-400">Select an incident to view details</p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
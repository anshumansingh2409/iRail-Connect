import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Alert, AlertDescription } from './ui/alert';
import { Progress } from './ui/progress';
import { 
  Train, 
  Clock, 
  AlertTriangle, 
  CheckCircle, 
  TrendingUp,
  TrendingDown,
  Pause,
  Play,
  RotateCcw,
  Zap,
  Search,
  Filter,
  RefreshCw
} from 'lucide-react';
import { toast } from 'sonner@2.0.3';

interface TrainOperation {
  id: string;
  trainNumber: string;
  trainName: string;
  type: 'passenger' | 'freight' | 'express' | 'local';
  currentLocation: string;
  nextStation: string;
  speed: number;
  maxSpeed: number;
  delay: number;
  eta: string;
  route: string;
  driver: string;
  status: 'running' | 'stopped' | 'delayed' | 'emergency' | 'maintenance';
  passengers?: number;
  capacity?: number;
  lastUpdate: Date;
  conflictRisk: 'none' | 'low' | 'medium' | 'high';
}

interface AIAdvisory {
  id: string;
  trainId: string;
  type: 'hold' | 'allow' | 'divert' | 'speed_change' | 'priority';
  message: string;
  reason: string;
  urgency: 'low' | 'medium' | 'high' | 'critical';
  timestamp: Date;
  accepted?: boolean;
}

export function TrainOperations() {
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTrain, setSelectedTrain] = useState<TrainOperation | null>(null);
  const [sortBy, setSortBy] = useState<'delay' | 'speed' | 'distance'>('delay');
  
  const [trains] = useState<TrainOperation[]>([
    {
      id: 'T001',
      trainNumber: '12345',
      trainName: 'Rajdhani Express',
      type: 'express',
      currentLocation: 'Mathura Jn',
      nextStation: 'Agra Cantt',
      speed: 85,
      maxSpeed: 130,
      delay: 15,
      eta: '14:30',
      route: 'New Delhi → Mumbai Central',
      driver: 'Ramesh Kumar',
      status: 'running',
      passengers: 850,
      capacity: 1200,
      lastUpdate: new Date(),
      conflictRisk: 'medium'
    },
    {
      id: 'T002',
      trainNumber: '22470',
      trainName: 'Shatabdi Express',
      type: 'express',
      currentLocation: 'Borivali',
      nextStation: 'Vapi',
      speed: 95,
      maxSpeed: 150,
      delay: 0,
      eta: '15:45',
      route: 'Mumbai Central → Ahmedabad',
      driver: 'Suresh Patel',
      status: 'running',
      passengers: 750,
      capacity: 1000,
      lastUpdate: new Date(),
      conflictRisk: 'none'
    },
    {
      id: 'T003',
      trainNumber: 'FRT001',
      trainName: 'Coal Freight',
      type: 'freight',
      currentLocation: 'Kharagpur',
      nextStation: 'Rourkela',
      speed: 45,
      maxSpeed: 75,
      delay: 30,
      eta: '16:20',
      route: 'Kolkata → Rourkela',
      driver: 'Amit Singh',
      status: 'delayed',
      lastUpdate: new Date(),
      conflictRisk: 'low'
    },
    {
      id: 'T004',
      trainNumber: '12002',
      trainName: 'Bhopal Shatabdi',
      type: 'express',
      currentLocation: 'Gwalior',
      nextStation: 'Jhansi',
      speed: 0,
      maxSpeed: 150,
      delay: 45,
      eta: '17:15',
      route: 'New Delhi → Bhopal',
      driver: 'Vikram Sharma',
      status: 'stopped',
      passengers: 650,
      capacity: 1100,
      lastUpdate: new Date(),
      conflictRisk: 'high'
    },
    {
      id: 'T005',
      trainNumber: '11456',
      trainName: 'Local Passenger',
      type: 'local',
      currentLocation: 'Andheri',
      nextStation: 'Bandra',
      speed: 35,
      maxSpeed: 80,
      delay: 5,
      eta: '18:30',
      route: 'Churchgate → Virar',
      driver: 'Ravi Iyer',
      status: 'running',
      passengers: 1800,
      capacity: 2000,
      lastUpdate: new Date(),
      conflictRisk: 'none'
    }
  ]);

  const [advisories, setAdvisories] = useState<AIAdvisory[]>([
    {
      id: 'A001',
      trainId: 'T001',
      type: 'speed_change',
      message: 'Reduce speed to 65 km/h due to foggy conditions ahead',
      reason: 'Weather conditions affecting visibility',
      urgency: 'high',
      timestamp: new Date(Date.now() - 5 * 60000)
    },
    {
      id: 'A002',
      trainId: 'T004',
      type: 'hold',
      message: 'Hold at current location for 10 minutes',
      reason: 'Platform congestion at next station',
      urgency: 'medium',
      timestamp: new Date(Date.now() - 10 * 60000)
    },
    {
      id: 'A003',
      trainId: 'T003',
      type: 'divert',
      message: 'Consider alternate route via Jharsuguda',
      reason: 'Track maintenance on primary route',
      urgency: 'medium',
      timestamp: new Date(Date.now() - 15 * 60000)
    }
  ]);

  const filteredTrains = trains.filter(train => {
    const matchesFilter = selectedFilter === 'all' || train.status === selectedFilter || train.type === selectedFilter;
    const matchesSearch = train.trainNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         train.trainName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         train.currentLocation.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const sortedTrains = [...filteredTrains].sort((a, b) => {
    switch (sortBy) {
      case 'delay':
        return b.delay - a.delay;
      case 'speed':
        return b.speed - a.speed;
      case 'distance':
        return a.trainNumber.localeCompare(b.trainNumber);
      default:
        return 0;
    }
  });

  const getStatusColor = (status: string) => {
    const colors = {
      running: 'text-green-500',
      stopped: 'text-red-500',
      delayed: 'text-yellow-500',
      emergency: 'text-red-600',
      maintenance: 'text-blue-500'
    };
    return colors[status as keyof typeof colors] || 'text-gray-500';
  };

  const getStatusBadge = (status: string) => {
    const variants = {
      running: 'secondary',
      stopped: 'destructive',
      delayed: 'destructive',
      emergency: 'destructive',
      maintenance: 'default'
    };
    return variants[status as keyof typeof variants] || 'default';
  };

  const getConflictRiskColor = (risk: string) => {
    const colors = {
      none: 'text-green-500',
      low: 'text-yellow-500',
      medium: 'text-orange-500',
      high: 'text-red-500'
    };
    return colors[risk as keyof typeof colors];
  };

  const handleAdvisoryAction = (advisory: AIAdvisory, action: 'accept' | 'reject') => {
    setAdvisories(prev => 
      prev.map(a => 
        a.id === advisory.id 
          ? { ...a, accepted: action === 'accept' }
          : a
      )
    );
    
    const train = trains.find(t => t.id === advisory.trainId);
    toast.success(
      `Advisory ${action}ed for ${train?.trainNumber} - ${advisory.message}`,
      { duration: 3000 }
    );
  };

  const emergencyStop = (trainId: string) => {
    const train = trains.find(t => t.id === trainId);
    toast.error(`Emergency stop initiated for ${train?.trainNumber}`, { duration: 5000 });
  };

  const getDelayedTrainsCount = () => trains.filter(t => t.delay > 0).length;
  const getStoppedTrainsCount = () => trains.filter(t => t.status === 'stopped').length;
  const getHighRiskTrainsCount = () => trains.filter(t => t.conflictRisk === 'high').length;

  return (
    <div className="p-6 space-y-6">
      {/* Header Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-slate-800 border-slate-700">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm">Total Trains</p>
                <p className="text-white text-2xl font-bold">{trains.length}</p>
              </div>
              <Train className="w-8 h-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-slate-800 border-slate-700">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm">Delayed Trains</p>
                <p className="text-white text-2xl font-bold">{getDelayedTrainsCount()}</p>
              </div>
              <Clock className="w-8 h-8 text-yellow-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-slate-800 border-slate-700">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm">Stopped Trains</p>
                <p className="text-white text-2xl font-bold">{getStoppedTrainsCount()}</p>
              </div>
              <Pause className="w-8 h-8 text-red-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-slate-800 border-slate-700">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm">High Risk</p>
                <p className="text-white text-2xl font-bold">{getHighRiskTrainsCount()}</p>
              </div>
              <AlertTriangle className="w-8 h-8 text-red-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Train List */}
        <div className="lg:col-span-2 space-y-4">
          {/* Controls */}
          <Card className="bg-slate-800 border-slate-700">
            <CardContent className="p-4">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
                    <Input
                      placeholder="Search trains, locations..."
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
                    <SelectItem value="all">All Trains</SelectItem>
                    <SelectItem value="running">Running</SelectItem>
                    <SelectItem value="delayed">Delayed</SelectItem>
                    <SelectItem value="stopped">Stopped</SelectItem>
                    <SelectItem value="express">Express</SelectItem>
                    <SelectItem value="freight">Freight</SelectItem>
                    <SelectItem value="local">Local</SelectItem>
                  </SelectContent>
                </Select>

                <Select value={sortBy} onValueChange={(value: any) => setSortBy(value)}>
                  <SelectTrigger className="w-full sm:w-32 bg-slate-700 border-slate-600 text-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-slate-700 border-slate-600">
                    <SelectItem value="delay">By Delay</SelectItem>
                    <SelectItem value="speed">By Speed</SelectItem>
                    <SelectItem value="distance">By Number</SelectItem>
                  </SelectContent>
                </Select>

                <Button variant="outline" size="sm" className="border-slate-600">
                  <RefreshCw className="w-4 h-4" />
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Train Cards */}
          <div className="space-y-3">
            {sortedTrains.map((train) => (
              <Card 
                key={train.id} 
                className={`bg-slate-800 border-slate-700 cursor-pointer transition-all hover:bg-slate-750 ${
                  selectedTrain?.id === train.id ? 'ring-2 ring-blue-500' : ''
                }`}
                onClick={() => setSelectedTrain(train)}
              >
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-3">
                      <div>
                        <h3 className="text-white font-semibold">{train.trainNumber}</h3>
                        <p className="text-slate-400 text-sm">{train.trainName}</p>
                      </div>
                      <Badge variant={getStatusBadge(train.status) as any} className="text-xs">
                        {train.status.toUpperCase()}
                      </Badge>
                    </div>
                    <div className="text-right">
                      <p className="text-white font-mono">{train.speed} km/h</p>
                      <p className="text-slate-400 text-sm">of {train.maxSpeed}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                    <div>
                      <p className="text-slate-400">Current Location</p>
                      <p className="text-white">{train.currentLocation}</p>
                    </div>
                    <div>
                      <p className="text-slate-400">Next Station</p>
                      <p className="text-white">{train.nextStation}</p>
                    </div>
                    <div>
                      <p className="text-slate-400">ETA</p>
                      <p className="text-white">{train.eta}</p>
                    </div>
                    <div>
                      <p className="text-slate-400">Delay</p>
                      <p className={train.delay > 0 ? 'text-red-400' : 'text-green-400'}>
                        {train.delay > 0 ? `+${train.delay}m` : 'On Time'}
                      </p>
                    </div>
                  </div>

                  {train.passengers && (
                    <div className="mt-3">
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-slate-400">Occupancy</span>
                        <span className="text-white">{train.passengers}/{train.capacity}</span>
                      </div>
                      <Progress 
                        value={(train.passengers / (train.capacity || 1)) * 100} 
                        className="h-2"
                      />
                    </div>
                  )}

                  <div className="flex items-center justify-between mt-3">
                    <div className="flex items-center space-x-2">
                      <span className="text-slate-400 text-sm">Conflict Risk:</span>
                      <span className={`text-sm font-medium ${getConflictRiskColor(train.conflictRisk)}`}>
                        {train.conflictRisk.toUpperCase()}
                      </span>
                    </div>
                    <div className="flex space-x-2">
                      <Button
                        size="sm"
                        variant="outline"
                        className="border-slate-600 text-slate-300 hover:bg-slate-700"
                      >
                        Control
                      </Button>
                      <Button
                        size="sm"
                        variant="destructive"
                        onClick={(e) => {
                          e.stopPropagation();
                          emergencyStop(train.id);
                        }}
                      >
                        <Zap className="w-3 h-3 mr-1" />
                        Emergency
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* AI Advisory Panel */}
        <div className="space-y-4">
          <Card className="bg-slate-800 border-slate-700">
            <CardHeader>
              <CardTitle className="text-white flex items-center">
                <Zap className="w-5 h-5 mr-2 text-yellow-500" />
                AI Advisories
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {advisories.map((advisory) => {
                const train = trains.find(t => t.id === advisory.trainId);
                return (
                  <Alert key={advisory.id} className="border-slate-600 bg-slate-900">
                    <AlertTriangle className="h-4 w-4" />
                    <AlertDescription>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="font-medium text-white">
                            {train?.trainNumber} - {advisory.type.replace('_', ' ').toUpperCase()}
                          </span>
                          <Badge 
                            variant={advisory.urgency === 'critical' ? 'destructive' : 'secondary'}
                            className="text-xs"
                          >
                            {advisory.urgency}
                          </Badge>
                        </div>
                        <p className="text-slate-300 text-sm">{advisory.message}</p>
                        <p className="text-slate-400 text-xs">{advisory.reason}</p>
                        
                        {advisory.accepted === undefined && (
                          <div className="flex space-x-2 mt-3">
                            <Button
                              size="sm"
                              onClick={() => handleAdvisoryAction(advisory, 'accept')}
                              className="flex-1"
                            >
                              <CheckCircle className="w-3 h-3 mr-1" />
                              Accept
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => handleAdvisoryAction(advisory, 'reject')}
                              className="flex-1 border-slate-600"
                            >
                              Reject
                            </Button>
                          </div>
                        )}
                        
                        {advisory.accepted !== undefined && (
                          <Badge 
                            variant={advisory.accepted ? 'secondary' : 'destructive'}
                            className="text-xs mt-2"
                          >
                            {advisory.accepted ? 'ACCEPTED' : 'REJECTED'}
                          </Badge>
                        )}
                      </div>
                    </AlertDescription>
                  </Alert>
                );
              })}
            </CardContent>
          </Card>

          {/* Selected Train Details */}
          {selectedTrain && (
            <Card className="bg-slate-800 border-slate-700">
              <CardHeader>
                <CardTitle className="text-white">Train Control</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="text-white font-medium">{selectedTrain.trainName}</h4>
                  <p className="text-slate-400 text-sm">{selectedTrain.trainNumber}</p>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-400">Driver:</span>
                    <span className="text-white">{selectedTrain.driver}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-400">Route:</span>
                    <span className="text-white text-right">{selectedTrain.route}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-400">Last Update:</span>
                    <span className="text-white">{selectedTrain.lastUpdate.toLocaleTimeString()}</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <Button className="w-full" variant="outline">
                    <Play className="w-4 h-4 mr-2" />
                    Issue GO Signal
                  </Button>
                  <Button className="w-full" variant="outline">
                    <Pause className="w-4 h-4 mr-2" />
                    Issue STOP Signal
                  </Button>
                  <Button className="w-full" variant="outline">
                    <TrendingDown className="w-4 h-4 mr-2" />
                    Reduce Speed
                  </Button>
                  <Button className="w-full" variant="outline">
                    <RotateCcw className="w-4 h-4 mr-2" />
                    Divert Route
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Section Throughput */}
          <Card className="bg-slate-800 border-slate-700">
            <CardHeader>
              <CardTitle className="text-white text-sm">Section Throughput</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-slate-400 text-sm">Delhi-Mumbai</span>
                  <span className="text-white text-sm">24 trains/hr</span>
                </div>
                <Progress value={80} className="h-2" />
              </div>
              
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-slate-400 text-sm">Mumbai-Pune</span>
                  <span className="text-white text-sm">18 trains/hr</span>
                </div>
                <Progress value={60} className="h-2" />
              </div>
              
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-slate-400 text-sm">Kolkata-Chennai</span>
                  <span className="text-white text-sm">15 trains/hr</span>
                </div>
                <Progress value={45} className="h-2" />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
import React, { useState, useEffect, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Slider } from './ui/slider';
import { Switch } from './ui/switch';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { 
  ZoomIn, 
  ZoomOut, 
  Layers, 
  Play, 
  Pause, 
  RotateCcw,
  MapPin,
  Train,
  AlertTriangle,
  Cloud,
  Wrench,
  Navigation
} from 'lucide-react';
import { toast } from 'sonner@2.0.3';

interface Train {
  id: string;
  number: string;
  name: string;
  type: 'passenger' | 'freight' | 'express';
  speed: number;
  location: { lat: number; lng: number };
  delay: number;
  route: string;
  nextStation: string;
  eta: string;
  status: 'running' | 'stopped' | 'delayed';
}

interface Incident {
  id: string;
  type: 'breakdown' | 'accident' | 'weather' | 'maintenance';
  location: { lat: number; lng: number };
  severity: 'low' | 'medium' | 'high' | 'critical';
  description: string;
  timestamp: Date;
  affectedTrains: string[];
}

export function RailwayMap() {
  const mapRef = useRef<HTMLDivElement>(null);
  const [zoomLevel, setZoomLevel] = useState(5);
  const [selectedRegion, setSelectedRegion] = useState('all');
  const [playbackMode, setPlaybackMode] = useState(false);
  const [playbackTime, setPlaybackTime] = useState(0);
  const [selectedTrain, setSelectedTrain] = useState<Train | null>(null);
  
  // Layer toggles
  const [layers, setLayers] = useState({
    trains: true,
    tracks: true,
    weather: false,
    incidents: true,
    maintenance: false,
    freight: true,
    passenger: true,
    congestion: false
  });

  // Mock data
  const [trains] = useState<Train[]>([
    {
      id: 'T001',
      number: '12345',
      name: 'Rajdhani Express',
      type: 'express',
      speed: 85,
      location: { lat: 28.6139, lng: 77.2090 }, // Delhi
      delay: 15,
      route: 'New Delhi → Mumbai',
      nextStation: 'Mathura Jn',
      eta: '14:30',
      status: 'delayed'
    },
    {
      id: 'T002',
      number: '22470',
      name: 'Shatabdi Express',
      type: 'express',
      speed: 95,
      location: { lat: 19.0760, lng: 72.8777 }, // Mumbai
      delay: 0,
      route: 'Mumbai → Ahmedabad',
      nextStation: 'Borivali',
      eta: '15:45',
      status: 'running'
    },
    {
      id: 'T003',
      number: 'FRT001',
      name: 'Coal Freight',
      type: 'freight',
      speed: 45,
      location: { lat: 22.5726, lng: 88.3639 }, // Kolkata
      delay: 30,
      route: 'Kolkata → Rourkela',
      nextStation: 'Kharagpur',
      eta: '16:20',
      status: 'delayed'
    }
  ]);

  const [incidents] = useState<Incident[]>([
    {
      id: 'I001',
      type: 'weather',
      location: { lat: 26.9124, lng: 75.7873 }, // Jaipur
      severity: 'high',
      description: 'Heavy fog affecting visibility',
      timestamp: new Date(),
      affectedTrains: ['12345', '12956']
    },
    {
      id: 'I002',
      type: 'maintenance',
      location: { lat: 13.0827, lng: 80.2707 }, // Chennai
      severity: 'medium',
      description: 'Track maintenance in progress',
      timestamp: new Date(),
      affectedTrains: ['22470']
    }
  ]);

  const railwayZones = [
    'Central Railway',
    'Eastern Railway',
    'Northern Railway',
    'North Eastern Railway',
    'Northeast Frontier Railway',
    'Southern Railway',
    'South Central Railway',
    'South Eastern Railway',
    'Western Railway',
    'West Central Railway'
  ];

  const toggleLayer = (layerName: string) => {
    setLayers(prev => ({
      ...prev,
      [layerName]: !prev[layerName]
    }));
  };

  const handleZoomIn = () => {
    setZoomLevel(prev => Math.min(prev + 1, 10));
  };

  const handleZoomOut = () => {
    setZoomLevel(prev => Math.max(prev - 1, 1));
  };

  const handlePlayback = () => {
    setPlaybackMode(!playbackMode);
    if (!playbackMode) {
      toast.success('Playback mode activated - Last 24 hours');
    } else {
      toast.info('Playback mode stopped');
    }
  };

  const getTrainIcon = (train: Train) => {
    const colors = {
      passenger: 'text-blue-500',
      express: 'text-green-500',
      freight: 'text-orange-500'
    };
    return colors[train.type];
  };

  const getIncidentIcon = (incident: Incident) => {
    const icons = {
      breakdown: '🔧',
      accident: '⚠️',
      weather: '🌫️',
      maintenance: '🚧'
    };
    return icons[incident.type];
  };

  const getSeverityColor = (severity: string) => {
    const colors = {
      low: 'bg-green-500',
      medium: 'bg-yellow-500',
      high: 'bg-orange-500',
      critical: 'bg-red-500'
    };
    return colors[severity as keyof typeof colors];
  };

  return (
    <div className="flex h-full">
      {/* Map Area */}
      <div className="flex-1 relative bg-slate-900">
        {/* Map Container */}
        <div 
          ref={mapRef}
          className="w-full h-full bg-gradient-to-br from-slate-800 to-slate-900 relative overflow-hidden"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255,255,255,0.15) 1px, transparent 0)`,
            backgroundSize: '20px 20px'
          }}
        >
          {/* India Map Outline (Simplified) */}
          <svg
            className="absolute inset-0 w-full h-full"
            viewBox="0 0 800 600"
            style={{ transform: `scale(${zoomLevel / 5})` }}
          >
            {/* Simplified India outline */}
            <path
              d="M200 100 L300 80 L400 90 L500 120 L580 180 L600 250 L580 350 L520 420 L450 480 L350 500 L280 480 L220 420 L180 350 L160 280 L180 200 Z"
              fill="none"
              stroke="rgba(59, 130, 246, 0.5)"
              strokeWidth="2"
              className="animate-pulse"
            />
            
            {/* Railway Lines */}
            {layers.tracks && (
              <g>
                <line x1="200" y1="150" x2="500" y2="180" stroke="rgba(34, 197, 94, 0.6)" strokeWidth="2" />
                <line x1="300" y1="120" x2="450" y2="400" stroke="rgba(34, 197, 94, 0.6)" strokeWidth="2" />
                <line x1="180" y1="250" x2="580" y2="300" stroke="rgba(34, 197, 94, 0.6)" strokeWidth="2" />
                <line x1="250" y1="180" x2="380" y2="350" stroke="rgba(34, 197, 94, 0.6)" strokeWidth="2" />
              </g>
            )}

            {/* Train Positions */}
            {layers.trains && trains.map((train) => {
              if (!layers[train.type]) return null;
              
              return (
                <g key={train.id}>
                  <circle
                    cx={300 + train.location.lng * 2}
                    cy={200 + train.location.lat * 3}
                    r="6"
                    fill={train.status === 'delayed' ? '#ef4444' : '#22c55e'}
                    className="cursor-pointer animate-pulse"
                    onClick={() => setSelectedTrain(train)}
                  />
                  <text
                    x={315 + train.location.lng * 2}
                    y={205 + train.location.lat * 3}
                    fill="white"
                    fontSize="10"
                    className="pointer-events-none"
                  >
                    {train.number}
                  </text>
                </g>
              );
            })}

            {/* Incident Markers */}
            {layers.incidents && incidents.map((incident) => (
              <circle
                key={incident.id}
                cx={300 + incident.location.lng * 2}
                cy={200 + incident.location.lat * 3}
                r="8"
                fill={getSeverityColor(incident.severity)}
                className="animate-ping cursor-pointer"
                onClick={() => toast.info(`Incident: ${incident.description}`)}
              />
            ))}

            {/* Weather Overlay */}
            {layers.weather && (
              <g>
                <circle cx="350" cy="180" r="30" fill="rgba(59, 130, 246, 0.3)" />
                <text x="340" y="185" fill="white" fontSize="12">FOG</text>
              </g>
            )}

            {/* Congestion Heatmap */}
            {layers.congestion && (
              <g>
                <circle cx="400" cy="250" r="25" fill="rgba(239, 68, 68, 0.4)" />
                <circle cx="300" cy="200" r="20" fill="rgba(251, 191, 36, 0.4)" />
              </g>
            )}
          </svg>

          {/* Selected Train Info */}
          {selectedTrain && (
            <Card className="absolute top-4 left-4 w-80 bg-slate-800 border-slate-700">
              <CardHeader className="pb-3">
                <CardTitle className="text-white flex items-center justify-between">
                  <span>{selectedTrain.name}</span>
                  <Badge variant={selectedTrain.status === 'delayed' ? 'destructive' : 'secondary'}>
                    {selectedTrain.status.toUpperCase()}
                  </Badge>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="grid grid-cols-2 gap-4 text-sm text-slate-300">
                  <div>
                    <span className="text-slate-400">Train No:</span>
                    <div className="font-mono">{selectedTrain.number}</div>
                  </div>
                  <div>
                    <span className="text-slate-400">Speed:</span>
                    <div>{selectedTrain.speed} km/h</div>
                  </div>
                  <div>
                    <span className="text-slate-400">Delay:</span>
                    <div className={selectedTrain.delay > 0 ? 'text-red-400' : 'text-green-400'}>
                      {selectedTrain.delay > 0 ? `+${selectedTrain.delay}m` : 'On Time'}
                    </div>
                  </div>
                  <div>
                    <span className="text-slate-400">Next ETA:</span>
                    <div>{selectedTrain.eta}</div>
                  </div>
                </div>
                <div className="text-sm text-slate-300">
                  <span className="text-slate-400">Route:</span>
                  <div>{selectedTrain.route}</div>
                </div>
                <div className="text-sm text-slate-300">
                  <span className="text-slate-400">Next Station:</span>
                  <div>{selectedTrain.nextStation}</div>
                </div>
                <Button 
                  size="sm" 
                  onClick={() => setSelectedTrain(null)}
                  className="w-full mt-3"
                >
                  Close
                </Button>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Map Controls */}
        <div className="absolute bottom-4 left-4 flex flex-col space-y-2">
          <Button
            variant="secondary"
            size="sm"
            onClick={handleZoomIn}
            className="bg-slate-800 border-slate-700 text-white hover:bg-slate-700"
          >
            <ZoomIn className="w-4 h-4" />
          </Button>
          <Button
            variant="secondary"
            size="sm"
            onClick={handleZoomOut}
            className="bg-slate-800 border-slate-700 text-white hover:bg-slate-700"
          >
            <ZoomOut className="w-4 h-4" />
          </Button>
        </div>

        {/* Playback Controls */}
        {playbackMode && (
          <Card className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-slate-800 border-slate-700">
            <CardContent className="p-4">
              <div className="flex items-center space-x-4">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handlePlayback}
                  className="text-white"
                >
                  <Pause className="w-4 h-4" />
                </Button>
                <div className="flex-1 w-64">
                  <Slider
                    value={[playbackTime]}
                    onValueChange={(value) => setPlaybackTime(value[0])}
                    max={24}
                    step={0.5}
                    className="w-full"
                  />
                </div>
                <span className="text-white text-sm font-mono">
                  {Math.floor(playbackTime)}:{String(Math.floor((playbackTime % 1) * 60)).padStart(2, '0')}
                </span>
              </div>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Control Panel */}
      <div className="w-80 bg-slate-800 border-l border-slate-700 p-4 space-y-4 overflow-y-auto">
        {/* Region Selection */}
        <Card className="bg-slate-900 border-slate-700">
          <CardHeader className="pb-3">
            <CardTitle className="text-white text-sm flex items-center">
              <Navigation className="w-4 h-4 mr-2" />
              Region Control
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div>
              <Label className="text-slate-300 text-sm">Railway Zone</Label>
              <Select value={selectedRegion} onValueChange={setSelectedRegion}>
                <SelectTrigger className="bg-slate-700 border-slate-600 text-white">
                  <SelectValue placeholder="Select zone" />
                </SelectTrigger>
                <SelectContent className="bg-slate-700 border-slate-600">
                  <SelectItem value="all">All India</SelectItem>
                  {railwayZones.map((zone) => (
                    <SelectItem key={zone} value={zone}>
                      {zone}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label className="text-slate-300 text-sm">Zoom Level: {zoomLevel}</Label>
              <Slider
                value={[zoomLevel]}
                onValueChange={(value) => setZoomLevel(value[0])}
                max={10}
                min={1}
                step={1}
                className="mt-2"
              />
            </div>
          </CardContent>
        </Card>

        {/* Layer Controls */}
        <Card className="bg-slate-900 border-slate-700">
          <CardHeader className="pb-3">
            <CardTitle className="text-white text-sm flex items-center">
              <Layers className="w-4 h-4 mr-2" />
              Map Layers
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {Object.entries(layers).map(([layer, enabled]) => (
              <div key={layer} className="flex items-center justify-between">
                <Label className="text-slate-300 text-sm capitalize">
                  {layer.replace(/([A-Z])/g, ' $1').toLowerCase()}
                </Label>
                <Switch
                  checked={enabled}
                  onCheckedChange={() => toggleLayer(layer)}
                />
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Train Status */}
        <Card className="bg-slate-900 border-slate-700">
          <CardHeader className="pb-3">
            <CardTitle className="text-white text-sm flex items-center justify-between">
              <span className="flex items-center">
                <Train className="w-4 h-4 mr-2" />
                Live Trains
              </span>
              <Badge variant="secondary" className="text-xs">
                {trains.length}
              </Badge>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {trains.slice(0, 5).map((train) => (
              <div
                key={train.id}
                className="p-2 bg-slate-800 rounded cursor-pointer hover:bg-slate-700 transition-colors"
                onClick={() => setSelectedTrain(train)}
              >
                <div className="flex items-center justify-between">
                  <span className="text-white text-sm font-medium">{train.number}</span>
                  <Badge 
                    variant={train.status === 'delayed' ? 'destructive' : 'secondary'}
                    className="text-xs"
                  >
                    {train.delay > 0 ? `+${train.delay}m` : 'On Time'}
                  </Badge>
                </div>
                <div className="text-slate-400 text-xs">{train.name}</div>
                <div className="text-slate-400 text-xs">{train.speed} km/h</div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Incidents */}
        <Card className="bg-slate-900 border-slate-700">
          <CardHeader className="pb-3">
            <CardTitle className="text-white text-sm flex items-center justify-between">
              <span className="flex items-center">
                <AlertTriangle className="w-4 h-4 mr-2" />
                Active Incidents
              </span>
              <Badge variant="destructive" className="text-xs">
                {incidents.length}
              </Badge>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {incidents.map((incident) => (
              <div key={incident.id} className="p-2 bg-slate-800 rounded">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-white text-sm">{getIncidentIcon(incident)}</span>
                  <Badge 
                    variant={incident.severity === 'critical' ? 'destructive' : 'secondary'}
                    className="text-xs"
                  >
                    {incident.severity.toUpperCase()}
                  </Badge>
                </div>
                <div className="text-slate-300 text-xs">{incident.description}</div>
                <div className="text-slate-400 text-xs">
                  {incident.affectedTrains.length} trains affected
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Playback Mode */}
        <Card className="bg-slate-900 border-slate-700">
          <CardHeader className="pb-3">
            <CardTitle className="text-white text-sm">Time Machine</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button
              onClick={handlePlayback}
              className="w-full"
              variant={playbackMode ? "destructive" : "default"}
            >
              {playbackMode ? (
                <>
                  <Pause className="w-4 h-4 mr-2" />
                  Stop Playback
                </>
              ) : (
                <>
                  <Play className="w-4 h-4 mr-2" />
                  Start Playback (24h)
                </>
              )}
            </Button>
            <Button
              variant="outline"
              className="w-full border-slate-600 text-slate-300"
              onClick={() => toast.info('Simulation mode activated')}
            >
              <RotateCcw className="w-4 h-4 mr-2" />
              Simulation Mode
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
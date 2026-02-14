import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Progress } from './ui/progress';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell, AreaChart, Area } from 'recharts';
import { TrendingUp, TrendingDown, Clock, Train, AlertTriangle, Download } from 'lucide-react';

export function Analytics() {
  const [timeRange, setTimeRange] = useState('24h');
  const [selectedZone, setSelectedZone] = useState('all');

  // Mock data for charts
  const delayData = [
    { time: '00:00', delays: 12, onTime: 45 },
    { time: '04:00', delays: 8, onTime: 52 },
    { time: '08:00', delays: 25, onTime: 38 },
    { time: '12:00', delays: 35, onTime: 28 },
    { time: '16:00', delays: 42, onTime: 21 },
    { time: '20:00', delays: 28, onTime: 35 }
  ];

  const zonePerformance = [
    { zone: 'Northern', punctuality: 78, avgDelay: 12.5, incidents: 3 },
    { zone: 'Western', punctuality: 82, avgDelay: 9.8, incidents: 2 },
    { zone: 'Southern', punctuality: 85, avgDelay: 8.2, incidents: 1 },
    { zone: 'Eastern', punctuality: 71, avgDelay: 15.3, incidents: 5 },
    { zone: 'Central', punctuality: 79, avgDelay: 11.7, incidents: 4 }
  ];

  const trainTypeData = [
    { name: 'Express', value: 45, color: '#3b82f6' },
    { name: 'Passenger', value: 30, color: '#10b981' },
    { name: 'Freight', value: 20, color: '#f59e0b' },
    { name: 'Local', value: 5, color: '#ef4444' }
  ];

  const delayCauses = [
    { cause: 'Technical Issues', count: 45, percentage: 35 },
    { cause: 'Weather', count: 32, percentage: 25 },
    { cause: 'Track Maintenance', count: 25, percentage: 20 },
    { cause: 'Signal Problems', count: 15, percentage: 12 },
    { cause: 'Other', count: 10, percentage: 8 }
  ];

  const throughputData = [
    { section: 'Delhi-Mumbai', actual: 24, capacity: 30, efficiency: 80 },
    { section: 'Mumbai-Pune', actual: 18, capacity: 25, efficiency: 72 },
    { section: 'Chennai-Bangalore', actual: 22, capacity: 28, efficiency: 78 },
    { section: 'Kolkata-Delhi', actual: 16, capacity: 22, efficiency: 73 },
    { section: 'Ahmedabad-Delhi', actual: 20, capacity: 26, efficiency: 77 }
  ];

  const weeklyTrends = [
    { day: 'Mon', punctuality: 78, passengers: 125000, incidents: 2 },
    { day: 'Tue', punctuality: 82, passengers: 135000, incidents: 1 },
    { day: 'Wed', punctuality: 75, passengers: 140000, incidents: 3 },
    { day: 'Thu', punctuality: 80, passengers: 145000, incidents: 2 },
    { day: 'Fri', punctuality: 73, passengers: 155000, incidents: 4 },
    { day: 'Sat', punctuality: 85, passengers: 165000, incidents: 1 },
    { day: 'Sun', punctuality: 88, passengers: 175000, incidents: 0 }
  ];

  const overallStats = {
    totalTrains: 2847,
    onTimePercentage: 78.5,
    avgDelay: 11.2,
    totalPassengers: 1245000,
    activeIncidents: 12,
    resolvedIncidents: 156
  };

  const exportReport = (type: string) => {
    // In a real app, this would generate and download the report
    console.log(`Exporting ${type} report...`);
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header Controls */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-white text-2xl font-bold">Performance Analytics</h1>
          <p className="text-slate-400">Real-time railway network performance insights</p>
        </div>
        
        <div className="flex gap-4">
          <Select value={timeRange} onValueChange={setTimeRange}>
            <SelectTrigger className="w-32 bg-slate-800 border-slate-600 text-white">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-slate-800 border-slate-600">
              <SelectItem value="1h">Last Hour</SelectItem>
              <SelectItem value="24h">Last 24h</SelectItem>
              <SelectItem value="7d">Last 7 Days</SelectItem>
              <SelectItem value="30d">Last 30 Days</SelectItem>
            </SelectContent>
          </Select>

          <Select value={selectedZone} onValueChange={setSelectedZone}>
            <SelectTrigger className="w-40 bg-slate-800 border-slate-600 text-white">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-slate-800 border-slate-600">
              <SelectItem value="all">All Zones</SelectItem>
              <SelectItem value="northern">Northern</SelectItem>
              <SelectItem value="western">Western</SelectItem>
              <SelectItem value="southern">Southern</SelectItem>
              <SelectItem value="eastern">Eastern</SelectItem>
              <SelectItem value="central">Central</SelectItem>
            </SelectContent>
          </Select>

          <Button variant="outline" className="border-slate-600" onClick={() => exportReport('comprehensive')}>
            <Download className="w-4 h-4 mr-2" />
            Export Report
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        <Card className="bg-slate-800 border-slate-700">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm">Total Trains</p>
                <p className="text-white text-2xl font-bold">{overallStats.totalTrains.toLocaleString()}</p>
              </div>
              <Train className="w-8 h-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-slate-800 border-slate-700">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm">On-Time %</p>
                <p className="text-white text-2xl font-bold">{overallStats.onTimePercentage}%</p>
                <div className="flex items-center mt-1">
                  <TrendingUp className="w-3 h-3 text-green-500 mr-1" />
                  <span className="text-green-500 text-xs">+2.3%</span>
                </div>
              </div>
              <Clock className="w-8 h-8 text-green-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-slate-800 border-slate-700">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm">Avg Delay</p>
                <p className="text-white text-2xl font-bold">{overallStats.avgDelay}m</p>
                <div className="flex items-center mt-1">
                  <TrendingDown className="w-3 h-3 text-red-500 mr-1" />
                  <span className="text-red-500 text-xs">+0.8m</span>
                </div>
              </div>
              <Clock className="w-8 h-8 text-yellow-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-slate-800 border-slate-700">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm">Passengers</p>
                <p className="text-white text-2xl font-bold">{(overallStats.totalPassengers / 1000000).toFixed(1)}M</p>
              </div>
              <div className="text-2xl">👥</div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-slate-800 border-slate-700">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm">Active Incidents</p>
                <p className="text-white text-2xl font-bold">{overallStats.activeIncidents}</p>
              </div>
              <AlertTriangle className="w-8 h-8 text-red-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-slate-800 border-slate-700">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm">Resolved Today</p>
                <p className="text-white text-2xl font-bold">{overallStats.resolvedIncidents}</p>
              </div>
              <div className="text-2xl">✅</div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Delay Trends */}
        <Card className="bg-slate-800 border-slate-700">
          <CardHeader>
            <CardTitle className="text-white">Delay Trends (24h)</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={delayData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis dataKey="time" stroke="#9ca3af" />
                <YAxis stroke="#9ca3af" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#1f2937', 
                    border: '1px solid #374151',
                    borderRadius: '6px',
                    color: '#ffffff'
                  }} 
                />
                <Legend />
                <Area type="monotone" dataKey="delays" stackId="1" stroke="#ef4444" fill="#ef4444" fillOpacity={0.6} />
                <Area type="monotone" dataKey="onTime" stackId="1" stroke="#10b981" fill="#10b981" fillOpacity={0.6} />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Zone Performance */}
        <Card className="bg-slate-800 border-slate-700">
          <CardHeader>
            <CardTitle className="text-white">Zone-wise Performance</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={zonePerformance}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis dataKey="zone" stroke="#9ca3af" />
                <YAxis stroke="#9ca3af" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#1f2937', 
                    border: '1px solid #374151',
                    borderRadius: '6px',
                    color: '#ffffff'
                  }} 
                />
                <Legend />
                <Bar dataKey="punctuality" fill="#3b82f6" name="Punctuality %" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Train Type Distribution */}
        <Card className="bg-slate-800 border-slate-700">
          <CardHeader>
            <CardTitle className="text-white">Train Type Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={trainTypeData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: ${value}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {trainTypeData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#1f2937', 
                    border: '1px solid #374151',
                    borderRadius: '6px',
                    color: '#ffffff'
                  }} 
                />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Weekly Trends */}
        <Card className="bg-slate-800 border-slate-700">
          <CardHeader>
            <CardTitle className="text-white">Weekly Performance Trends</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={weeklyTrends}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis dataKey="day" stroke="#9ca3af" />
                <YAxis stroke="#9ca3af" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#1f2937', 
                    border: '1px solid #374151',
                    borderRadius: '6px',
                    color: '#ffffff'
                  }} 
                />
                <Legend />
                <Line type="monotone" dataKey="punctuality" stroke="#10b981" strokeWidth={2} name="Punctuality %" />
                <Line type="monotone" dataKey="incidents" stroke="#ef4444" strokeWidth={2} name="Incidents" />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Detailed Tables */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Delay Causes */}
        <Card className="bg-slate-800 border-slate-700">
          <CardHeader>
            <CardTitle className="text-white">Top Delay Causes</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {delayCauses.map((cause, index) => (
                <div key={cause.cause} className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-white text-sm font-medium">{cause.cause}</span>
                      <span className="text-slate-400 text-sm">{cause.count} incidents</span>
                    </div>
                    <Progress value={cause.percentage} className="h-2" />
                  </div>
                  <Badge variant="outline" className="ml-4 text-xs">
                    {cause.percentage}%
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Section Throughput */}
        <Card className="bg-slate-800 border-slate-700">
          <CardHeader>
            <CardTitle className="text-white">Section Throughput Analysis</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {throughputData.map((section) => (
                <div key={section.section} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-white text-sm font-medium">{section.section}</span>
                    <span className="text-slate-400 text-sm">
                      {section.actual}/{section.capacity} trains/hr
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <Progress value={section.efficiency} className="h-2 flex-1 mr-4" />
                    <Badge 
                      variant={section.efficiency >= 80 ? "secondary" : section.efficiency >= 70 ? "default" : "destructive"}
                      className="text-xs"
                    >
                      {section.efficiency}%
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Zone Performance Table */}
      <Card className="bg-slate-800 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white">Detailed Zone Performance</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-600">
                  <th className="text-left text-slate-400 py-3">Zone</th>
                  <th className="text-left text-slate-400 py-3">Punctuality %</th>
                  <th className="text-left text-slate-400 py-3">Avg Delay (min)</th>
                  <th className="text-left text-slate-400 py-3">Active Incidents</th>
                  <th className="text-left text-slate-400 py-3">Status</th>
                </tr>
              </thead>
              <tbody>
                {zonePerformance.map((zone) => (
                  <tr key={zone.zone} className="border-b border-slate-700">
                    <td className="text-white py-3 font-medium">{zone.zone} Railway</td>
                    <td className="text-white py-3">{zone.punctuality}%</td>
                    <td className="text-white py-3">{zone.avgDelay}</td>
                    <td className="text-white py-3">{zone.incidents}</td>
                    <td className="py-3">
                      <Badge 
                        variant={zone.punctuality >= 80 ? "secondary" : zone.punctuality >= 70 ? "default" : "destructive"}
                        className="text-xs"
                      >
                        {zone.punctuality >= 80 ? 'Excellent' : zone.punctuality >= 70 ? 'Good' : 'Needs Attention'}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
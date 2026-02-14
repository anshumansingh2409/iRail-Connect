import React, { useState, useEffect } from 'react';
import { Sidebar } from './Sidebar';
import { Header } from './Header';
import  RailwayMap from './RailwayMap';
import { TrainOperations } from './TrainOperations';
import { IncidentManagement } from './IncidentManagement';
import { Analytics } from './Analytics';
import { UserManagement } from './UserManagement';
import { SystemHealth } from './SystemHealth';
import { AuditLogs } from './AuditLogs';
import { useUser } from './UserContext';

export function Dashboard() {
  const [activeView, setActiveView] = useState('map');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const { user } = useUser();http://localhost:3000/

  // Real-time updates simulation
  useEffect(() => {
    const interval = setInterval(() => {
      // Simulate real-time updates for trains, incidents, etc.
      const event = new CustomEvent('railwayUpdate', {
        detail: {
          timestamp: new Date(),
          type: 'status_update'
        }
      });
      window.dispatchEvent(event);
    }, 10000); // Update every 10 seconds

    return () => clearInterval(interval);
  }, []);

  const renderMainContent = () => {
    switch (activeView) {
      case 'map':
        return <RailwayMap />;
      case 'operations':
        return <TrainOperations />;
      case 'incidents':
        return <IncidentManagement />;
      case 'analytics':
        return <Analytics />;
      case 'users':
        return user?.permissions.includes('all') ? <UserManagement /> : <div className="p-6 text-white">Access Denied</div>;
      case 'system':
        return user?.permissions.includes('all') ? <SystemHealth /> : <div className="p-6 text-white">Access Denied</div>;
      case 'audit':
        return <AuditLogs />;
      default:
        return <RailwayMap />;
    }
  };

  return (
    <div className="flex h-screen bg-slate-900">
      <Sidebar
        isOpen={sidebarOpen}
        setIsOpen={setSidebarOpen}
        activeView={activeView}
        setActiveView={setActiveView}
      />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header
          sidebarOpen={sidebarOpen}
          setSidebarOpen={setSidebarOpen}
          activeView={activeView}
        />
        
        <main className="flex-1 overflow-auto bg-slate-900">
          {renderMainContent()}
        </main>
      </div>
      
      {/* Emergency Lockdown Overlay */}
      {user?.emergencyLockdown && (
        <div className="fixed inset-0 bg-red-900/90 flex items-center justify-center z-50">
          <div className="bg-red-800 p-8 rounded-lg text-center text-white">
            <h2 className="text-2xl font-bold mb-4">EMERGENCY LOCKDOWN ACTIVE</h2>
            <p>System access has been temporarily restricted</p>
          </div>
        </div>
      )}
    </div>
  );
}
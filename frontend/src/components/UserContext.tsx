import React, { createContext, useContext, useState, useEffect } from 'react';

export interface User {
  id: string;
  username: string;
  role: 'admin' | 'hq' | 'controller' | 'station_master';
  name: string;
  zone?: string;
  division?: string;
  station?: string;
  permissions: string[];
  lastLogin: Date;
  deviceInfo: string;
}

interface UserContextType {
  user: User | null;
  loading: boolean;
  login: (username: string, password: string, otp: string) => Promise<boolean>;
  logout: () => void;
  updateLastActivity: () => void;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export function UserProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check for existing session
    const savedUser = localStorage.getItem('railUser');
    if (savedUser) {
      try {
        const userData = JSON.parse(savedUser);
        setUser(userData);
      } catch (error) {
        localStorage.removeItem('railUser');
      }
    }
    setLoading(false);

    // Auto logout after 30 minutes of inactivity
    let inactivityTimer: NodeJS.Timeout;
    
    const resetTimer = () => {
      clearTimeout(inactivityTimer);
      inactivityTimer = setTimeout(() => {
        logout();
      }, 30 * 60 * 1000); // 30 minutes
    };

    const handleActivity = () => {
      resetTimer();
      updateLastActivity();
    };

    if (user) {
      resetTimer();
      window.addEventListener('mousedown', handleActivity);
      window.addEventListener('keydown', handleActivity);
      window.addEventListener('scroll', handleActivity);
    }

    return () => {
      clearTimeout(inactivityTimer);
      window.removeEventListener('mousedown', handleActivity);
      window.removeEventListener('keydown', handleActivity);
      window.removeEventListener('scroll', handleActivity);
    };
  }, [user]);

  const login = async (username: string, password: string, otp: string): Promise<boolean> => {
    // Mock authentication - in real system this would call your auth API
    const mockUsers: { [key: string]: Omit<User, 'lastLogin' | 'deviceInfo'> } = {
      'ADMIN-001': {
        id: 'admin-001',
        username: 'ADMIN-001',
        role: 'admin',
        name: 'System Administrator',
        permissions: ['all']
      },
      'HQ-NR-001': {
        id: 'hq-nr-001',
        username: 'HQ-NR-001',
        role: 'hq',
        name: 'North Zone HQ',
        zone: 'Northern Railway',
        permissions: ['view_all', 'manage_zone', 'issue_advisory']
      },
      'CTL-WR-MUM-001': {
        id: 'ctl-wr-mum-001',
        username: 'CTL-WR-MUM-001',
        role: 'controller',
        name: 'Mumbai Division Controller',
        zone: 'Western Railway',
        division: 'Mumbai',
        permissions: ['view_division', 'control_trains', 'issue_advisory']
      },
      'SM-NDLS-001': {
        id: 'sm-ndls-001',
        username: 'SM-NDLS-001',
        role: 'station_master',
        name: 'New Delhi Station Master',
        zone: 'Northern Railway',
        division: 'Delhi',
        station: 'New Delhi',
        permissions: ['view_station', 'manage_platform']
      }
    };

    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    const mockUser = mockUsers[username];
    if (mockUser && password === 'password123' && otp === '123456') {
      const newUser: User = {
        ...mockUser,
        lastLogin: new Date(),
        deviceInfo: navigator.userAgent.split(' ')[0]
      };
      
      setUser(newUser);
      localStorage.setItem('railUser', JSON.stringify(newUser));
      
      // Log login activity
      const loginLog = {
        userId: newUser.id,
        timestamp: new Date().toISOString(),
        action: 'login',
        ip: 'Mock IP',
        device: newUser.deviceInfo
      };
      
      const existingLogs = JSON.parse(localStorage.getItem('auditLogs') || '[]');
      localStorage.setItem('auditLogs', JSON.stringify([loginLog, ...existingLogs]));
      
      return true;
    }
    return false;
  };

  const logout = () => {
    if (user) {
      // Log logout activity
      const logoutLog = {
        userId: user.id,
        timestamp: new Date().toISOString(),
        action: 'logout',
        ip: 'Mock IP',
        device: user.deviceInfo
      };
      
      const existingLogs = JSON.parse(localStorage.getItem('auditLogs') || '[]');
      localStorage.setItem('auditLogs', JSON.stringify([logoutLog, ...existingLogs]));
    }
    
    setUser(null);
    localStorage.removeItem('railUser');
  };

  const updateLastActivity = () => {
    if (user) {
      const updatedUser = { ...user, lastActivity: new Date() };
      setUser(updatedUser);
      localStorage.setItem('railUser', JSON.stringify(updatedUser));
    }
  };

  return (
    <UserContext.Provider value={{
      user,
      loading,
      login,
      logout,
      updateLastActivity
    }}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
}
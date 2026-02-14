import React, { useState, useEffect } from 'react';
import { LoginPage } from './components/LoginPage';
import { Dashboard } from './components/Dashboard';
import { UserProvider, useUser } from './components/UserContext';
import { Toaster } from './components/ui/sonner';

function AppContent() {
  const { user, loading } = useUser();

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-slate-900">
        <div className="text-white">Loading iRAIL-Control...</div>
      </div>
    );
  }

  if (!user) {
    return <LoginPage />;
  }

  return <Dashboard />;
}

export default function App() {
  return (
    <UserProvider>
      <div className="min-h-screen bg-slate-900">
        <AppContent />
        <Toaster position="top-right" />
      </div>
    </UserProvider>
  );
}
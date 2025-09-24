import React, { useState } from 'react';
import { LoginScreen } from './components/LoginScreen';
import { DashboardLayout } from './components/DashboardLayout';
import { User } from './types';

function App() {
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  const handleLogin = (user: User) => {
    setCurrentUser(user);
  };

  const handleLogout = () => {
    setCurrentUser(null);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {!currentUser ? (
        <LoginScreen onLogin={handleLogin} />
      ) : (
        <DashboardLayout user={currentUser} onLogout={handleLogout} />
      )}
    </div>
  );
}

export default App;
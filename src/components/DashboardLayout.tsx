import React, { useState } from 'react';
import { Guitar as Hospital, Users, Calendar, FileText, CreditCard, Stethoscope, Settings, LogOut, Menu, X } from 'lucide-react';
import { User } from '../types';
import { DoctorDashboard } from './dashboards/DoctorDashboard';
import { AdminDashboard } from './dashboards/AdminDashboard';
import { PatientDashboard } from './dashboards/PatientDashboard';

interface DashboardLayoutProps {
  user: User;
  onLogout: () => void;
}

type ActiveView = 'dashboard' | 'patients' | 'appointments' | 'medical-records' | 'billing' | 'staff' | 'settings';

export const DashboardLayout: React.FC<DashboardLayoutProps> = ({ user, onLogout }) => {
  const [activeView, setActiveView] = useState<ActiveView>('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const getNavItems = () => {
    const baseItems = [
      { id: 'dashboard', label: 'Dashboard', icon: Hospital },
    ];

    if (user.role === 'doctor') {
      return [
        ...baseItems,
        { id: 'patients', label: 'Patients', icon: Users },
        { id: 'appointments', label: 'Appointments', icon: Calendar },
        { id: 'medical-records', label: 'Medical Records', icon: FileText },
        { id: 'settings', label: 'Settings', icon: Settings },
      ];
    }

    if (user.role === 'admin') {
      return [
        ...baseItems,
        { id: 'patients', label: 'Patients', icon: Users },
        { id: 'appointments', label: 'Appointments', icon: Calendar },
        { id: 'staff', label: 'Staff Management', icon: Stethoscope },
        { id: 'billing', label: 'Billing', icon: CreditCard },
        { id: 'settings', label: 'Settings', icon: Settings },
      ];
    }

    return [
      ...baseItems,
      { id: 'appointments', label: 'My Appointments', icon: Calendar },
      { id: 'medical-records', label: 'Medical Records', icon: FileText },
      { id: 'billing', label: 'Billing', icon: CreditCard },
      { id: 'settings', label: 'Settings', icon: Settings },
    ];
  };

  const renderContent = () => {
    if (user.role === 'doctor') {
      return <DoctorDashboard activeView={activeView} />;
    }
    if (user.role === 'admin') {
      return <AdminDashboard activeView={activeView} />;
    }
    return <PatientDashboard activeView={activeView} />;
  };

  const navItems = getNavItems();

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 flex z-40 md:hidden">
          <div className="fixed inset-0 bg-gray-600 bg-opacity-75" onClick={() => setSidebarOpen(false)} />
          <div className="relative flex-1 flex flex-col max-w-xs w-full bg-white">
            <div className="absolute top-0 right-0 -mr-12 pt-2">
              <button
                onClick={() => setSidebarOpen(false)}
                className="ml-1 flex items-center justify-center h-10 w-10 rounded-full focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white"
              >
                <X className="h-6 w-6 text-white" />
              </button>
            </div>
            <SidebarContent 
              navItems={navItems} 
              activeView={activeView} 
              setActiveView={setActiveView} 
              user={user} 
              onLogout={onLogout}
              onItemClick={() => setSidebarOpen(false)}
            />
          </div>
        </div>
      )}

      {/* Desktop sidebar */}
      <div className="hidden md:flex md:w-64 md:flex-col md:fixed md:inset-y-0">
        <SidebarContent 
          navItems={navItems} 
          activeView={activeView} 
          setActiveView={setActiveView} 
          user={user} 
          onLogout={onLogout}
        />
      </div>

      {/* Main content */}
      <div className="md:pl-64 flex flex-col flex-1">
        <div className="sticky top-0 z-10 md:hidden pl-1 pt-1 sm:pl-3 sm:pt-3 bg-gray-100">
          <button
            onClick={() => setSidebarOpen(true)}
            className="-ml-0.5 -mt-0.5 h-12 w-12 inline-flex items-center justify-center rounded-md text-gray-500 hover:text-gray-900 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-500"
          >
            <Menu className="h-6 w-6" />
          </button>
        </div>
        
        <main className="flex-1 overflow-y-auto">
          <div className="py-6">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
              {renderContent()}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

interface SidebarContentProps {
  navItems: Array<{ id: string; label: string; icon: any }>;
  activeView: ActiveView;
  setActiveView: (view: ActiveView) => void;
  user: User;
  onLogout: () => void;
  onItemClick?: () => void;
}

const SidebarContent: React.FC<SidebarContentProps> = ({ 
  navItems, 
  activeView, 
  setActiveView, 
  user, 
  onLogout,
  onItemClick 
}) => {
  return (
    <div className="flex flex-col flex-grow bg-white overflow-y-auto border-r border-gray-200">
      <div className="flex items-center h-16 flex-shrink-0 px-4 bg-blue-600">
        <Hospital className="h-8 w-8 text-white mr-3" />
        <span className="text-xl font-semibold text-white">HMS</span>
      </div>
      
      <div className="flex-grow mt-5">
        <nav className="flex-1 px-2 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveView(item.id as ActiveView);
                  onItemClick?.();
                }}
                className={`group flex items-center w-full px-2 py-2 text-sm font-medium rounded-md transition-colors ${
                  activeView === item.id
                    ? 'bg-blue-100 text-blue-900'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                }`}
              >
                <Icon
                  className={`mr-3 h-5 w-5 ${
                    activeView === item.id ? 'text-blue-500' : 'text-gray-400 group-hover:text-gray-500'
                  }`}
                />
                {item.label}
              </button>
            );
          })}
        </nav>
      </div>
      
      <div className="flex-shrink-0 border-t border-gray-200 p-4">
        <div className="flex items-center mb-3">
          <div className="h-8 w-8 rounded-full bg-blue-600 flex items-center justify-center">
            <span className="text-sm font-medium text-white">{user.name.charAt(0)}</span>
          </div>
          <div className="ml-3">
            <p className="text-sm font-medium text-gray-700">{user.name}</p>
            <p className="text-xs text-gray-500 capitalize">{user.role}</p>
          </div>
        </div>
        <button
          onClick={onLogout}
          className="group flex items-center w-full px-2 py-2 text-sm font-medium rounded-md text-gray-600 hover:bg-gray-50 hover:text-gray-900 transition-colors"
        >
          <LogOut className="mr-3 h-5 w-5 text-gray-400 group-hover:text-gray-500" />
          Sign out
        </button>
      </div>
    </div>
  );
};
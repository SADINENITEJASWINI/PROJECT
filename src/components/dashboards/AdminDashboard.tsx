import React from 'react';
import { 
  Users, 
  Calendar, 
  DollarSign, 
  Activity,
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  Clock
} from 'lucide-react';
import { PatientList } from '../PatientList';
import { AppointmentScheduler } from '../AppointmentScheduler';
import { StaffManagement } from '../StaffManagement';
import { BillingSystem } from '../BillingSystem';
import { SettingsPanel } from '../SettingsPanel';

interface AdminDashboardProps {
  activeView: string;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ activeView }) => {
  if (activeView === 'patients') {
    return <PatientList />;
  }
  
  if (activeView === 'appointments') {
    return <AppointmentScheduler />;
  }
  
  if (activeView === 'staff') {
    return <StaffManagement />;
  }
  
  if (activeView === 'billing') {
    return <BillingSystem />;
  }
  
  if (activeView === 'settings') {
    return <SettingsPanel />;
  }

  // Default dashboard view
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Administrator Dashboard</h1>
        <div className="text-sm text-gray-500">
          {new Date().toLocaleDateString('en-US', { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
          })}
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Patients"
          value="2,847"
          icon={Users}
          color="blue"
          trend="+12% from last month"
          positive
        />
        <StatCard
          title="Today's Appointments"
          value="64"
          icon={Calendar}
          color="green"
          trend="+8 from yesterday"
          positive
        />
        <StatCard
          title="Monthly Revenue"
          value="$89,247"
          icon={DollarSign}
          color="purple"
          trend="+15% from last month"
          positive
        />
        <StatCard
          title="Bed Occupancy"
          value="87%"
          icon={Activity}
          color="orange"
          trend="Near capacity"
          positive={false}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Activities */}
        <div className="lg:col-span-2 bg-white rounded-lg shadow">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">Recent Activities</h2>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {[
                {
                  type: 'admission',
                  message: 'New patient admission: John Doe',
                  time: '10 minutes ago',
                  status: 'success'
                },
                {
                  type: 'appointment',
                  message: 'Emergency appointment scheduled with Dr. Smith',
                  time: '25 minutes ago',
                  status: 'warning'
                },
                {
                  type: 'billing',
                  message: 'Payment received: $2,500 from Insurance Co.',
                  time: '1 hour ago',
                  status: 'success'
                },
                {
                  type: 'staff',
                  message: 'Dr. Wilson requested schedule change',
                  time: '2 hours ago',
                  status: 'info'
                },
                {
                  type: 'system',
                  message: 'System backup completed successfully',
                  time: '3 hours ago',
                  status: 'success'
                }
              ].map((activity, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <div className={`w-2 h-2 rounded-full mt-2 ${
                    activity.status === 'success' ? 'bg-green-500' :
                    activity.status === 'warning' ? 'bg-yellow-500' :
                    activity.status === 'info' ? 'bg-blue-500' : 'bg-gray-500'
                  }`} />
                  <div className="flex-1">
                    <p className="text-sm text-gray-900">{activity.message}</p>
                    <p className="text-xs text-gray-500">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-lg shadow">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">Quick Actions</h2>
          </div>
          <div className="p-6 space-y-4">
            <button className="w-full flex items-center space-x-3 p-3 text-left border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
              <Users className="w-5 h-5 text-blue-600" />
              <span className="font-medium">Add New Patient</span>
            </button>
            <button className="w-full flex items-center space-x-3 p-3 text-left border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
              <Calendar className="w-5 h-5 text-green-600" />
              <span className="font-medium">Schedule Appointment</span>
            </button>
            <button className="w-full flex items-center space-x-3 p-3 text-left border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
              <DollarSign className="w-5 h-5 text-purple-600" />
              <span className="font-medium">Generate Invoice</span>
            </button>
            <button className="w-full flex items-center space-x-3 p-3 text-left border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
              <Activity className="w-5 h-5 text-orange-600" />
              <span className="font-medium">View Reports</span>
            </button>
          </div>
        </div>
      </div>

      {/* Department Status */}
      <div className="bg-white rounded-lg shadow">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Department Status</h2>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { name: 'Emergency', status: 'active', patients: 12, capacity: 15 },
              { name: 'ICU', status: 'full', patients: 20, capacity: 20 },
              { name: 'Surgery', status: 'active', patients: 8, capacity: 12 },
              { name: 'Pediatrics', status: 'low', patients: 5, capacity: 18 }
            ].map((dept, index) => (
              <div key={index} className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-medium text-gray-900">{dept.name}</h3>
                  <div className={`w-3 h-3 rounded-full ${
                    dept.status === 'full' ? 'bg-red-500' :
                    dept.status === 'active' ? 'bg-green-500' : 'bg-yellow-500'
                  }`} />
                </div>
                <p className="text-sm text-gray-600">{dept.patients}/{dept.capacity} patients</p>
                <div className="mt-2 bg-gray-200 rounded-full h-2">
                  <div 
                    className={`h-2 rounded-full ${
                      dept.status === 'full' ? 'bg-red-500' :
                      dept.status === 'active' ? 'bg-green-500' : 'bg-yellow-500'
                    }`}
                    style={{ width: `${(dept.patients / dept.capacity) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

interface StatCardProps {
  title: string;
  value: string;
  icon: React.ComponentType<any>;
  color: 'blue' | 'green' | 'orange' | 'purple';
  trend?: string;
  positive?: boolean;
}

const StatCard: React.FC<StatCardProps> = ({ title, value, icon: Icon, color, trend, positive = true }) => {
  const colorClasses = {
    blue: 'bg-blue-500 text-blue-600 bg-blue-50',
    green: 'bg-green-500 text-green-600 bg-green-50',
    orange: 'bg-orange-500 text-orange-600 bg-orange-50',
    purple: 'bg-purple-500 text-purple-600 bg-purple-50'
  };

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-600">{title}</p>
          <p className="text-2xl font-semibold text-gray-900">{value}</p>
        </div>
        <div className={`p-3 rounded-lg ${colorClasses[color].split(' ')[2]}`}>
          <Icon className={`w-6 h-6 ${colorClasses[color].split(' ')[1]}`} />
        </div>
      </div>
      {trend && (
        <div className="mt-4 flex items-center">
          <TrendingUp className={`w-4 h-4 mr-1 ${positive ? 'text-green-500' : 'text-red-500'}`} />
          <span className={`text-sm ${positive ? 'text-green-600' : 'text-red-600'}`}>
            {trend}
          </span>
        </div>
      )}
    </div>
  );
};
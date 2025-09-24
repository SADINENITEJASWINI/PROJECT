import React from 'react';
import { 
  Calendar, 
  Users, 
  FileText, 
  Clock, 
  TrendingUp,
  AlertCircle,
  CheckCircle,
  User
} from 'lucide-react';
import { PatientList } from '../PatientList';
import { AppointmentScheduler } from '../AppointmentScheduler';
import { MedicalRecords } from '../MedicalRecords';
import { SettingsPanel } from '../SettingsPanel';

interface DoctorDashboardProps {
  activeView: string;
}

export const DoctorDashboard: React.FC<DoctorDashboardProps> = ({ activeView }) => {
  if (activeView === 'patients') {
    return <PatientList />;
  }
  
  if (activeView === 'appointments') {
    return <AppointmentScheduler />;
  }
  
  if (activeView === 'medical-records') {
    return <MedicalRecords />;
  }
  
  if (activeView === 'settings') {
    return <SettingsPanel />;
  }

  // Default dashboard view
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Doctor Dashboard</h1>
        <div className="text-sm text-gray-500">
          {new Date().toLocaleDateString('en-US', { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
          })}
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Today's Appointments"
          value="8"
          icon={Calendar}
          color="blue"
          trend="+2 from yesterday"
        />
        <StatCard
          title="Total Patients"
          value="156"
          icon={Users}
          color="green"
          trend="+12 this month"
        />
        <StatCard
          title="Pending Reports"
          value="4"
          icon={FileText}
          color="orange"
          trend="2 urgent"
        />
        <StatCard
          title="Next Appointment"
          value="2:30 PM"
          icon={Clock}
          color="purple"
          trend="John Smith"
        />
      </div>

      {/* Today's Schedule */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Today's Schedule</h2>
          <div className="space-y-3">
            {[
              { time: '9:00 AM', patient: 'Sarah Johnson', type: 'Consultation', status: 'completed' },
              { time: '10:30 AM', patient: 'Michael Brown', type: 'Follow-up', status: 'completed' },
              { time: '2:30 PM', patient: 'John Smith', type: 'Consultation', status: 'upcoming' },
              { time: '4:00 PM', patient: 'Emma Davis', type: 'Emergency', status: 'urgent' },
            ].map((appointment, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className={`w-3 h-3 rounded-full ${
                    appointment.status === 'completed' ? 'bg-green-500' :
                    appointment.status === 'urgent' ? 'bg-red-500' : 'bg-blue-500'
                  }`} />
                  <div>
                    <p className="font-medium text-gray-900">{appointment.patient}</p>
                    <p className="text-sm text-gray-500">{appointment.type}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-medium text-gray-900">{appointment.time}</p>
                  <div className="flex items-center space-x-1">
                    {appointment.status === 'completed' && <CheckCircle className="w-4 h-4 text-green-500" />}
                    {appointment.status === 'urgent' && <AlertCircle className="w-4 h-4 text-red-500" />}
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      appointment.status === 'completed' ? 'bg-green-100 text-green-800' :
                      appointment.status === 'urgent' ? 'bg-red-100 text-red-800' :
                      'bg-blue-100 text-blue-800'
                    }`}>
                      {appointment.status}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Patients */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent Patients</h2>
          <div className="space-y-3">
            {[
              { name: 'Alice Wilson', lastVisit: '2 days ago', condition: 'Hypertension' },
              { name: 'Robert Taylor', lastVisit: '1 week ago', condition: 'Diabetes' },
              { name: 'Linda Martinez', lastVisit: '2 weeks ago', condition: 'Asthma' },
              { name: 'David Anderson', lastVisit: '3 weeks ago', condition: 'Arthritis' },
            ].map((patient, index) => (
              <div key={index} className="flex items-center space-x-3 p-3 hover:bg-gray-50 rounded-lg cursor-pointer">
                <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
                  <User className="w-5 h-5 text-gray-600" />
                </div>
                <div className="flex-1">
                  <p className="font-medium text-gray-900">{patient.name}</p>
                  <p className="text-sm text-gray-500">{patient.condition}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-500">{patient.lastVisit}</p>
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
}

const StatCard: React.FC<StatCardProps> = ({ title, value, icon: Icon, color, trend }) => {
  const colorClasses = {
    blue: 'bg-blue-500 text-blue-600 bg-blue-50',
    green: 'bg-green-500 text-green-600 bg-green-50',
    orange: 'bg-orange-500 text-orange-600 bg-orange-50',
    purple: 'bg-purple-500 text-purple-600 bg-purple-50'
  };

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <div className="flex items-center">
        <div className={`p-3 rounded-lg ${colorClasses[color].split(' ')[2]}`}>
          <Icon className={`w-6 h-6 ${colorClasses[color].split(' ')[1]}`} />
        </div>
        <div className="ml-4">
          <p className="text-sm font-medium text-gray-600">{title}</p>
          <p className="text-2xl font-semibold text-gray-900">{value}</p>
          {trend && (
            <p className="text-sm text-gray-500 flex items-center">
              <TrendingUp className="w-4 h-4 mr-1" />
              {trend}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};
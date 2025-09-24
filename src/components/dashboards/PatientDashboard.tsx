import React from 'react';
import { 
  Calendar, 
  FileText, 
  CreditCard, 
  User, 
  Clock,
  MapPin,
  Phone,
  Mail
} from 'lucide-react';
import { AppointmentScheduler } from '../AppointmentScheduler';
import { MedicalRecords } from '../MedicalRecords';
import { BillingSystem } from '../BillingSystem';
import { SettingsPanel } from '../SettingsPanel';

interface PatientDashboardProps {
  activeView: string;
}

export const PatientDashboard: React.FC<PatientDashboardProps> = ({ activeView }) => {
  if (activeView === 'appointments') {
    return <AppointmentScheduler />;
  }
  
  if (activeView === 'medical-records') {
    return <MedicalRecords />;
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
        <h1 className="text-2xl font-bold text-gray-900">My Health Dashboard</h1>
        <div className="text-sm text-gray-500">
          Welcome back, Jane!
        </div>
      </div>

      {/* Patient Info Card */}
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex items-center space-x-4">
          <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center">
            <User className="w-8 h-8 text-white" />
          </div>
          <div className="flex-1">
            <h2 className="text-xl font-semibold text-gray-900">Jane Patient</h2>
            <p className="text-gray-600">Patient ID: P2024001</p>
            <div className="flex items-center space-x-4 mt-2 text-sm text-gray-500">
              <div className="flex items-center space-x-1">
                <Mail className="w-4 h-4" />
                <span>jane.patient@email.com</span>
              </div>
              <div className="flex items-center space-x-1">
                <Phone className="w-4 h-4" />
                <span>(555) 123-4567</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="p-3 rounded-lg bg-blue-50">
              <Calendar className="w-6 h-6 text-blue-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Next Appointment</p>
              <p className="text-lg font-semibold text-gray-900">Dec 15, 2:30 PM</p>
              <p className="text-sm text-gray-500">Dr. Sarah Johnson</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="p-3 rounded-lg bg-green-50">
              <FileText className="w-6 h-6 text-green-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Last Visit</p>
              <p className="text-lg font-semibold text-gray-900">Nov 20, 2024</p>
              <p className="text-sm text-gray-500">Routine Checkup</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="p-3 rounded-lg bg-orange-50">
              <CreditCard className="w-6 h-6 text-orange-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Outstanding Balance</p>
              <p className="text-lg font-semibold text-gray-900">$245.00</p>
              <p className="text-sm text-gray-500">Due Dec 30</p>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Activity & Upcoming */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Medical Activity */}
        <div className="bg-white rounded-lg shadow">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">Recent Medical Activity</h2>
          </div>
          <div className="p-6 space-y-4">
            {[
              {
                type: 'appointment',
                title: 'Routine Checkup',
                doctor: 'Dr. Sarah Johnson',
                date: 'Nov 20, 2024',
                status: 'completed'
              },
              {
                type: 'test',
                title: 'Blood Test Results',
                doctor: 'Lab Department',
                date: 'Nov 18, 2024',
                status: 'available'
              },
              {
                type: 'prescription',
                title: 'Prescription Refill',
                doctor: 'Dr. Michael Brown',
                date: 'Nov 15, 2024',
                status: 'filled'
              }
            ].map((activity, index) => (
              <div key={index} className="flex items-center space-x-3 p-3 border border-gray-100 rounded-lg">
                <div className={`w-3 h-3 rounded-full ${
                  activity.status === 'completed' || activity.status === 'filled' ? 'bg-green-500' :
                  activity.status === 'available' ? 'bg-blue-500' : 'bg-gray-500'
                }`} />
                <div className="flex-1">
                  <p className="font-medium text-gray-900">{activity.title}</p>
                  <p className="text-sm text-gray-500">{activity.doctor}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-900">{activity.date}</p>
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    activity.status === 'completed' || activity.status === 'filled' ? 'bg-green-100 text-green-800' :
                    activity.status === 'available' ? 'bg-blue-100 text-blue-800' : 'bg-gray-100 text-gray-800'
                  }`}>
                    {activity.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Health Summary */}
        <div className="bg-white rounded-lg shadow">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">Health Summary</h2>
          </div>
          <div className="p-6 space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center p-4 bg-gray-50 rounded-lg">
                <p className="text-2xl font-bold text-blue-600">120/80</p>
                <p className="text-sm text-gray-600">Blood Pressure</p>
                <p className="text-xs text-green-600">Normal</p>
              </div>
              <div className="text-center p-4 bg-gray-50 rounded-lg">
                <p className="text-2xl font-bold text-green-600">98.6°F</p>
                <p className="text-sm text-gray-600">Temperature</p>
                <p className="text-xs text-green-600">Normal</p>
              </div>
              <div className="text-center p-4 bg-gray-50 rounded-lg">
                <p className="text-2xl font-bold text-purple-600">72</p>
                <p className="text-sm text-gray-600">Heart Rate</p>
                <p className="text-xs text-green-600">Normal</p>
              </div>
              <div className="text-center p-4 bg-gray-50 rounded-lg">
                <p className="text-2xl font-bold text-orange-600">A+</p>
                <p className="text-sm text-gray-600">Blood Type</p>
                <p className="text-xs text-gray-600">On file</p>
              </div>
            </div>
            
            <div className="mt-6">
              <h3 className="font-medium text-gray-900 mb-2">Current Medications</h3>
              <div className="space-y-2">
                <div className="flex justify-between items-center p-2 bg-gray-50 rounded">
                  <span className="text-sm">Lisinopril 10mg</span>
                  <span className="text-xs text-gray-500">Daily</span>
                </div>
                <div className="flex justify-between items-center p-2 bg-gray-50 rounded">
                  <span className="text-sm">Vitamin D 1000IU</span>
                  <span className="text-xs text-gray-500">Daily</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
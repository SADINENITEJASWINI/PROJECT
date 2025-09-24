import React, { useState } from 'react';
import { 
  Users, 
  Plus, 
  Search, 
  Filter,
  User,
  Mail,
  Phone,
  Calendar,
  Clock,
  Edit,
  Eye,
  Badge
} from 'lucide-react';
import { Staff } from '../types';

export const StaffManagement: React.FC = () => {
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedDepartment, setSelectedDepartment] = useState('');

  const staff: Staff[] = [
    {
      id: '1',
      name: 'Dr. Sarah Johnson',
      role: 'Cardiologist',
      department: 'Cardiology',
      email: 'sarah.johnson@hospital.com',
      phone: '(555) 123-4567',
      schedule: [
        { day: 'Monday', startTime: '08:00', endTime: '17:00', available: true },
        { day: 'Tuesday', startTime: '08:00', endTime: '17:00', available: true },
        { day: 'Wednesday', startTime: '08:00', endTime: '17:00', available: true },
        { day: 'Thursday', startTime: '08:00', endTime: '17:00', available: true },
        { day: 'Friday', startTime: '08:00', endTime: '17:00', available: true }
      ]
    },
    {
      id: '2',
      name: 'Dr. Michael Brown',
      role: 'Endocrinologist',
      department: 'Endocrinology',
      email: 'michael.brown@hospital.com',
      phone: '(555) 234-5678',
      schedule: [
        { day: 'Monday', startTime: '09:00', endTime: '18:00', available: true },
        { day: 'Tuesday', startTime: '09:00', endTime: '18:00', available: true },
        { day: 'Wednesday', startTime: '09:00', endTime: '18:00', available: false },
        { day: 'Thursday', startTime: '09:00', endTime: '18:00', available: true },
        { day: 'Friday', startTime: '09:00', endTime: '18:00', available: true }
      ]
    },
    {
      id: '3',
      name: 'Nurse Emma Wilson',
      role: 'Head Nurse',
      department: 'Emergency',
      email: 'emma.wilson@hospital.com',
      phone: '(555) 345-6789',
      schedule: [
        { day: 'Monday', startTime: '06:00', endTime: '18:00', available: true },
        { day: 'Tuesday', startTime: '06:00', endTime: '18:00', available: true },
        { day: 'Wednesday', startTime: '06:00', endTime: '18:00', available: true },
        { day: 'Thursday', startTime: '18:00', endTime: '06:00', available: true },
        { day: 'Friday', startTime: '18:00', endTime: '06:00', available: true }
      ]
    },
    {
      id: '4',
      name: 'Dr. Robert Davis',
      role: 'Pediatrician',
      department: 'Pediatrics',
      email: 'robert.davis@hospital.com',
      phone: '(555) 456-7890',
      schedule: [
        { day: 'Monday', startTime: '08:00', endTime: '16:00', available: true },
        { day: 'Tuesday', startTime: '08:00', endTime: '16:00', available: true },
        { day: 'Wednesday', startTime: '08:00', endTime: '16:00', available: true },
        { day: 'Thursday', startTime: '08:00', endTime: '16:00', available: true },
        { day: 'Friday', startTime: '08:00', endTime: '16:00', available: true }
      ]
    }
  ];

  const departments = ['Cardiology', 'Endocrinology', 'Emergency', 'Pediatrics', 'Surgery', 'Radiology'];

  const filteredStaff = selectedDepartment 
    ? staff.filter(member => member.department === selectedDepartment)
    : staff;

  const getRoleColor = (role: string) => {
    if (role.includes('Dr.') || role.includes('Doctor')) {
      return 'bg-blue-100 text-blue-800';
    }
    if (role.includes('Nurse')) {
      return 'bg-green-100 text-green-800';
    }
    return 'bg-gray-100 text-gray-800';
  };

  const getAvailabilityStatus = (schedule: any[]) => {
    const today = new Date().toLocaleDateString('en-US', { weekday: 'long' });
    const todaySchedule = schedule.find(s => s.day === today);
    return todaySchedule?.available ? 'Available' : 'Not Available';
  };

  const getAvailabilityColor = (schedule: any[]) => {
    const today = new Date().toLocaleDateString('en-US', { weekday: 'long' });
    const todaySchedule = schedule.find(s => s.day === today);
    return todaySchedule?.available ? 'text-green-600' : 'text-red-600';
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Staff Management</h1>
        <button
          onClick={() => setShowAddModal(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2"
        >
          <Plus className="w-5 h-5" />
          <span>Add Staff Member</span>
        </button>
      </div>

      {/* Search and Filter */}
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search staff by name, role, or department..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
          <div className="sm:w-1/4">
            <select
              value={selectedDepartment}
              onChange={(e) => setSelectedDepartment(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="">All Departments</option>
              {departments.map((dept) => (
                <option key={dept} value={dept}>
                  {dept}
                </option>
              ))}
            </select>
          </div>
          <button className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
            <Filter className="w-5 h-5" />
            <span>More Filters</span>
          </button>
        </div>
      </div>

      {/* Staff Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="p-3 rounded-lg bg-blue-50">
              <Users className="w-6 h-6 text-blue-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Staff</p>
              <p className="text-2xl font-semibold text-gray-900">{staff.length}</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="p-3 rounded-lg bg-green-50">
              <Badge className="w-6 h-6 text-green-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Doctors</p>
              <p className="text-2xl font-semibold text-gray-900">
                {staff.filter(s => s.role.includes('Dr.')).length}
              </p>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="p-3 rounded-lg bg-purple-50">
              <User className="w-6 h-6 text-purple-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Nurses</p>
              <p className="text-2xl font-semibold text-gray-900">
                {staff.filter(s => s.role.includes('Nurse')).length}
              </p>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="p-3 rounded-lg bg-orange-50">
              <Clock className="w-6 h-6 text-orange-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">On Duty</p>
              <p className="text-2xl font-semibold text-gray-900">
                {staff.filter(s => getAvailabilityStatus(s.schedule) === 'Available').length}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Staff List */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">
            Staff Members ({filteredStaff.length})
          </h2>
        </div>
        
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Staff Member
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Contact
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Department
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Schedule
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredStaff.map((member) => (
                <tr key={member.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="h-10 w-10 flex-shrink-0">
                        <div className="h-10 w-10 rounded-full bg-gray-200 flex items-center justify-center">
                          <User className="h-5 w-5 text-gray-600" />
                        </div>
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-medium text-gray-900">{member.name}</div>
                        <div className="text-sm text-gray-500">ID: {member.id}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900 flex items-center">
                      <Phone className="h-4 w-4 mr-1 text-gray-400" />
                      {member.phone}
                    </div>
                    <div className="text-sm text-gray-500 flex items-center">
                      <Mail className="h-4 w-4 mr-1 text-gray-400" />
                      {member.email}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">{member.department}</div>
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getRoleColor(member.role)}`}>
                      {member.role}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className={`text-sm font-medium ${getAvailabilityColor(member.schedule)}`}>
                      {getAvailabilityStatus(member.schedule)}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">
                      {member.schedule.find(s => s.day === new Date().toLocaleDateString('en-US', { weekday: 'long' }))?.startTime || 'N/A'} - 
                      {member.schedule.find(s => s.day === new Date().toLocaleDateString('en-US', { weekday: 'long' }))?.endTime || 'N/A'}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex space-x-2">
                      <button className="text-blue-600 hover:text-blue-900 flex items-center space-x-1">
                        <Eye className="h-4 w-4" />
                        <span>View</span>
                      </button>
                      <button className="text-indigo-600 hover:text-indigo-900 flex items-center space-x-1">
                        <Edit className="h-4 w-4" />
                        <span>Edit</span>
                      </button>
                      <button className="text-green-600 hover:text-green-900 flex items-center space-x-1">
                        <Calendar className="h-4 w-4" />
                        <span>Schedule</span>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Staff Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-20 mx-auto p-5 border w-11/12 md:w-3/4 lg:w-1/2 shadow-lg rounded-md bg-white">
            <div className="mt-3">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Add New Staff Member</h3>
              <form className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Full Name</label>
                    <input
                      type="text"
                      className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Enter full name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Role/Title</label>
                    <input
                      type="text"
                      className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                      placeholder="e.g., Cardiologist, Nurse"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Department</label>
                    <select className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500">
                      <option value="">Select department</option>
                      {departments.map((dept) => (
                        <option key={dept} value={dept}>
                          {dept}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Email</label>
                    <input
                      type="email"
                      className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Enter email address"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Phone</label>
                    <input
                      type="tel"
                      className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Enter phone number"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Employee ID</label>
                    <input
                      type="text"
                      className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Auto-generated"
                      disabled
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-3">Weekly Schedule</label>
                  <div className="space-y-2">
                    {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'].map((day) => (
                      <div key={day} className="flex items-center space-x-4 p-3 bg-gray-50 rounded-lg">
                        <div className="w-24">
                          <span className="text-sm font-medium text-gray-700">{day}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <input type="checkbox" className="h-4 w-4 text-blue-600" defaultChecked />
                          <span className="text-sm text-gray-600">Active</span>
                        </div>
                        <input
                          type="time"
                          defaultValue="08:00"
                          className="border border-gray-300 rounded px-2 py-1 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
                        />
                        <span className="text-sm text-gray-500">to</span>
                        <input
                          type="time"
                          defaultValue="17:00"
                          className="border border-gray-300 rounded px-2 py-1 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
                        />
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex justify-end space-x-3 pt-4">
                  <button
                    type="button"
                    onClick={() => setShowAddModal(false)}
                    className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                  >
                    Add Staff Member
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
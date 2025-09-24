import React, { useState } from 'react';
import { 
  FileText, 
  Plus, 
  Search, 
  Calendar,
  User,
  Stethoscope,
  Pill,
  Edit,
  Eye
} from 'lucide-react';
import { MedicalRecord } from '../types';

export const MedicalRecords: React.FC = () => {
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedPatient, setSelectedPatient] = useState('');

  const medicalRecords: MedicalRecord[] = [
    {
      id: '1',
      patientId: '1',
      doctorId: '1',
      doctorName: 'Dr. Sarah Johnson',
      date: '2024-11-20',
      diagnosis: 'Hypertension',
      symptoms: 'High blood pressure, headaches, dizziness',
      treatment: 'Prescribed ACE inhibitors, dietary changes',
      prescriptions: [
        {
          id: '1',
          medication: 'Lisinopril',
          dosage: '10mg',
          frequency: 'Once daily',
          duration: '30 days',
          instructions: 'Take with food in the morning'
        }
      ],
      notes: 'Patient should return for follow-up in 2 weeks. Monitor blood pressure daily.'
    },
    {
      id: '2',
      patientId: '2',
      doctorId: '2',
      doctorName: 'Dr. Michael Brown',
      date: '2024-11-18',
      diagnosis: 'Type 2 Diabetes',
      symptoms: 'Increased thirst, frequent urination, fatigue',
      treatment: 'Metformin therapy, diabetes education',
      prescriptions: [
        {
          id: '2',
          medication: 'Metformin',
          dosage: '500mg',
          frequency: 'Twice daily',
          duration: '90 days',
          instructions: 'Take with meals'
        }
      ],
      notes: 'Patient needs HbA1c test in 3 months. Referred to nutritionist.'
    },
    {
      id: '3',
      patientId: '3',
      doctorId: '1',
      doctorName: 'Dr. Sarah Johnson',
      date: '2024-11-15',
      diagnosis: 'Asthma',
      symptoms: 'Shortness of breath, wheezing, cough',
      treatment: 'Inhaler prescribed, avoid triggers',
      prescriptions: [
        {
          id: '3',
          medication: 'Albuterol Inhaler',
          dosage: '90mcg',
          frequency: 'As needed',
          duration: '30 days',
          instructions: 'Use when experiencing symptoms, max 4 puffs per day'
        }
      ],
      notes: 'Patient educated on proper inhaler technique. Follow-up in 4 weeks.'
    }
  ];

  const patients = [
    { id: '1', name: 'John Smith' },
    { id: '2', name: 'Sarah Johnson' },
    { id: '3', name: 'Michael Brown' }
  ];

  const filteredRecords = selectedPatient 
    ? medicalRecords.filter(record => record.patientId === selectedPatient)
    : medicalRecords;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Medical Records</h1>
        <button
          onClick={() => setShowAddModal(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2"
        >
          <Plus className="w-5 h-5" />
          <span>Add Record</span>
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search medical records..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
          <div className="sm:w-1/3">
            <select
              value={selectedPatient}
              onChange={(e) => setSelectedPatient(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="">All Patients</option>
              {patients.map((patient) => (
                <option key={patient.id} value={patient.id}>
                  {patient.name}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Medical Records List */}
      <div className="space-y-4">
        {filteredRecords.map((record) => (
          <div key={record.id} className="bg-white rounded-lg shadow hover:shadow-md transition-shadow">
            <div className="p-6">
              {/* Header */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-4">
                  <div className="p-2 bg-blue-100 rounded-lg">
                    <FileText className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">{record.diagnosis}</h3>
                    <div className="flex items-center space-x-4 text-sm text-gray-500">
                      <div className="flex items-center space-x-1">
                        <User className="w-4 h-4" />
                        <span>Patient ID: {record.patientId}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Stethoscope className="w-4 h-4" />
                        <span>{record.doctorName}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Calendar className="w-4 h-4" />
                        <span>{new Date(record.date).toLocaleDateString()}</span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex space-x-2">
                  <button className="text-blue-600 hover:text-blue-800 p-2">
                    <Eye className="w-5 h-5" />
                  </button>
                  <button className="text-gray-600 hover:text-gray-800 p-2">
                    <Edit className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Content */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <h4 className="font-medium text-gray-900 mb-2">Symptoms</h4>
                    <p className="text-sm text-gray-700 bg-gray-50 p-3 rounded-lg">{record.symptoms}</p>
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900 mb-2">Treatment</h4>
                    <p className="text-sm text-gray-700 bg-gray-50 p-3 rounded-lg">{record.treatment}</p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <h4 className="font-medium text-gray-900 mb-2 flex items-center">
                      <Pill className="w-4 h-4 mr-1" />
                      Prescriptions
                    </h4>
                    <div className="space-y-2">
                      {record.prescriptions.map((prescription) => (
                        <div key={prescription.id} className="bg-blue-50 p-3 rounded-lg">
                          <div className="flex items-center justify-between mb-1">
                            <span className="font-medium text-blue-900">{prescription.medication}</span>
                            <span className="text-sm text-blue-700">{prescription.dosage}</span>
                          </div>
                          <div className="text-sm text-blue-700">
                            <p>{prescription.frequency} for {prescription.duration}</p>
                            <p className="text-xs mt-1">{prescription.instructions}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Notes */}
              {record.notes && (
                <div className="mt-6 pt-4 border-t border-gray-200">
                  <h4 className="font-medium text-gray-900 mb-2">Doctor's Notes</h4>
                  <p className="text-sm text-gray-700">{record.notes}</p>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Add Medical Record Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-10 mx-auto p-5 border w-11/12 lg:w-3/4 xl:w-2/3 shadow-lg rounded-md bg-white">
            <div className="mt-3">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Add Medical Record</h3>
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Patient</label>
                    <select className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500">
                      <option value="">Select patient</option>
                      {patients.map((patient) => (
                        <option key={patient.id} value={patient.id}>
                          {patient.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Date</label>
                    <input
                      type="date"
                      className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700">Diagnosis</label>
                  <input
                    type="text"
                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Primary diagnosis"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700">Symptoms</label>
                  <textarea
                    rows={3}
                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Describe the patient's symptoms..."
                  ></textarea>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700">Treatment</label>
                  <textarea
                    rows={3}
                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Describe the treatment plan..."
                  ></textarea>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700">Prescriptions</label>
                  <div className="mt-2 space-y-3">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-3 p-3 border border-gray-200 rounded-lg">
                      <input
                        type="text"
                        placeholder="Medication name"
                        className="border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                      />
                      <input
                        type="text"
                        placeholder="Dosage"
                        className="border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                      />
                      <input
                        type="text"
                        placeholder="Frequency"
                        className="border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                      />
                      <input
                        type="text"
                        placeholder="Duration"
                        className="border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                      />
                      <div className="md:col-span-4">
                        <input
                          type="text"
                          placeholder="Special instructions"
                          className="w-full border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                        />
                      </div>
                    </div>
                    <button
                      type="button"
                      className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                    >
                      + Add Another Prescription
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700">Doctor's Notes</label>
                  <textarea
                    rows={4}
                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Additional notes and observations..."
                  ></textarea>
                </div>

                <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200">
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
                    Save Record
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
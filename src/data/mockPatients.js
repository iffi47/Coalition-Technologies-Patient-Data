import { portraits } from '@/assets/artwork'

const months = [
  ['May', 2026],
  ['April', 2026],
  ['March', 2026],
  ['February', 2026],
  ['January', 2026],
  ['December', 2025],
]

function createHistory(offset) {
  return months.map(([month, year], index) => ({
    month,
    year,
    blood_pressure: {
      systolic: { value: 128 + offset + index, levels: 'Higher than Average' },
      diastolic: { value: 78 + index, levels: 'Normal' },
    },
    heart_rate: {
      value: 72 + offset + index,
      levels: 'Lower than Average',
    },
    respiratory_rate: {
      value: 16 + (index % 2),
      levels: 'Normal',
    },
    temperature: {
      value: 97.8 + index * 0.1,
      levels: 'Normal',
    },
  }))
}

function createPatient({
  name,
  gender,
  age,
  dateOfBirth,
  phoneNumber,
  emergencyContact,
  insuranceType,
  offset,
  diagnosis,
  labResults,
}) {
  return {
    name,
    gender,
    age,
    profile_picture: portraits[name],
    date_of_birth: dateOfBirth,
    phone_number: phoneNumber,
    emergency_contact: emergencyContact,
    insurance_type: insuranceType,
    diagnosis_history: createHistory(offset),
    diagnostic_list: [
      {
        name: diagnosis,
        description: 'Ongoing condition monitored during routine visits.',
        status: 'Under Observation',
      },
      {
        name: 'Seasonal allergies',
        description: 'Symptoms managed with routine care.',
        status: 'Stable',
      },
    ],
    lab_results: labResults,
  }
}

export const mockPatients = [
  createPatient({
    name: 'Jessica Taylor',
    gender: 'Female',
    age: 28,
    dateOfBirth: '08/23/1998',
    phoneNumber: '(555) 010-1200',
    emergencyContact: '(555) 010-1201',
    insuranceType: 'Northstar Health',
    offset: 0,
    diagnosis: 'Hypertension',
    labResults: ['Blood Test', 'Urine Test', 'Lipid Panel'],
  }),
  createPatient({
    name: 'Emily Williams',
    gender: 'Female',
    age: 32,
    dateOfBirth: '02/14/1994',
    phoneNumber: '(555) 010-2200',
    emergencyContact: '(555) 010-2201',
    insuranceType: 'Evergreen Care',
    offset: 4,
    diagnosis: 'Asthma',
    labResults: ['Complete Blood Count', 'Allergy Panel'],
  }),
  createPatient({
    name: 'Ryan Johnson',
    gender: 'Male',
    age: 45,
    dateOfBirth: '11/06/1981',
    phoneNumber: '(555) 010-3200',
    emergencyContact: '(555) 010-3201',
    insuranceType: 'Harbor Medical',
    offset: 8,
    diagnosis: 'Type 2 diabetes',
    labResults: ['Blood Glucose', 'Metabolic Panel', 'A1C'],
  }),
  createPatient({
    name: 'Brandon Mitchell',
    gender: 'Male',
    age: 37,
    dateOfBirth: '04/18/1989',
    phoneNumber: '(555) 010-4200',
    emergencyContact: '(555) 010-4201',
    insuranceType: 'Summit Health',
    offset: 2,
    diagnosis: 'Migraine',
    labResults: ['Complete Blood Count', 'Metabolic Panel'],
  }),
]

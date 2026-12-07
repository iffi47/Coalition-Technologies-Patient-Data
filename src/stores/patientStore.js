import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import { mockPatients } from '@/data/mockPatients'
import {
  mapPatient,
  mapSeries,
  mapVitals,
  readingDate,
} from '@/utils/patientMappers'
export const usePatientStore = defineStore('patient', () => {
  const patients = ref(mockPatients)
  const status = ref('success')
  const error = ref('')
  const selectedPatientName = ref('Jessica Taylor')
  const selectedRecord = computed(
    () =>
      patients.value.find(
        (patient) => patient.name === selectedPatientName.value,
      ) ?? patients.value[0],
  )
  const selectedPatient = computed(() => mapPatient(selectedRecord.value))
  const diagnosisHistory = computed(() =>
    [...(selectedRecord.value?.diagnosis_history ?? [])].sort(
      (a, b) => readingDate(b) - readingDate(a),
    ),
  )
  const latestDiagnosis = computed(() => diagnosisHistory.value[0] ?? null)
  const chartSeries = computed(() => mapSeries(diagnosisHistory.value))
  const vitals = computed(() => mapVitals(latestDiagnosis.value))
  const diagnosticList = computed(
    () => selectedRecord.value?.diagnostic_list ?? [],
  )
  const labResults = computed(() => selectedRecord.value?.lab_results ?? [])
  const otherPatients = computed(() => patients.value.map(mapPatient))
  function selectPatient(name) {
    if (patients.value.some((patient) => patient.name === name)) {
      selectedPatientName.value = name
    }
  }
  function resetDemoPatients() {
    patients.value = mockPatients
    selectedPatientName.value = 'Jessica Taylor'
    status.value = 'success'
    error.value = ''
  }
  return {
    patients,
    status,
    error,
    selectedPatient,
    selectedPatientName,
    diagnosisHistory,
    latestDiagnosis,
    chartSeries,
    vitals,
    diagnosticList,
    labResults,
    otherPatients,
    selectPatient,
    resetDemoPatients,
  }
})

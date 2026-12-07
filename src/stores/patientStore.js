import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import { fetchPatients as requestPatients } from '@/services/patientService'
import {
  mapPatient,
  mapSeries,
  mapVitals,
  readingDate,
} from '@/utils/patientMappers'
export const usePatientStore = defineStore('patient', () => {
  const patients = ref([])
  const status = ref('idle')
  const error = ref('')
  const rawJessica = computed(() =>
    patients.value.find((p) => p.name === 'Jessica Taylor'),
  )
  const jessica = computed(() => mapPatient(rawJessica.value))
  const diagnosisHistory = computed(() =>
    [...(rawJessica.value?.diagnosis_history ?? [])].sort(
      (a, b) => readingDate(b) - readingDate(a),
    ),
  )
  const latestDiagnosis = computed(() => diagnosisHistory.value[0] ?? null)
  const chartSeries = computed(() => mapSeries(diagnosisHistory.value))
  const vitals = computed(() => mapVitals(latestDiagnosis.value))
  const diagnosticList = computed(() => rawJessica.value?.diagnostic_list ?? [])
  const labResults = computed(() => rawJessica.value?.lab_results ?? [])
  const otherPatients = computed(() => patients.value.map(mapPatient))
  async function fetchPatients() {
    if (status.value === 'loading') return
    status.value = 'loading'
    error.value = ''
    try {
      patients.value = await requestPatients()
      status.value = 'success'
    } catch (cause) {
      error.value =
        cause.name === 'TimeoutError'
          ? 'The request timed out. Please try again.'
          : cause.message
      status.value = 'error'
    }
  }
  return {
    patients,
    status,
    error,
    jessica,
    diagnosisHistory,
    latestDiagnosis,
    chartSeries,
    vitals,
    diagnosticList,
    labResults,
    otherPatients,
    fetchPatients,
  }
})

<script setup>
import { ref, computed, watch } from 'vue'
import { useRoute } from 'vue-router'
import { mapSeries } from '@/utils/patientMappers'
import BaseDialog from '@/components/base/BaseDialog.vue'
import PatientOverview from '@/components/navigation/PatientOverview.vue'
import WorkspaceSection from '@/components/navigation/WorkspaceSection.vue'
import { storeToRefs } from 'pinia'
import { usePatientStore } from '@/stores/patientStore'
import AppHeader from '@/components/layout/AppHeader.vue'
import AppSidebar from '@/components/layout/AppSidebar.vue'
import DiagnosisHistory from '@/components/diagnosis/DiagnosisHistory.vue'
import DiagnosticTable from '@/components/tables/DiagnosticTable.vue'
import ProfileCard from '@/components/profile/ProfileCard.vue'
import LabResultList from '@/components/labs/LabResultList.vue'
import BaseCard from '@/components/base/BaseCard.vue'
import BaseButton from '@/components/base/BaseButton.vue'

const store = usePatientStore()
const {
  status,
  error,
  selectedPatient,
  selectedPatientName,
  otherPatients,
  diagnosisHistory,
  vitals,
  diagnosticList,
  labResults,
} = storeToRefs(store)
const route = useRoute()
const sections = {
  overview: 'Overview',
  patients: 'Patients',
  schedule: 'Schedule',
  message: 'Message',
  transactions: 'Transactions',
}
const activeView = computed(() => sections[route.query.view] || 'Patients')
const unavailableDescription = computed(
  () =>
    ({
      Schedule:
        'Appointment data is unavailable from the connected patient API.',
      Message: 'Messaging data is unavailable from the connected patient API.',
      Transactions:
        'Billing and transaction data is unavailable from the connected patient API.',
    })[activeView.value] || '',
)
const months = ref(6)
const chartSeries = computed(() =>
  mapSeries(diagnosisHistory.value, months.value),
)
const showPatientList = ref(true)
const hoveredPatientName = ref(null)
const dialog = ref(null)
function onPatientHover(patient) {
  hoveredPatientName.value = patient?.name || null
}
function onPatientClick(patient) {
  store.selectPatient(patient.name)
}
function openDialog(kind, value = null) {
  dialog.value = { kind, value }
}
const dialogTitle = computed(
  () =>
    ({
      settings: 'Display settings',
      account: 'Account',
      profile: 'Patient information',
      summary: 'Patient summary',
      lab: 'Lab result details',
    })[dialog.value?.kind] || '',
)
function refreshPatients() {
  dialog.value = null
  store.resetDemoPatients()
}
watch(activeView, () => {
  dialog.value = null
})
</script>

<template>
  <div class="dashboard">
    <AppHeader
      :active-view="activeView"
      @settings="openDialog('settings')"
      @account="openDialog('account')"
    />
    <main>
      <h1 class="sr-only">{{ activeView }}</h1>
      <BaseCard
        v-if="status === 'idle' || status === 'loading'"
        class="dashboard__status"
        role="status"
      >
        <p>Loading patient information…</p>
      </BaseCard>
      <BaseCard
        v-else-if="status === 'error'"
        class="dashboard__status"
        role="alert"
      >
        <h2 class="text-heading font-extrabold">
          Unable to load patient information
        </h2>
        <p class="mt-4">{{ error }}</p>
        <BaseButton
          interactive
          class="mt-6 rounded-pill bg-primary px-6 py-3 font-bold"
          @click="store.resetDemoPatients()"
          >Reset demo data</BaseButton
        >
      </BaseCard>
      <BaseCard
        v-else-if="!selectedPatient"
        class="dashboard__status"
        role="status"
      >
        <h2 class="text-heading font-extrabold">Patient unavailable</h2>
        <p class="mt-4">No patient records are available.</p>
      </BaseCard>
      <div v-else-if="activeView === 'Overview'" class="mt-8">
        <PatientOverview
          :patient="selectedPatient"
          :vitals="vitals"
          :diagnoses="diagnosticList.length"
          :labs="labResults.length"
        />
      </div>
      <div v-else-if="activeView !== 'Patients'" class="mt-8">
        <WorkspaceSection
          :title="activeView"
          :description="unavailableDescription"
        />
      </div>
      <div
        v-else
        class="dashboard__grid"
        :class="{ 'dashboard__grid--focused': !showPatientList }"
      >
        <AppSidebar
          v-if="showPatientList"
          :patients="otherPatients"
          :selected-name="selectedPatientName"
          :hovered-name="hoveredPatientName"
          class="dashboard__patients"
          @inspect="openDialog('summary', $event)"
          @select="onPatientClick"
          @hover="onPatientHover"
        />
        <div class="dashboard__clinical flex min-w-0 flex-col gap-8">
          <DiagnosisHistory
            :chart-series="chartSeries"
            :vitals="vitals"
            :months="months"
            @range="months = $event"
          />
          <DiagnosticTable :items="diagnosticList" />
        </div>
        <div class="dashboard__profile flex min-w-0 flex-col gap-8">
          <ProfileCard
            :patient="selectedPatient"
            @details="openDialog('profile')"
          />
          <LabResultList
            :results="labResults"
            @open="openDialog('lab', $event)"
          />
        </div>
      </div>
    </main>
    <BaseDialog v-if="dialog" :title="dialogTitle" @close="dialog = null">
      <template v-if="dialog.kind === 'settings'">
        <label class="flex items-center gap-3"
          ><input v-model="showPatientList" type="checkbox" />Show the patient
          list on the dashboard</label
        >
        <p class="mt-4 text-muted">This preference applies for this visit.</p>
      </template>
      <template v-else-if="dialog.kind === 'account'">
        <p class="font-bold">Dr. Jose Simmons</p>
        <p class="mt-2 text-muted">General Practitioner</p>
        <BaseButton
          :disabled="status === 'loading'"
          class="mt-6 rounded-pill bg-primary px-6 py-3 font-bold"
          @click="refreshPatients"
          >Reset demo patients</BaseButton
        >
      </template>
      <template v-else-if="dialog.kind === 'profile'">
        <dl class="dashboard__details">
          <dt>Name</dt>
          <dd>{{ selectedPatient.name }}</dd>
          <dt>Age</dt>
          <dd>{{ selectedPatient.age }}</dd>
          <dt>Gender</dt>
          <dd>{{ selectedPatient.gender }}</dd>
          <dt>Date of birth</dt>
          <dd>{{ selectedPatient.dateOfBirth }}</dd>
          <dt>Phone</dt>
          <dd>
            <a :href="'tel:' + selectedPatient.phoneNumber">{{
              selectedPatient.phoneNumber
            }}</a>
          </dd>
          <dt>Emergency contact</dt>
          <dd>
            <a :href="'tel:' + selectedPatient.emergencyContact">{{
              selectedPatient.emergencyContact
            }}</a>
          </dd>
          <dt>Insurance</dt>
          <dd>{{ selectedPatient.insuranceType }}</dd>
          <dt>History entries</dt>
          <dd>{{ diagnosisHistory.length }}</dd>
        </dl>
      </template>
      <template v-else-if="dialog.kind === 'summary'">
        <p class="font-bold">{{ dialog.value.name }}</p>
        <p class="mt-2">{{ dialog.value.gender }}, {{ dialog.value.age }}</p>
        <p class="mt-4 text-muted">
          {{
            dialog.value.name === selectedPatient.name
              ? 'This patient’s full record is displayed in the dashboard.'
              : 'Select this patient in the sidebar to display their full record.'
          }}
        </p>
      </template>
      <template v-else-if="dialog.kind === 'lab'">
        <p class="font-bold">{{ dialog.value }}</p>
        <p class="mt-4 text-muted">
          This demo record lists the test, but no report file is included.
        </p>
      </template>
    </BaseDialog>
  </div>
</template>

<style lang="scss" scoped>
.dashboard {
  max-width: ds.rem(1920);
  margin-inline: auto;
  padding: ds.space(18);
  &__grid {
    display: grid;
    gap: ds.space(32);
    margin-top: ds.space(18);
  }
  &__patients {
    order: 3;
  }
  &__clinical {
    order: 2;
  }
  &__profile {
    order: 1;
  }
  &__details {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1.5fr);
    gap: ds.space(16);
    dd {
      font-weight: 700;
      overflow-wrap: anywhere;
    }
  }
  &__status {
    padding: ds.space(32);
    margin-top: ds.space(32);
  }
  @include ds.up(md) {
    &__grid {
      grid-template-columns: minmax(0, 1fr) minmax(0, 0.72fr);
    }
    &__clinical {
      order: 1;
    }
    &__profile {
      order: 2;
    }
    &__patients {
      grid-column: 1 / -1;
    }
  }
  @include ds.up(xl) {
    &__grid {
      grid-template-columns: minmax(0, 367fr) minmax(0, 766fr) minmax(0, 367fr);
    }
    &__grid--focused {
      grid-template-columns: minmax(0, 766fr) minmax(0, 367fr);
    }
    &__patients {
      order: 0;
      grid-column: auto;
      margin-top: ds.space(14);
    }
    &__clinical {
      margin-top: ds.space(14);
    }
  }
}
</style>

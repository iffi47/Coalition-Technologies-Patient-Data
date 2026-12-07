<script setup>
import { onMounted } from 'vue'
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
  jessica,
  otherPatients,
  chartSeries,
  vitals,
  diagnosticList,
  labResults,
} = storeToRefs(store)
onMounted(() => store.fetchPatients())
</script>

<template>
  <div class="dashboard">
    <AppHeader />
    <main>
      <h1 class="sr-only">Patient dashboard</h1>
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
          @click="store.fetchPatients()"
          >Try again</BaseButton
        >
      </BaseCard>
      <BaseCard v-else-if="!jessica" class="dashboard__status" role="status">
        <h2 class="text-heading font-extrabold">Patient unavailable</h2>
        <p class="mt-4">Jessica Taylor’s record could not be found.</p>
      </BaseCard>
      <div v-else class="dashboard__grid">
        <AppSidebar
          :patients="otherPatients"
          :selected-name="jessica.name"
          class="dashboard__patients"
        />
        <div class="dashboard__clinical flex min-w-0 flex-col gap-8">
          <DiagnosisHistory :chart-series="chartSeries" :vitals="vitals" />
          <DiagnosticTable :items="diagnosticList" />
        </div>
        <div class="dashboard__profile flex min-w-0 flex-col gap-8">
          <ProfileCard :patient="jessica" />
          <LabResultList :results="labResults" />
        </div>
      </div>
    </main>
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

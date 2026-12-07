<script setup>
import BaseCard from '@/components/base/BaseCard.vue'
import BaseAvatar from '@/components/base/BaseAvatar.vue'
import BaseButton from '@/components/base/BaseButton.vue'
import { portraits } from '@/assets/artwork'
import InfoRow from './InfoRow.vue'
defineProps({ patient: { type: Object, required: true } })
defineEmits(['details'])
</script>
<template>
  <BaseCard class="profile" aria-labelledby="profile-name">
    <BaseAvatar
      :src="portraits[patient.name] || patient.profilePicture"
      :alt="patient.name"
      loading="eager"
      class="profile__avatar"
    />
    <h2 id="profile-name" class="profile__name">{{ patient.name }}</h2>
    <dl class="profile__details">
      <InfoRow
        icon="calendar"
        label="Date Of Birth"
        :value="patient.dateOfBirth"
      />
      <InfoRow icon="female" label="Gender" :value="patient.gender" />
      <InfoRow
        icon="phone"
        label="Contact Info."
        :value="patient.phoneNumber"
      />
      <InfoRow
        icon="phone"
        label="Emergency Contacts"
        :value="patient.emergencyContact"
      />
      <InfoRow
        icon="insurance"
        label="Insurance Provider"
        :value="patient.insuranceType"
      />
    </dl>
    <BaseButton class="profile__button" @click="$emit('details')"
      >Show All Information</BaseButton
    >
  </BaseCard>
</template>
<style lang="scss" scoped>
.profile {
  padding: ds.space(32) ds.space(20);
  &__avatar {
    display: block;
    margin-inline: auto;
    width: ds.rem(200);
    height: ds.rem(200);
  }
  &__name {
    text-align: center;
    @include ds.type(heading);
    margin-top: ds.space(24);
  }
  &__details {
    display: grid;
    gap: ds.space(24);
    margin-top: ds.space(32);
  }
  &__button {
    display: block;
    margin: ds.space(40) auto 0;
    background: var(--ds-color-primary);
    padding: ds.space(11) ds.space(32);
    border-radius: var(--ds-radius-pill);
    font-weight: 700;
  }
}
</style>

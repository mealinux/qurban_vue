<template>
  <div class="donation-form">
    <h2>Bağış Formu</h2>

   <CustomTextField
      label="Bağışçı Adı"
      v-model="formStore.donorName"
      :value="formStore.donorName"
      required
      :rules="[v => !!v || 'Bu alan zorunludur']"
    />

    <div class="phone-number">
      <CustomSelect
      type="fullCountryCode"
      :items="countryCodes"
      label="Ülke Kodu"
      :value="formStore.fullCountryCode"
    />
      <CustomTextField
        label="Telefon Numarası"
        v-model="formStore.donorPhone"
        type="tel"
        :value="formStore.donorPhone"
        required
        :rules="[v => !!v || 'Bu alan zorunludur', v => /^\d+$/.test(v) || 'Sadece rakam giriniz']"
      />
    </div>

    <CustomSelect
      type="donationType"
      :items="donationTypesStore.names"
      label="Bağış Türü"
      :value="formStore.donationType"
    />

    <CustomSelect
      type="donationQuantity"
      :items="[1, 2, 3, 4, 5, 6, 7]"
      label="Miktar"
      :value="formStore.donationQuantity"
    />

    <v-btn
        class="mt-2"
        text="Bağış Yap"
        color="success"
        type="submit"
        @click="submit"
        :loading="globalStore.loading"
        block
      ></v-btn>
      
    <ExceptionCard />
    <ShowAlert />
  </div>
</template>

<script>
import CustomTextField from '@/components/CustomTextField/CustomTextField.vue';
import CustomSelect from '@/components/CustomSelect/CustomSelect.vue';
import ExceptionCard from '@/components/ExceptionCard/ExceptionCard.vue';
import ShowAlert from "@/components/ShowAlert/ShowAlert.vue";
import { useFormStore } from '@/stores/formStore';
import { useGlobalStore } from '@/stores/globalStore';
import { useDonationTypesStore } from '@/stores/donationTypesStore';
import { onMounted } from 'vue';

export default {
  name: 'FormView',
  components: { CustomTextField, CustomSelect, ExceptionCard, ShowAlert },
  setup() {
    const formStore = useFormStore();
    const globalStore = useGlobalStore();
    const donationTypesStore = useDonationTypesStore()

    onMounted(() => {
      formStore.initialize();
    });

    const submit = () => {
      formStore.sendDonation({
        name: formStore.donorName,
        phone: `${globalStore.getIntCode(formStore.fullCountryCode)}${formStore.donorPhone}`,
        quantity: formStore.donationQuantity,
        donation_type_id: donationTypesStore.getIdByName(formStore.donationType),
      });
    };

    return {
      countryCodes: globalStore.getCountryCodes,
      donationTypesStore,
      globalStore,
      formStore,
      submit,
    };
  },
};
</script>

<style scoped src="./style.css"></style>

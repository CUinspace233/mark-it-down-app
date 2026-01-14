<script setup lang="ts">
import { appLocales, type LocaleCode } from '~/types/locales';

const { locale, setLocale } = useI18n();
</script>

<template>
  <ClientOnly>
    <USelectMenu
      v-model="locale"
      icon="i-mdi-translate"
      :items="appLocales"
      value-key="code"
      label-key="name"
      :search-input="false"
      :ui="{ content: 'w-auto min-w-32' }"
      @update:model-value="setLocale($event as LocaleCode)"
    />
  </ClientOnly>
</template>

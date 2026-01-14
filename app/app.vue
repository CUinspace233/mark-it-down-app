<script setup lang="ts">
const { t, locale } = useI18n();
useHead({
  meta: [{ name: 'viewport', content: 'width=device-width, initial-scale=1' }],
  link: [{ rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
  htmlAttrs: {
    lang: locale.value
  }
});

const title = t('welcome');
const description = t('description');

useSeoMeta({
  title,
  description,
  keywords: t('keywords'),
  ogTitle: title,
  ogDescription: description,
  ogImage: 'https://ui.nuxt.com/assets/templates/nuxt/starter-light.png',
  twitterImage: 'https://ui.nuxt.com/assets/templates/nuxt/starter-light.png',
  twitterCard: 'summary_large_image'
});
</script>

<template>
  <UApp>
    <UHeader>
      <template #left>
        <NuxtLink to="/">
          <AppLogo class="w-auto h-6 shrink-0" />
        </NuxtLink>
      </template>

      <template #right>
        <LocaleSelector />

        <UColorModeButton />

        <UButton
          to="https://github.com/CUinspace233/mark-it-down-app"
          target="_blank"
          icon="i-simple-icons-github"
          aria-label="GitHub"
          color="neutral"
          variant="ghost"
        />
      </template>
    </UHeader>

    <UMain>
      <NuxtPage />
    </UMain>

    <USeparator />

    <UFooter>
      <template #left>
        <div class="flex flex-col gap-1">
          <p class="text-sm text-muted">
            Powered by
            <a class="underline" href="https://github.com/microsoft/markitdown" target="_blank">Microsoft MarkItDown</a>
          </p>
        </div>
      </template>

      <template #right>
        <p class="text-sm text-muted">
          Built by <a href="https://github.com/CUinspace233" target="_blank">CUinspace233</a> • ©
          {{ new Date().getFullYear() }}
        </p>
        <UButton
          to="https://github.com/CUinspace233/mark-it-down-app"
          target="_blank"
          icon="i-simple-icons-github"
          aria-label="GitHub"
          color="neutral"
          variant="ghost"
        />
      </template>
    </UFooter>
  </UApp>
</template>

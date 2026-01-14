// https://nuxt.com/docs/api/configuration/nuxt-config
import { appLocales } from './app/types/locales';

export default defineNuxtConfig({
  modules: ['@nuxt/eslint', '@nuxt/ui', '@nuxtjs/i18n'],

  devtools: {
    enabled: true
  },

  css: ['~/assets/css/main.css'],

  routeRules: {
    '/': { prerender: true }
  },

  compatibilityDate: '2025-01-15',

  eslint: {
    config: {
      stylistic: {
        commaDangle: 'never',
        braceStyle: '1tbs'
      }
    }
  },

  i18n: {
    // auto detect browser language
    detectBrowserLanguage: {
      useCookie: true,
      cookieKey: 'i18n_redirected',
      redirectOn: 'root',
      alwaysRedirect: true,
      fallbackLocale: 'en'
    },

    vueI18n: 'i18n.config.ts',
    langDir: 'locales', // configure language file path
    locales: appLocales,
    defaultLocale: 'zh-CN',
    strategy: 'no_prefix'
  }
});

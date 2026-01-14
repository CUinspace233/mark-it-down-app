export default defineI18nConfig(() => ({
  // must set to false to use Composition API (useI18n) in Vue 3
  legacy: false,

  // this locale is the fallback value
  locale: 'zh-CN',

  // even if you use JSON, you can still keep it here, for handling some global common special formats
  fallbackLocale: 'en',

  // if you need to handle complex date, number formatting, you can define it here
  datetimeFormats: {
    en: {
      short: { year: 'numeric', month: 'short', day: 'numeric' }
    },
    'zh-CN': {
      short: { year: 'numeric', month: 'long', day: 'numeric' }
    }
  }
}));

import { zh_cn, en } from '@nuxt/ui/locale';
import type { LocaleObject } from '@nuxtjs/i18n';

const locales = [
  { code: 'zh-CN', language: 'zh-CN', file: 'zh.json', name: '简体中文' },
  { code: 'en', language: 'en-US', file: 'en.json', name: 'English' }
] as const;

export type LocaleCode = (typeof locales)[number]['code'];
export const appLocales: LocaleObject[] = [...locales];

export const uiLocales = [zh_cn, en];

import Alpine from 'alpinejs';
import '@fontsource/inter/latin-400.css';
import '@fontsource/inter/latin-700.css';
import '../styles/tokens.css';
import './course-reader.css';
import { createEducationAccount } from '../features/account-access.js';
import { getEducationClient } from '../services/education-auth.js';
import { createI18n } from '../i18n/index.js';
import { getLearningStorage } from '../features/learning-progress.js';

const language = createI18n(document, getLearningStorage(), { allowIndonesian: true });
const requested = new URLSearchParams(location.search).get('lang');
if (requested) language.setLocale(requested);
Alpine.store('i18n', language);
Alpine.magic('t', () => text => Alpine.store('i18n').t(text));
Alpine.data('educationAccount', () => createEducationAccount({
  client: getEducationClient(), search: location.search, go: path => location.replace(path),
}));
Alpine.start();
document.documentElement.classList.add('js-ready');
requestAnimationFrame(() => document.dispatchEvent(new Event('tracko2:ready')));

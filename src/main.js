import '@fontsource/inter/latin-400.css';
import '@fontsource/inter/latin-500.css';
import '@fontsource/inter/latin-600.css';
import '@fontsource/inter/latin-700.css';
import './styles/main.css';
import './styles/welcome.css';
import './styles/hero-app-preview.css';
import './styles/journey.css';
import './styles/content-additions.css';
import './styles/education.css';
import './styles/calculator-refresh.css';
import './styles/calculator-trial.css';
import './styles/formula.css';
import './styles/page-motion.css';
import './styles/footer.css';
import './styles/no-separators.css';
import './styles/account.css';
import './styles/ui-polish.css';
import './styles/editorial-polish.css';
import './styles/energy-v2.css';
import Alpine from 'alpinejs';
import calculator from './features/calculator.js';
import teamProfiles from './features/team.js';
import formulaExplorer from './features/formula.js';
import education from './features/education.js';
import educationEntry from './features/education-entry.js';
import { createEnergyExperiment } from './features/energy-experiment.js';
import { createEnvironmentExperiment } from './features/environment-experiment.js';
import { createRequestSequence } from './features/request-sequence.js';
import { createToolDecision } from './features/tool-decision.js';
import learningChoice from './features/learning-choice.js';
import promptJourney from './features/journey.js';
import library from './features/library.js';
import game from './features/game.js';
import footprintSimulation from './features/footprint-simulation.js';
import { createI18n } from './i18n/index.js';
import { initPageMotion } from './features/page-motion.js';
import { accountStore } from './services/account.js';
import { loginForm, activityDashboard } from './features/account.js';
import energyCalculator from './features/energy-calculator.js';

let languageStorage;
try { languageStorage = window.localStorage; } catch { /* Storage may be disabled by the browser. */ }
const siteLanguage = createI18n(document, languageStorage, {
  allowIndonesian: true,
});
const requestedLanguage = new URLSearchParams(location.search).get('lang');
if (['id', 'en', 'zh-CN'].includes(requestedLanguage)) siteLanguage.setLocale(requestedLanguage);
Alpine.store('i18n', siteLanguage);
Alpine.store('account', accountStore());
Alpine.magic('t', () => (text, values) => Alpine.store('i18n').t(text, values));

Alpine.data('calculator', calculator);
Alpine.data('teamProfiles', teamProfiles);
Alpine.data('formulaExplorer', formulaExplorer);
Alpine.data('education', education);
Alpine.data('educationEntry', educationEntry);
Alpine.data('energyExperiment', createEnergyExperiment);
Alpine.data('environmentExperiment', createEnvironmentExperiment);
Alpine.data('requestSequence', createRequestSequence);
Alpine.data('toolDecision', createToolDecision);
Alpine.data('learningChoice', learningChoice);
Alpine.data('promptJourney', promptJourney);
Alpine.data('library', library);
Alpine.data('learningGame', game);
Alpine.data('footprintSimulation', footprintSimulation);
Alpine.data('loginForm', loginForm);
Alpine.data('activityDashboard', activityDashboard);
Alpine.data('energyCalculator', energyCalculator);
document.documentElement.classList.add('js-ready');
Alpine.start();
// Alpine has applied bindings and the imported CSS is available before reveal.
Alpine.nextTick(() => requestAnimationFrame(() => {
  document.dispatchEvent(new Event('tracko2:ready'));
}));
initPageMotion();

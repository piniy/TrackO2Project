import { inferenceTasks, luccioniSource } from '../content/education-data.js';
import { compareEnergy } from './game-math.js';
import { formatLocaleNumber } from '../i18n/index.js';

const energyPerInferenceWh = Object.fromEntries(inferenceTasks.map(task => [task.id, task.energy]));
const summaryCount = 1000;
const initialImages = 1000;

export function createEnergyExperiment() {
  return {
    source: luccioniSource,
    prediction: '',
    imageCount: initialImages,
    explanation: '',
    get validCount() {
      const count = Number(this.imageCount);
      return Number.isInteger(count) && count >= 1 && count <= initialImages;
    },
    get comparison() {
      if (!this.prediction || !this.validCount) return null;
      const summaryWh = summaryCount * energyPerInferenceWh.summary;
      const imageWh = Number((this.imageCount * energyPerInferenceWh.image).toFixed(3));
      const { winnerId, differenceWh } = compareEnergy(summaryWh, imageWh);
      return {
        summaryWh,
        imageWh,
        differenceWh: Number(differenceWh.toFixed(3)),
        larger: { left: 'summary', right: 'image', equal: 'equal' }[winnerId],
      };
    },
    predict(choice) {
      if (!['summary', 'image'].includes(choice)) return;
      this.prediction = choice;
      this.changeCount(initialImages);
    },
    changeCount(count) {
      this.imageCount = count;
      this.explanation = '';
    },
    explain(reason) {
      if (!this.comparison || Number(this.imageCount) === initialImages) return;
      this.explanation = reason === 'count' ? 'correct' : 'retry';
    },
    formatWh(value) {
      return formatLocaleNumber(value, 3, this.$store.i18n.locale) + ' Wh';
    },
  };
}

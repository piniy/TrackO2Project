import { calculateEnvironmentalImpact } from '../science/carbsculator.js';
import { formatLocaleNumber } from '../i18n/index.js';

export function createEnvironmentExperiment() {
  return {
    carbonFactor: '300',
    electricityWater: '0.25',
    get impact() {
      try {
        return calculateEnvironmentalImpact(1000, {
          pue: 1.2,
          ci: this.carbonFactor,
          onsite: 0.5,
          offsite: this.electricityWater,
        });
      } catch {
        return null;
      }
    },
    display(value, unit) {
      if (value == null) return this.$store.i18n.t('Belum tersedia');
      return formatLocaleNumber(value, 2, this.$store.i18n.locale) + ' ' + unit;
    },
  };
}

import KawaiiColdBrew from './KawaiiColdBrew';
import KawaiiMocha from './KawaiiMocha';
import KawaiiMatcha from './KawaiiMatcha';
import { CoffeeId } from '@/types';

// Map of coffee IDs to their PNG illustration paths
export const illustrationImages: Partial<Record<CoffeeId, string>> = {
  cappuccino: '/illustrations/cappuccino.png',
  latte: '/illustrations/latte.png',
  espresso: '/illustrations/espresso.png',
  americano: '/illustrations/americano.png',
  chai: '/illustrations/chai.png',
  mocha: '/illustrations/mocha.png',
  matcha: '/illustrations/matcha.png',
  coldBrew: '/illustrations/coldbrew.png',
};

// Fallback SVG illustrations if PNGs are missing
export const illustrationComponents: Partial<Record<CoffeeId, React.ComponentType<{ size?: number }>>> = {
  coldBrew: KawaiiColdBrew,
  mocha: KawaiiMocha,
  matcha: KawaiiMatcha,
};

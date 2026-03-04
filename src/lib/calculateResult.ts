import { CoffeeId } from '@/types';
import { questions } from '@/data/questions';

const coffeeIds: CoffeeId[] = [
  'americano',
  'cappuccino',
  'chai',
  'coldBrew',
  'espresso',
  'latte',
  'matcha',
  'mocha',
];

export function calculateResult(answers: Record<number, string>): CoffeeId {
  const scores: Record<CoffeeId, number> = {
    espresso: 0,
    americano: 0,
    cappuccino: 0,
    latte: 0,
    coldBrew: 0,
    mocha: 0,
    matcha: 0,
    chai: 0,
  };

  for (let i = 0; i < questions.length; i++) {
    const answerId = answers[i];
    if (!answerId) continue;

    const question = questions[i];
    const option = question.options.find((o) => o.id === answerId);
    if (!option) continue;

    for (const [coffeeId, points] of Object.entries(option.points)) {
      scores[coffeeId as CoffeeId] += points;
    }
  }

  // Find max score, tie-break by alphabetical order
  let maxScore = -1;
  let winner: CoffeeId = 'espresso';

  for (const id of coffeeIds) {
    if (scores[id] > maxScore) {
      maxScore = scores[id];
      winner = id;
    }
  }

  return winner;
}

'use strict';

import { createTitleFrieze } from '/src/ui/screens/title/frieze.ts';
import { sceneDuration, sceneSpecs } from '/src/ui/screens/title/frieze-scenes.ts';

const stage = document.querySelector('.frieze-stage');
const query = new URLSearchParams(location.search);
const phases = sceneSpecs.map(scene => scene.id);
const initialScene = phases.indexOf(query.get('scene'));
const frieze = createTitleFrieze(stage, {
  paused: initialScene >= 0,
  startAt: initialScene >= 0 ? initialScene * sceneDuration : undefined,
});

const buttons = [...document.querySelectorAll('.menu button:enabled')];
let selected = buttons[0];
function select(button) {
  selected.classList.remove('selected');
  selected = button;
  selected.classList.add('selected');
}
select(selected);
for (const button of buttons) {
  button.addEventListener('focus', () => select(button));
  button.addEventListener('click', () => select(button));
}

document.addEventListener('keydown', (event) => {
  const index = buttons.indexOf(selected);
  const destinations = {
    ArrowUp: buttons[(index + buttons.length - 1) % buttons.length],
    ArrowDown: buttons[(index + 1) % buttons.length],
    Home: buttons[0],
    End: buttons.at(-1),
  };
  const destination = destinations[event.key];
  if (destination instanceof HTMLButtonElement) {
    event.preventDefault();
    destination.focus();
  }
});

// Hold the same frames used by autoplay for visual review through play.py.
if (query.has('test')) {
  let held = false;
  window.__game = {
    get ready() { return Boolean(stage.dataset.friezeReadyAt); },
    screens: () => frieze.scenes,
    state: () => ({
      screen: frieze.current,
      elapsed: frieze.elapsed,
      busy: !stage.dataset.friezeReadyAt,
    }),
    busy: () => !stage.dataset.friezeReadyAt,
    freeze(on) { frieze.freeze(held || on); },
    async goto(id, params = {}) {
      const index = frieze.scenes.indexOf(id);
      if (index < 0) throw new RangeError(`Unknown scene ${id}`);
      await frieze.ready;
      held = true;
      frieze.freeze(true);
      frieze.seek(index * frieze.sceneDuration + Number(params.ms ?? 0));
      return true;
    },
  };
}

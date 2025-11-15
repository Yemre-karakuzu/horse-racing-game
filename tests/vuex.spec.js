import Vuex from 'vuex';
import { createLocalVue } from '@vue/test-utils';
import programModule from '@/store/modules/program';
import horseModule from '@/store/modules/horse.js'
const localVue = createLocalVue();
localVue.use(Vuex);

describe('Vuex Fonksiyonları', () => {
  let store;

  beforeEach(() => {
    store = new Vuex.Store({
      modules: {
        program: {
          namespaced: true,
          ...programModule
        },
        horse: {
          namespaced: true,
          ...horseModule
        }
      }
    });

    store.commit('horse/GENERATE_HORSES')
  });

  test('6 round üretilmeli', async () => {
    await store.dispatch('program/GENERATE_PROGRAM');
    const program = store.state.program.program;
    const rounds = program.rounds;
    expect(program).toBeTruthy();
    expect(Array.isArray(rounds)).toBe(true);
    expect(rounds.length).toBe(6);

  });

  test('Her round 10 at içermeli', async () => {
    await store.dispatch('program/GENERATE_PROGRAM');

    const program = store.state.program.program;
    const rounds = program.rounds;

    rounds.forEach(round => {
      let horses =round.horses
      expect(Array.isArray(horses)).toBe(true);
      expect(horses.length).toBe(10);
    });
  });

  test('Her round distance değerleri 1200den başlayip her round da 200 artmali', async () => {
    await store.dispatch('program/GENERATE_PROGRAM');
  
    const program = store.state.program.program;
    const rounds = program.rounds;
  
    rounds.forEach((round, idx) => {
      const expected = 1200 + idx * 200;  
      expect(round.distance).toBe(expected);
    });
  });

  test('Ayni round içinde ayni at tekrar etmemeli', async () => {
    await store.dispatch("program/GENERATE_PROGRAM");
  
    const rounds = store.state.program.program.rounds;
  
    rounds.forEach(round => {
      const horseIds = round.horses.map(h => h.id);
      const uniqueIds = new Set(horseIds);
  
      expect(uniqueIds.size).toBe(horseIds.length);
    });
  });
});
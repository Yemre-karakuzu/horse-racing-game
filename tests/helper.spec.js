import {
  generateRandomHorses,
  selectRandomHorses,
  calculateDuration,
} from '../src/utils/helpers.js';

describe('Utils/Helpers Fonksiyonları', () => {
  test('20 adet atin dogru oluşturulmali.Her atin Ozellikleri uniq olmali. ', () => {
    const horses = generateRandomHorses();

    expect(horses).toHaveLength(20);

    horses.forEach((horse) => {
      expect(horse).toHaveProperty('id');
      expect(horse).toHaveProperty('name');
      expect(horse).toHaveProperty('color');
      expect(horse).toHaveProperty('condition');
    });

    const colors = horses.map(horse => horse.color)
    const uniqColors = new Set(colors)
    expect(uniqColors.size).toBe(colors.length)

    horses.forEach(horse => {
      expect(Number.isInteger(horse.condition)).toBe(true);
      expect(horse.condition).toBeGreaterThanOrEqual(1);
      expect(horse.condition).toBeLessThanOrEqual(100);
    });

  });

  test('Oluşturulan Mock At listesinden rastgele 10 at seçilmeli', () => {

    const min = 1
    const max = 255

    const r = Math.floor(Math.random() * (max - min) + min)
    const g = Math.floor(Math.random() * (max - min) + min)
    const b = Math.floor(Math.random() * (max - min) + min)

    const mockColor = `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`
    const mockHorses = Array.from({ length: 20 }, (_, i) => ({
      id: i + 1,
      name: `Horse ${i + 1}`,
      condition: Math.floor(Math.random() * 100) + 1,
      position: i + 1,
      color: mockColor
    }));

    const selectedHorses = selectRandomHorses(mockHorses);

    expect(selectedHorses).toHaveLength(10);

    selectedHorses.forEach((horse) => {
      const expectedHorse = mockHorses.find(
        (mockHorse) => mockHorse.id === horse.id
      );

      expect(expectedHorse).toEqual(
        expect.objectContaining({
          id: horse.id,
          name: horse.name,
          condition: horse.condition,
          color: horse.color
        })
      );
    });
  });

  test('Verilen mesafe, hiz ve container genişliğine göre doğru süreyi hesaplanmali', () => {
    const distance = 1600;
    const containerWidth = 1000;
    const speed = 50;

    const duration = calculateDuration(distance, containerWidth, speed);

    const expectedDuration = Math.round((distance / speed) * (containerWidth / 1000));
    expect(duration).toBe(expectedDuration);

  });
});

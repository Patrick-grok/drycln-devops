const { calcReadyHours, validate } = require('../../src/rules');

describe('calcReadyHours — срок готовности, ч', () => {
  test('обычный → 96', () => {
    expect(calcReadyHours('standard')).toBe(96);
  });

  test('быстрый → 48', () => {
    expect(calcReadyHours('fast')).toBe(48);
  });

  test('экспресс → 12', () => {
    expect(calcReadyHours('express')).toBe(12);
  });

  test('неизвестное значение — ошибка', () => {
    expect(() => calcReadyHours('abc')).toThrow();
  });
});

describe('validate — проверка данных', () => {
  test('правильная запись — ошибок нет', () => {
    const body = { client: 'Гасанова Аминат', item: 'Пальто шерстяное', items: 1, mode: 'standard' };
    expect(validate(body)).toEqual([]);
  });

  test('пустая запись — 4 ошибки', () => {
    expect(validate({})).toHaveLength(4);
  });
});

// Бизнес-правило: режим → срок готовности, ч
const LEVELS = {
  standard: 96, // обычный
  fast:     48, // быстрый
  express:  12, // экспресс
};

function calcReadyHours(level) {
  if (!Object.hasOwn(LEVELS, level)) {
    throw new Error(`неизвестное значение mode: ${level}`);
  }
  return LEVELS[level];
}

function validate(body) {
  const errors = [];
  if (typeof body.client !== 'string' || body.client.trim().length < 2) {
    errors.push('client: клиент, не меньше 2 символов');
  }
  if (typeof body.item !== 'string' || body.item.trim().length < 2) {
    errors.push('item: вещь, не меньше 2 символов');
  }
  if (!Number.isInteger(body.items) || body.items <= 0) {
    errors.push('items: целое число больше 0');
  }
  if (!Object.hasOwn(LEVELS, body.mode)) {
    errors.push(`mode: одно из ${Object.keys(LEVELS).join(', ')}`);
  }
  return errors;
}

module.exports = { LEVELS, calcReadyHours, validate };

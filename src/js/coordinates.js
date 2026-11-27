export default function parseCoordinates(input) {
  if (typeof input !== 'string') {
    throw new Error('Неверный формат координат');
  }

  const trimmed = input.trim();
  const regex = /^\[?\s*(-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)\s*\]?$/;
  const match = trimmed.match(regex);

  if (!match) {
    throw new Error('Неверный формат координат');
  }

  const startsWithBracket = trimmed.startsWith('[');
  const endsWithBracket = trimmed.endsWith(']');
  if (startsWithBracket !== endsWithBracket) {
    throw new Error('Неверный формат координат');
  }

  const latitude = parseFloat(match[1]);
  const longitude = parseFloat(match[2]);

  if (Number.isNaN(latitude) || latitude < -90 || latitude > 90) {
    throw new Error('Широта должна быть в диапазоне от -90 до 90');
  }

  if (Number.isNaN(longitude) || longitude < -180 || longitude > 180) {
    throw new Error('Долгота должна быть в диапазоне от -180 до 180');
  }

  return { latitude, longitude };
}

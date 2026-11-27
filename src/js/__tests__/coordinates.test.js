import parseCoordinates from '../coordinates';

describe('parseCoordinates', () => {
  test('парсит координаты с пробелом после запятой', () => {
    expect(parseCoordinates('51.50851, -0.12572')).toEqual({
      latitude: 51.50851,
      longitude: -0.12572,
    });
  });

  test('парсит координаты без пробела после запятой', () => {
    expect(parseCoordinates('51.50851,-0.12572')).toEqual({
      latitude: 51.50851,
      longitude: -0.12572,
    });
  });

  test('парсит координаты в квадратных скобках', () => {
    expect(parseCoordinates('[51.50851, -0.12572]')).toEqual({
      latitude: 51.50851,
      longitude: -0.12572,
    });
  });

  test('выбрасывает ошибку при непарных скобках', () => {
    expect(() => parseCoordinates('[51.50851, -0.12572')).toThrow();
    expect(() => parseCoordinates('51.50851, -0.12572]')).toThrow();
  });

  test('выбрасывает ошибку при некорректной строке', () => {
    expect(() => parseCoordinates('не координаты')).toThrow();
    expect(() => parseCoordinates('51.50851')).toThrow();
    expect(() => parseCoordinates('')).toThrow();
  });

  test('выбрасывает ошибку при выходе за пределы допустимых значений', () => {
    expect(() => parseCoordinates('95.0, 10.0')).toThrow();
    expect(() => parseCoordinates('50.0, 190.0')).toThrow();
  });
});

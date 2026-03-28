const sorting = require("../../app");

describe("Books names test suit", () => {
  test("Books names should be sorted in ascending order", () => {
    const input = [
      'Гарри Поттер',
      'Властелин Колец',
      'Волшебник изумрудного города',
    ];

    const expected = [
      'Властелин Колец',
      'Волшебник изумрудного города',
      'Гарри Поттер',
    ];

    const output = sorting.sortByName(input);

    expect(output).toEqual(expected);
  });

  test('Equal book names should not change order', () => {
    const input = [
      'Гарри Поттер',
      'Властелин Колец',
      'Гарри Поттер',
      'ВЛАСТЕЛИН КОЛЕЦ',
    ];

    const expected = [
      'Властелин Колец',
      'ВЛАСТЕЛИН КОЛЕЦ',
      'Гарри Поттер',
      'Гарри Поттер'
    ];

    const output = sorting.sortByName(input);
    
    expect(output).toEqual(expected);
  });
});

import { fakerRU as faker } from '@faker-js/faker';

const maxLength = 10;
const fakeListLength = faker.number.int({ max: maxLength });

const createFakeList = function (length) {
  let list = [];
  if (length == 0) {
    return list;
  }
  for (let i = 0; i < length; i++) {
    const firstWord = faker.word.verb();
    const firstCapitalizedtWord = `${firstWord.slice(0, 1).toUpperCase()}${firstWord.slice(1).toLowerCase()}`
    const fakeToDoItem = `${firstCapitalizedtWord} ${faker.word.noun()}`;
    list.push(fakeToDoItem);
  }
  return list;
};

const fakeListMap = createFakeList(fakeListLength).map(function (item) {
  return { text: item, key: faker.string.uuid() };
});

const generate_uuid = () =>
  'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
    const r = (Math.random() * 16) | 0,
      v = c == 'x' ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });

export { maxLength, fakeListMap, generate_uuid };

// Данные для демонстрации двух состояний карточки из макета Figma.
const text = 'Сегодня было замечательное предложение пойти поужинать этим вечером. Главное, чтобы погода была преимущественно теплой.';
export const seedPosts = [
  { id: 'p1', text, createdAt: '2026-01-12T09:00:00.000Z', updatedAt: null },
  { id: 'p2', text, createdAt: '2026-01-12T08:00:00.000Z', updatedAt: null },
];

const first = 'Первый комментарий о выше сказанном посте ...';
const second = 'Второй комментарий о выше сказанном посте ...';
export const seedComments = seedPosts.flatMap(({ id }) => [
  { id: id + '-c1', postId: id, text: first, createdAt: '2026-01-12T09:10:00.000Z' },
  { id: id + '-c2', postId: id, text: second, createdAt: '2026-01-12T09:20:00.000Z' },
]);

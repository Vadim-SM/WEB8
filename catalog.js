import { createCard } from './card.js';

export function createEmptyState(message) {
  const element = document.createElement('li');
  element.className = 'catalog__empty';
  element.textContent = message;
  return element;
}

export function renderCatalog(items, container, template) {
  if (items.length === 0) {
    container.replaceChildren(createEmptyState('Поки що немає жодної вправи.'));
    return 0;
  }
  const elements = items.map((item) => {
    const element = document.createElement('li');
    element.append(createCard(item, template));
    return element;
  });
  container.replaceChildren(...elements);
  return items.length;
}

import { items } from './data.js';
import { requireElement } from './dom.js';
import { renderCatalog } from './catalog.js';
import { createCatalogHandler } from './actions.js';

const list = requireElement('#catalog-list');
const template = requireElement('#card-template');
const counter = requireElement('#favorites-count');

renderCatalog(items, list, template);
list.addEventListener('click', createCatalogHandler(counter));

import { GAMES } from './data.js';
import { lookupItem } from './collection.js';
import { requireElement } from './dom.js';
import { renderDetails } from './details.js';
const container = requireElement('[data-details-container]', HTMLElement);
const id = new URLSearchParams(window.location.search).get('id');
renderDetails(lookupItem(GAMES, id), container);
//# sourceMappingURL=details-page.js.map
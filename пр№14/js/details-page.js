import { readDataSource, REQUEST_TIMEOUT_MS } from './config.js';
import { createService } from './create-service.js';
import { withTimeout } from './latest-request.js';
import { retry } from './retry.js';
import { loadDetails } from './details-loader.js';
import { describeError } from './load-state.js';
import { requireElement } from './dom.js';
import { renderDetailsState } from './details-view.js';
const container = requireElement('[data-details-container]', HTMLElement);
const template = requireElement('#game-card-template', HTMLTemplateElement);
const id = new URLSearchParams(window.location.search).get('id') ?? '';
const service = createService(readDataSource(new URL(window.location.href)));
async function initDetails() {
    const view = { container, template, onRetry: () => { void initDetails(); } };
    renderDetailsState(view, { status: 'loading' });
    const controller = new AbortController();
    try {
        const data = await retry(() => loadDetails(service, id, withTimeout(controller.signal, REQUEST_TIMEOUT_MS)), { attempts: 3, baseDelayMs: 500, signal: controller.signal });
        renderDetailsState(view, { status: 'success', data });
    }
    catch (error) {
        const info = describeError(error);
        renderDetailsState(view, { status: 'error', message: info.message, canRetry: info.canRetry });
        console.error(error);
    }
}
void initDetails();
//# sourceMappingURL=details-page.js.map
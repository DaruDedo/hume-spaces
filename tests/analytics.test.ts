import test from 'node:test';
import assert from 'node:assert/strict';
import { createPageTracker } from '../lib/analytics';

test('GA4 sends one config on first load and explicit views only for new public paths', () => {
  const commands: unknown[][] = [];
  const track = createPageTracker((...args) => commands.push(args), 'G-TEST');
  const origin = 'https://www.humespaces.in';
  for (const path of ['/admin', '/?source=test', '/', '/#anchor', '/about?name=private', '/about', '/orders/123', '/checkout', '/about']) {
    track(new URL(path, origin));
  }
  assert.deepEqual(commands, [
    ['config', 'G-TEST', { page_location: origin + '/', allow_google_signals: false }],
    ['event', 'page_view', { page_location: origin + '/about' }],
    ['event', 'page_view', { page_location: origin + '/about' }],
  ]);
});

export type GoogleTag = (...args: unknown[]) => void;

export function publicPage(path: string) {
  return !/^\/(checkout|orders|admin)(\/|$)/.test(path);
}

export function createPageTracker(tag: GoogleTag, id: string) {
  let previous = '';
  let configured = false;

  return (url: URL) => {
    if (!publicPage(url.pathname)) {
      previous = '';
      return;
    }
    if (previous === url.pathname) return;
    previous = url.pathname;
    const page_location = url.origin + url.pathname;

    // The initial config already sends a view. Only send explicit views on navigation.
    if (!configured) {
      configured = true;
      tag('config', id, { page_location, allow_google_signals: false });
    } else {
      tag('event', 'page_view', { page_location });
    }
  };
}

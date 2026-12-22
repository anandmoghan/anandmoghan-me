// Browsers that are not real visitors: automated ones (our own tests, headless crawlers) and local development.
// They get no guest account and no visit log, so testing the site leaves no traces.

export interface Environment {
  /** navigator.webdriver */
  webdriver?: boolean;
  /** navigator.userAgent */
  userAgent?: string;
  /** location.hostname */
  hostname?: string;
}

const LOCAL_HOSTS = new Set(['localhost', '127.0.0.1', '[::1]', '::1']);

export function isAutomatedBrowser({ webdriver, userAgent }: Environment): boolean {
  return webdriver === true || /HeadlessChrome/i.test(userAgent ?? '');
}

export function isLocalHost({ hostname }: Environment): boolean {
  const host = (hostname ?? '').toLowerCase();
  return LOCAL_HOSTS.has(host) || host.endsWith('.localhost');
}

/** True when this browser should not be tracked or given a guest account. */
export function isUntracked(env: Environment): boolean {
  return isAutomatedBrowser(env) || isLocalHost(env);
}

/** A visit is logged only for real visitors who are not the site admin. */
export const shouldLogVisit = (env: Environment, isAdmin: boolean): boolean => !isUntracked(env) && !isAdmin;

/** The current browser's environment; empty on the server. */
export function browserEnvironment(): Environment {
  if (typeof window === 'undefined') return {};
  return { webdriver: navigator.webdriver, userAgent: navigator.userAgent, hostname: window.location.hostname };
}

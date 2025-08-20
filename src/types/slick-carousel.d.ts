import "jquery";

declare global {
  interface JQuery {
    slick(options?: Record<string, unknown>): JQuery;
    slick(method: string, ...args: unknown[]): JQuery;
  }
}

export {};

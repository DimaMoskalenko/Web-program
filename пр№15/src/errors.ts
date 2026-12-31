export class NetworkError extends Error {
  constructor(options?: ErrorOptions) {
    super('Помилка мережі під час запиту до API', options);
    this.name = 'NetworkError';
  }
}

export class TimeoutError extends Error {
  constructor(options?: ErrorOptions) {
    super('Перевищено час очікування відповіді сервера', options);
    this.name = 'TimeoutError';
  }
}

export class HttpError extends Error {
  readonly status: number;
  constructor(status: number, path: string) {
    super(`HTTP ${status} для ${path}`);
    this.name = 'HttpError';
    this.status = status;
  }
}

export class NotFoundError extends Error {
  readonly id: string;
  constructor(id: string) {
    super(`Позицію "${id}" не знайдено`);
    this.name = 'NotFoundError';
    this.id = id;
  }
}

export class ParseError extends Error {
  constructor(options?: ErrorOptions) {
    super('Некоректний формат відповіді сервера', options);
    this.name = 'ParseError';
  }
}

export function isAbortError(error: unknown): boolean {
  return error instanceof DOMException && error.name === 'AbortError';
}

export function isTimeoutError(error: unknown): boolean {
  return (
    error instanceof TimeoutError ||
    (error instanceof DOMException && error.name === 'TimeoutError')
  );
}

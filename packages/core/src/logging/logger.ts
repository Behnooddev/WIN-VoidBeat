// Copyright © 2026 Behnood Shafiei
// All rights reserved.

export type LogLevel = 'debug' | 'info' | 'warn' | 'error';

export interface LogEntry {
  level: LogLevel;
  scope: string;
  message: string;
  timestamp: string;
  data?: Record<string, unknown> | undefined;
}

export type LogSink = (entry: LogEntry) => void;

const LEVEL_ORDER: Record<LogLevel, number> = {
  debug: 0,
  info: 1,
  warn: 2,
  error: 3,
};

/**
 * A scoped logger. Never used to surface internal diagnostics
 * directly to end users — user-facing error text is composed
 * separately (see ARCHITECTURE.md / error handling requirements).
 */
export class Logger {
  private static minLevel: LogLevel = 'info';
  private static sinks: LogSink[] = [defaultConsoleSink];

  static configure(options: { minLevel?: LogLevel; sinks?: LogSink[] }): void {
    if (options.minLevel) Logger.minLevel = options.minLevel;
    if (options.sinks) Logger.sinks = options.sinks;
  }

  constructor(private readonly scope: string) {}

  debug(message: string, data?: Record<string, unknown>): void {
    this.emit('debug', message, data);
  }

  info(message: string, data?: Record<string, unknown>): void {
    this.emit('info', message, data);
  }

  warn(message: string, data?: Record<string, unknown>): void {
    this.emit('warn', message, data);
  }

  error(message: string, data?: Record<string, unknown>): void {
    this.emit('error', message, data);
  }

  private emit(level: LogLevel, message: string, data?: Record<string, unknown>): void {
    if (LEVEL_ORDER[level] < LEVEL_ORDER[Logger.minLevel]) return;
    const entry: LogEntry = {
      level,
      scope: this.scope,
      message,
      timestamp: new Date().toISOString(),
      data,
    };
    for (const sink of Logger.sinks) sink(entry);
  }
}

function defaultConsoleSink(entry: LogEntry): void {
  const line = `[${entry.timestamp}] [${entry.level.toUpperCase()}] [${entry.scope}] ${entry.message}`;
  switch (entry.level) {
    case 'debug':
      console.debug(line, entry.data ?? '');
      break;
    case 'info':
      console.info(line, entry.data ?? '');
      break;
    case 'warn':
      console.warn(line, entry.data ?? '');
      break;
    case 'error':
      console.error(line, entry.data ?? '');
      break;
  }
}

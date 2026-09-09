// Copyright © 2026 Behnood Shafiei
// All rights reserved.

import { beforeEach, describe, expect, it } from 'vitest';
import { Logger, type LogEntry } from '../logger.js';

describe('Logger', () => {
  let captured: LogEntry[];

  beforeEach(() => {
    captured = [];
    Logger.configure({ minLevel: 'debug', sinks: [(entry) => captured.push(entry)] });
  });

  it('includes scope, level, and message in emitted entries', () => {
    const logger = new Logger('audio-engine');
    logger.info('engine started');

    expect(captured).toHaveLength(1);
    expect(captured[0]).toMatchObject({
      scope: 'audio-engine',
      level: 'info',
      message: 'engine started',
    });
  });

  it('filters out entries below the configured minimum level', () => {
    Logger.configure({ minLevel: 'warn', sinks: [(entry) => captured.push(entry)] });
    const logger = new Logger('sequencer');

    logger.debug('step advanced');
    logger.info('pattern loaded');
    logger.warn('pattern truncated');
    logger.error('pattern failed to load');

    expect(captured.map((e) => e.level)).toEqual(['warn', 'error']);
  });

  it('attaches structured data when provided', () => {
    const logger = new Logger('project');
    logger.error('failed to save project', { projectId: 'proj-1' });

    expect(captured[0]?.data).toEqual({ projectId: 'proj-1' });
  });
});

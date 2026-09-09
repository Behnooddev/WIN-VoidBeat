// Copyright © 2026 Behnood Shafiei
// All rights reserved.

import { describe, expect, it } from 'vitest';
import { createEmptyProject } from '../project.js';
import {
  CURRENT_PROJECT_FORMAT_VERSION,
  migrateProject,
  UnsupportedProjectFormatError,
} from '../version.js';

describe('createEmptyProject', () => {
  it('creates a project with a master track and default tempo', () => {
    const project = createEmptyProject({ id: 'proj-1', name: 'Untitled' });

    expect(project.id).toBe('proj-1');
    expect(project.metadata.name).toBe('Untitled');
    expect(project.metadata.bpm).toBe(120);
    expect(project.metadata.timeSignature).toEqual({ numerator: 4, denominator: 4 });
    expect(project.formatVersion).toBe(CURRENT_PROJECT_FORMAT_VERSION);
    expect(project.tracks).toHaveLength(1);
    expect(project.tracks[0]?.kind).toBe('master');
  });

  it('stamps createdAt and modifiedAt with the same initial timestamp', () => {
    const project = createEmptyProject({ id: 'proj-2', name: 'Untitled' });
    expect(project.metadata.createdAt).toBe(project.metadata.modifiedAt);
  });
});

describe('migrateProject', () => {
  it('returns data unchanged when already at the current version', () => {
    const data = { hello: 'world' };
    const result = migrateProject(data, CURRENT_PROJECT_FORMAT_VERSION);
    expect(result).toBe(data);
  });

  it('throws UnsupportedProjectFormatError when no migration path exists', () => {
    expect(() => migrateProject({}, 0)).toThrow(UnsupportedProjectFormatError);
  });
});

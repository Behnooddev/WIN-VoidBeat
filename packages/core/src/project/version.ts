// Copyright © 2026 Behnood Shafiei
// All rights reserved.

/**
 * The project file format version. Incremented whenever the shape of
 * a serialized `Project` changes in a way that requires migration.
 *
 * This is intentionally independent of the application release
 * version (see VERSIONING.md).
 */
export const CURRENT_PROJECT_FORMAT_VERSION = 1;

export type ProjectFormatVersion = 1;

export interface ProjectMigration {
  readonly fromVersion: number;
  readonly toVersion: number;
  migrate(data: unknown): unknown;
}

/**
 * Ordered registry of migrations. Empty in Phase 0: the format has
 * not changed yet. A future migration would be registered here and
 * applied sequentially by `migrateProject`.
 */
const MIGRATIONS: readonly ProjectMigration[] = [];

export class UnsupportedProjectFormatError extends Error {
  constructor(version: number) {
    super(`No migration path is registered for project format version ${version}.`);
    this.name = 'UnsupportedProjectFormatError';
  }
}

/**
 * Applies registered migrations in order to bring serialized project
 * data up to `CURRENT_PROJECT_FORMAT_VERSION`.
 */
export function migrateProject(data: unknown, fromVersion: number): unknown {
  let version = fromVersion;
  let payload = data;

  while (version < CURRENT_PROJECT_FORMAT_VERSION) {
    const migration = MIGRATIONS.find((m) => m.fromVersion === version);
    if (!migration) {
      throw new UnsupportedProjectFormatError(version);
    }
    payload = migration.migrate(payload);
    version = migration.toVersion;
  }

  return payload;
}

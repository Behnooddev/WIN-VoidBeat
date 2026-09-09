// Copyright © 2026 Behnood Shafiei
// All rights reserved.

/**
 * Thrown when an interface member is accessed before its subsystem
 * has been implemented. Used deliberately at engine boundaries
 * instead of returning a stub that appears to work — see the "no
 * fake functionality" project rule in ARCHITECTURE.md.
 */
export class NotImplementedError extends Error {
  constructor(subsystem: string) {
    super(`${subsystem} is not implemented yet. See ROADMAP.md for the phase that introduces it.`);
    this.name = 'NotImplementedError';
  }
}

export function notImplemented(subsystem: string): never {
  throw new NotImplementedError(subsystem);
}

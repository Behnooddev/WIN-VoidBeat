// Copyright © 2026 Behnood Shafiei
// All rights reserved.

export type EffectCategory = 'utility' | 'eq' | 'dynamics' | 'time' | 'modulation' | 'creative';

export type EffectParamValue = number | boolean | string;

export interface EffectParamDescriptor {
  key: string;
  label: string;
  min?: number;
  max?: number;
  default: EffectParamValue;
  unit?: string;
}

/**
 * A single effect instance in a channel's insert chain. Effect
 * implementations must process real audio; an effect that does not
 * alter the signal it claims to process is not a valid
 * implementation (see project rules on fake functionality).
 */
export interface Effect {
  readonly id: string;
  readonly type: string;
  readonly category: EffectCategory;
  readonly paramDescriptors: EffectParamDescriptor[];
  enabled: boolean;

  getParam(key: string): EffectParamValue;
  setParam(key: string, value: EffectParamValue): void;
}

export interface EffectFactory {
  readonly availableTypes: ReadonlyArray<{ type: string; category: EffectCategory }>;
  create(type: string): Effect;
}

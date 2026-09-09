// Copyright © 2026 Behnood Shafiei
// All rights reserved.

export type StepCount = 4 | 8 | 16 | 32 | 64;

export interface SequencerStep {
  active: boolean;
  velocity: number;
  probability: number;
  pitch: number;
  pan: number;
  noteLengthSteps: number;
  microTimingOffset: number;
}

export interface Pattern {
  readonly id: string;
  name: string;
  stepCount: StepCount;
  swing: number;
  lanes: Map<string, SequencerStep[]>;
}

export interface Sequencer {
  readonly patterns: Pattern[];

  createPattern(stepCount: StepCount): Pattern;
  duplicatePattern(patternId: string): Pattern;
  removePattern(patternId: string): void;
  setStep(patternId: string, laneId: string, stepIndex: number, step: Partial<SequencerStep>): void;
  randomizeLane(patternId: string, laneId: string): void;
}

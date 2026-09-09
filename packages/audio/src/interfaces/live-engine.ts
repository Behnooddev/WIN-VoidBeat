// Copyright © 2026 Behnood Shafiei
// All rights reserved.

export type LaunchQuantization = 'immediate' | '1/4' | '1/2' | '1-bar' | '2-bars' | '4-bars';

export interface LaunchCell {
  readonly id: string;
  readonly trackId: string;
  readonly slotIndex: number;
  contentId: string | null;
  playing: boolean;
}

export interface Scene {
  readonly id: string;
  name: string;
  readonly cellIds: string[];
}

export interface LiveEngine {
  readonly cells: LaunchCell[];
  readonly scenes: Scene[];
  launchQuantization: LaunchQuantization;
  readonly isRecording: boolean;

  triggerCell(cellId: string): void;
  stopCell(cellId: string): void;
  launchScene(sceneId: string): void;

  startRecording(): void;
  stopRecording(): void;
}

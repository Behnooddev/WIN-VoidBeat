// Copyright © 2026 Behnood Shafiei
// All rights reserved.

export type AutomationCurve = 'linear' | 'hold' | 'ease-in' | 'ease-out';

export interface AutomationPoint {
  readonly id: string;
  timeSeconds: number;
  value: number;
  curveToNext: AutomationCurve;
}

export interface AutomationTarget {
  readonly trackId: string;
  readonly parameterPath: string;
}

export interface AutomationLane {
  readonly id: string;
  target: AutomationTarget;
  readonly points: AutomationPoint[];

  addPoint(point: Omit<AutomationPoint, 'id'>): AutomationPoint;
  removePoint(pointId: string): void;
  clear(): void;
  valueAt(timeSeconds: number): number;
}

export interface AutomationEngine {
  readonly lanes: AutomationLane[];
  createLane(target: AutomationTarget): AutomationLane;
  removeLane(laneId: string): void;
}

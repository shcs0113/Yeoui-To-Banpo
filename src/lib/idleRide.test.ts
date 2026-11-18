import { describe, it, expect } from 'vitest';
import { ROUTE_END_X } from '../constants/course';
import { IDLE_SPEED, idleRide } from './idleRide';

const at = (meters: number) => idleRide((meters / IDLE_SPEED) * 1000); // 이만큼 달린 시각

describe('idleRide', () => {
  it('여의나루에서 반포 쪽으로 달린다', () => {
    expect(idleRide(0)).toEqual({ cameraX: 0, toBanpo: true });
    expect(at(1000)).toEqual({ cameraX: 1000, toBanpo: true });
  });

  it('반포에 닿으면 여의나루부터 다시 (늘 가까운 차선, 반포 방향)', () => {
    expect(at(ROUTE_END_X + 300)).toEqual({ cameraX: 300, toBanpo: true });
  });
});

import { ROUTE_END_X } from '../constants/course';

// 출발 전(첫 화면, 출발 카드) 배경: 자전거가 혼자 여의나루 -> 반포를 달린다 (반포에 닿으면 여의나루부터 다시)
// 돌아오는 길은 일부러 안 쓴다: 반대 방향은 먼 차선이라 자전거가 화면 위로 올라가 첫 화면 메뉴와 겹친다
// 순수 함수: 지난 시간만 주면 위치가 나온다

export const IDLE_SPEED = 2.5; // m/s. 반포까지 약 45분 (실제 주행보다 느긋하게: 타이틀은 메뉴를 읽는 화면이라)

export function idleRide(elapsedMs: number): { cameraX: number; toBanpo: true } {
  const meters = (Math.max(0, elapsedMs) / 1000) * IDLE_SPEED;
  return { cameraX: meters % ROUTE_END_X, toBanpo: true };
}

// 첫 화면 메뉴 순서 (위아래 화살표로 고를 때도 이 순서)
export const TITLE_MENU = ['start', 'preview', 'todo'] as const;
export type TitleMenuItem = (typeof TITLE_MENU)[number];

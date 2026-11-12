import { TITLE_MENU, type TitleMenuItem } from '../constants/titleMenu';
import { cx } from '../lib/cx';
import { TRIM } from '../lib/trim';
import { useTodos } from '../state/TodoContext';

interface Props {
  selected: TitleMenuItem; // 지금 고른 줄 (화살표가 붙는 줄)
  onSelect: (item: TitleMenuItem) => void; // 마우스를 올리거나 Tab으로 옮겼을 때
  onActivate: (item: TitleMenuItem) => void; // 눌렀을 때
}

// 첫 화면: 풍경 위 큰 타이틀 + 배경 없는 글자 메뉴 세 줄
export function TitleScreen({ selected, onSelect, onActivate }: Props) {
  const { left } = useTodos();
  const labels: Record<TitleMenuItem, string> = {
    start: '출발하기',
    preview: '미리보기',
    todo: left > 0 ? `할 일 ${left}` : '할 일',
  };

  return (
    <>
      <div className="pointer-events-none absolute top-[30%] left-1/2 w-full -translate-x-1/2 -translate-y-1/2 px-4 text-center">
        <h1 className="text-[clamp(40px,8vw,84px)] leading-none font-extrabold tracking-[-.02em] [text-shadow:0_4px_30px_rgba(0,0,0,.35),0_1px_2px_rgba(0,0,0,.25)]">
          Yeoui <span className="mx-[.12em] text-[.55em] font-light italic opacity-85">to</span>{' '}
          Banpo
        </h1>
        <p className="mt-3.5 text-[clamp(13px,1.8vw,18px)] font-medium tracking-[.02em] text-white/90 [text-shadow:0_2px_14px_rgba(0,0,0,.45)]">
          한강을 달리는 집중 타이머 - 여의도에서 반포까지
        </p>
      </div>

      <nav className="absolute inset-x-0 top-[56%] flex -translate-y-1/2 flex-col items-center gap-3">
        {TITLE_MENU.map((item) => (
          <MenuItem
            key={item}
            on={selected === item}
            main={item === 'start'}
            onSelect={() => onSelect(item)}
            onClick={() => onActivate(item)}
          >
            {labels[item]}
          </MenuItem>
        ))}
      </nav>
    </>
  );
}

interface MenuItemProps {
  on: boolean; // 고른 줄: 밝게 + 화살표 (마우스, 키보드)
  main: boolean; // 주 동작(출발하기): 터치 화면에선 늘 밝게 + 양옆 가는 선
  onSelect: () => void;
  onClick: () => void;
  children: string;
}

// 마우스/키보드 화면: 게임 메뉴처럼 고른 줄 앞에 ▸
// 터치 화면(pointer-coarse): 고를 방법이 없으니 화살표 대신 출발하기 양옆에 가는 선 (— 출발하기 —)
function MenuItem({ on, main, onSelect, onClick, children }: MenuItemProps) {
  // 가는 선: 터치 화면에서만. 출발하기가 아닌 줄은 자리만 차지(invisible)해서 세 줄 가운데가 맞게
  const dash = cx(
    'hidden h-px w-3.5 bg-white shadow-[0_1px_4px_rgba(0,0,0,.5)] pointer-coarse:block',
    !main && 'pointer-coarse:invisible',
  );

  return (
    <button
      type="button"
      onClick={onClick}
      onPointerEnter={onSelect}
      onFocus={onSelect}
      className="relative flex cursor-pointer items-center gap-3 px-7 py-2 text-[19px] font-bold tracking-[.04em] [text-shadow:0_2px_12px_rgba(0,0,0,.45)] focus-visible:outline-none"
    >
      {/* 화살표는 글자(▸) 대신 그림으로: 글꼴마다 높이가 달라 글자와 어긋나서 */}
      <svg
        aria-hidden
        viewBox="0 0 8 10"
        className={cx(
          'absolute top-1/2 left-1 h-2.5 w-2 -translate-y-1/2 fill-white drop-shadow-[0_1px_4px_rgba(0,0,0,.5)] transition-opacity pointer-coarse:hidden',
          on ? 'opacity-100' : 'opacity-0',
        )}
      >
        <path d="M0 0 L8 5 L0 10 Z" />
      </svg>
      <span aria-hidden className={dash} />
      <span
        className={cx(
          TRIM,
          'block transition-opacity',
          on ? 'opacity-100' : 'opacity-75',
          main ? 'pointer-coarse:opacity-100' : 'pointer-coarse:opacity-75',
        )}
      >
        {children}
      </span>
      <span aria-hidden className={dash} />
    </button>
  );
}

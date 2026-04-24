# @bavuchoko/js-tooltip

React용 **호버·포커스 툴팁** 컴포넌트입니다. `fixed` 위치와 뷰포트 기준 보정으로 화면 밖으로 잘 나가지 않게 맞춥니다.

## 요구 사항

- **React 18 이상** (`peerDependencies`)

## 설치

```bash
npm i @bavuchoko/js-tooltip
```

## 사용 모습
![img.png](img.png)

## 기본 사용

`children`은 트리거(버튼·아이콘 등), `text`는 툴팁에 보일 문자열입니다. `text`는 트리거에 `aria-label`이 없을 때 기본 접근 가능한 이름으로도 쓰입니다.

```tsx
import JsTooltip from "@bavuchoko/js-tooltip";

export function Example() {
  return (
    <JsTooltip text="저장: 변경 내용을 서버에 반영합니다.">
      <button type="button" aria-label="저장">
        💾
      </button>
    </JsTooltip>
  );
}
```

### named import

```tsx
import { JsTooltip, type JsTooltipProps } from "@bavuchoko/js-tooltip";
```

### js-grid 등 기존 이름 (`ToolbarHint`)

```tsx
import ToolbarHint from "@bavuchoko/js-tooltip";

<ToolbarHint text="설명">{/* 트리거 */}</ToolbarHint>
```

## API (`JsTooltipProps`)

| prop | 타입 | 설명 |
|------|------|------|
| `children` | `ReactNode` | 툴팁을 띄울 트리거 요소 |
| `text` | `string` | 문자열 툴팁 본문. `aria-label` 기본값에도 사용 |
| `tooltip` | `ReactNode` | 지정 시 툴팁 **본문**은 이 값이 우선 (`text`보다 앞섬) |
| `tooltipStyle` | `CSSProperties` | 툴팁 래퍼 `div` 스타일 병합. `left` / `top` / `transform`은 라이브러리가 위치 계산 후 덮어씀 |
| `ariaLabel` | `string` | `text` 없이 `tooltip`만 쓸 때 트리거에 줄 접근 가능한 이름 |

## Rich 툴팁 · 스타일 커스텀

```tsx
import { JsTooltip } from "@bavuchoko/js-tooltip";

<JsTooltip
  text="도움말"
  tooltip={
    <span>
      <strong>제목</strong> — 상세 설명을 마크업할 수 있습니다.
    </span>
  }
  tooltipStyle={{ maxWidth: 320, fontSize: 13 }}
>
  <button type="button">?</button>
</JsTooltip>
```

`text`와 `tooltip`을 같이 쓰면, 화면에는 `tooltip`이 보이고 `aria-label`에는 기본으로 `text`가 쓰입니다.

`text` 없이 `tooltip`만 쓸 때는 트리거에 이름을 주기 위해 **`ariaLabel`** 또는 자식 요소의 **`aria-label`**을 권장합니다.

```tsx
<JsTooltip
  tooltip={<span>Rich 내용</span>}
  ariaLabel="도움말"
>
  <button type="button">?</button>
</JsTooltip>
```

## 동작 요약

- **열림 조건:** 마우스 진입(`mouseenter`) / 포커스(`focus`), 닫힘은 `mouseleave` / `blur`
- **위치:** 앵커 아래 중앙 기준, 가로·세로로 뷰포트를 넘으면 보정, 아래 공간이 부족하면 위쪽으로 표시
- **툴팁 노드:** `role="tooltip"`, 기본 `pointerEvents: "none"` (필요 시 `tooltipStyle`로 변경)

## 라이선스

MIT

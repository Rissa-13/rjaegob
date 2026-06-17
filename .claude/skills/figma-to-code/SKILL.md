---
name: figma-to-code
description: >-
  Figma 링크/노드를 토큰 기반 React+TS+Tailwind 컴포넌트로 구현하는 표준 절차.
  figma.com URL이 포함된 구현 요청, "이 Figma 디자인 만들어줘", "이 프레임 컴포넌트화"에 사용.
  Clarify→Reuse→Implement→Evaluate 시퀀스를 결정적으로 강제한다.
---

# /figma-to-code — Figma → 코드 직접 실행 파이프라인

아래 4단계를 **순서대로 직접 실행**한다. 에이전트 재위임 없이 내가 각 단계를 수행한다.
단계가 끝나야 다음으로 넘어간다. 하나라도 실패하면 **멈추고 사용자에게 알린다.**

---

## 1. Clarify (원칙 1: Think Before Coding)

다음이 모두 명확하지 않으면 **멈추고 질문한다. 추측 금지.**

- [ ] Figma 링크/노드 — 어떤 프레임/컴포넌트인가
- [ ] 포함할 변형/상태 (variant, hover/disabled 등)
- [ ] 출력 파일 경로 (예: `src/components/Button/Button.tsx`)
- [ ] 측정 가능한 완료 조건 (예: "3개 변형 렌더 + 스크린샷 일치 + 하드코딩 0")

조건이 갖춰지면 Figma MCP 도구로 **실제로 읽는다** — 봤다고 가정 금지:

```
get_metadata      → 파일/노드 구조 파악
get_screenshot    → 시각 레이아웃 확인
get_design_context → 레이어·스타일·속성 추출
```

---

## 2. Reuse (원칙 2: Simplicity First)

1. `get_variable_defs` 로 Figma 변수(색·간격·반경 등)를 전부 추출한다.
2. `src/tokens/design-tokens.css` 의 기존 토큰과 1:1 매핑한다.
   - 매핑 가능 → 토큰 변수명으로 대체. raw 값(hex/px) 컴포넌트에 직접 사용 금지.
   - 매핑 불가 → **`token-guardian` 에이전트에 토큰 추가를 위임**한 뒤 그 토큰을 사용한다.
3. `Grep`/`Glob` 으로 유사 컴포넌트를 먼저 검색해 재사용한다.
   요청하지 않은 prop·옵션·추상화 추가 금지.

---

## 3. Implement (원칙 3: Surgical Changes)

- **요청한 컴포넌트만** 만든다. 범위 밖 파일·리팩토링·포맷 변경·import 정리 금지.
- 함수형 컴포넌트 + 명시적 props 타입. Tailwind는 토큰 기반 유틸리티만.
- 변경한 모든 줄이 "이 디자인의 어느 부분"인지 설명할 수 있어야 한다.
- 컴포넌트와 같은 폴더에 스토리 파일도 생성한다:

```tsx
// Button.stories.tsx
import type { Meta, StoryObj } from "@storybook/react";
import { Button } from "./Button";

const meta: Meta<typeof Button> = {
  title: "Components/Button",
  component: Button,
  parameters: {
    design: { type: "figma", url: "<Figma 노드 URL>" }, // addon-designs 연결
  },
};
export default meta;

export const Primary: StoryObj<typeof Button> = {
  args: { variant: "primary", children: "확인" },
};
```

---

## 4. Evaluate (원칙 4: Goal-Driven Execution)

아래 체크리스트를 **직접 검증**한다. 하나라도 FAIL이면 "완료" 선언 금지:

- [ ] **하드코딩 0** — hex/px/rgb/arbitrary Tailwind(`bg-[#fff]`, `w-[16px]`) 없음
- [ ] **토큰 사용** — 모든 시각 값이 `src/tokens/design-tokens.css` 토큰 참조
- [ ] **범위 일치** — 변경이 요청과 1:1, 불필요한 수정 없음
- [ ] **빌드 통과** — `npm run build` 오류 없음
- [ ] **시각 일치** — `get_screenshot` 결과와 구현 대조

미흡한 항목은 무엇이 남았는지 명시하고 수정 후 재검증한다.
최종 검증이 필요하면 `design-reviewer` 에이전트에 위임한다.

---

## MCP 도구 참조

| 도구                   | 시점                           |
| ---------------------- | ------------------------------ |
| `get_metadata`         | Clarify — 구조 파악            |
| `get_screenshot`       | Clarify / Evaluate — 시각 확인 |
| `get_design_context`   | Clarify — 레이어·속성 추출     |
| `get_variable_defs`    | Reuse — 변수 → 토큰 매핑       |
| `get_code_connect_map` | Reuse — 기존 Code Connect 확인 |

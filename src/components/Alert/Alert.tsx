import type { ReactNode } from "react";

export type AlertAlign = "left" | "center";

export interface AlertProps {
  /** 헤더 타이틀(Title3 Bold). 없으면 헤더 미노출(디자인의 비-title 변형) */
  title?: string;
  /** 본문 정렬 — image 변형은 center, 그 외 기본 left */
  align?: AlertAlign;
  /** 본문 내용 — 메시지 텍스트·이미지 영역·에러박스·불릿 리스트를 주입 */
  children?: ReactNode;
  /** 푸터 — 단일 Button 또는 TwoButton (둘 다 w-full 권장) */
  footer?: ReactNode;
  /** 접근성 레이블 — title 미지정 시 dialog 라벨로 사용 */
  ariaLabel?: string;
  className?: string;
}

/**
 * Alert — 모달 팝업 카드 (Figma "Alert" 컴포넌트 세트, node 4030:11567).
 *
 * 단일 합성형: 공통 골격(흰 카드 w-96 / rounded-xl / p-6, gap-6)을 제공하고
 * 헤더(title)·본문(children)·푸터(footer)를 조합한다. 본문 변형(message·image·
 * errorcase·bulletList)은 children 으로 주입하고, 푸터는 Button/TwoButton 을 재사용한다.
 *
 * - title 과 body 는 gap-4 로 묶이고, 그 그룹과 footer 는 gap-6 간격.
 * - 본문 기본 타이포는 Body1 regular / fg-muted(=greyscale-600). 리치 콘텐츠는 자식이 재정의.
 */
export function Alert({
  title,
  align = "left",
  children,
  footer,
  ariaLabel,
  className,
}: AlertProps) {
  const hasArea = Boolean(title || children);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title ?? ariaLabel}
      className={["flex w-96 flex-col gap-6 rounded-xl bg-bg p-6", className]
        .filter(Boolean)
        .join(" ")}
    >
      {hasArea && (
        <div
          className={[
            "flex w-full flex-col gap-4",
            align === "center" ? "items-center text-center" : "items-start",
          ].join(" ")}
        >
          {title && (
            <h2 className="w-full text-title3-bold text-fg">{title}</h2>
          )}
          {children && (
            <div className="w-full text-body1-regular text-fg-muted">
              {children}
            </div>
          )}
        </div>
      )}
      {footer}
    </div>
  );
}

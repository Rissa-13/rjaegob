import type { Meta, StoryObj } from "@storybook/react";
import { Alert } from "./Alert";
import { Button } from "../Button/Button";
import { TwoButton } from "../Button/TwoButton";

const FIGMA_URL =
  "https://www.figma.com/design/Ov26WPE9BksszoijRVNh25/?node-id=4030-11567";

const meta: Meta<typeof Alert> = {
  title: "Components/Alert",
  component: Alert,
  parameters: {
    layout: "centered",
    design: { type: "figma", url: FIGMA_URL },
  },
};
export default meta;

type Story = StoryObj<typeof Alert>;

/** message — 타이틀 + 본문 + 단일 버튼 */
export const Message: Story = {
  args: {
    title: "타이틀",
    children: (
      <p className="whitespace-pre-line">
        {"메시지가 길게 나타날 경우에\n메시지 정렬 메시지 정렬\n메시지 정렬 메시지 정렬\n전체 3~4줄 이하로 작성 권장"}
      </p>
    ),
    footer: <Button className="w-full">확인</Button>,
  },
};

/** message + two button — 타이틀 없이 본문 + 취소/확인 2버튼 */
export const MessageTwoButton: Story = {
  args: {
    children: (
      <p className="whitespace-pre-line">
        {"메시지가 길게 나타날 경우에\n메시지 정렬 메시지 정렬\n메시지 정렬 메시지 정렬\n전체 3~4줄 이하로 작성 권장"}
      </p>
    ),
    footer: <TwoButton className="w-full" />,
  },
};

/** image — 중앙 정렬 아이콘 영역 + 메시지 + 단일 버튼 */
export const Image: Story = {
  args: {
    align: "center",
    title: "타이틀",
    children: (
      <div className="flex flex-col items-center gap-4">
        <div
          className="flex size-14 items-center justify-center rounded-full text-title2-bold"
          style={{
            backgroundColor: "var(--color-primary-200)",
            color: "var(--color-primary-800)",
          }}
        >
          !
        </div>
        <p>메세지 영역</p>
      </div>
    ),
    footer: <Button className="w-full">확인</Button>,
  },
};

/** errorcase — 타이틀 + 본문 + 회색 에러박스 + 단일 버튼 */
export const ErrorCase: Story = {
  args: {
    title: "타이틀",
    children: (
      <div className="flex flex-col gap-4">
        <p className="whitespace-pre-line">
          {"메시지가 길게 나타날 경우에\n메시지 정렬 메시지 정렬"}
        </p>
        <div className="flex w-full flex-col gap-4 rounded-md bg-surface p-4 text-body2-regular text-fg-muted">
          <ul className="list-disc space-y-1 ps-5">
            <li>오류코드 : C001</li>
            <li>오류유형 : Bad Request</li>
          </ul>
          <p>
            오류메세지는 최대 2줄까지 노출됩니다. 넘어갈 경우 세로 스크롤
            발생합니다. 오류메세지는 최대 2줄까지 노출
          </p>
        </div>
      </div>
    ),
    footer: <Button className="w-full">확인</Button>,
  },
};

/** bullet List — 불릿 안내 문구 + 2버튼 */
export const BulletList: Story = {
  args: {
    children: (
      <ul className="list-disc space-y-2 ps-5 text-body2-regular text-fg-muted">
        <li>안내 문구의 Reg, gray 타입입니다. (1depth)</li>
        <li>안내 문구의 Reg, gray 타입입니다. (1depth)</li>
        <li>안내 문구의 Reg, gray 타입입니다. (1depth)</li>
      </ul>
    ),
    footer: <TwoButton className="w-full" cancelLabel="아니요" confirmLabel="예" />,
  },
};

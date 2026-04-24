import {
    useLayoutEffect,
    useMemo,
    useRef,
    useState,
    type CSSProperties,
    type ReactNode,
} from "react";

export type JsTooltipProps = {
    children: ReactNode;
    /** 단순 문자열 툴팁; 트리거의 기본 `aria-label`에도 사용됩니다. */
    text?: string;
    /** 임의의 React 노드로 툴팁 본문을 그립니다. 지정 시 본문에는 이 값이 우선합니다. */
    tooltip?: ReactNode;
    /** 툴팁 래퍼 `div`에 병합되는 스타일입니다. `left` / `top` / `transform`은 위치 계산 후 덮어씁니다. */
    tooltipStyle?: CSSProperties;
    /**
     * `text` 없이 `tooltip`만 쓸 때 트리거에 붙일 접근 가능한 이름입니다.
     * `text`가 있으면 기본적으로 `text`가 `aria-label`로 쓰입니다.
     */
    ariaLabel?: string;
};

export function JsTooltip(props: JsTooltipProps) {
    const anchorRef = useRef<HTMLSpanElement | null>(null);
    const tipRef = useRef<HTMLDivElement | null>(null);
    const [open, setOpen] = useState(false);
    const [pos, setPos] = useState<{ left: number; top: number; transform: string } | null>(null);

    const padding = 8;
    const body = props.tooltip ?? props.text;
    const aria = props.ariaLabel ?? props.text;

    useLayoutEffect(() => {
        if (!open) return;

        const compute = () => {
            const a = anchorRef.current?.getBoundingClientRect();
            const t = tipRef.current?.getBoundingClientRect();
            if (!a || !t) return;
            if (t.width === 0 || t.height === 0) {
                requestAnimationFrame(compute);
                return;
            }

            const vw = window.innerWidth;
            const vh = window.innerHeight;

            let left = a.left + a.width / 2;
            let top = a.bottom + 8;
            const transform = "translateX(-50%)";

            const halfW = t.width / 2;
            if (left + halfW > vw - padding) {
                left = Math.max(padding + halfW, vw - padding - halfW);
            }

            if (left - halfW < padding) {
                left = padding + halfW;
            }

            if (top + t.height > vh - padding) {
                top = Math.max(padding, a.top - 8 - t.height);
            }

            setPos({ left, top, transform });
        };

        compute();
        const on = () => compute();
        window.addEventListener("resize", on);
        window.addEventListener("scroll", on, true);
        return () => {
            window.removeEventListener("resize", on);
            window.removeEventListener("scroll", on, true);
        };
    }, [open, props.text, props.tooltip, props.tooltipStyle]);

    const tipStyle = useMemo((): CSSProperties => {
        return {
            position: "fixed",
            zIndex: 20000,
            maxWidth: 260,
            padding: "6px 8px",
            borderRadius: 6,
            background: "rgba(17, 24, 39, 0.92)",
            color: "#ffffff",
            fontSize: 12,
            lineHeight: 1.25,
            pointerEvents: "none",
            boxShadow: "0 10px 30px rgba(0,0,0,0.18)",
            whiteSpace: "normal",
            wordBreak: "keep-all",
            ...props.tooltipStyle,
            left: pos?.left ?? 0,
            top: pos?.top ?? 0,
            transform: pos?.transform ?? "translateX(-50%)",
        };
    }, [pos, props.tooltipStyle]);

    return (
        <span
            ref={anchorRef}
            style={{ display: "inline-flex", alignItems: "center", position: "relative" }}
            {...(aria !== undefined && aria !== "" ? { "aria-label": aria } : {})}
            onMouseEnter={() => setOpen(true)}
            onMouseLeave={() => setOpen(false)}
            onFocus={() => setOpen(true)}
            onBlur={() => setOpen(false)}
        >
            {props.children}

            {open && body != null && body !== "" && (
                <div ref={tipRef} style={tipStyle} role="tooltip">
                    {body}
                </div>
            )}
        </span>
    );
}

export default JsTooltip;

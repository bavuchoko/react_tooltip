import { JsTooltip } from "./JsTooltip";
import "./App.css";

function App() {
    return (
        <main style={{ padding: 48, fontFamily: "system-ui, sans-serif" }}>
            <h1 style={{ marginBottom: 24 }}>js-tooltip</h1>
            <p>
                아이콘에 마우스를 올리거나 포커스하면 툴팁이 보입니다.{" "}
                <JsTooltip text="저장: 변경 내용을 서버에 반영합니다.">
                    <button
                        type="button"
                        style={{
                            width: 36,
                            height: 36,
                            borderRadius: 8,
                            border: "1px solid #ccc",
                            background: "#f8fafc",
                            cursor: "pointer",
                        }}
                        aria-label="저장"
                    >
                        💾
                    </button>
                </JsTooltip>
            </p>
            <p>
                <JsTooltip
                    text="도움말"
                    tooltip={
                        <span>
                            <strong>팁</strong> — <code>tooltip</code>과{" "}
                            <code>tooltipStyle</code>로 꾸밀 수 있어요.
                        </span>
                    }
                    tooltipStyle={{ maxWidth: 320, fontSize: 13 }}
                >
                    <button type="button" style={{ marginLeft: 8 }}>
                        Rich 툴팁
                    </button>
                </JsTooltip>
            </p>
        </main>
    );
}

export default App;

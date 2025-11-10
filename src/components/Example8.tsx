import React, { useState, useContext, createContext, useCallback } from "react";

// Context 생성
const AppContext = createContext<{ count: number; text: string }>({ count: 0, text: "" });

// 자식 컴포넌트 (ChildComponent)
const ChildComponent: React.FC = () => {
    // useContext 훅을 사용하여 AppContext에서 데이터를 받아옴
    const { count, text } = useContext(AppContext);

    return (
        <div>
            <h2>Child Component</h2>
            <p>Count: {count}</p>
            <p>Text: {text}</p>
        </div>
    );
};

// 부모 컴포넌트 (Example8)
const Example8: React.FC = () => {
    const [count, setCount] = useState(0);
    const [text, setText] = useState("");

    // count 값을 증가시키는 함수 (useCallback으로 메모이제이션)
    const increment = useCallback(() => {
        setCount((prevCount) => prevCount + 1);
    }, []);

    // 텍스트 입력값 업데이트
    const handleTextChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setText(e.target.value);
    };

    return (
        <AppContext.Provider value={{ count, text }}> {/* Context Provider를 사용하여 데이터를 전달 */}
            <div style={{ textAlign: 'center' }}>
                <h1>Parent Component (Example8)</h1>

                <button onClick={increment}>Increment Count</button> {/* 카운트 증가 버튼 */}
                <input
                    type="text"
                    value={text}
                    onChange={handleTextChange}
                    placeholder="Type something"
                    style={{ marginTop: '20px', padding: '10px', width: '200px' }}
                />

                {/* 자식 컴포넌트 */}
                <ChildComponent />
            </div>
        </AppContext.Provider>
    );
};

export default Example8;

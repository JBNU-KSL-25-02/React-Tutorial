import React, { useState, useCallback } from "react";

// 자식 컴포넌트 (ChildComponent)
interface ChildProps {
    count: number;     // 부모로부터 전달받는 count 값
    text: string;      // 부모로부터 전달받는 text 값
}

const ChildComponent: React.FC<ChildProps> = ({ count, text }) => {
    return (
        <div>
            <h2>Child Component</h2>
            <p>Count: {count}</p>
            <p>Text: {text}</p>
        </div>
    );
};

// 부모 컴포넌트 (Example7)
const Example7: React.FC = () => {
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
        <div style={{ textAlign: 'center' }}>
            <h1>Parent Component (Example7)</h1>

            <button onClick={increment}>Increment Count</button> {/* 카운트 증가 버튼 */}
            <input
                type="text"
                value={text}
                onChange={handleTextChange}
                placeholder="Type something"
                style={{ marginTop: '20px', padding: '10px', width: '200px' }}
            />

            {/* 자식 컴포넌트로 count와 text를 prop으로 전달 */}
            <ChildComponent
                count={count}
                text={text}
            />


        </div>
    );
};

export default Example7;

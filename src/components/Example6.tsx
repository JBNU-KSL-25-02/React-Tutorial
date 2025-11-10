import React, { useState, useMemo, useCallback } from "react";

// 계산 비용이 높은 함수 (예: 큰 숫자의 팩토리얼 계산)
const factorial = (n: number): number => {
    console.log("Calculating factorial for:", n);
    if (n <= 1) return 1;
    return n * factorial(n - 1);
};

const Example6: React.FC = () => {
    const [count, setCount] = useState(6000);
    const [text, setText] = useState("");

    // useMemo: count 값이 변경될 때만 팩토리얼을 계산하고, 그 외에는 이전 값을 재사용
    // const factorialResult = useCallback(() => factorial(count), [count]);
    const factorialResult = useMemo(() => factorial(count), [count]);

    // useCallback: 버튼 클릭 시 count를 증가시키는 함수를 메모이제이션
    const increment = useCallback(() => {
        setCount((prevCount) => prevCount + 1);
    }, []);

    // 텍스트 입력값 업데이트
    const handleTextChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setText(e.target.value);
    };

    return (
        <div style={{ textAlign: 'center' }}>
            <h1>useMemo & useCallback Example6</h1>

            <h2>Factorial of {count}: {factorialResult}</h2>
            <button onClick={increment}>Increment Count</button> {/* useCallback으로 메모이제이션된 함수 사용 */}

            <div>
                <input
                    type="text"
                    value={text}
                    onChange={handleTextChange}
                    placeholder="Type something"
                    style={{ marginTop: '20px', padding: '10px', width: '200px' }}
                />
                <p>You typed: {text}</p>
            </div>
        </div>
    );
};

export default Example6;

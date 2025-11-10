import React, { useState, useRef, useEffect } from "react";

const Example4: React.FC = () => {
    // 입력 필드를 위한 useRef
    const inputRef = useRef<HTMLInputElement>(null);
    // 텍스트 길이를 추적하기 위한 useRef
    // const textLengthRef = useRef(0);
    const [textLengthRef, setTextLength] = useState(0);
    // 상태로 텍스트 값을 저장
    const [text, setText] = useState("");

    // 컴포넌트가 처음 렌더링될 때, 입력 필드에 포커스
    useEffect(() => {
        if (inputRef.current) {
            inputRef.current.focus(); // 입력 필드에 포커스를 맞춤
        }
    }, []);

    // 입력 값이 변경될 때 호출
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setText(e.target.value);
        // textLengthRef.current = e.target.value.length; // 입력된 텍스트의 길이를 useRef로 추적
        setTextLength(e.target.value.length);
    };

    // 버튼을 클릭하면 입력 필드에 포커스 이동
    const focusInput = () => {
        if (inputRef.current) {
            inputRef.current.value = ""; // 입력 필드의 값을 초기화
            inputRef.current.focus();
        }
    };

    return (
        <div style={{ textAlign: 'center' }}>
            <h1>useRef Example4</h1>
            <input
                ref={inputRef} // useRef로 연결된 입력 필드
                type="text"
                value={text}
                onChange={handleChange}
                placeholder="Type something here"
                style={{ padding: '10px', width: '200px' }}
            />
            <p>Text length: {textLengthRef}</p> {/* useRef로 추적한 텍스트 길이 표시 */}
            <button onClick={focusInput}>Focus Input</button> {/* 버튼 클릭 시 입력 필드로 포커스 이동 */}
        </div>
    );
};

export default Example4;

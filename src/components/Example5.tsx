import React, {useState, useEffect, useRef} from "react";

const Example5: React.FC = () => {

    // useState로 count 상태 선언, 초기값은 0
    const [count, setCount] = useState(0);
    const refresher = useRef(0);

    refresher.current = refresher.current + 1;

    useEffect(() => {
        console.log('딱 한 번만 실행 됨!');
        console.log('refresher:', refresher);
    }, [])

    // useEffect로 사이드 이펙트 관리. 컴포넌트가 처음 렌더링될 때, 그리고 count가 업데이트될 때마다 실행
    useEffect(() => {
        console.log("Component mounted or count updated:", count);

        const colors = ["#FFCCCC", "#CCE5FF", "#CCFFCC", "#FFFFCC", "#FFCCFF"];
        document.body.style.backgroundColor = colors[count % colors.length];

        // 리턴되는 함수는 컴포넌트가 언마운트되거나 업데이트되기 직전에 실행됨 (정리 작업)
        return () => {
            console.log("Cleanup before next render or unmount");
            document.body.style.backgroundColor = ""; // 배경색 리셋

        };
    }, [count]);

    return (
        <div style={{ textAlign: 'center' }}>
            <h1>Counter: {count}</h1>
            <button onClick={() => setCount(count + 1)}>Increment</button>
        </div>
    );
};

export default Example5;

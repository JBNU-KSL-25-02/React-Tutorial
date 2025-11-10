import React, { useState, useEffect, useLayoutEffect } from "react";

const Example3: React.FC = () => {
    const [count, setCount] = useState(0);

    // useLayoutEffect: 배경색 변경
    useLayoutEffect(() => {
        const colors = ["#FFCCCC", "#CCE5FF", "#CCFFCC", "#FFFFCC", "#FFCCFF"];
        document.body.style.backgroundColor = colors[count % colors.length];

        return () => {
            document.body.style.backgroundColor = ""; // cleanup
        };
    }, [count]); // count가 변경될 때마다 실행

    // useEffect: 렌더링 후 실행되는 작업
    useEffect(() => {
        console.log("Component rendered with count:", count);

        return () => {
            console.log("Cleanup after render with count:", count);
        };
    }, [count]); // count가 변경될 때마다 실행

    return (
        <div style={{ textAlign: 'center' }}>
            <h1>Counter: {count}</h1>
            <button onClick={() => setCount(count + 1)}>Increment</button>
        </div>
    );
};

export default Example3;

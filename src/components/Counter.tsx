import React, { useState } from "react";
import '../styles/counter.css';

const App: React.FC = () => {
    const [count, setCount] = useState(0);
    const [name, setName] = useState('');

    console.log('count: ', count);

    // 버튼 클릭 시 실행될 함수
    const increment = () => {
        console.log(count);
        setCount(count + 1); // count 값을 1 증가시킵니다.
    };

    return (
        <div className={'parent'}>
            <h1>Counter: {count}</h1>
            <h1>Name: {name}</h1>
            <button onClick={increment}>Increment</button>
            <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
            />
        </div>
    );
};

export default App;

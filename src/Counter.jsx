import { useState } from "react";

export const Counter = () => {
    const [count, setCount] = useState(0);

    const countHandler = () => {
        setCount((prev) => prev + 1);
        setCount((prev) => prev + 1);
        setCount((prev) => prev + 1);
    };

    return <button onClick={countHandler}>{count}</button>;
};

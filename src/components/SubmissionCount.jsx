import React, { useState } from "react";
import "../App.css";
function SubmissionCount() {
    const [count, setCount] = useState(0);
    return (
        <div>
            <h2>count:{count}</h2>
            <button onClick={() => setCount(count - 1)}>− Decrement</button>
            <button onClick={() => setCount(count + 1)}>+ Increament</button>

        </div>
    );
}
export default SubmissionCount;
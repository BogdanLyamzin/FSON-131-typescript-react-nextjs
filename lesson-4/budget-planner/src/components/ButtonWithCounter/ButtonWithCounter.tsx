import { useState } from "react";

import styles from "./ButtonWithCounter.module.css";

export function ButtonWithCounter() {
    const [counter, setCounter] = useState(0);

    const increaseCounter = ()=> {
        setCounter(prevCounter => prevCounter + 1);
    }

    return (
        <button onClick={increaseCounter} className={styles.btn}>
            Click me {counter} times
        </button>
    )
}
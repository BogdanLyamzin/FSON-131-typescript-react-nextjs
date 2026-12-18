import { useState, useEffect } from "react";

export function Clock() {
    const [time, setTime] = useState(new Date());

    useEffect(()=> {
        const intervalId = setInterval(() => {
            console.log("Tick");
            setTime(new Date());
        }, 1000);
        
        return ()=> clearInterval(intervalId);
    }, []);

    return <p>{time.toLocaleTimeString()}</p>
}
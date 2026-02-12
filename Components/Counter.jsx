"use client";
import { useEffect, useState } from "react";

export default function Counter({ target, duration = 2000, start }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start) return;

    let startNum = 0;
    const increment = target / (duration / 16);

    function update() {
      startNum += increment;

      if (startNum < target) {
        setCount(Math.floor(startNum));
        requestAnimationFrame(update);
      } else {
        setCount(target);
      }
    }

    requestAnimationFrame(update);
  }, [start, target, duration]); 
 

  return <span>{count}+</span>;
}


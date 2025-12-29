import { useEffect, useState } from "react";

const Clock = () => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    // interval 정리 (안 하면 계속 쌓임)
    return () => clearInterval(timer);
  }, []);

  return <div className="text-amber-200">{time.toLocaleString()}</div>; // 현재 시간 표시
};
export default Clock;

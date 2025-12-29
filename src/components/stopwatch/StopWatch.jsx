import { useEffect, useRef, useState } from "react";
import formatTime from "../utils/formatTime";

const StopWatch = () => {
  const [time, setTime] = useState(0);
  const [isOn, setIsOn] = useState(false);

  // setInterval id 저장용 (리렌더링돼도 유지됨)
  const timerRef = useRef(null);

  useEffect(() => {
    if (isOn) {
      // 스톱워치 시작
      const timerId = setInterval(() => {
        setTime((prev) => prev + 1);
      }, 1000);

      timerRef.current = timerId;
    } else {
      // 멈추면 interval 제거
      clearInterval(timerRef.current);
    }
  }, [isOn]);

  return (
    <>
      <div className="text-amber-200">{formatTime(time)}</div>

      <button onClick={() => setIsOn((prev) => !prev)}>
        {isOn ? "off" : "on"}
      </button>

      <button
        onClick={() => {
          setTime(0);
          setIsOn(false);
        }}
      >
        reset
      </button>
    </>
  );
};
export default StopWatch;

import { useEffect, useRef, useState } from "react";
import formatTime from "../utils/formatTime";
const Timer = () => {
  //  range 슬라이더 값 (설정용 시간)
  const [startTime, setStartTime] = useState(0);

  //  실제로 줄어드는 타이머 시간
  const [time, setTime] = useState(0);

  //  타이머 작동 여부
  const [isOn, setIsOn] = useState(false);

  // setInterval id 저장용
  const timerRef = useRef(null);

  useEffect(() => {
    // 타이머가 켜져 있고 시간이 남아있을 때만 감소
    if (isOn && time > 0) {
      const timerId = setInterval(() => {
        setTime((prev) => prev - 1);
      }, 1000);

      timerRef.current = timerId;
    } else {
      // 멈추거나 시간이 0이면 interval 제거
      clearInterval(timerRef.current);
    }

    // 컴포넌트 재실행 / 언마운트 시 정리
    return () => clearInterval(timerRef.current);
  }, [isOn, time]);

  return (
    <>
      <div>
        {/* 
          ▶ 동작 중이면 time 표시
          ▶ 멈춰있으면 startTime 표시
        */}
        <div className="text-amber-200">
          {formatTime(time ? time : startTime)}
        </div>

        {/* start 버튼 */}
        <button
          onClick={() => {
            // time이 0이면 startTime을 복사해서 시작
            setTime(time ? time : startTime);
            setIsOn(true);

            // startTime을 0으로 바꾸면 range가 왼쪽으로 초기화됨
            // setStartTime(0);
          }}
        >
          start-time
        </button>

        {/* stop 버튼 */}
        <button
          onClick={() => {
            setIsOn(false);
          }}
        >
          stop-time
        </button>

        {/* reset 버튼 */}
        <button
          onClick={() => {
            // 시간 + 슬라이더 + 동작 상태 전부 초기화
            setTime(0);
            setStartTime(0);
            setIsOn(false);
          }}
        >
          reset
        </button>

        {/* range 슬라이더 */}
        <input
          type="range"
          min="0"
          max="3600"
          step="30"
          value={startTime}
          onChange={(e) => {
            // range는 startTime state가 곧 UI 위치
            setStartTime(Number(e.target.value));
          }}
        />
      </div>
    </>
  );
};
export default Timer;

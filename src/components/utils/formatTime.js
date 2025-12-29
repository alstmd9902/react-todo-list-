/* ================= 공통 시간 포맷 함수 ================= */
// 초 → HH:MM:SS 문자열로 변환
const formatTime = (seconds) => {
  const timeString = `${String(Math.floor(seconds / 3600)).padStart(
    2,
    "0"
  )}:${String(Math.floor((seconds % 3600) / 60)).padStart(2, "0")}:${String(
    seconds % 60
  ).padStart(2, "0")}`;

  return timeString;
};
export default formatTime;

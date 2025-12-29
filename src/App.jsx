import { useState } from "react";
import "./App.css";
import TodoInput from "./components/todo/TodoInput";
import TodoList from "./components/todo/TodoList";
import Timer from "./components/timer/Timer";
import StopWatch from "./components/stopwatch/StopWatch";
import Clock from "./components/clock/Clock";

function App() {
  const [todo, setTodo] = useState([
    {
      // id: Date.now(), // 왜 에러나는지 이해가 안갑니다 컴포넌트로 변경한후 에러납니다
      id: 1,
      content: "todo-list"
    }
  ]);

  return (
    <>
      <Timer />
      <StopWatch />
      <Clock />

      <TodoInput setTodo={setTodo} />
      <TodoList todo={todo} setTodo={setTodo} />
    </>
  );
}
export default App;

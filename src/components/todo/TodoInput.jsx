import { useRef } from "react";

const TodoInput = ({ setTodo }) => {
  const inputRef = useRef(null);

  const addTodo = () => {
    if (!inputRef.current.value.trim()) return;

    const newTodo = {
      id: Date.now(),
      content: inputRef.current.value
    };

    setTodo((prev) => [...prev, newTodo]);
    inputRef.current.value = "";
  };

  return (
    <>
      <input type="text" ref={inputRef} className="border border-blue-200" />
      <button onClick={addTodo}>추가</button>
    </>
  );
};

export default TodoInput;

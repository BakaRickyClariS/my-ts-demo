import { useCallback, useState } from "react";
import Todo from "./Todo";
import { DEFAULT_DATA } from "../constants/todolistDefaultData";

type TodoItem = {
  id: number;
  content: string;
  done: boolean;
  edit: boolean;
};
// Todo Kata Day 1 Time: 1hr
const TodoWrapper = () => {
  const [inputValue, setInputValue] = useState("");

  const [todos, setTodos] = useState<TodoItem[]>(DEFAULT_DATA);
  const addTodo = useCallback(
    (e: React.MouseEvent<HTMLButtonElement>) => {
      e.preventDefault();
      setTodos([
        ...todos,
        {
          content: inputValue,
          id: Math.random(),
          done: false,
          edit: false,
        },
      ]);
      setInputValue("");
    },
    [inputValue, todos]
  );
  const delTodo = useCallback(
    (id: number) => {
      setTodos(todos.filter((item) => item.id !== id));
    },
    [todos]
  );
  const editTodo = useCallback(
    (id: number) => {
      setTodos(
        todos.map((item) =>
          item.id === id ? { ...item, edit: !item.edit } : item
        )
      );
    },
    [todos]
  );
  const completedTodo = useCallback(
    (id: number) => {
      setTodos(
        todos.map((item) =>
          item.id === id ? { ...item, done: !item.done } : item
        )
      );
    },
    [todos]
  );

  return (
    <>
      <div className="flex flex-col mx-auto max-w-screen-md">
        <div className="flex flex-col">
          <h1 className="text-2xl text-center">TodoList Kata Day 1</h1>
          <div className="flex flex-row justify-center py-5">
            <input
              className="border border-gray-300 rounded px-2 py-1 mr-2"
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
            />
            <button
              className="bg-blue-500 text-white px-2 py-1 rounded cursor-pointer hover:bg-blue-600"
              onClick={addTodo}
            >
              Add
            </button>
          </div>
        </div>
        <div className="flex flex-col justify-center gap-5">
          {todos.map((todo) => {
            return (
              <Todo
                key={todo.id}
                todo={todo}
                delTodo={delTodo}
                editTodo={editTodo}
                completedTodo={completedTodo}
              />
            );
          })}
        </div>
      </div>
    </>
  );
};

export default TodoWrapper;

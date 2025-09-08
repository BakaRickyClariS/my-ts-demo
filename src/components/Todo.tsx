import { useState } from "react";
import { FaEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import { IoCheckmarkCircleOutline } from "react-icons/io5";
import { IoCheckmarkCircle } from "react-icons/io5";

type TodoItem = {
  id: number;
  content: string;
  done: boolean;
  edit: boolean;
};
type Props = {
  todo: TodoItem;
  delTodo: (id: number) => void;
  completedTodo: (id: number) => void;
  editTodo: (id: number) => void;
};
const Todo = ({ todo, delTodo, editTodo, completedTodo }: Props) => {
  const [inputValue, setInputValue] = useState(todo.content);
  return (
    <div className="w-full flex flex-row gap-2 items-center">
      <div onClick={() => completedTodo(todo.id)}>
        {todo.done ? (
          <IoCheckmarkCircle className=" cursor-pointer" />
        ) : (
          <IoCheckmarkCircleOutline className=" cursor-pointer" />
        )}
      </div>
      <input
        className={`w-full p-2  ${todo.done ? "line-through" : ""} ${
          todo.edit
            ? "border-dashed border-2 border-gray-400 bg-green-200"
            : "border border-2 border-black-400"
        }`}
        type="text"
        value={inputValue}
        disabled={todo.edit ? false : true}
        onChange={(e) => setInputValue(e.target.value)}
      />
      <FaEdit className=" cursor-pointer" onClick={() => editTodo(todo.id)} />
      <MdDelete className=" cursor-pointer" onClick={() => delTodo(todo.id)} />
    </div>
  );
};

export default Todo;

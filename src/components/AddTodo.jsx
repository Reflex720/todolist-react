import { useState } from "react"
import "../styles/addtodo.css";
import { useDispatch, useSelector } from "react-redux";
import { addTodo } from "../features/todoSlice";

function AddTodo() {
    const Dispatch = useDispatch()
    const todos = useSelector((todo) => todo.todo.todos)
    const [input, setInput] = useState(" ");
    console.log(input);

    const handleForm = (e) => {
        e.preventDefault();
        Dispatch(addTodo({ content: input }));
        setInput("")
    }

    return (
        <div>
            <from onSubmit={handleForm}>
                <input value={input} onChange={(e) => setInput(e.target.value)} id="form -input" />
                <button type="submit" id="btn" >ADD TODO</button>
            </from>
        </div>
    )
}

export default AddTodo
import "./createTodo.css";

function CreateTodo({ onCreate }) {
    function onClick() {
        const value = document.getElementById("create-todo-input-box").value;
        onCreate(value);
    }
    return (
        <div>
            <input id="create-todo-input-box"></input>
            <button onClick={onClick}>submit </button>
        </div>
    );
}

export default CreateTodo;
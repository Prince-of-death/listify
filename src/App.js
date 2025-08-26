import './App.css';
import CreateTodo from './components/createTodo/createTodo';
import Todo from './components/todo/todo';
import useTodos from './hooks/useTodos';

function App() {
  const [items, createTodo, checkTodo] = useTodos();
  let listItems = items.map(item => {
    return (
      <Todo
        id={item.id}
        title={item.title}
        isChecked={item.isChecked}
        onCheck={() => checkTodo(item.id)}
      ></Todo>
    );
  });
  const onCreateTodoBtnClick = (title) => {
    createTodo({
      title: title,
      isChecked: false
    });
  }
  return (
    <div className="App">
      <CreateTodo
        onCreate={onCreateTodoBtnClick}
      ></CreateTodo>
      <div className="todoContainer">
        {listItems}
      </div>
    </div>
  );
}

export default App;
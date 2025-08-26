import { useEffect, useState } from "react";

const getInitialState = () => {
  const storedData = localStorage.getItem('items');
  return storedData ? JSON.parse(storedData) : [];
};

function useTodos() {
    const [items, setItems] = useState(getInitialState);

    useEffect(() => {
        localStorage.setItem('items', JSON.stringify(items));
    }, [items]);

    const createTodo = (newTodo) => {
        setItems(prevTodos => [...prevTodos, { ...newTodo, id: Date.now()}]);
    };

    const checkTodo = (id) => {
        setItems(items =>
            items.map(todo =>
                (todo.id === id ? { ...todo, isChecked: !todo.isChecked } : todo)
            )
        );
    };

    return [items, createTodo, checkTodo];
}

export default useTodos;
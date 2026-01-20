'use client';
import { useState } from 'react';
import ToDoItem from '@components/ToDoItem';
import styles from '@styles/todoForm.module.css';

const initialData = [
  {
    id: 0,
    title: 'to do smth',
    completed: false,
    createdAt: Date.now(),
  },
  {
    id: 1,
    title: 'not to do smth',
    completed: true,
    createdAt: Date.now(),
  },
];

const ToDoForm = () => {
  const [todos, setTodos] = useState(initialData);
  const [title, setTitle] = useState('');

  const nextId = todos.length ? Math.max(...todos.map((t) => t.id)) + 1 : 0;

  const addTodo = (e) => {
    e.preventDefault();

    if (!title.trim()) return;

    const newTodo = {
      id: nextId,
      title,
      completed: false,
      createdAt: Date.now(),
    };

    setTodos((prev) => [...prev, newTodo]);
    setTitle('');
  };

  const deleteTodo = (id) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  };

  const toggleTodo = (id) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    );
  };

  const editTodo = (id) => {
    const newTitle = prompt('Edit todo');
    if (!newTitle) return;

    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, title: newTitle } : todo,
      ),
    );
  };

  return (
    <div className={styles.body}>
      <form onSubmit={addTodo}>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder='New task...'
        />
        <button type='submit'>Add</button>
      </form>

      <ul className={styles.list}>
        {[...todos]
          .sort((a, b) => a.id - b.id)
          .map((todo) => (
            <ToDoItem
              key={todo.id}
              todo={todo}
              onDelete={deleteTodo}
              onToggle={toggleTodo}
              onEdit={editTodo}
            />
          ))}
      </ul>
    </div>
  );
};

export default ToDoForm;

import styles from '@styles/todoItem.module.css';
import { Delete, Done, Edit, NotDone } from '@components/Icons';

const ToDoItem = ({ todo, onDelete, onToggle, onEdit }) => {
  return (
    <li className={styles.item}>
      <div className={styles.status}>
        {todo.completed ? <Done /> : <NotDone />}
      </div>

      <span className={todo.completed && `${styles.completedTask}`}>
        {todo.title}
      </span>

      <small>{new Date(todo.createdAt).toLocaleString()}</small>
      <div className={styles.actions}>
        <button className={styles.actionBtn} onClick={() => onToggle(todo.id)}>
          {todo.completed ? '↩️' : '✔️'}
        </button>

        <button className={styles.actionBtn} onClick={() => onEdit(todo.id)}>
          <Edit />
        </button>

        <button className={styles.actionBtn} onClick={() => onDelete(todo.id)}>
          <Delete />
        </button>
      </div>
    </li>
  );
};

export default ToDoItem;

import Image from 'next/image';
import styles from '@styles/page.module.css';
import ToDoForm from '@components/ToDoForm';

export default function Home() {
  return (
    <main className={styles.main}>
      <h1 className={styles.mainTitle}>
        ToDo App by <span className={styles.highlight}>wannabedigital</span>
      </h1>
      <ToDoForm />
    </main>
  );
}

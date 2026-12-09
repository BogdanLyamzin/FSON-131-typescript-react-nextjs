import styles from "./Header.module.css";

export function Header() {
  return (
    <header>
      <h1 className={styles.title}>Budget Planner</h1>
      <p>Manage your monthly expenses</p>
    </header>
  );
}

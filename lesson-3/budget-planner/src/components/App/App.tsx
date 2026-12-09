import { Header } from "../Header/Header";
import { BudgetSummary } from "../BudgetSummary/BudgetSummary";
import { ExpensesList } from "../ExpensesList/ExpensesList";

import styles from "./App.module.css";

export function App() {
  return (
    <div className={styles.container}>
      <Header />
      <main className={styles.main}>
        <BudgetSummary />
        <ExpensesList />
      </main>
    </div>
  );
}

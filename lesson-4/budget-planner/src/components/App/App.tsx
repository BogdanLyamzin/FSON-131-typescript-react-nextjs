import { useState } from "react";

import { Header } from "../Header/Header";
import { BudgetSummary } from "../BudgetSummary/BudgetSummary";
import { ExpensesList } from "../ExpensesList/ExpensesList";
import type { Expense } from "@/types/budget";

// import { ButtonWithCounter } from "../ButtonWithCounter/ButtonWithCounter";

import styles from "./App.module.css";

const initialAmounts = {
  food: 150,
  transport: 50,
  entertaiment: 50,
  other: 150,
};

type ExpenseCategory = keyof typeof initialAmounts;

const resetAmounts: typeof initialAmounts = {
  food: 0,
  transport: 0,
  entertaiment: 0,
  other: 0,
};

export function App() {
  const [amounts, setAmounts] = useState({ ...initialAmounts });

  const handleResetExpenses = () => {
    setAmounts({ ...resetAmounts });
  };

  const handleChangeExpense = (title: string, delta: number): void => {
    const key = title.toLowerCase() as ExpenseCategory;
    setAmounts((prevAmounts) => ({
      ...prevAmounts,
      [key]: Math.max(0, prevAmounts[key] + delta),
    }));
  };

  const list: Expense[] = [
    {
      id: 1,
      title: "Food",
      amount: amounts.food,
    },
    {
      id: 2,
      title: "Transport",
      amount: amounts.transport,
    },
    {
      id: 3,
      title: "Entertaiment",
      amount: amounts.entertaiment,
    },
    {
      id: 4,
      title: "Other",
      amount: amounts.other,
    },
  ];

  const expenses = Object.values(amounts).reduce(
    (total, amount) => total + amount,
    0,
  );

  return (
    <div className={styles.container}>
      {/* <ButtonWithCounter /> */}
      <Header />
      <main className={styles.main}>
        <BudgetSummary
          expenses={expenses}
          onResetExpense={handleResetExpenses}
        />
        <ExpensesList list={list} onChangeExpense={handleChangeExpense} />
      </main>
    </div>
  );
}

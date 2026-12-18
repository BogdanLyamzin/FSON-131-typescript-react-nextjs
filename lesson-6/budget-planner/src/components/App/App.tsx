import { useState, useEffect } from "react";

import { Header } from "../Header/Header";
import { BudgetSummary } from "../BudgetSummary/BudgetSummary";
import { ExpenseForm } from "../ExpenseForm/ExpenseForm";
import { ExpensesList } from "../ExpensesList/ExpensesList";
import { CurrencyConverter } from "../CurrencyConverter/CurrencyConverter";
import type { Expense } from "@/types/budget";

import { initialAmounts } from "./data";

import type { ExpenseCategory } from "./data";

import styles from "./App.module.css";

export function App() {
  const [amounts, setAmounts] = useState(() => {
    const saved = localStorage.getItem("expenses");
    if (!saved) return { ...initialAmounts };
    try {
      const data = JSON.parse(saved);
      if (data !== null && typeof data === "object" && !Array.isArray(data)) {
        return data;
      }
      return { ...initialAmounts };
    } catch {
      return { ...initialAmounts };
    }
  });

  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(amounts));
  }, [amounts]);

  const handleResetExpenses = () => {
    setAmounts({ ...initialAmounts });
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
      <Header />
      <main className={styles.main}>
        <BudgetSummary
          expenses={expenses}
          onResetExpense={handleResetExpenses}
        />
        <div className={styles.dashboard}>
          <ExpensesList list={list} onChangeExpense={handleChangeExpense} />
          <div className={styles.forms}>
            <ExpenseForm
              expenses={expenses}
              onSubmit={({ category, amount }) =>
                handleChangeExpense(category, amount)
              }
            />
            <CurrencyConverter expenses={expenses} />
          </div>
        </div>
      </main>
    </div>
  );
}

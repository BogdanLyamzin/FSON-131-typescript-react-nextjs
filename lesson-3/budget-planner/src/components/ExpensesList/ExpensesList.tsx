import { Section } from "../Section/Section";
import { ExpenseCard } from "./ExpenseCard/ExpenseCard";

import { expenses } from "../../data/expenses";

export function ExpensesList() {
  const elements = expenses.map((expense) => (
    <ExpenseCard
      key={expense.id}
      title={expense.title}
      amount={expense.amount}
    />
  ));

  return <Section title="Expenses">{elements}</Section>;
}

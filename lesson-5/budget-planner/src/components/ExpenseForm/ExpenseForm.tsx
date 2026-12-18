import { useState, useId, type ChangeEvent } from "react";
import { Plus } from "lucide-react";
import { Section } from "../Section/Section";
import styles from "./ExpenseForm.module.css";

type ExpenseType = {
  amount: number;
  category: string;
};

type ExpenseFormProps = {
  expenses: number;
  onSubmit: (expense: ExpenseType) => void;
};

export function ExpenseForm({ expenses, onSubmit }: ExpenseFormProps) {
  const [amount, setAmount] = useState("");

  const amountId = useId();

  const handleSubmit = (formData: FormData) => {
    const category = formData.get("category");
    const amount = Number(formData.get("amount"));

    if (typeof category !== "string") {
      throw new Error("Category must be selected");
    }

    if (!Number.isFinite(amount) || amount <= 0) {
      throw new Error("amount must be positive finite number");
    }
    onSubmit({ category, amount });
    setAmount("");
  };

  const handleAmountChange = (event: ChangeEvent<HTMLInputElement>) => {
    setAmount(event.currentTarget.value);
  };

  return (
    <Section title="Add expense">
      <form className={styles.form} action={handleSubmit}>
        <div className={styles.fields}>
          <label className={styles.field} htmlFor={amountId}>
            Amount ($)
            <input
              onChange={handleAmountChange}
              type="number"
              name="amount"
              id={amountId}
              placeholder="Amount"
            />
          </label>
          <label className={styles.field}>
            Category
            <select name="category" defaultValue="food">
              <option value="food">Food</option>
              <option value="transport">Transport</option>
              <option value="entertaiment">Entertaiment</option>
              <option value="other">Other</option>
            </select>
          </label>
        </div>
        <button type="submit">
          <Plus size={18} aria-hidden="true" />
          Add expense
        </button>
        <p className={styles.total}>
          <span>Total after adding expense</span>
          <strong>{expenses + Number(amount)} $</strong>
        </p>
      </form>
    </Section>
  );
}

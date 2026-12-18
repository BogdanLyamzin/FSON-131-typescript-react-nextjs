import { ArrowLeftRight, LoaderCircle } from "lucide-react";
import styles from "./CurrencyForm.module.css";

type CurrencyFormProps = {
  currency: string;
  onCurrencyChange: (currency: string) => void;
  isLoading: boolean;
};

export function CurrencyForm({
  currency,
  onCurrencyChange,
  isLoading,
}: CurrencyFormProps) {
  return (
    <label className={styles.field}>
      Currency
      <select
        onChange={(event) => onCurrencyChange(event.target.value)}
        name="currency"
        value={currency}
        disabled={isLoading}
      >
        <option value="USD">USD</option>
        <option value="EUR">EUR</option>
        <option value="GBP">GBP</option>
        <option value="PLN">PLN</option>
        <option value="UAH">UAH</option>
      </select>
    </label>
  );
}

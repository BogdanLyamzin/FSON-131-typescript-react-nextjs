import { ArrowLeftRight, LoaderCircle } from "lucide-react";
import styles from "./CurrencySelect.module.css";

type CurrencySelectProps = {
  currency: string;
  onCurrencyChange: (currency: string) => void;
  isLoading: boolean;
};

export function CurrencySelect({
  currency,
  onCurrencyChange,
  isLoading,
}: CurrencySelectProps) {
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

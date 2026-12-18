import { ArrowLeftRight, LoaderCircle } from "lucide-react";
import styles from "./CurrencyForm.module.css";

type CurrencyFormProps = {
  onConvert: (currency: string) => void;
  isLoading: boolean;
};

export function CurrencyForm({ onConvert, isLoading }: CurrencyFormProps) {
  const handleFormSubmit = (formData: FormData) => {
    const currency = formData.get("currency");
    if (typeof currency !== "string") {
      return;
    }

    onConvert(currency);
  };

  return (
    <form className={styles.form} action={handleFormSubmit}>
      <label className={styles.field}>
        Currency
        <select name="currency">
          <option value="USD">USD</option>
          <option value="EUR">EUR</option>
          <option value="GBP">GBP</option>
          <option value="PLN">PLN</option>
          <option value="UAH">UAH</option>
        </select>
      </label>
      <button type="submit" disabled={isLoading}>
        {isLoading ? (
          <LoaderCircle className={styles.spinner} size={18} aria-hidden="true" />
        ) : (
          <ArrowLeftRight size={18} aria-hidden="true" />
        )}
        {isLoading ? "Converting..." : "Convert"}
      </button>
    </form>
  );
}

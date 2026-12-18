import { CircleAlert } from "lucide-react";
import { useState, useEffect } from "react";

import { CurrencySelect } from "../CurrencySelect/CurrencySelect";
import { Section } from "../Section/Section";

import { fetchExchangeRate } from "../../services/currencyService";

import type { ExchangeRate } from "@/types/currency";
import styles from "./CurrencyConverter.module.css";

type CurrencyConverterProps = {
  expenses: number;
};

export function CurrencyConverter({ expenses }: CurrencyConverterProps) {
  const [currency, setCurrency] = useState("USD");
  const [exchangeRate, setExchangeRate] = useState<ExchangeRate | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isError, setIsError] = useState<boolean>(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsLoading(true);
        setIsError(false);
        setExchangeRate(null);
        const data = await fetchExchangeRate(currency);
        setExchangeRate(data);
      } catch {
        setIsError(true);
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, [currency]);

  const handleCurrencyChange = value => setCurrency(value);

  return (
    <Section title="Currency converter">
      <CurrencySelect currency={currency} onCurrencyChange={handleCurrencyChange} isLoading={isLoading} />

      {isError && (
        <p className={styles.error} role="alert">
          <CircleAlert size={18} aria-hidden="true" />
          Failed to fetch exchange rate. Try again.
        </p>
      )}

      {exchangeRate && (
        <p className={styles.result} role="status">
          <span>Converted expenses</span>
          <strong>
            {(expenses * exchangeRate.rate).toFixed(2)} {exchangeRate.quote}
          </strong>
        </p>
      )}
      {isLoading && <p>Converting...</p>}
    </Section>
  );
}

import clsx from "clsx";
import { ChartPie, PiggyBank, ReceiptText, Wallet } from "lucide-react";
import styles from "./BudgetSummaryStatCard.module.css";

type BudgetSummaryStatCardProps = {
  title: string;
  value: string;
  variant?: "blue" | "orange" | "green" | "red" | "purple";
};

const statIcons = {
  blue: Wallet,
  orange: ReceiptText,
  green: PiggyBank,
  red: PiggyBank,
  purple: ChartPie,
};

export function BudgetSummaryStatCard({
  title,
  value,
  variant = "blue",
}: BudgetSummaryStatCardProps) {
  const Icon = statIcons[variant];

  return (
    <div className={clsx(styles.card, styles[variant])}>
      <div className={styles.heading}>
        <span className={styles.icon} aria-hidden="true">
          <Icon size={19} />
        </span>
        <h3 className={styles.title}>{title}</h3>
      </div>
      <p className={styles.value}>{value}</p>
    </div>
  );
}

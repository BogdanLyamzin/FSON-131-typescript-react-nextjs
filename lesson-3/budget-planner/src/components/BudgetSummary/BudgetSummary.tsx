import { Section } from "../Section/Section";
import { Notifcation } from "../Notifcation/Notifcation";
import { BudgetSummaryStatCard } from "./BudgetSummaryStatCard/BudgetSummaryStatCard";
import { ResetButton } from "../ResetButton/ResetButton";

export function BudgetSummary() {
  const budget = 1000;
  const expenses = 0;
  return (
    <Section title="Budget summary">
      <BudgetSummaryStatCard title="Monthly budget" value={`${budget}$`} />
      <BudgetSummaryStatCard title="Total expenses" value={`${expenses}$`} />
      <BudgetSummaryStatCard title="Remaining budget" value={`${budget - expenses}$`} />
      <BudgetSummaryStatCard title="Budget used" value={`${(expenses / budget) * 100}%`} />

      <progress value={expenses} max={budget}></progress>
      <Notifcation budget={budget} expenses={expenses} />
      {expenses > 0 && <ResetButton />}
    </Section>
  );
}

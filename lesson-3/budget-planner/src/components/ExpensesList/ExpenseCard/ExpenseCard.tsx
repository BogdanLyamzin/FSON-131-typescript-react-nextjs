type ExpenseCardProps = {
    title: string;
    amount: number;
    currency?: string;
}

export function ExpenseCard({title, amount, currency = "$"}: ExpenseCardProps) {
  return (
    <div>
      <h3>{title}</h3>
      <p>{amount}{currency}</p>
    </div>
  );
}

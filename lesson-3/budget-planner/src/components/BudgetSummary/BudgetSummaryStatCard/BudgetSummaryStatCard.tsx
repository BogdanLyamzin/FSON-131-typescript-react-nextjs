type BudgetSummaryStatCardProps = {
    title: string;
    value: string;
}

export function BudgetSummaryStatCard({title, value}: BudgetSummaryStatCardProps) {
    return (
        <div>
            <h3>{title}</h3>
            <p>{value}</p>
        </div>
    )
}
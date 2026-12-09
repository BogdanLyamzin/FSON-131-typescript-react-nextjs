type NotifcationProps = {
    budget: number;
    expenses: number;
}

export function Notifcation({budget, expenses}: NotifcationProps) {
    if(expenses === 0) {
        return <p>No expenses yet</p>
    }
    if(expenses > budget) {
        return <p>Budget exceeded</p>
    }

    return null;
}
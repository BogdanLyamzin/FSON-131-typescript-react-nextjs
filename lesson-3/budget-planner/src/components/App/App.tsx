import { Header } from "../Header/Header";
import { BudgetSummary } from "../BudgetSummary/BudgetSummary";
import { ExpensesList } from "../ExpensesList/ExpensesList";

import "./App.css";

// JSX - JavaScript XML - роширений синтаксис JavaScript

function App() {
  return (
    <>
     <Header />
      <main>
        <BudgetSummary />
        <ExpensesList />
      </main>
    </>
  );
}

export default App;

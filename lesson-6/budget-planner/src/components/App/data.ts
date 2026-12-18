export const initialAmounts = {
  food: 0,
  transport: 0,
  entertaiment: 0,
  other: 0,
};

export type ExpenseCategory = keyof typeof initialAmounts;
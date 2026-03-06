import { AccountType } from "@prisma/client"

export const MOCK_ACCOUNTS = [
  {
    id: "acc_1",
    name: "Main Checking",
    type: AccountType.CHECKING,
    balance: 5420.50,
  },
  {
    id: "acc_2",
    name: "High Yield Savings",
    type: AccountType.SAVINGS,
    balance: 12500.00,
  },
  {
    id: "acc_3",
    name: "Travel Rewards Card",
    type: AccountType.CREDIT_CARD,
    balance: -1240.20,
  }
]

export const MOCK_TRANSACTIONS = [
  { id: "t1", date: "2026-02-01", description: "Starbucks", amount: -6.50, category: "Dining" },
  { id: "t2", date: "2026-02-02", description: "Amazon", amount: -45.00, category: "Shopping" },
  { id: "t3", date: "2026-02-03", description: "Employer Payroll", amount: 3200.00, category: "Income" },
  { id: "t4", date: "2026-02-04", description: "Rent Payment", amount: -1800.00, category: "Housing" },
  { id: "t5", date: "2026-02-05", description: "Whole Foods", amount: -120.30, category: "Groceries" },
  { id: "t6", date: "2026-02-06", description: "Netflix Subscription", amount: -19.99, category: "Entertainment" },
  { id: "t7", date: "2026-02-07", description: "Uber Ride", amount: -25.00, category: "Transport" },
]

export const MOCK_INSIGHTS = [
  {
    title: "Anomaly Detected",
    description: "Your spending on 'Transport' is 40% higher than your 6-month average.",
    type: "warning"
  },
  {
    title: "Savings Opportunity",
    description: "Moving $5,000 to your High Yield account could earn you an extra $22/month.",
    type: "suggestion"
  },
  {
    title: "Cash Flow Alert",
    description: "Based on current trends, you will have $1,200 remaining at the end of the month.",
    type: "info"
  }
]

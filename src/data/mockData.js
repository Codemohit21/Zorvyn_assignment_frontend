export const initialTransactions = [
  {
    id: '1',
    date: '2023-10-01',
    amount: 5000,
    category: 'Salary',
    type: 'income',
    description: 'Tech Corp Monthly Salary'
  },
  {
    id: '2',
    date: '2023-10-03',
    amount: 150.50,
    category: 'Groceries',
    type: 'expense',
    description: 'Whole Foods Market'
  },
  {
    id: '3',
    date: '2023-10-05',
    amount: 1200,
    category: 'Housing',
    type: 'expense',
    description: 'Monthly Rent'
  },
  {
    id: '4',
    date: '2023-10-08',
    amount: 60,
    category: 'Entertainment',
    type: 'expense',
    description: 'Netflix & Spotify'
  },
  {
    id: '5',
    date: '2023-10-12',
    amount: 45.20,
    category: 'Transport',
    type: 'expense',
    description: 'Uber Rides'
  },
  {
    id: '6',
    date: '2023-10-15',
    amount: 800,
    category: 'Freelance',
    type: 'income',
    description: 'Web Design Project'
  },
  {
    id: '7',
    date: '2023-10-20',
    amount: 250,
    category: 'Shopping',
    type: 'expense',
    description: 'Amazon Purchases'
  },
  {
    id: '8',
    date: '2023-10-25',
    amount: 120,
    category: 'Utilities',
    type: 'expense',
    description: 'Electric & Water Bill'
  }
];

export const INCOME_CATEGORIES = [
  'Salary',
  'Freelance',
  'Investments',
  'Other'
];

export const EXPENSE_CATEGORIES = [
  'Housing',
  'Groceries',
  'Transport',
  'Entertainment',
  'Shopping',
  'Utilities',
  'Health',
  'Other'
];

export const CATEGORIES = [...new Set([...INCOME_CATEGORIES, ...EXPENSE_CATEGORIES])];

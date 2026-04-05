/**
 * Transforms an array of transactions into a running balance grouped by date.
 */
export const transformTransactionsToChartData = (transactions) => {
  if (!transactions || transactions.length === 0) return [];
  
  // 1. Group by date and sum income/expense
  const groupedByDate = transactions.reduce((acc, t) => {
    if (!t.date || typeof t.amount !== 'number') return acc;
    
    // We expect ISO date or YYYY-MM-DD
    const dateStr = t.date.split('T')[0]; 
    if (!acc[dateStr]) {
      acc[dateStr] = { income: 0, expense: 0 };
    }
    
    if (t.type === 'income') acc[dateStr].income += t.amount;
    else if (t.type === 'expense') acc[dateStr].expense += t.amount;
    
    return acc;
  }, {});

  // 2. Sort by date ascending
  const sortedDates = Object.keys(groupedByDate).sort();

  // 3. Compute running balance
  let runningBalance = 0;
  return sortedDates.map(date => {
    const dailyData = groupedByDate[date];
    runningBalance += dailyData.income - dailyData.expense;
    
    return {
      date,
      balance: runningBalance
    };
  });
};

/**
 * Standard Currency Formatter (INR)
 */
export const formatCurrency = (amount) => {
  if (amount === null || amount === undefined || isNaN(amount)) return '';
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 2
  }).format(amount);
};

/**
 * Formats a large number into a highly readable compact format (e.g. 1.5L, 1.2Cr)
 * Note: 'en-IN' automatically uses Lakhs and Crores for compactness
 */
export const formatCompactNumber = (number) => {
  if (number === null || number === undefined || isNaN(number)) return '';
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    notation: 'compact',
    maximumFractionDigits: 1
  }).format(number);
};

/**
 * Aggregates expenses by category, groups small ones (<5%) into "Other", 
 * and calculates percentages.
 */
export const aggregateSpendingData = (transactions) => {
  if (!transactions || transactions.length === 0) return { data: [], total: 0 };
  
  const expenses = transactions.filter(t => t.type === 'expense');
  let total = 0;
  
  const grouped = expenses.reduce((acc, curr) => {
    acc[curr.category] = (acc[curr.category] || 0) + curr.amount;
    total += curr.amount;
    return acc;
  }, {});

  if (total === 0) return { data: [], total: 0 };

  let othersValue = 0;
  const processedData = [];

  for (const [name, value] of Object.entries(grouped)) {
    const percentage = (value / total) * 100;
    // Group categories under 5% OR categories already named 'Other'
    if (percentage < 5 || name === 'Other') {
      othersValue += value;
    } else {
      processedData.push({ name, value, percentage });
    }
  }

  if (othersValue > 0) {
    const othersPercentage = (othersValue / total) * 100;
    // Attempt to merge with an existing "Other" if one existed, else push new
    const existingOther = processedData.find(d => d.name === 'Other');
    if (existingOther) {
       existingOther.value += othersValue;
       existingOther.percentage += othersPercentage;
    } else {
       processedData.push({ name: 'Other', value: othersValue, percentage: othersPercentage });
    }
  }

  processedData.sort((a, b) => b.value - a.value);

  return { data: processedData, total };
};

import { useMemo, useState } from 'react';
import { Box } from '@mui/material';
import { Sidebar, type AppSection } from '../components/layout/Sidebar';
import { DashboardPage } from '../features/dashboard/DashboardPage';
import { TransactionsPage } from '../features/transactions/TransactionsPage';
import { SavingsPage } from '../features/savings/SavingsPage';
import type { SavingsGoal, Transaction } from '../types';

const initialTransactions: Transaction[] = [
  { id: '1', title: 'Wynagrodzenie', amount: 10200, type: 'income', frequency: 'recurring', category: 'Pensja', month: 'IV' },
  { id: '2', title: 'Najem mieszkania', amount: 3100, type: 'expense', frequency: 'recurring', category: 'Mieszkanie', month: 'IV' },
  { id: '3', title: 'Zakupy spożywcze', amount: 1400, type: 'expense', frequency: 'recurring', category: 'Jedzenie', month: 'IV' },
  { id: '4', title: 'Premia kwartalna', amount: 2400, type: 'income', frequency: 'one-time', category: 'Premie', month: 'III' }
];

const initialGoals: SavingsGoal[] = [
  { id: 'g1', name: 'IKE', yearlyTarget: 12000, contributed: 6900 },
  { id: 'g2', name: 'IKZE', yearlyTarget: 9000, contributed: 4300 }
];

export const App = () => {
  const [section, setSection] = useState<AppSection>('dashboard');
  const [transactions, setTransactions] = useState(initialTransactions);
  const [goals, setGoals] = useState(initialGoals);

  const page = useMemo(() => {
    if (section === 'transactions') {
      return (
        <TransactionsPage
          transactions={transactions}
          onAdd={(transaction) => setTransactions((list) => [...list, { ...transaction, id: crypto.randomUUID() }])}
        />
      );
    }

    if (section === 'savings') {
      return (
        <SavingsPage
          goals={goals}
          onAddGoal={(goal) => setGoals((list) => [...list, { ...goal, id: crypto.randomUUID() }])}
          onDeposit={(id, amount) =>
            setGoals((list) => list.map((goal) => (goal.id === id ? { ...goal, contributed: goal.contributed + amount } : goal)))
          }
        />
      );
    }

    return <DashboardPage transactions={transactions} goals={goals} />;
  }, [goals, section, transactions]);

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: 'background.default' }}>
      <Sidebar active={section} onSelect={setSection} />
      <Box component="main" sx={{ flex: 1, p: 3, minWidth: 0 }}>
        {page}
      </Box>
    </Box>
  );
};

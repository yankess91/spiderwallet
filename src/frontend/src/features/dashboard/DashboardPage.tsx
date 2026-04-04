import { Card, CardContent, Stack, Typography } from '@mui/material';
import Grid from '@mui/material/Grid';
import { Area, AreaChart, Bar, BarChart, CartesianGrid, Line, LineChart, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import type { SavingsGoal, Transaction } from '../../types';

interface Props {
  transactions: Transaction[];
  goals: SavingsGoal[];
}

export const DashboardPage = ({ transactions, goals }: Props) => {
  const months = ['I', 'II', 'III', 'IV'];

  const monthly = months.map((month) => {
    const list = transactions.filter((x) => x.month === month);
    const income = list.filter((x) => x.type === 'income').reduce((acc, x) => acc + x.amount, 0);
    const expense = list.filter((x) => x.type === 'expense').reduce((acc, x) => acc + x.amount, 0);
    const savings = Math.max(0, income - expense);
    return { month, income, expense, savings };
  });

  const categoryMap = new Map<string, number>();
  transactions
    .filter((x) => x.type === 'expense')
    .forEach((x) => categoryMap.set(x.category, (categoryMap.get(x.category) ?? 0) + x.amount));

  const categoryTotal = Array.from(categoryMap.values()).reduce((a, b) => a + b, 0);
  const categoryShare = Array.from(categoryMap.entries()).map(([name, value]) => ({
    name,
    value: categoryTotal ? Math.round((value / categoryTotal) * 100) : 0
  }));

  const totalIncome = monthly.reduce((a, b) => a + b.income, 0);
  const totalExpense = monthly.reduce((a, b) => a + b.expense, 0);
  const totalTarget = goals.reduce((a, b) => a + b.yearlyTarget, 0);
  const totalContributed = goals.reduce((a, b) => a + b.contributed, 0);

  return (
    <Stack spacing={3}>
      <Typography variant="h4" fontWeight={700}>SpiderWallet Premium Dashboard</Typography>

      <Grid container spacing={2}>
        {[
          { label: 'Przychody', value: `${totalIncome.toLocaleString('pl-PL')} zł` },
          { label: 'Wydatki', value: `${totalExpense.toLocaleString('pl-PL')} zł` },
          { label: 'Bilans', value: `${(totalIncome - totalExpense).toLocaleString('pl-PL')} zł` },
          { label: 'IKE/IKZE', value: `${totalTarget ? Math.round((totalContributed / totalTarget) * 100) : 0}% celu` }
        ].map((kpi) => (
          <Grid key={kpi.label} size={{ xs: 12, md: 3 }}>
            <Card><CardContent><Typography color="text.secondary">{kpi.label}</Typography><Typography variant="h5">{kpi.value}</Typography></CardContent></Card>
          </Grid>
        ))}
      </Grid>

      <Grid container spacing={2}>
        <Grid size={{ xs: 12, md: 7 }}>
          <Card><CardContent><Typography variant="h6">Trendy MoM</Typography>
            <ResponsiveContainer width="100%" height={280}>
              <LineChart data={monthly}><CartesianGrid strokeDasharray="3 3" /><XAxis dataKey="month" /><YAxis /><Tooltip /><Line type="monotone" dataKey="income" /><Line type="monotone" dataKey="expense" /></LineChart>
            </ResponsiveContainer>
          </CardContent></Card>
        </Grid>
        <Grid size={{ xs: 12, md: 5 }}>
          <Card><CardContent><Typography variant="h6">Udział kategorii</Typography>
            <ResponsiveContainer width="100%" height={280}><PieChart><Pie data={categoryShare} dataKey="value" cx="50%" cy="50%" outerRadius={90} /><Tooltip /></PieChart></ResponsiveContainer>
          </CardContent></Card>
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <Card><CardContent><Typography variant="h6">Plan vs wykonanie</Typography>
            <ResponsiveContainer width="100%" height={250}><BarChart data={monthly}><CartesianGrid strokeDasharray="3 3" /><XAxis dataKey="month" /><YAxis /><Tooltip /><Bar dataKey="expense" /><Bar dataKey="savings" /></BarChart></ResponsiveContainer>
          </CardContent></Card>
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <Card><CardContent><Typography variant="h6">Prognoza oszczędności</Typography>
            <ResponsiveContainer width="100%" height={250}><AreaChart data={monthly}><CartesianGrid strokeDasharray="3 3" /><XAxis dataKey="month" /><YAxis /><Tooltip /><Area type="monotone" dataKey="savings" /></AreaChart></ResponsiveContainer>
          </CardContent></Card>
        </Grid>
      </Grid>
    </Stack>
  );
};

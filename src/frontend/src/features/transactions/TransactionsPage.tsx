import { FormEvent, useMemo, useState } from 'react';
import { Button, Card, CardContent, Chip, MenuItem, Stack, TextField, Typography } from '@mui/material';
import Grid from '@mui/material/Grid';
import type { Transaction, TransactionFrequency, TransactionType } from '../../types';

interface Props {
  transactions: Transaction[];
  onAdd: (transaction: Omit<Transaction, 'id'>) => void;
}

const emptyForm: Omit<Transaction, 'id'> = {
  title: '',
  amount: 0,
  category: 'Inne',
  type: 'expense',
  frequency: 'one-time',
  month: 'IV'
};

export const TransactionsPage = ({ transactions, onAdd }: Props) => {
  const [form, setForm] = useState(emptyForm);

  const totals = useMemo(() => {
    const income = transactions.filter((x) => x.type === 'income').reduce((acc, x) => acc + x.amount, 0);
    const expense = transactions.filter((x) => x.type === 'expense').reduce((acc, x) => acc + x.amount, 0);
    return { income, expense, balance: income - expense };
  }, [transactions]);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!form.title.trim() || form.amount <= 0) {
      return;
    }

    onAdd(form);
    setForm(emptyForm);
  };

  return (
    <Stack spacing={3}>
      <Typography variant="h4" fontWeight={700}>Przychody i wydatki</Typography>

      <Grid container spacing={2}>
        <Grid size={{ xs: 12, md: 4 }}><Card><CardContent><Typography color="text.secondary">Przychody</Typography><Typography variant="h5">{totals.income.toLocaleString('pl-PL')} zł</Typography></CardContent></Card></Grid>
        <Grid size={{ xs: 12, md: 4 }}><Card><CardContent><Typography color="text.secondary">Wydatki</Typography><Typography variant="h5">{totals.expense.toLocaleString('pl-PL')} zł</Typography></CardContent></Card></Grid>
        <Grid size={{ xs: 12, md: 4 }}><Card><CardContent><Typography color="text.secondary">Bilans</Typography><Typography variant="h5">{totals.balance.toLocaleString('pl-PL')} zł</Typography></CardContent></Card></Grid>
      </Grid>

      <Card>
        <CardContent component="form" onSubmit={handleSubmit}>
          <Stack spacing={2}>
            <Typography variant="h6">Dodaj pozycję</Typography>
            <Grid container spacing={2}>
              <Grid size={{ xs: 12, md: 3 }}><TextField label="Nazwa" fullWidth value={form.title} onChange={(e) => setForm((x) => ({ ...x, title: e.target.value }))} /></Grid>
              <Grid size={{ xs: 12, md: 2 }}><TextField label="Kwota" type="number" fullWidth value={form.amount || ''} onChange={(e) => setForm((x) => ({ ...x, amount: Number(e.target.value) }))} /></Grid>
              <Grid size={{ xs: 12, md: 2 }}><TextField select label="Typ" fullWidth value={form.type} onChange={(e) => setForm((x) => ({ ...x, type: e.target.value as TransactionType }))}><MenuItem value="income">Przychód</MenuItem><MenuItem value="expense">Wydatek</MenuItem></TextField></Grid>
              <Grid size={{ xs: 12, md: 2 }}><TextField select label="Częstotliwość" fullWidth value={form.frequency} onChange={(e) => setForm((x) => ({ ...x, frequency: e.target.value as TransactionFrequency }))}><MenuItem value="one-time">Jednorazowo</MenuItem><MenuItem value="recurring">Cyklicznie</MenuItem><MenuItem value="range">Od-do</MenuItem></TextField></Grid>
              <Grid size={{ xs: 12, md: 2 }}><TextField label="Kategoria" fullWidth value={form.category} onChange={(e) => setForm((x) => ({ ...x, category: e.target.value }))} /></Grid>
              <Grid size={{ xs: 12, md: 1 }}><TextField label="Miesiąc" fullWidth value={form.month} onChange={(e) => setForm((x) => ({ ...x, month: e.target.value }))} /></Grid>
            </Grid>
            <Button type="submit" variant="contained">Dodaj</Button>
          </Stack>
        </CardContent>
      </Card>

      <Card>
        <CardContent>
          <Typography variant="h6" sx={{ mb: 2 }}>Lista transakcji</Typography>
          <Stack spacing={1.5}>
            {transactions.map((transaction) => (
              <Stack key={transaction.id} direction="row" alignItems="center" justifyContent="space-between">
                <Stack>
                  <Typography fontWeight={600}>{transaction.title}</Typography>
                  <Typography variant="body2" color="text.secondary">{transaction.category} • {transaction.month}</Typography>
                </Stack>
                <Stack direction="row" spacing={1} alignItems="center">
                  <Chip size="small" label={transaction.frequency} />
                  <Typography color={transaction.type === 'income' ? 'success.main' : 'error.main'} fontWeight={600}>
                    {transaction.type === 'income' ? '+' : '-'}{transaction.amount.toLocaleString('pl-PL')} zł
                  </Typography>
                </Stack>
              </Stack>
            ))}
          </Stack>
        </CardContent>
      </Card>
    </Stack>
  );
};

import { FormEvent, useMemo, useState } from 'react';
import { Button, Card, CardContent, LinearProgress, Stack, TextField, Typography } from '@mui/material';
import Grid from '@mui/material/Grid';
import type { SavingsGoal } from '../../types';

interface Props {
  goals: SavingsGoal[];
  onAddGoal: (goal: Omit<SavingsGoal, 'id'>) => void;
  onDeposit: (id: string, amount: number) => void;
}

export const SavingsPage = ({ goals, onAddGoal, onDeposit }: Props) => {
  const [newGoal, setNewGoal] = useState({ name: '', yearlyTarget: 0 });
  const [deposit, setDeposit] = useState<Record<string, string>>({});

  const summary = useMemo(() => {
    const totalTarget = goals.reduce((acc, x) => acc + x.yearlyTarget, 0);
    const totalContributed = goals.reduce((acc, x) => acc + x.contributed, 0);
    return { totalTarget, totalContributed, share: totalTarget ? Math.round((totalContributed / totalTarget) * 100) : 0 };
  }, [goals]);

  const handleAdd = (event: FormEvent) => {
    event.preventDefault();
    if (!newGoal.name.trim() || newGoal.yearlyTarget <= 0) {
      return;
    }

    onAddGoal({ ...newGoal, contributed: 0 });
    setNewGoal({ name: '', yearlyTarget: 0 });
  };

  return (
    <Stack spacing={3}>
      <Typography variant="h4" fontWeight={700}>Oszczędności / IKE / IKZE</Typography>

      <Grid container spacing={2}>
        <Grid size={{ xs: 12, md: 4 }}><Card><CardContent><Typography color="text.secondary">Wpłacono łącznie</Typography><Typography variant="h5">{summary.totalContributed.toLocaleString('pl-PL')} zł</Typography></CardContent></Card></Grid>
        <Grid size={{ xs: 12, md: 4 }}><Card><CardContent><Typography color="text.secondary">Cel roczny</Typography><Typography variant="h5">{summary.totalTarget.toLocaleString('pl-PL')} zł</Typography></CardContent></Card></Grid>
        <Grid size={{ xs: 12, md: 4 }}><Card><CardContent><Typography color="text.secondary">Status</Typography><Typography variant="h5">{summary.share}%</Typography></CardContent></Card></Grid>
      </Grid>

      <Card>
        <CardContent component="form" onSubmit={handleAdd}>
          <Stack spacing={2} direction={{ xs: 'column', md: 'row' }}>
            <TextField label="Nazwa celu" value={newGoal.name} onChange={(e) => setNewGoal((x) => ({ ...x, name: e.target.value }))} fullWidth />
            <TextField label="Cel roczny" type="number" value={newGoal.yearlyTarget || ''} onChange={(e) => setNewGoal((x) => ({ ...x, yearlyTarget: Number(e.target.value) }))} fullWidth />
            <Button type="submit" variant="contained">Dodaj cel</Button>
          </Stack>
        </CardContent>
      </Card>

      <Grid container spacing={2}>
        {goals.map((goal) => {
          const progress = Math.min(100, Math.round((goal.contributed / goal.yearlyTarget) * 100));
          return (
            <Grid size={{ xs: 12, md: 6 }} key={goal.id}>
              <Card>
                <CardContent>
                  <Typography variant="h6">{goal.name}</Typography>
                  <Typography color="text.secondary">{goal.contributed.toLocaleString('pl-PL')} / {goal.yearlyTarget.toLocaleString('pl-PL')} zł</Typography>
                  <LinearProgress sx={{ my: 2, height: 10, borderRadius: 10 }} variant="determinate" value={progress} />
                  <Stack direction="row" spacing={1}>
                    <TextField label="Wpłata" type="number" size="small" value={deposit[goal.id] ?? ''} onChange={(e) => setDeposit((x) => ({ ...x, [goal.id]: e.target.value }))} />
                    <Button
                      variant="outlined"
                      onClick={() => {
                        const value = Number(deposit[goal.id] ?? 0);
                        if (value > 0) {
                          onDeposit(goal.id, value);
                          setDeposit((x) => ({ ...x, [goal.id]: '' }));
                        }
                      }}
                    >
                      Dodaj wpłatę
                    </Button>
                  </Stack>
                </CardContent>
              </Card>
            </Grid>
          );
        })}
      </Grid>
    </Stack>
  );
};

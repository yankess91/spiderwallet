import { Card, CardContent, Grid, Stack, Typography } from '@mui/material';
import { AreaChart, Area, BarChart, Bar, CartesianGrid, Line, LineChart, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

const monthly = [
  { month: 'I', income: 9000, expense: 6700, savings: 1300 },
  { month: 'II', income: 8600, expense: 6400, savings: 1200 },
  { month: 'III', income: 9400, expense: 7000, savings: 1500 },
  { month: 'IV', income: 10200, expense: 7200, savings: 1700 }
];

const categoryShare = [
  { name: 'Mieszkanie', value: 38 },
  { name: 'Jedzenie', value: 18 },
  { name: 'Transport', value: 12 },
  { name: 'Inne', value: 32 }
];

export const DashboardPage = () => (
  <Stack spacing={3}>
    <Typography variant="h4" fontWeight={700}>SpiderWallet Premium Dashboard</Typography>

    <Grid container spacing={2}>
      {[
        { label: 'Przychody', value: '25 000 zł' },
        { label: 'Wydatki', value: '17 200 zł' },
        { label: 'Bilans', value: '+7 800 zł' },
        { label: 'IKE/IKZE', value: '61% celu' }
      ].map((kpi) => (
        <Grid key={kpi.label} item xs={12} md={3}>
          <Card><CardContent><Typography color="text.secondary">{kpi.label}</Typography><Typography variant="h5">{kpi.value}</Typography></CardContent></Card>
        </Grid>
      ))}
    </Grid>

    <Grid container spacing={2}>
      <Grid item xs={12} md={7}>
        <Card><CardContent><Typography variant="h6">Trendy MoM</Typography>
          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={monthly}><CartesianGrid strokeDasharray="3 3" /><XAxis dataKey="month" /><YAxis /><Tooltip /><Line type="monotone" dataKey="income" /><Line type="monotone" dataKey="expense" /></LineChart>
          </ResponsiveContainer>
        </CardContent></Card>
      </Grid>
      <Grid item xs={12} md={5}>
        <Card><CardContent><Typography variant="h6">Udział kategorii</Typography>
          <ResponsiveContainer width="100%" height={280}><PieChart><Pie data={categoryShare} dataKey="value" cx="50%" cy="50%" outerRadius={90} /><Tooltip /></PieChart></ResponsiveContainer>
        </CardContent></Card>
      </Grid>
      <Grid item xs={12} md={6}>
        <Card><CardContent><Typography variant="h6">Plan vs wykonanie</Typography>
          <ResponsiveContainer width="100%" height={250}><BarChart data={monthly}><CartesianGrid strokeDasharray="3 3" /><XAxis dataKey="month" /><YAxis /><Tooltip /><Bar dataKey="expense" /><Bar dataKey="savings" /></BarChart></ResponsiveContainer>
        </CardContent></Card>
      </Grid>
      <Grid item xs={12} md={6}>
        <Card><CardContent><Typography variant="h6">Prognoza oszczędności</Typography>
          <ResponsiveContainer width="100%" height={250}><AreaChart data={monthly}><CartesianGrid strokeDasharray="3 3" /><XAxis dataKey="month" /><YAxis /><Tooltip /><Area type="monotone" dataKey="savings" /></AreaChart></ResponsiveContainer>
        </CardContent></Card>
      </Grid>
    </Grid>
  </Stack>
);

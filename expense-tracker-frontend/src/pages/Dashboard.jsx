import Box from '@mui/material/Box'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Typography from '@mui/material/Typography'
import LinearProgress from '@mui/material/LinearProgress'
import Avatar from '@mui/material/Avatar'
import CurrencyRupeeIcon from '@mui/icons-material/CurrencyRupee'
import ReceiptLongOutlined from '@mui/icons-material/ReceiptLongOutlined'
import CategoryOutlined from '@mui/icons-material/CategoryOutlined'
import TrendingUpIcon from '@mui/icons-material/TrendingUp'

import StatCard from '../components/StatCard'
import { expenses } from '../data/expenses'
import { getCategoryById } from '../data/categories'
import { formatCurrency } from '../utils/formatCurrency'
import { formatDate } from '../utils/formatDate'
import { filterByMonth, getTotal, getTotalsByCategory } from '../utils/expenseStats'

// Fixed months because our data is static. Later this comes from today's date.
const CURRENT_MONTH = '2026-12'
const LAST_MONTH = '2026-11'

const cardStyle = { border: '1px solid', borderColor: 'divider' }

export default function Dashboard() {
  const thisMonth = filterByMonth(expenses, CURRENT_MONTH)
  const lastMonth = filterByMonth(expenses, LAST_MONTH)

  const thisMonthTotal = getTotal(thisMonth)
  const lastMonthTotal = getTotal(lastMonth)
  const byCategory = getTotalsByCategory(thisMonth)
  const topCategory = byCategory[0]
  const highestExpense = [...thisMonth].sort((a, b) => b.amount - a.amount)[0]

  const recentExpenses = [...expenses]
    .sort((a, b) => b.expense_date.localeCompare(a.expense_date))
    .slice(0, 5)

  return (
    <Box>
      {/* Page title */}
      <Box sx={{ mb: 3 }}>
        <Typography variant="h4" fontWeight={700}>Dashboard</Typography>
        <Typography color="text.secondary">December 2026 overview</Typography>
      </Box>

      {/* Stat cards */}
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', lg: 'repeat(4, 1fr)' },
          gap: 3,
          mb: 3,
        }}
      >
        <StatCard
          title="This Month"
          value={formatCurrency(thisMonthTotal)}
          subtitle={`Last month ${formatCurrency(lastMonthTotal)}`}
          icon={<CurrencyRupeeIcon />}
        />
        <StatCard
          title="Transactions"
          value={thisMonth.length}
          subtitle="this month"
          icon={<ReceiptLongOutlined />}
          color="#00BAD1"
        />
        <StatCard
          title="Top Category"
          value={topCategory?.name ?? '-'}
          subtitle={formatCurrency(topCategory?.total ?? 0)}
          icon={<CategoryOutlined />}
          color="#FF9F43"
        />
        <StatCard
          title="Highest Expense"
          value={formatCurrency(highestExpense?.amount ?? 0)}
          subtitle={highestExpense?.title}
          icon={<TrendingUpIcon />}
          color="#FF4C51"
        />
      </Box>

      {/* Two cards side by side */}
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 3 }}>
        {/* Spending by category */}
        <Card elevation={0} sx={cardStyle}>
          <CardContent>
            <Typography variant="h6" sx={{ mb: 2 }}>Spending by Category</Typography>

            {byCategory.map((category) => {
              const percent = Math.round((category.total / thisMonthTotal) * 100)
              return (
                <Box key={category.category_id} sx={{ mb: 2 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                    <Typography variant="body2">{category.name}</Typography>
                    <Typography variant="body2" fontWeight={600}>
                      {formatCurrency(category.total)} · {percent}%
                    </Typography>
                  </Box>
                  <LinearProgress
                    variant="determinate"
                    value={percent}
                    sx={{
                      height: 8,
                      borderRadius: 4,
                      bgcolor: 'action.hover',
                      '& .MuiLinearProgress-bar': { bgcolor: category.color, borderRadius: 4 },
                    }}
                  />
                </Box>
              )
            })}
          </CardContent>
        </Card>

        {/* Recent expenses */}
        <Card elevation={0} sx={cardStyle}>
          <CardContent>
            <Typography variant="h6" sx={{ mb: 2 }}>Recent Expenses</Typography>

            {recentExpenses.map((expense) => {
              const category = getCategoryById(expense.category_id)
              return (
                <Box
                  key={expense.expense_id}
                  sx={{ display: 'flex', alignItems: 'center', gap: 2, py: 1.25 }}
                >
                  <Avatar variant="rounded" sx={{ bgcolor: category.color, width: 40, height: 40 }}>
                    {category.name[0]}
                  </Avatar>
                  <Box sx={{ flexGrow: 1, minWidth: 0 }}>
                    <Typography fontWeight={600} noWrap>{expense.title}</Typography>
                    <Typography variant="caption" color="text.secondary">
                      {category.name} · {formatDate(expense.expense_date)}
                    </Typography>
                  </Box>
                  <Typography fontWeight={600}>-{formatCurrency(expense.amount)}</Typography>
                </Box>
              )
            })}
          </CardContent>
        </Card>
      </Box>
    </Box>
  )
}
import { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, useColorScheme, TextInput } from 'react-native';
import { useFinanceStore } from '@/store/financeStore';
import { COLORS, SIZES, SHADOWS } from '@/constants/theme';
import { AreaChart, Grid } from 'react-native-svg-charts';
import * as shape from 'd3-shape';
import { PlusCircle, ArrowUpRight, ArrowDownRight, Wallet } from 'lucide-react-native';
import { router } from 'expo-router';

export default function DashboardScreen() {
  const { transactions, monthlyBudget, setMonthlyBudget } = useFinanceStore();
  const theme = useColorScheme() ?? 'light';
  const isDark = theme === 'dark';

  const [budgetInput, setBudgetInput] = useState(monthlyBudget.toString());

  const totalIncome = transactions.filter(t => t.type === 'income').reduce((acc, t) => acc + t.amount, 0);
  const totalExpense = transactions.filter(t => t.type === 'expense').reduce((acc, t) => acc + t.amount, 0);
  const balance = totalIncome - totalExpense;
  const remainingBudget = monthlyBudget - totalExpense;

  const recentTransactions = transactions.slice(0, 3);
  const chartData = [50, 10, 40, 95, 20, 85, 30, 75];

  const bgColor = isDark ? '#111827' : COLORS.background;
  const textColor = isDark ? '#F9FAFB' : COLORS.text;
  const cardColor = isDark ? '#1F2937' : COLORS.surface;
  const mutedColor = isDark ? '#9CA3AF' : COLORS.textLight;

  return (
    <ScrollView style={[styles.container, { backgroundColor: bgColor }]} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <View>
          <Text style={[styles.greeting, { color: mutedColor }]}>Welcome back,</Text>
          <Text style={[styles.balanceTitle, { color: textColor }]}>Your Balance</Text>
        </View>
        <TouchableOpacity style={styles.addButton} onPress={() => router.push('/modal')}>
          <PlusCircle color={COLORS.surface} size={20} />
          <Text style={styles.addButtonText}>Add</Text>
        </TouchableOpacity>
      </View>

      <Text style={[styles.balanceAmount, { color: textColor }]}>${balance.toLocaleString('en-US', { minimumFractionDigits: 2 })}</Text>

      <View style={[styles.budgetCard, { backgroundColor: cardColor }, !isDark && SHADOWS.small]}>
         <View style={styles.budgetHeader}>
            <View style={{flexDirection: 'row', alignItems: 'center', gap: 8}}>
               <Wallet color={COLORS.secondary} size={20} />
               <Text style={[styles.sectionTitle, { color: textColor }]}>Monthly Budget</Text>
            </View>
            <View style={styles.budgetInputContainer}>
               <Text style={[styles.currencySymbol, { color: textColor }]}>$</Text>
               <TextInput 
                  style={[styles.budgetInput, { color: textColor }]} 
                  value={budgetInput} 
                  onChangeText={setBudgetInput}
                  keyboardType="numeric"
                  onEndEditing={() => setMonthlyBudget(Number(budgetInput))}
               />
            </View>
         </View>
         <View style={styles.budgetFooter}>
            <View>
               <Text style={[styles.summaryLabel, { color: mutedColor }]}>Total Expenses</Text>
               <Text style={[styles.summaryValue, { color: textColor }]}>${totalExpense.toLocaleString()}</Text>
            </View>
            <View style={{alignItems: 'flex-end'}}>
               <Text style={[styles.summaryLabel, { color: mutedColor }]}>Remaining Data</Text>
               <Text style={[styles.summaryValue, { color: remainingBudget >= 0 ? COLORS.accent : COLORS.danger }]}>${remainingBudget.toLocaleString()}</Text>
            </View>
         </View>
      </View>

      <View style={styles.summaryContainer}>
        <View style={[styles.summaryCard, { backgroundColor: cardColor }, !isDark && SHADOWS.small]}>
          <View style={[styles.iconBg, { backgroundColor: 'rgba(16, 185, 129, 0.1)' }]}>
            <ArrowUpRight color={COLORS.accent} size={20} />
          </View>
          <Text style={[styles.summaryLabel, { color: mutedColor }]}>Income</Text>
          <Text style={[styles.summaryValue, { color: textColor }]}>${totalIncome.toLocaleString()}</Text>
        </View>
        <View style={[styles.summaryCard, { backgroundColor: cardColor }, !isDark && SHADOWS.small]}>
          <View style={[styles.iconBg, { backgroundColor: 'rgba(239, 68, 68, 0.1)' }]}>
            <ArrowDownRight color={COLORS.danger} size={20} />
          </View>
          <Text style={[styles.summaryLabel, { color: mutedColor }]}>Expenses</Text>
          <Text style={[styles.summaryValue, { color: textColor }]}>${totalExpense.toLocaleString()}</Text>
        </View>
      </View>

      <View style={[styles.chartContainer, { backgroundColor: cardColor }, !isDark && SHADOWS.small]}>
        <Text style={[styles.sectionTitle, { color: textColor, marginBottom: SIZES.md }]}>Spending Trend</Text>
        <AreaChart
          style={{ height: 120 }}
          data={chartData}
          contentInset={{ top: 10, bottom: 10 }}
          curve={shape.curveNatural}
          svg={{ fill: 'rgba(59, 130, 246, 0.2)', stroke: COLORS.secondary, strokeWidth: 2 }}
        >
          <Grid svg={{ stroke: isDark ? '#374151' : '#E5E7EB', strokeDasharray: '4 4' }} />
        </AreaChart>
      </View>

      <View style={styles.recentHeader}>
        <Text style={[styles.sectionTitle, { color: textColor }]}>Recent Activity</Text>
        <TouchableOpacity onPress={() => router.push('/(tabs)/transactions')}>
          <Text style={styles.seeAll}>See All</Text>
        </TouchableOpacity>
      </View>

      {recentTransactions.map((tx) => (
        <View key={tx.id} style={[styles.transactionItem, { backgroundColor: cardColor }, !isDark && SHADOWS.small]}>
          <View style={styles.txLeft}>
            <View style={[styles.txIconContainer, { backgroundColor: tx.type === 'income' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)' }]}>
               {tx.type === 'income' ? <ArrowUpRight color={COLORS.accent} size={20} /> : <ArrowDownRight color={COLORS.danger} size={20} />}
            </View>
            <View>
              <Text style={[styles.txCategory, { color: textColor }]}>{tx.category}</Text>
              <Text style={[styles.txDate, { color: mutedColor }]}>{new Date(tx.date).toLocaleDateString()}</Text>
            </View>
          </View>
          <Text style={[styles.txAmount, { color: tx.type === 'income' ? COLORS.accent : textColor }]}>
            {tx.type === 'income' ? '+' : '-'}${Math.abs(tx.amount).toFixed(2)}
          </Text>
        </View>
      ))}
      <View style={{ height: 30 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: SIZES.lg, paddingTop: SIZES.md },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: SIZES.sm },
  greeting: { fontSize: 14, fontWeight: '500', marginBottom: 4 },
  balanceTitle: { fontSize: 18, fontWeight: '600' },
  balanceAmount: { fontSize: 36, fontWeight: 'bold', marginBottom: SIZES.lg, letterSpacing: -1 },
  addButton: { backgroundColor: COLORS.secondary, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12, paddingVertical: 8, borderRadius: 20, gap: 6 },
  addButtonText: { color: COLORS.surface, fontWeight: '600', fontSize: 14 },
  budgetCard: { padding: SIZES.md, borderRadius: 16, marginBottom: SIZES.lg },
  budgetHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: SIZES.md },
  budgetInputContainer: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(156, 163, 175, 0.1)', paddingHorizontal: 12, paddingVertical: 4, borderRadius: 8 },
  currencySymbol: { fontSize: 16, fontWeight: 'bold', marginRight: 4 },
  budgetInput: { fontSize: 16, fontWeight: 'bold', minWidth: 60, height: 30 },
  budgetFooter: { flexDirection: 'row', justifyContent: 'space-between', borderTopWidth: 1, borderTopColor: 'rgba(156, 163, 175, 0.2)', paddingTop: SIZES.md },
  summaryContainer: { flexDirection: 'row', justifyContent: 'space-between', gap: SIZES.md, marginBottom: SIZES.lg },
  summaryCard: { flex: 1, padding: SIZES.md, borderRadius: 16 },
  iconBg: { width: 36, height: 36, borderRadius: 18, justifyContent: 'center', alignItems: 'center', marginBottom: SIZES.sm },
  summaryLabel: { fontSize: 13, marginBottom: 4 },
  summaryValue: { fontSize: 18, fontWeight: '700' },
  chartContainer: { padding: SIZES.md, borderRadius: 16, marginBottom: SIZES.lg },
  sectionTitle: { fontSize: 18, fontWeight: '600' },
  recentHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: SIZES.md },
  seeAll: { color: COLORS.secondary, fontWeight: '600' },
  transactionItem: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: SIZES.md, borderRadius: 16, marginBottom: SIZES.sm },
  txLeft: { flexDirection: 'row', alignItems: 'center', gap: SIZES.md },
  txIconContainer: { width: 40, height: 40, borderRadius: 20, justifyContent: 'center', alignItems: 'center' },
  txCategory: { fontSize: 16, fontWeight: '600', marginBottom: 2 },
  txDate: { fontSize: 12 },
  txAmount: { fontSize: 16, fontWeight: '700' }
});

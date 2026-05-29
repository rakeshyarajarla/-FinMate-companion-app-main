import { View, Text, StyleSheet, ScrollView, useColorScheme } from 'react-native';
import { useFinanceStore } from '@/store/financeStore';
import { COLORS, SIZES, SHADOWS } from '@/constants/theme';
import { PieChart } from 'react-native-svg-charts';
import { AlertCircle } from 'lucide-react-native';

export default function InsightsScreen() {
  const { transactions } = useFinanceStore();
  const theme = useColorScheme() ?? 'light';
  const isDark = theme === 'dark';
  
  const bgColor = isDark ? '#111827' : COLORS.background;
  const textColor = isDark ? '#F9FAFB' : COLORS.text;
  const cardColor = isDark ? '#1F2937' : COLORS.surface;
  const mutedColor = isDark ? '#9CA3AF' : COLORS.textLight;

  // Calculate expenses by category
  const expenses = transactions.filter(t => t.type === 'expense');
  const categoryTotals: Record<string, number> = {};
  
  expenses.forEach(tx => {
    categoryTotals[tx.category] = (categoryTotals[tx.category] || 0) + tx.amount;
  });

  const generateColor = (index: number) => {
    const defaultColors = [COLORS.danger, COLORS.warning, COLORS.secondary, '#8B5CF6', '#EC4899', '#06B6D4'];
    return defaultColors[index % defaultColors.length];
  }

  const pieData = Object.entries(categoryTotals).map(([key, value], index) => ({
    key,
    value,
    svg: { fill: generateColor(index) },
    arc: { outerRadius: '100%', padAngle: 0.05 },
  })).sort((a, b) => b.value - a.value);

  const totalExpense = expenses.reduce((acc, t) => acc + t.amount, 0);

  return (
    <ScrollView style={[styles.container, { backgroundColor: bgColor }]} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Text style={[styles.headerTitle, { color: textColor }]}>Spending Insights</Text>
      </View>

      {expenses.length === 0 ? (
        <View style={styles.emptyContainer}>
          <AlertCircle color={mutedColor} size={48} />
          <Text style={[styles.emptyText, { color: mutedColor }]}>Not enough data to calculate insights.</Text>
        </View>
      ) : (
        <>
          <View style={[styles.chartCard, { backgroundColor: cardColor }, !isDark && SHADOWS.small]}>
            <Text style={[styles.cardTitle, { color: textColor }]}>Expense Breakdown</Text>
            
            <View style={styles.pieContainer}>
              <PieChart
                style={{ height: 200 }}
                outerRadius={'80%'}
                innerRadius={'50%'}
                data={pieData}
              />
              <View style={styles.centerTextContainer}>
                <Text style={[styles.centerSubText, { color: mutedColor }]}>Total</Text>
                <Text style={[styles.centerTotal, { color: textColor }]}>${totalExpense.toLocaleString()}</Text>
              </View>
            </View>

            <View style={styles.legendContainer}>
              {pieData.map((data, index) => (
                <View key={data.key} style={styles.legendItem}>
                  <View style={[styles.legendColor, { backgroundColor: data.svg.fill }]} />
                  <Text style={[styles.legendText, { color: textColor }]}>{data.key}</Text>
                  <Text style={[styles.legendAmount, { color: mutedColor }]}>
                    ${data.value.toLocaleString()} ({((data.value / totalExpense) * 100).toFixed(0)}%)
                  </Text>
                </View>
              ))}
            </View>
          </View>
          
          <View style={[styles.insightCard, { backgroundColor: cardColor }, !isDark && SHADOWS.small]}>
            <Text style={[styles.cardTitle, { color: textColor }]}>Key Insight</Text>
            <Text style={{ color: textColor, lineHeight: 22, marginTop: 8 }}>
              Your highest expense is <Text style={{ fontWeight: 'bold' }}>{pieData[0].key}</Text> which accounts for {(pieData[0].value / totalExpense * 100).toFixed(0)}% of your total spending.
            </Text>
          </View>
        </>
      )}
      
      <View style={{ height: 40 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: SIZES.lg,
    paddingTop: SIZES.md,
  },
  header: {
    marginBottom: SIZES.lg,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    letterSpacing: -0.5,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 60,
    gap: SIZES.md,
  },
  emptyText: {
    fontSize: 16,
  },
  chartCard: {
    padding: SIZES.lg,
    borderRadius: 20,
    marginBottom: SIZES.lg,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '600',
  },
  pieContainer: {
    position: 'relative',
    marginVertical: SIZES.lg,
  },
  centerTextContainer: {
    position: 'absolute',
    top: 0, left: 0, right: 0, bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
  },
  centerSubText: {
    fontSize: 12,
    fontWeight: '500',
  },
  centerTotal: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  legendContainer: {
    marginTop: SIZES.md,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  legendColor: {
    width: 12, height: 12,
    borderRadius: 6,
    marginRight: 8,
  },
  legendText: {
    flex: 1,
    fontWeight: '500',
  },
  legendAmount: {
    fontWeight: '600',
  },
  insightCard: {
    padding: SIZES.lg,
    borderRadius: 20,
    marginBottom: SIZES.lg,
  }
});

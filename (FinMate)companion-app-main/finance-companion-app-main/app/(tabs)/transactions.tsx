import { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, useColorScheme } from 'react-native';
import { useFinanceStore, Transaction } from '@/store/financeStore';
import { COLORS, SIZES, SHADOWS } from '@/constants/theme';
import { ArrowUpRight, ArrowDownRight, Search } from 'lucide-react-native';

export default function TransactionsScreen() {
  const { transactions } = useFinanceStore();
  const theme = useColorScheme() ?? 'light';
  const isDark = theme === 'dark';
  
  const [filter, setFilter] = useState<'all' | 'income' | 'expense'>('all');

  const filteredTransactions = transactions.filter(t => {
    if (filter === 'all') return true;
    return t.type === filter;
  });

  const bgColor = isDark ? '#111827' : COLORS.background;
  const textColor = isDark ? '#F9FAFB' : COLORS.text;
  const cardColor = isDark ? '#1F2937' : COLORS.surface;
  const mutedColor = isDark ? '#9CA3AF' : COLORS.textLight;

  const renderItem = ({ item }: { item: Transaction }) => (
    <View style={[styles.transactionItem, { backgroundColor: cardColor }, !isDark && SHADOWS.small]}>
      <View style={styles.txLeft}>
        <View style={[styles.txIconContainer, { backgroundColor: item.type === 'income' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)' }]}>
           {item.type === 'income' ? <ArrowUpRight color={COLORS.accent} size={20} /> : <ArrowDownRight color={COLORS.danger} size={20} />}
        </View>
        <View>
          <Text style={[styles.txCategory, { color: textColor }]}>{item.category}</Text>
          <Text style={[styles.txDate, { color: mutedColor }]}>{new Date(item.date).toLocaleDateString()}</Text>
        </View>
      </View>
      <Text style={[styles.txAmount, { color: item.type === 'income' ? COLORS.accent : textColor }]}>
        {item.type === 'income' ? '+' : '-'}${Math.abs(item.amount).toFixed(2)}
      </Text>
    </View>
  );

  return (
    <View style={[styles.container, { backgroundColor: bgColor }]}>
      <View style={styles.filterContainer}>
        <TouchableOpacity 
          style={[styles.filterBtn, filter === 'all' && styles.filterActive, filter === 'all' && { backgroundColor: COLORS.secondary }]}
          onPress={() => setFilter('all')}>
          <Text style={[styles.filterText, filter === 'all' && { color: '#fff' }]}>All</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={[styles.filterBtn, filter === 'income' && styles.filterActive, filter === 'income' && { backgroundColor: COLORS.accent }]}
          onPress={() => setFilter('income')}>
          <Text style={[styles.filterText, filter === 'income' && { color: '#fff' }]}>Income</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={[styles.filterBtn, filter === 'expense' && styles.filterActive, filter === 'expense' && { backgroundColor: COLORS.danger }]}
          onPress={() => setFilter('expense')}>
          <Text style={[styles.filterText, filter === 'expense' && { color: '#fff' }]}>Expenses</Text>
        </TouchableOpacity>
      </View>

      {filteredTransactions.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={[styles.emptyText, { color: mutedColor }]}>No transactions found.</Text>
        </View>
      ) : (
        <FlatList
          data={filteredTransactions}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: SIZES.lg,
  },
  filterContainer: {
    flexDirection: 'row',
    gap: SIZES.sm,
    marginVertical: SIZES.md,
  },
  filterBtn: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: 'rgba(156, 163, 175, 0.2)',
  },
  filterActive: {
    backgroundColor: '#000',
  },
  filterText: {
    fontWeight: '600',
    color: '#4B5563',
  },
  listContent: {
    paddingBottom: SIZES.xxl,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 16,
  },
  transactionItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: SIZES.md,
    borderRadius: 16,
    marginBottom: SIZES.md,
  },
  txLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SIZES.md,
  },
  txIconContainer: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
  },
  txCategory: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  txDate: {
    fontSize: 13,
  },
  txAmount: {
    fontSize: 16,
    fontWeight: '700',
  },
});

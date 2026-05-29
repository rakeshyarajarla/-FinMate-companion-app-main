import { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, useColorScheme, Platform, KeyboardAvoidingView, ScrollView } from 'react-native';
import { router } from 'expo-router';
import { useFinanceStore } from '@/store/financeStore';
import { COLORS, SIZES } from '@/constants/theme';
import { X, Check } from 'lucide-react-native';

export default function AddTransactionModal() {
  const { addTransaction } = useFinanceStore();
  const theme = useColorScheme() ?? 'light';
  const isDark = theme === 'dark';

  const [type, setType] = useState<'income' | 'expense'>('expense');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('');

  const bgColor = isDark ? '#111827' : COLORS.background;
  const textColor = isDark ? '#F9FAFB' : COLORS.text;
  const inputBg = isDark ? '#374151' : '#FFFFFF';
  const mutedColor = isDark ? '#9CA3AF' : COLORS.textLight;

  const handleSave = () => {
    if (!amount || !category) return;
    
    addTransaction({
      amount: parseFloat(amount),
      type,
      category,
      date: new Date().toISOString(),
    });
    router.back();
  };

  return (
    <KeyboardAvoidingView 
      style={{ flex: 1, backgroundColor: bgColor }} 
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.header}>
          <Text style={[styles.headerTitle, { color: textColor }]}>Add Transaction</Text>
          <TouchableOpacity onPress={() => router.back()} style={styles.closeBtn}>
            <X color={textColor} size={24} />
          </TouchableOpacity>
        </View>

        <View style={styles.typeSelector}>
          <TouchableOpacity 
            style={[styles.typeBtn, type === 'expense' && { backgroundColor: COLORS.danger }]} 
            onPress={() => setType('expense')}>
            <Text style={[styles.typeText, type === 'expense' && { color: '#fff' }, type !== 'expense' && { color: textColor }]}>Expense</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={[styles.typeBtn, type === 'income' && { backgroundColor: COLORS.accent }]} 
            onPress={() => setType('income')}>
            <Text style={[styles.typeText, type === 'income' && { color: '#fff' }, type !== 'income' && { color: textColor }]}>Income</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.inputContainer}>
          <Text style={[styles.label, { color: mutedColor }]}>Amount</Text>
          <TextInput
            style={[styles.input, { backgroundColor: inputBg, color: textColor, fontSize: 32, fontWeight: 'bold' }]}
            placeholder="0.00"
            placeholderTextColor={mutedColor}
            keyboardType="decimal-pad"
            value={amount}
            onChangeText={setAmount}
          />
        </View>

        <View style={styles.inputContainer}>
          <Text style={[styles.label, { color: mutedColor }]}>Category</Text>
          <TextInput
            style={[styles.input, { backgroundColor: inputBg, color: textColor }]}
            placeholder="e.g. Groceries, Salary, Rent"
            placeholderTextColor={mutedColor}
            value={category}
            onChangeText={setCategory}
          />
        </View>

        <TouchableOpacity 
          style={[styles.saveBtn, { opacity: (amount && category) ? 1 : 0.5 }]} 
          onPress={handleSave}
          disabled={!amount || !category}
        >
          <Check color="#FFFFFF" size={24} />
          <Text style={styles.saveBtnText}>Save Transaction</Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: SIZES.lg,
    paddingTop: 40,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SIZES.xl,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  closeBtn: {
    padding: 8,
  },
  typeSelector: {
    flexDirection: 'row',
    backgroundColor: 'rgba(156, 163, 175, 0.1)',
    borderRadius: 12,
    padding: 4,
    marginBottom: SIZES.xl,
  },
  typeBtn: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    borderRadius: 8,
  },
  typeText: {
    fontSize: 16,
    fontWeight: '600',
  },
  inputContainer: {
    marginBottom: SIZES.lg,
  },
  label: {
    fontSize: 14,
    marginBottom: 8,
    fontWeight: '500',
  },
  input: {
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
  },
  saveBtn: {
    backgroundColor: COLORS.secondary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    borderRadius: 16,
    marginTop: SIZES.lg,
    gap: 8,
  },
  saveBtnText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  }
});

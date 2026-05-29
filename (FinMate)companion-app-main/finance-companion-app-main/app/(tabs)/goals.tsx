import { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, useColorScheme, TextInput, Alert, Modal } from 'react-native';
import { useFinanceStore, Goal } from '@/store/financeStore';
import { COLORS, SIZES, SHADOWS } from '@/constants/theme';
import { Target, PlusCircle, Trophy } from 'lucide-react-native';

export default function GoalsScreen() {
  const { goals, addGoal, updateGoalProgress, deleteGoal } = useFinanceStore();
  const theme = useColorScheme() ?? 'light';
  const isDark = theme === 'dark';
  
  const bgColor = isDark ? '#111827' : COLORS.background;
  const textColor = isDark ? '#F9FAFB' : COLORS.text;
  const cardColor = isDark ? '#1F2937' : COLORS.surface;
  const mutedColor = isDark ? '#9CA3AF' : COLORS.textLight;

  return (
    <ScrollView style={[styles.container, { backgroundColor: bgColor }]} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Text style={[styles.headerTitle, { color: textColor }]}>Savings Challenges</Text>
        <TouchableOpacity style={styles.addButton}>
          <PlusCircle color={COLORS.secondary} size={24} />
        </TouchableOpacity>
      </View>

      {goals.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Target color={mutedColor} size={48} />
          <Text style={[styles.emptyText, { color: mutedColor }]}>No active challenges yet.</Text>
        </View>
      ) : (
        goals.map(goal => {
          const progress = Math.min((goal.currentAmount / goal.targetAmount) * 100, 100);
          return (
            <View key={goal.id} style={[styles.goalCard, { backgroundColor: cardColor }, !isDark && SHADOWS.small]}>
              <View style={styles.goalHeader}>
                <View style={styles.goalTitleContainer}>
                  <Trophy color={COLORS.warning} size={20} />
                  <Text style={[styles.goalTitle, { color: textColor }]}>{goal.title}</Text>
                </View>
              </View>

              <View style={styles.progressTextContainer}>
                <Text style={{ color: textColor, fontWeight: '500' }}>
                  ${goal.currentAmount.toLocaleString()} <Text style={{ color: mutedColor }}>/ ${goal.targetAmount.toLocaleString()}</Text>
                </Text>
                <Text style={{ color: COLORS.secondary, fontWeight: '700' }}>{progress.toFixed(0)}%</Text>
              </View>

              <View style={[styles.progressBarBg, { backgroundColor: isDark ? '#374151' : '#E2E8F0' }]}>
                <View style={[styles.progressBarFill, { width: `${progress}%` }]} />
              </View>

              <View style={styles.actionsContainer}>
                 <TouchableOpacity 
                   style={styles.addProgressBtn}
                   onPress={() => updateGoalProgress(goal.id, 50)} // Mock add 50 for simplicity
                 >
                   <Text style={styles.addProgressText}>+ $50</Text>
                 </TouchableOpacity>
              </View>
            </View>
          );
        })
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SIZES.lg,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    letterSpacing: -0.5,
  },
  addButton: {
    padding: 8,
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
  goalCard: {
    padding: SIZES.lg,
    borderRadius: 20,
    marginBottom: SIZES.lg,
  },
  goalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: SIZES.md,
  },
  goalTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  goalTitle: {
    fontSize: 18,
    fontWeight: '600',
  },
  progressTextContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  progressBarBg: {
    height: 12,
    borderRadius: 6,
    overflow: 'hidden',
    marginBottom: SIZES.md,
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: COLORS.secondary,
    borderRadius: 6,
  },
  actionsContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  addProgressBtn: {
    backgroundColor: 'rgba(59, 130, 246, 0.1)',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 12,
  },
  addProgressText: {
    color: COLORS.secondary,
    fontWeight: '600',
  }
});

import { Tabs } from 'expo-router';
import { Home, ListOrdered, Target, PieChart } from 'lucide-react-native';
import { COLORS } from '@/constants/theme';
import { useColorScheme } from 'react-native';

export default function TabLayout() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: COLORS.secondary,
        tabBarInactiveTintColor: COLORS.textLight,
        headerStyle: {
          backgroundColor: isDark ? '#111827' : COLORS.surface,
          shadowOpacity: 0,
          elevation: 0,
        },
        headerTitleStyle: {
          color: isDark ? '#fff' : COLORS.text,
          fontWeight: '600',
        },
        tabBarStyle: {
          backgroundColor: isDark ? '#111827' : COLORS.surface,
          borderTopColor: isDark ? '#1F2937' : COLORS.border,
          height: 70,
          paddingBottom: 12,
          paddingTop: 8,
        },
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Dashboard',
          tabBarIcon: ({ color }) => <Home size={24} color={color} />,
        }}
      />
      <Tabs.Screen
        name="transactions"
        options={{
          title: 'Transactions',
          tabBarIcon: ({ color }) => <ListOrdered size={24} color={color} />,
        }}
      />
      <Tabs.Screen
        name="goals"
        options={{
          title: 'Goals',
          tabBarIcon: ({ color }) => <Target size={24} color={color} />,
        }}
      />
      <Tabs.Screen
        name="insights"
        options={{
          title: 'Insights',
          tabBarIcon: ({ color }) => <PieChart size={24} color={color} />,
        }}
      />
    </Tabs>
  );
}

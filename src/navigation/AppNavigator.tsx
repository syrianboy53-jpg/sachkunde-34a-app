import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Text, Platform } from 'react-native';

import HomeScreen from '../screens/HomeScreen';
import CategoryListScreen from '../screens/CategoryListScreen';
import CategoryDetailScreen from '../screens/CategoryDetailScreen';
import QuizScreen from '../screens/QuizScreen';
import QuizResultScreen from '../screens/QuizResultScreen';
import ExamInfoScreen from '../screens/ExamInfoScreen';
import SourcesScreen from '../screens/SourcesScreen';
import ProgressScreen from '../screens/ProgressScreen';
import ExamSimulationScreen from '../screens/ExamSimulationScreen';

export type RootStackParamList = {
  MainTabs: undefined;
  CategoryDetail: { categoryId: string };
  Quiz: { categoryId: string };
  QuizResult: { categoryId: string; score: number; total: number };
  ExamSimulation: undefined;
};

export type TabParamList = {
  Home: undefined;
  Categories: undefined;
  ExamInfo: undefined;
  Progress: undefined;
  Sources: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<TabParamList>();

function TabIcon({ label, focused }: { label: string; focused: boolean }) {
  const icons: Record<string, string> = {
    Home: '🏠',
    Categories: '📚',
    ExamInfo: 'ℹ️',
    Progress: '📊',
    Sources: '🔗',
  };
  return (
    <Text style={{ fontSize: focused ? 24 : 20, opacity: focused ? 1 : 0.6 }}>
      {icons[label] || '📄'}
    </Text>
  );
}

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerStyle: { backgroundColor: '#1a237e' },
        headerTintColor: '#fff',
        headerTitleStyle: { fontWeight: 'bold', fontSize: 16 },
        tabBarStyle: {
          backgroundColor: '#1a237e',
          borderTopColor: '#283593',
          paddingBottom: Platform.OS === 'ios' ? 20 : 5,
          height: Platform.OS === 'ios' ? 85 : 60,
        },
        tabBarActiveTintColor: '#FFD54F',
        tabBarInactiveTintColor: '#90CAF9',
        tabBarIcon: ({ focused }) => <TabIcon label={route.name} focused={focused} />,
      })}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{ title: 'الرئيسية', headerTitle: '§34a امتحان الحراسة' }}
      />
      <Tab.Screen
        name="Categories"
        component={CategoryListScreen}
        options={{ title: 'المواضيع', headerTitle: 'مواضيع الامتحان' }}
      />
      <Tab.Screen
        name="ExamInfo"
        component={ExamInfoScreen}
        options={{ title: 'عن الامتحان', headerTitle: 'معلومات الامتحان' }}
      />
      <Tab.Screen
        name="Progress"
        component={ProgressScreen}
        options={{ title: 'تقدمي', headerTitle: 'تقدم الدراسة' }}
      />
      <Tab.Screen
        name="Sources"
        component={SourcesScreen}
        options={{ title: 'المصادر', headerTitle: 'المصادر والمراجع' }}
      />
    </Tab.Navigator>
  );
}

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerStyle: { backgroundColor: '#1a237e' },
          headerTintColor: '#fff',
          headerTitleStyle: { fontWeight: 'bold' },
        }}
      >
        <Stack.Screen
          name="MainTabs"
          component={MainTabs}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="CategoryDetail"
          component={CategoryDetailScreen}
          options={{ title: 'تفاصيل الموضوع' }}
        />
        <Stack.Screen
          name="Quiz"
          component={QuizScreen}
          options={{ title: 'اختبار' }}
        />
        <Stack.Screen
          name="QuizResult"
          component={QuizResultScreen}
          options={{ title: 'نتيجة الاختبار', headerBackVisible: false }}
        />
        <Stack.Screen
          name="ExamSimulation"
          component={ExamSimulationScreen}
          options={{ title: 'الامتحان التجريبي', headerBackVisible: false }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

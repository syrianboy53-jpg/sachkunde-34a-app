import React, { useState, useCallback } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, I18nManager } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { categories } from '../data/categories';
import { getProgress } from '../utils/storage';
import { UserProgress } from '../types';
import { RootStackParamList } from '../navigation/AppNavigator';

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'MainTabs'>;
};

export default function HomeScreen({ navigation }: Props) {
  const [progress, setProgress] = useState<UserProgress | null>(null);

  useFocusEffect(
    useCallback(() => {
      getProgress().then(setProgress);
    }, [])
  );

  const completedCount = progress?.completedCategories.length || 0;
  const totalCategories = categories.length;
  const percentage = Math.round((completedCount / totalCategories) * 100);

  return (
    <ScrollView style={styles.container}>
      <View style={styles.hero}>
        <Text style={styles.heroEmoji}>🛡️</Text>
        <Text style={styles.heroTitle}>امتحان §34a GewO</Text>
        <Text style={styles.heroSubtitle}>Sachkundeprüfung</Text>
        <Text style={styles.heroDesc}>
          تطبيق شامل للتحضير لامتحان الخبرة المهنية في مجال الحراسة والأمن الخاص في ألمانيا
        </Text>
        <Text style={styles.heroDescDe}>
          Vorbereitung auf die Sachkundeprüfung nach §34a GewO
        </Text>
      </View>

      <View style={styles.progressCard}>
        <Text style={styles.progressTitle}>تقدمك في الدراسة</Text>
        <View style={styles.progressBar}>
          <View style={[styles.progressFill, { width: `${percentage}%` }]} />
        </View>
        <Text style={styles.progressText}>
          {completedCount} من {totalCategories} مواضيع مكتملة ({percentage}%)
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>المواضيع</Text>
        {categories.map((cat) => {
          const isCompleted = progress?.completedCategories.includes(cat.id);
          return (
            <TouchableOpacity
              key={cat.id}
              style={[styles.categoryCard, { borderLeftColor: cat.color }]}
              onPress={() => navigation.navigate('CategoryDetail', { categoryId: cat.id })}
            >
              <View style={styles.categoryLeft}>
                <Text style={styles.categoryIcon}>{cat.icon}</Text>
              </View>
              <View style={styles.categoryContent}>
                <Text style={styles.categoryTitle}>{cat.titleAr}</Text>
                <Text style={styles.categoryTitleDe}>{cat.titleDe}</Text>
                <Text style={styles.questionCount}>{cat.questions.length} سؤال</Text>
              </View>
              <View style={styles.categoryRight}>
                {isCompleted ? (
                  <Text style={styles.completedBadge}>تم</Text>
                ) : (
                  <Text style={styles.arrow}>›</Text>
                )}
              </View>
            </TouchableOpacity>
          );
        })}
      </View>

      <View style={styles.statsSection}>
        <Text style={styles.sectionTitle}>إحصائيات سريعة</Text>
        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>{categories.reduce((sum, c) => sum + c.questions.length, 0)}</Text>
            <Text style={styles.statLabel}>سؤال</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>{categories.length}</Text>
            <Text style={styles.statLabel}>موضوع</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>{progress?.quizResults.length || 0}</Text>
            <Text style={styles.statLabel}>اختبار مكتمل</Text>
          </View>
        </View>
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>شرح كامل بالعربي 🇩🇪 🇸🇦</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  hero: {
    backgroundColor: '#1a237e',
    padding: 30,
    alignItems: 'center',
  },
  heroEmoji: {
    fontSize: 50,
    marginBottom: 10,
  },
  heroTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFD54F',
    textAlign: 'center',
  },
  heroSubtitle: {
    fontSize: 18,
    color: '#90CAF9',
    marginTop: 5,
  },
  heroDesc: {
    fontSize: 14,
    color: '#fff',
    textAlign: 'center',
    marginTop: 15,
    lineHeight: 22,
    writingDirection: 'rtl' as const,
  },
  heroDescDe: {
    fontSize: 12,
    color: '#90CAF9',
    textAlign: 'center',
    marginTop: 8,
    fontStyle: 'italic',
  },
  progressCard: {
    backgroundColor: '#fff',
    margin: 15,
    padding: 20,
    borderRadius: 12,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  progressTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1a237e',
    textAlign: 'right',
    writingDirection: 'rtl' as const,
    marginBottom: 10,
  },
  progressBar: {
    height: 12,
    backgroundColor: '#E8EAF6',
    borderRadius: 6,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#4CAF50',
    borderRadius: 6,
  },
  progressText: {
    fontSize: 14,
    color: '#666',
    textAlign: 'right',
    writingDirection: 'rtl' as const,
    marginTop: 8,
  },
  section: {
    padding: 15,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1a237e',
    textAlign: 'right',
    writingDirection: 'rtl' as const,
    marginBottom: 15,
  },
  categoryCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 15,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    borderLeftWidth: 4,
  },
  categoryLeft: {
    marginRight: 12,
  },
  categoryIcon: {
    fontSize: 30,
  },
  categoryContent: {
    flex: 1,
  },
  categoryTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    writingDirection: 'rtl' as const,
    textAlign: 'left',
  },
  categoryTitleDe: {
    fontSize: 12,
    color: '#666',
    marginTop: 2,
  },
  questionCount: {
    fontSize: 12,
    color: '#999',
    marginTop: 4,
    writingDirection: 'rtl' as const,
    textAlign: 'left',
  },
  categoryRight: {
    marginLeft: 10,
  },
  completedBadge: {
    backgroundColor: '#4CAF50',
    color: '#fff',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
    fontSize: 12,
    fontWeight: 'bold',
    overflow: 'hidden',
  },
  arrow: {
    fontSize: 24,
    color: '#999',
  },
  statsSection: {
    padding: 15,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  statCard: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginHorizontal: 5,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  statNumber: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1a237e',
  },
  statLabel: {
    fontSize: 12,
    color: '#666',
    marginTop: 4,
  },
  footer: {
    padding: 20,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 14,
    color: '#999',
  },
});

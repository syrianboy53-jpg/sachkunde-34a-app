import React, { useState, useCallback } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { categories } from '../data/categories';
import { getProgress, resetProgress } from '../utils/storage';
import { UserProgress } from '../types';

export default function ProgressScreen() {
  const [progress, setProgress] = useState<UserProgress | null>(null);

  useFocusEffect(
    useCallback(() => {
      getProgress().then(setProgress);
    }, [])
  );

  const handleReset = () => {
    Alert.alert(
      'إعادة تعيين التقدم',
      'هل أنت متأكد من إعادة تعيين جميع البيانات؟ لا يمكن التراجع عن هذا الإجراء.',
      [
        { text: 'إلغاء', style: 'cancel' },
        {
          text: 'إعادة تعيين',
          style: 'destructive',
          onPress: async () => {
            await resetProgress();
            getProgress().then(setProgress);
          },
        },
      ]
    );
  };

  const completedCount = progress?.completedCategories.length || 0;
  const totalCategories = categories.length;
  const totalQuizzes = progress?.quizResults.length || 0;
  const avgScore = totalQuizzes > 0
    ? Math.round(
        (progress?.quizResults.reduce((sum, r) => sum + (r.score / r.total) * 100, 0) || 0) / totalQuizzes
      )
    : 0;

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerEmoji}>📊</Text>
        <Text style={styles.headerTitle}>تقدم الدراسة</Text>
        <Text style={styles.headerSubtitle}>Lernfortschritt</Text>
      </View>

      <View style={styles.overviewCard}>
        <View style={styles.overviewRow}>
          <View style={styles.overviewItem}>
            <Text style={styles.overviewNumber}>{completedCount}/{totalCategories}</Text>
            <Text style={styles.overviewLabel}>مواضيع مكتملة</Text>
          </View>
          <View style={styles.overviewItem}>
            <Text style={styles.overviewNumber}>{totalQuizzes}</Text>
            <Text style={styles.overviewLabel}>اختبارات مكتملة</Text>
          </View>
          <View style={styles.overviewItem}>
            <Text style={styles.overviewNumber}>{avgScore}%</Text>
            <Text style={styles.overviewLabel}>متوسط النتيجة</Text>
          </View>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>تقدم كل موضوع</Text>
        {categories.map((cat) => {
          const results = progress?.quizResults.filter(r => r.categoryId === cat.id) || [];
          const isCompleted = progress?.completedCategories.includes(cat.id);
          const bestResult = results.length > 0
            ? Math.max(...results.map(r => Math.round((r.score / r.total) * 100)))
            : 0;
          const attempts = results.length;

          return (
            <View key={cat.id} style={styles.categoryProgress}>
              <View style={styles.categoryHeader}>
                <Text style={styles.categoryIcon}>{cat.icon}</Text>
                <View style={styles.categoryInfo}>
                  <Text style={styles.categoryTitle}>{cat.titleAr}</Text>
                  <Text style={styles.categoryTitleDe}>{cat.titleDe}</Text>
                </View>
                {isCompleted && <Text style={styles.completedBadge}>مكتمل</Text>}
              </View>
              <View style={styles.categoryStats}>
                <Text style={styles.statText}>المحاولات: {attempts}</Text>
                <Text style={styles.statText}>أفضل نتيجة: {bestResult}%</Text>
              </View>
              <View style={styles.miniProgressBar}>
                <View
                  style={[
                    styles.miniProgressFill,
                    {
                      width: `${bestResult}%`,
                      backgroundColor: bestResult >= 50 ? '#4CAF50' : '#FF9800',
                    },
                  ]}
                />
              </View>
            </View>
          );
        })}
      </View>

      {totalQuizzes > 0 && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>آخر النتائج</Text>
          {(progress?.quizResults || []).slice(-5).reverse().map((result, index) => {
            const cat = categories.find(c => c.id === result.categoryId);
            const pct = Math.round((result.score / result.total) * 100);
            return (
              <View key={index} style={styles.resultItem}>
                <Text style={styles.resultIcon}>{cat?.icon || '📝'}</Text>
                <View style={styles.resultInfo}>
                  <Text style={styles.resultCategory}>{cat?.titleAr || result.categoryId}</Text>
                  <Text style={styles.resultDate}>
                    {new Date(result.date).toLocaleDateString('de-DE')}
                  </Text>
                </View>
                <Text style={[styles.resultScore, pct >= 50 ? styles.scorePass : styles.scoreFail]}>
                  {pct}%
                </Text>
              </View>
            );
          })}
        </View>
      )}

      <TouchableOpacity style={styles.resetButton} onPress={handleReset}>
        <Text style={styles.resetButtonText}>إعادة تعيين التقدم</Text>
        <Text style={styles.resetButtonSubtext}>Fortschritt zurücksetzen</Text>
      </TouchableOpacity>

      <View style={styles.bottomPadding} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: '#1a237e',
    padding: 30,
    alignItems: 'center',
  },
  headerEmoji: {
    fontSize: 50,
    marginBottom: 10,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFD54F',
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#90CAF9',
    marginTop: 5,
  },
  overviewCard: {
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
  overviewRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  overviewItem: {
    alignItems: 'center',
  },
  overviewNumber: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1a237e',
  },
  overviewLabel: {
    fontSize: 12,
    color: '#666',
    marginTop: 4,
    textAlign: 'center',
    writingDirection: 'rtl' as const,
  },
  section: {
    paddingHorizontal: 15,
    marginTop: 10,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1a237e',
    textAlign: 'right',
    writingDirection: 'rtl' as const,
    marginBottom: 12,
  },
  categoryProgress: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 15,
    marginBottom: 10,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  categoryHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  categoryIcon: {
    fontSize: 24,
    marginRight: 10,
  },
  categoryInfo: {
    flex: 1,
  },
  categoryTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
    writingDirection: 'rtl' as const,
    textAlign: 'left',
  },
  categoryTitleDe: {
    fontSize: 11,
    color: '#888',
    marginTop: 2,
  },
  completedBadge: {
    backgroundColor: '#4CAF50',
    color: '#fff',
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 10,
    fontSize: 11,
    fontWeight: 'bold',
    overflow: 'hidden',
  },
  categoryStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  statText: {
    fontSize: 12,
    color: '#666',
    writingDirection: 'rtl' as const,
  },
  miniProgressBar: {
    height: 6,
    backgroundColor: '#E0E0E0',
    borderRadius: 3,
    marginTop: 8,
    overflow: 'hidden',
  },
  miniProgressFill: {
    height: '100%',
    borderRadius: 3,
  },
  resultItem: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 12,
    marginBottom: 8,
    flexDirection: 'row',
    alignItems: 'center',
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
  resultIcon: {
    fontSize: 24,
    marginRight: 10,
  },
  resultInfo: {
    flex: 1,
  },
  resultCategory: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    writingDirection: 'rtl' as const,
    textAlign: 'left',
  },
  resultDate: {
    fontSize: 11,
    color: '#999',
    marginTop: 2,
  },
  resultScore: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  scorePass: {
    color: '#4CAF50',
  },
  scoreFail: {
    color: '#E53935',
  },
  resetButton: {
    backgroundColor: '#FFEBEE',
    margin: 15,
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#FFCDD2',
  },
  resetButtonText: {
    color: '#C62828',
    fontSize: 16,
    fontWeight: 'bold',
  },
  resetButtonSubtext: {
    color: '#E57373',
    fontSize: 12,
    marginTop: 4,
  },
  bottomPadding: {
    height: 30,
  },
});

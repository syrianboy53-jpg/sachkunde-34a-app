import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { categories } from '../data/categories';
import { RootStackParamList } from '../navigation/AppNavigator';

type Props = NativeStackScreenProps<RootStackParamList, 'QuizResult'>;

export default function QuizResultScreen({ route, navigation }: Props) {
  const { categoryId, score, total } = route.params;
  const category = categories.find(c => c.id === categoryId);
  const percentage = Math.round((score / total) * 100);
  const passed = percentage >= 50;

  return (
    <ScrollView style={styles.container}>
      <View style={[styles.resultCard, passed ? styles.passedCard : styles.failedCard]}>
        <Text style={styles.resultEmoji}>{passed ? '🎉' : '📚'}</Text>
        <Text style={styles.resultTitle}>
          {passed ? 'مبروك! لقد نجحت!' : 'لم تنجح هذه المرة'}
        </Text>
        <Text style={styles.resultTitleDe}>
          {passed ? 'Herzlichen Glückwunsch! Bestanden!' : 'Leider nicht bestanden'}
        </Text>

        <View style={styles.scoreCircle}>
          <Text style={styles.scoreNumber}>{percentage}%</Text>
          <Text style={styles.scoreLabel}>{score}/{total}</Text>
        </View>

        <Text style={styles.resultMessage}>
          {passed
            ? 'أحسنت! استمر في المراجعة والتدريب لتحسين نتيجتك.'
            : 'لا تقلق! راجع المحتوى التعليمي وحاول مرة أخرى. يجب الحصول على 50% على الأقل للنجاح.'}
        </Text>
      </View>

      <View style={styles.statsCard}>
        <Text style={styles.statsTitle}>تفاصيل النتيجة</Text>
        <View style={styles.statRow}>
          <Text style={styles.statValue}>{score}</Text>
          <Text style={styles.statLabel}>إجابات صحيحة</Text>
        </View>
        <View style={styles.statRow}>
          <Text style={styles.statValue}>{total - score}</Text>
          <Text style={styles.statLabel}>إجابات خاطئة</Text>
        </View>
        <View style={styles.statRow}>
          <Text style={styles.statValue}>{percentage}%</Text>
          <Text style={styles.statLabel}>النسبة المئوية</Text>
        </View>
        <View style={styles.statRow}>
          <Text style={styles.statValue}>50%</Text>
          <Text style={styles.statLabel}>الحد الأدنى للنجاح</Text>
        </View>
      </View>

      <View style={styles.actionsContainer}>
        <TouchableOpacity
          style={styles.retryButton}
          onPress={() => navigation.replace('Quiz', { categoryId })}
        >
          <Text style={styles.retryButtonText}>أعد المحاولة</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.reviewButton}
          onPress={() => navigation.replace('CategoryDetail', { categoryId })}
        >
          <Text style={styles.reviewButtonText}>راجع المحتوى</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.homeButton}
          onPress={() => navigation.popToTop()}
        >
          <Text style={styles.homeButtonText}>العودة للرئيسية</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.bottomPadding} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  resultCard: {
    margin: 15,
    padding: 30,
    borderRadius: 16,
    alignItems: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.15,
    shadowRadius: 5,
  },
  passedCard: {
    backgroundColor: '#E8F5E9',
  },
  failedCard: {
    backgroundColor: '#FFEBEE',
  },
  resultEmoji: {
    fontSize: 60,
    marginBottom: 15,
  },
  resultTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
    writingDirection: 'rtl' as const,
  },
  resultTitleDe: {
    fontSize: 14,
    color: '#777',
    marginTop: 5,
    fontStyle: 'italic',
  },
  scoreCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 20,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  scoreNumber: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#1a237e',
  },
  scoreLabel: {
    fontSize: 16,
    color: '#666',
  },
  resultMessage: {
    fontSize: 15,
    color: '#555',
    textAlign: 'center',
    lineHeight: 24,
    writingDirection: 'rtl' as const,
  },
  statsCard: {
    backgroundColor: '#fff',
    margin: 15,
    padding: 20,
    borderRadius: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  statsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1a237e',
    textAlign: 'right',
    writingDirection: 'rtl' as const,
    marginBottom: 15,
  },
  statRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  statValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  statLabel: {
    fontSize: 15,
    color: '#666',
    writingDirection: 'rtl' as const,
  },
  actionsContainer: {
    padding: 15,
    gap: 10,
  },
  retryButton: {
    backgroundColor: '#1a237e',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    elevation: 3,
  },
  retryButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  reviewButton: {
    backgroundColor: '#FF9800',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    elevation: 3,
  },
  reviewButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  homeButton: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#1a237e',
  },
  homeButtonText: {
    color: '#1a237e',
    fontSize: 18,
    fontWeight: 'bold',
  },
  bottomPadding: {
    height: 30,
  },
});

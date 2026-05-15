import React, { useState, useCallback } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { categories } from '../data/categories';
import { getProgress } from '../utils/storage';
import { UserProgress } from '../types';
import { RootStackParamList } from '../navigation/AppNavigator';

export default function CategoryListScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const [progress, setProgress] = useState<UserProgress | null>(null);

  useFocusEffect(
    useCallback(() => {
      getProgress().then(setProgress);
    }, [])
  );

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>مواضيع امتحان §34a</Text>
        <Text style={styles.headerSubtitle}>Prüfungsthemen der Sachkundeprüfung</Text>
      </View>

      {categories.map((cat) => {
        const categoryResults = progress?.quizResults.filter(r => r.categoryId === cat.id) || [];
        const bestScore = categoryResults.length > 0
          ? Math.max(...categoryResults.map(r => Math.round((r.score / r.total) * 100)))
          : 0;
        const isCompleted = progress?.completedCategories.includes(cat.id);

        return (
          <TouchableOpacity
            key={cat.id}
            style={styles.card}
            onPress={() => navigation.navigate('CategoryDetail', { categoryId: cat.id })}
          >
            <View style={[styles.cardHeader, { backgroundColor: cat.color }]}>
              <Text style={styles.cardIcon}>{cat.icon}</Text>
              <View style={styles.cardHeaderText}>
                <Text style={styles.cardTitle}>{cat.titleAr}</Text>
                <Text style={styles.cardTitleDe}>{cat.titleDe}</Text>
              </View>
            </View>
            <View style={styles.cardBody}>
              <Text style={styles.cardDesc} numberOfLines={3}>{cat.descriptionAr}</Text>
              <View style={styles.cardFooter}>
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>{cat.questions.length} سؤال</Text>
                </View>
                {isCompleted && (
                  <View style={[styles.badge, styles.completedBadge]}>
                    <Text style={[styles.badgeText, styles.completedText]}>مكتمل</Text>
                  </View>
                )}
                {bestScore > 0 && (
                  <View style={[styles.badge, bestScore >= 50 ? styles.passBadge : styles.failBadge]}>
                    <Text style={[styles.badgeText, styles.scoreText]}>أفضل نتيجة: {bestScore}%</Text>
                  </View>
                )}
              </View>
            </View>
          </TouchableOpacity>
        );
      })}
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
    padding: 20,
    backgroundColor: '#1a237e',
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#FFD54F',
    textAlign: 'right',
    writingDirection: 'rtl' as const,
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#90CAF9',
    marginTop: 5,
  },
  card: {
    backgroundColor: '#fff',
    margin: 10,
    marginBottom: 5,
    borderRadius: 12,
    overflow: 'hidden',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
  },
  cardIcon: {
    fontSize: 30,
    marginRight: 12,
  },
  cardHeaderText: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
    writingDirection: 'rtl' as const,
    textAlign: 'left',
  },
  cardTitleDe: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.8)',
    marginTop: 2,
  },
  cardBody: {
    padding: 15,
  },
  cardDesc: {
    fontSize: 14,
    color: '#555',
    lineHeight: 22,
    writingDirection: 'rtl' as const,
    textAlign: 'right',
  },
  cardFooter: {
    flexDirection: 'row',
    marginTop: 12,
    flexWrap: 'wrap',
    gap: 8,
  },
  badge: {
    backgroundColor: '#E8EAF6',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  badgeText: {
    fontSize: 12,
    color: '#1a237e',
    fontWeight: '600',
  },
  completedBadge: {
    backgroundColor: '#E8F5E9',
  },
  completedText: {
    color: '#2E7D32',
  },
  passBadge: {
    backgroundColor: '#E8F5E9',
  },
  failBadge: {
    backgroundColor: '#FFEBEE',
  },
  scoreText: {
    color: '#333',
  },
  bottomPadding: {
    height: 20,
  },
});

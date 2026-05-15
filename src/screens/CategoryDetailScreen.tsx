import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { categories } from '../data/categories';
import { setLastStudiedCategory } from '../utils/storage';
import { RootStackParamList } from '../navigation/AppNavigator';

type Props = NativeStackScreenProps<RootStackParamList, 'CategoryDetail'>;

export default function CategoryDetailScreen({ route, navigation }: Props) {
  const { categoryId } = route.params;
  const category = categories.find(c => c.id === categoryId);

  if (!category) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>الموضوع غير موجود</Text>
      </View>
    );
  }

  React.useEffect(() => {
    setLastStudiedCategory(categoryId);
    navigation.setOptions({
      title: category.titleAr,
    });
  }, [categoryId, category.titleAr, navigation]);

  return (
    <ScrollView style={styles.container}>
      <View style={[styles.header, { backgroundColor: category.color }]}>
        <Text style={styles.headerIcon}>{category.icon}</Text>
        <Text style={styles.headerTitle}>{category.titleAr}</Text>
        <Text style={styles.headerTitleDe}>{category.titleDe}</Text>
        <Text style={styles.headerQuestions}>{category.questions.length} سؤال</Text>
      </View>

      <View style={styles.descSection}>
        <Text style={styles.sectionTitle}>نظرة عامة</Text>
        <Text style={styles.descText}>{category.descriptionAr}</Text>
      </View>

      <View style={styles.learnSection}>
        <Text style={styles.sectionTitle}>الشرح التفصيلي</Text>
        {category.learningContentAr.map((content, index) => (
          <View key={index} style={styles.learnCard}>
            <View style={styles.learnNumber}>
              <Text style={styles.learnNumberText}>{index + 1}</Text>
            </View>
            <Text style={styles.learnText}>{content}</Text>
          </View>
        ))}
      </View>

      <View style={styles.actionsSection}>
        <TouchableOpacity
          style={[styles.actionButton, { backgroundColor: category.color }]}
          onPress={() => navigation.navigate('Quiz', { categoryId })}
        >
          <Text style={styles.actionButtonText}>ابدأ الاختبار</Text>
          <Text style={styles.actionButtonSubtext}>Test starten</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.previewSection}>
        <Text style={styles.sectionTitle}>عينة من الأسئلة</Text>
        {category.questions.slice(0, 3).map((q, index) => (
          <View key={q.id} style={styles.previewCard}>
            <Text style={styles.previewNumber}>سؤال {index + 1}</Text>
            <Text style={styles.previewQuestion}>{q.questionAr}</Text>
            <Text style={styles.previewQuestionDe}>{q.questionDe}</Text>
          </View>
        ))}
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
  errorText: {
    fontSize: 18,
    color: '#E53935',
    textAlign: 'center',
    marginTop: 50,
  },
  header: {
    padding: 30,
    alignItems: 'center',
  },
  headerIcon: {
    fontSize: 50,
    marginBottom: 10,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
    writingDirection: 'rtl' as const,
  },
  headerTitleDe: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.8)',
    marginTop: 5,
  },
  headerQuestions: {
    fontSize: 16,
    color: '#fff',
    marginTop: 10,
    backgroundColor: 'rgba(0,0,0,0.2)',
    paddingHorizontal: 15,
    paddingVertical: 5,
    borderRadius: 15,
    overflow: 'hidden',
  },
  descSection: {
    padding: 20,
    backgroundColor: '#fff',
    margin: 15,
    borderRadius: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1a237e',
    textAlign: 'right',
    writingDirection: 'rtl' as const,
    marginBottom: 12,
  },
  descText: {
    fontSize: 15,
    color: '#555',
    lineHeight: 24,
    writingDirection: 'rtl' as const,
    textAlign: 'right',
  },
  learnSection: {
    paddingHorizontal: 15,
    marginTop: 5,
  },
  learnCard: {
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
  learnNumber: {
    backgroundColor: '#1a237e',
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
    alignSelf: 'flex-end',
  },
  learnNumberText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 14,
  },
  learnText: {
    fontSize: 15,
    color: '#333',
    lineHeight: 26,
    writingDirection: 'rtl' as const,
    textAlign: 'right',
  },
  actionsSection: {
    padding: 15,
  },
  actionButton: {
    padding: 18,
    borderRadius: 12,
    alignItems: 'center',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  actionButtonText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
  },
  actionButtonSubtext: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.8)',
    marginTop: 4,
  },
  previewSection: {
    paddingHorizontal: 15,
  },
  previewCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 15,
    marginBottom: 10,
    borderLeftWidth: 3,
    borderLeftColor: '#1a237e',
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
  previewNumber: {
    fontSize: 12,
    color: '#1a237e',
    fontWeight: 'bold',
    textAlign: 'right',
    writingDirection: 'rtl' as const,
    marginBottom: 5,
  },
  previewQuestion: {
    fontSize: 15,
    color: '#333',
    writingDirection: 'rtl' as const,
    textAlign: 'right',
    lineHeight: 24,
  },
  previewQuestionDe: {
    fontSize: 13,
    color: '#888',
    marginTop: 5,
    fontStyle: 'italic',
  },
  bottomPadding: {
    height: 30,
  },
});

import React, { useState, useRef } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { categories } from '../data/categories';
import { saveQuizResult } from '../utils/storage';
import { Question } from '../types';
import { RootStackParamList } from '../navigation/AppNavigator';

type Props = NativeStackScreenProps<RootStackParamList, 'Quiz'>;

export default function QuizScreen({ route, navigation }: Props) {
  const { categoryId } = route.params;
  const category = categories.find(c => c.id === categoryId);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<number[]>([]);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const scrollRef = useRef<ScrollView>(null);

  if (!category) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>الموضوع غير موجود</Text>
      </View>
    );
  }

  const questions = category.questions;
  const currentQuestion = questions[currentIndex];
  const isLastQuestion = currentIndex === questions.length - 1;

  const toggleAnswer = (index: number) => {
    if (showResult) return;
    setSelectedAnswers(prev => {
      if (prev.includes(index)) {
        return prev.filter(i => i !== index);
      }
      return [...prev, index];
    });
  };

  const checkAnswer = () => {
    if (selectedAnswers.length === 0) {
      Alert.alert('تنبيه', 'الرجاء اختيار إجابة واحدة على الأقل');
      return;
    }
    setShowResult(true);
    const isCorrect = arraysEqual(selectedAnswers.sort(), currentQuestion.correctAnswers.sort());
    if (isCorrect) {
      setScore(prev => prev + 1);
    }
  };

  const nextQuestion = () => {
    if (isLastQuestion) {
      const finalScore = score;
      saveQuizResult({
        categoryId,
        score: finalScore,
        total: questions.length,
        date: new Date().toISOString(),
      });
      navigation.replace('QuizResult', {
        categoryId,
        score: finalScore,
        total: questions.length,
      });
    } else {
      setCurrentIndex(prev => prev + 1);
      setSelectedAnswers([]);
      setShowResult(false);
      scrollRef.current?.scrollTo({ y: 0, animated: true });
    }
  };

  const getOptionStyle = (index: number) => {
    if (!showResult) {
      if (selectedAnswers.includes(index)) {
        return styles.optionSelected;
      }
      return styles.option;
    }
    const isCorrect = currentQuestion.correctAnswers.includes(index);
    const isSelected = selectedAnswers.includes(index);
    if (isCorrect) return styles.optionCorrect;
    if (isSelected && !isCorrect) return styles.optionWrong;
    return styles.option;
  };

  const getOptionTextStyle = (index: number) => {
    if (!showResult) {
      if (selectedAnswers.includes(index)) {
        return styles.optionTextSelected;
      }
      return styles.optionText;
    }
    const isCorrect = currentQuestion.correctAnswers.includes(index);
    const isSelected = selectedAnswers.includes(index);
    if (isCorrect) return styles.optionTextCorrect;
    if (isSelected && !isCorrect) return styles.optionTextWrong;
    return styles.optionText;
  };

  return (
    <ScrollView ref={scrollRef} style={styles.container}>
      <View style={styles.progressHeader}>
        <Text style={styles.progressText}>
          السؤال {currentIndex + 1} من {questions.length}
        </Text>
        <View style={styles.progressBar}>
          <View
            style={[
              styles.progressFill,
              { width: `${((currentIndex + 1) / questions.length) * 100}%` },
            ]}
          />
        </View>
        <Text style={styles.scoreText}>النتيجة: {score}/{currentIndex + (showResult ? 1 : 0)}</Text>
      </View>

      <View style={styles.questionCard}>
        <Text style={styles.questionAr}>{currentQuestion.questionAr}</Text>
        <Text style={styles.questionDe}>{currentQuestion.questionDe}</Text>
        {currentQuestion.correctAnswers.length > 1 && (
          <Text style={styles.multiHint}>💡 يمكن اختيار أكثر من إجابة واحدة</Text>
        )}
      </View>

      <View style={styles.optionsContainer}>
        {currentQuestion.options.map((opt, index) => (
          <TouchableOpacity
            key={index}
            style={getOptionStyle(index)}
            onPress={() => toggleAnswer(index)}
            disabled={showResult}
          >
            <View style={styles.optionContent}>
              <View style={styles.optionLetter}>
                <Text style={styles.optionLetterText}>
                  {String.fromCharCode(65 + index)}
                </Text>
              </View>
              <View style={styles.optionTexts}>
                <Text style={getOptionTextStyle(index)}>{opt.ar}</Text>
                <Text style={styles.optionTextDe}>{opt.de}</Text>
              </View>
            </View>
          </TouchableOpacity>
        ))}
      </View>

      {showResult && (
        <View style={styles.explanationCard}>
          <Text style={styles.explanationTitle}>الشرح:</Text>
          <Text style={styles.explanationText}>{currentQuestion.explanationAr}</Text>
        </View>
      )}

      <View style={styles.buttonContainer}>
        {!showResult ? (
          <TouchableOpacity style={styles.checkButton} onPress={checkAnswer}>
            <Text style={styles.checkButtonText}>تحقق من الإجابة</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity style={styles.nextButton} onPress={nextQuestion}>
            <Text style={styles.nextButtonText}>
              {isLastQuestion ? 'عرض النتيجة النهائية' : 'السؤال التالي'}
            </Text>
          </TouchableOpacity>
        )}
      </View>

      <View style={styles.bottomPadding} />
    </ScrollView>
  );
}

function arraysEqual(a: number[], b: number[]): boolean {
  if (a.length !== b.length) return false;
  for (let i = 0; i < a.length; i++) {
    if (a[i] !== b[i]) return false;
  }
  return true;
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
  progressHeader: {
    backgroundColor: '#1a237e',
    padding: 15,
  },
  progressText: {
    color: '#FFD54F',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'right',
    writingDirection: 'rtl' as const,
  },
  progressBar: {
    height: 6,
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 3,
    marginTop: 8,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#FFD54F',
    borderRadius: 3,
  },
  scoreText: {
    color: '#90CAF9',
    fontSize: 14,
    marginTop: 8,
    textAlign: 'right',
    writingDirection: 'rtl' as const,
  },
  questionCard: {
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
  questionAr: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    lineHeight: 28,
    writingDirection: 'rtl' as const,
    textAlign: 'right',
  },
  questionDe: {
    fontSize: 14,
    color: '#888',
    marginTop: 10,
    fontStyle: 'italic',
    lineHeight: 22,
  },
  multiHint: {
    fontSize: 13,
    color: '#FF9800',
    marginTop: 10,
    textAlign: 'right',
    writingDirection: 'rtl' as const,
  },
  optionsContainer: {
    paddingHorizontal: 15,
  },
  option: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 15,
    marginBottom: 10,
    borderWidth: 2,
    borderColor: '#E0E0E0',
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
  optionSelected: {
    backgroundColor: '#E3F2FD',
    borderRadius: 12,
    padding: 15,
    marginBottom: 10,
    borderWidth: 2,
    borderColor: '#1565C0',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  optionCorrect: {
    backgroundColor: '#E8F5E9',
    borderRadius: 12,
    padding: 15,
    marginBottom: 10,
    borderWidth: 2,
    borderColor: '#4CAF50',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  optionWrong: {
    backgroundColor: '#FFEBEE',
    borderRadius: 12,
    padding: 15,
    marginBottom: 10,
    borderWidth: 2,
    borderColor: '#E53935',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  optionContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  optionLetter: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#E8EAF6',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  optionLetterText: {
    fontWeight: 'bold',
    color: '#1a237e',
    fontSize: 14,
  },
  optionTexts: {
    flex: 1,
  },
  optionText: {
    fontSize: 15,
    color: '#333',
    writingDirection: 'rtl' as const,
    textAlign: 'left',
  },
  optionTextSelected: {
    fontSize: 15,
    color: '#1565C0',
    fontWeight: 'bold',
    writingDirection: 'rtl' as const,
    textAlign: 'left',
  },
  optionTextCorrect: {
    fontSize: 15,
    color: '#2E7D32',
    fontWeight: 'bold',
    writingDirection: 'rtl' as const,
    textAlign: 'left',
  },
  optionTextWrong: {
    fontSize: 15,
    color: '#C62828',
    fontWeight: 'bold',
    writingDirection: 'rtl' as const,
    textAlign: 'left',
  },
  optionTextDe: {
    fontSize: 12,
    color: '#999',
    marginTop: 4,
  },
  explanationCard: {
    backgroundColor: '#FFF3E0',
    margin: 15,
    padding: 15,
    borderRadius: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#FF9800',
  },
  explanationTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#E65100',
    textAlign: 'right',
    writingDirection: 'rtl' as const,
    marginBottom: 8,
  },
  explanationText: {
    fontSize: 14,
    color: '#555',
    lineHeight: 24,
    writingDirection: 'rtl' as const,
    textAlign: 'right',
  },
  buttonContainer: {
    padding: 15,
  },
  checkButton: {
    backgroundColor: '#1a237e',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  checkButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  nextButton: {
    backgroundColor: '#4CAF50',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  nextButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  bottomPadding: {
    height: 30,
  },
});

import React, { useState, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { categories } from '../data/categories';
import { saveQuizResult } from '../utils/storage';
import { Question } from '../types';
import { RootStackParamList } from '../navigation/AppNavigator';

type Props = NativeStackScreenProps<RootStackParamList, 'ExamSimulation'>;

function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

function buildExamQuestions(): Question[] {
  const distribution: Record<string, number> = {
    'recht-oeffentliche-sicherheit': 16,
    'gewerberecht': 12,
    'datenschutz': 4,
    'buergerliches-recht': 12,
    'strafrecht': 12,
    'umgang-menschen': 8,
    'uvv': 8,
    'waffen': 4,
    'sicherheitstechnik': 6,
  };

  const examQuestions: Question[] = [];
  for (const cat of categories) {
    const count = distribution[cat.id] || 4;
    const shuffled = shuffleArray(cat.questions);
    examQuestions.push(...shuffled.slice(0, Math.min(count, shuffled.length)));
  }
  return shuffleArray(examQuestions);
}

export default function ExamSimulationScreen({ navigation }: Props) {
  const [questions] = useState(() => buildExamQuestions());
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number[]>>({});
  const [timeLeft, setTimeLeft] = useState(120 * 60);
  const [showResults, setShowResults] = useState(false);
  const scrollRef = useRef<ScrollView>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    timerRef.current = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          if (timerRef.current) clearInterval(timerRef.current);
          finishExam();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  const formatTime = (seconds: number) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const toggleAnswer = (questionIdx: number, optionIdx: number) => {
    if (showResults) return;
    setAnswers(prev => {
      const current = prev[questionIdx] || [];
      if (current.includes(optionIdx)) {
        return { ...prev, [questionIdx]: current.filter(i => i !== optionIdx) };
      }
      return { ...prev, [questionIdx]: [...current, optionIdx] };
    });
  };

  const finishExam = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    setShowResults(true);
  };

  const handleFinish = () => {
    const unanswered = questions.length - Object.keys(answers).length;
    if (unanswered > 0) {
      Alert.alert(
        'تنبيه',
        `لديك ${unanswered} سؤال لم تجب عليه. هل تريد الإنهاء؟`,
        [
          { text: 'لا، أريد الاستمرار', style: 'cancel' },
          { text: 'نعم، أنهِ الامتحان', onPress: finishExam },
        ]
      );
    } else {
      finishExam();
    }
  };

  const calculateScore = () => {
    let correct = 0;
    questions.forEach((q, idx) => {
      const selected = (answers[idx] || []).sort();
      const expected = q.correctAnswers.sort();
      if (selected.length === expected.length && selected.every((v, i) => v === expected[i])) {
        correct++;
      }
    });
    return correct;
  };

  const goToQuestion = (idx: number) => {
    setCurrentIndex(idx);
    scrollRef.current?.scrollTo({ y: 0, animated: true });
  };

  if (showResults) {
    const score = calculateScore();
    const total = questions.length;
    const percentage = Math.round((score / total) * 100);
    const passed = percentage >= 50;

    return (
      <ScrollView style={styles.container}>
        <View style={[styles.resultCard, passed ? styles.passedCard : styles.failedCard]}>
          <Text style={styles.resultEmoji}>{passed ? '🎉' : '📚'}</Text>
          <Text style={styles.resultTitle}>
            {passed ? 'مبروك! لقد نجحت في الامتحان التجريبي!' : 'لم تنجح هذه المرة'}
          </Text>
          <View style={styles.scoreCircle}>
            <Text style={styles.scoreNumber}>{percentage}%</Text>
            <Text style={styles.scoreLabel}>{score}/{total}</Text>
          </View>
          <Text style={styles.resultMessage}>
            {passed
              ? 'أنت في الطريق الصحيح! استمر في التدريب لضمان النجاح في الامتحان الحقيقي.'
              : 'راجع المواضيع التي أخطأت فيها وحاول مرة أخرى. تحتاج 50% على الأقل للنجاح.'}
          </Text>
        </View>
        <TouchableOpacity style={styles.homeButton} onPress={() => navigation.popToTop()}>
          <Text style={styles.homeButtonText}>العودة للرئيسية</Text>
        </TouchableOpacity>
        <View style={styles.bottomPadding} />
      </ScrollView>
    );
  }

  const currentQ = questions[currentIndex];
  const currentAnswers = answers[currentIndex] || [];

  return (
    <ScrollView ref={scrollRef} style={styles.container}>
      <View style={styles.timerBar}>
        <Text style={[styles.timerText, timeLeft < 600 ? styles.timerWarning : null]}>
          ⏱️ {formatTime(timeLeft)}
        </Text>
        <Text style={styles.timerLabel}>{Object.keys(answers).length}/{questions.length} مجاب</Text>
      </View>

      <View style={styles.navBar}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.navContent}>
          {questions.map((_, idx) => (
            <TouchableOpacity
              key={idx}
              style={[
                styles.navDot,
                idx === currentIndex && styles.navDotActive,
                answers[idx] && styles.navDotAnswered,
              ]}
              onPress={() => goToQuestion(idx)}
            >
              <Text style={[
                styles.navDotText,
                idx === currentIndex && styles.navDotTextActive,
              ]}>
                {idx + 1}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <View style={styles.questionCard}>
        <Text style={styles.questionNumber}>السؤال {currentIndex + 1} من {questions.length}</Text>
        <Text style={styles.questionAr}>{currentQ.questionAr}</Text>
        <Text style={styles.questionDe}>{currentQ.questionDe}</Text>
      </View>

      <View style={styles.optionsContainer}>
        {currentQ.options.map((opt, idx) => (
          <TouchableOpacity
            key={idx}
            style={[styles.option, currentAnswers.includes(idx) && styles.optionSelected]}
            onPress={() => toggleAnswer(currentIndex, idx)}
          >
            <View style={styles.optionContent}>
              <View style={[styles.checkbox, currentAnswers.includes(idx) && styles.checkboxChecked]}>
                {currentAnswers.includes(idx) && <Text style={styles.checkmark}>✓</Text>}
              </View>
              <View style={styles.optionTexts}>
                <Text style={[styles.optionText, currentAnswers.includes(idx) && styles.optionTextSelected]}>
                  {opt.ar}
                </Text>
                <Text style={styles.optionTextDe}>{opt.de}</Text>
              </View>
            </View>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.navigationButtons}>
        {currentIndex > 0 && (
          <TouchableOpacity style={styles.prevButton} onPress={() => goToQuestion(currentIndex - 1)}>
            <Text style={styles.prevButtonText}>← السابق</Text>
          </TouchableOpacity>
        )}
        <View style={styles.spacer} />
        {currentIndex < questions.length - 1 ? (
          <TouchableOpacity style={styles.nextButton} onPress={() => goToQuestion(currentIndex + 1)}>
            <Text style={styles.nextButtonText}>التالي →</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity style={styles.finishButton} onPress={handleFinish}>
            <Text style={styles.finishButtonText}>إنهاء الامتحان</Text>
          </TouchableOpacity>
        )}
      </View>

      <View style={styles.bottomPadding} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  timerBar: {
    backgroundColor: '#1a237e', padding: 12,
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
  },
  timerText: { color: '#FFD54F', fontSize: 20, fontWeight: 'bold' },
  timerWarning: { color: '#FF5252' },
  timerLabel: { color: '#90CAF9', fontSize: 14 },
  navBar: { backgroundColor: '#283593', paddingVertical: 8 },
  navContent: { paddingHorizontal: 10, gap: 4 },
  navDot: {
    width: 32, height: 32, borderRadius: 16,
    backgroundColor: 'rgba(255,255,255,0.15)', alignItems: 'center', justifyContent: 'center',
  },
  navDotActive: { backgroundColor: '#FFD54F' },
  navDotAnswered: { backgroundColor: 'rgba(76,175,80,0.5)' },
  navDotText: { color: '#fff', fontSize: 12, fontWeight: '600' },
  navDotTextActive: { color: '#1a237e' },
  questionCard: {
    backgroundColor: '#fff', margin: 15, padding: 20, borderRadius: 12,
    elevation: 3, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4,
  },
  questionNumber: { fontSize: 13, color: '#1a237e', fontWeight: 'bold', textAlign: 'right', writingDirection: 'rtl' as const, marginBottom: 10 },
  questionAr: { fontSize: 17, fontWeight: 'bold', color: '#333', lineHeight: 28, writingDirection: 'rtl' as const, textAlign: 'right' },
  questionDe: { fontSize: 14, color: '#888', marginTop: 10, fontStyle: 'italic', lineHeight: 22 },
  optionsContainer: { paddingHorizontal: 15 },
  option: {
    backgroundColor: '#fff', borderRadius: 12, padding: 15, marginBottom: 10,
    borderWidth: 2, borderColor: '#E0E0E0', elevation: 1,
  },
  optionSelected: { backgroundColor: '#E3F2FD', borderColor: '#1565C0' },
  optionContent: { flexDirection: 'row', alignItems: 'center' },
  checkbox: {
    width: 24, height: 24, borderRadius: 4, borderWidth: 2, borderColor: '#999',
    alignItems: 'center', justifyContent: 'center', marginRight: 12,
  },
  checkboxChecked: { backgroundColor: '#1565C0', borderColor: '#1565C0' },
  checkmark: { color: '#fff', fontSize: 14, fontWeight: 'bold' },
  optionTexts: { flex: 1 },
  optionText: { fontSize: 15, color: '#333', writingDirection: 'rtl' as const, textAlign: 'left' },
  optionTextSelected: { color: '#1565C0', fontWeight: 'bold' },
  optionTextDe: { fontSize: 12, color: '#999', marginTop: 4 },
  navigationButtons: { flexDirection: 'row', padding: 15, gap: 10 },
  spacer: { flex: 1 },
  prevButton: { backgroundColor: '#E0E0E0', padding: 14, borderRadius: 12, minWidth: 100, alignItems: 'center' },
  prevButtonText: { color: '#333', fontSize: 16, fontWeight: 'bold' },
  nextButton: { backgroundColor: '#1a237e', padding: 14, borderRadius: 12, minWidth: 100, alignItems: 'center' },
  nextButtonText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
  finishButton: { backgroundColor: '#E53935', padding: 14, borderRadius: 12, minWidth: 120, alignItems: 'center' },
  finishButtonText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
  resultCard: { margin: 15, padding: 30, borderRadius: 16, alignItems: 'center', elevation: 4 },
  passedCard: { backgroundColor: '#E8F5E9' },
  failedCard: { backgroundColor: '#FFEBEE' },
  resultEmoji: { fontSize: 60, marginBottom: 15 },
  resultTitle: { fontSize: 22, fontWeight: 'bold', color: '#333', textAlign: 'center', writingDirection: 'rtl' as const },
  scoreCircle: {
    width: 120, height: 120, borderRadius: 60, backgroundColor: '#fff',
    alignItems: 'center', justifyContent: 'center', marginVertical: 20, elevation: 3,
  },
  scoreNumber: { fontSize: 36, fontWeight: 'bold', color: '#1a237e' },
  scoreLabel: { fontSize: 16, color: '#666' },
  resultMessage: { fontSize: 15, color: '#555', textAlign: 'center', lineHeight: 24, writingDirection: 'rtl' as const },
  homeButton: { backgroundColor: '#1a237e', margin: 15, padding: 16, borderRadius: 12, alignItems: 'center' },
  homeButtonText: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
  bottomPadding: { height: 30 },
});

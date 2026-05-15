import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Dimensions } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';
import { categories } from '../data/categories';
import { RootStackParamList, TabParamList } from '../navigation/AppNavigator';
import { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

const { width } = Dimensions.get('window');

export default function HomeScreen() {
  const navigation = useNavigation<NavigationProp>();

  const totalQuestions = categories.reduce((sum, cat) => sum + cat.questions.length, 0);

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.heroSection}>
        <View style={styles.flagStripe}>
          <View style={[styles.stripe, { backgroundColor: '#007A3D' }]} />
          <View style={[styles.stripe, { backgroundColor: '#FFFFFF' }]}>
            <Text style={styles.flagStars}>★ ★ ★</Text>
          </View>
          <View style={[styles.stripe, { backgroundColor: '#007A3D' }]} />
        </View>
        <View style={styles.heroContent}>
          <Text style={styles.heroEmoji}>🛡️</Text>
          <Text style={styles.heroTitle}>§34a Sachkundeprüfung</Text>
          <Text style={styles.heroSubtitle}>امتحان الخبرة المهنية - شرح بالعربي</Text>
          <View style={styles.statsRow}>
            <View style={styles.statBox}>
              <Text style={styles.statNumber}>{totalQuestions}+</Text>
              <Text style={styles.statLabel}>سؤال</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statBox}>
              <Text style={styles.statNumber}>9</Text>
              <Text style={styles.statLabel}>أقسام</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statBox}>
              <Text style={styles.statNumber}>🇩🇪</Text>
              <Text style={styles.statLabel}>ألماني + عربي</Text>
            </View>
          </View>
        </View>
      </View>

      <TouchableOpacity
        style={styles.examButton}
        onPress={() => navigation.navigate('ExamSimulation')}
      >
        <View style={styles.examButtonContent}>
          <Text style={styles.examButtonEmoji}>📝</Text>
          <View>
            <Text style={styles.examButtonTitle}>الامتحان التجريبي الشامل</Text>
            <Text style={styles.examButtonDesc}>82 سؤال • 120 دقيقة • محاكاة حقيقية</Text>
          </View>
        </View>
        <Text style={styles.examButtonArrow}>←</Text>
      </TouchableOpacity>

      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>أقسام الامتحان</Text>
        <Text style={styles.sectionSubtitle}>اختر القسم الذي تريد دراسته</Text>
      </View>

      {categories.map((cat, index) => (
        <TouchableOpacity
          key={cat.id}
          style={styles.categoryCard}
          onPress={() => navigation.navigate('CategoryDetail', { categoryId: cat.id })}
          activeOpacity={0.7}
        >
          <View style={[styles.categoryAccent, { backgroundColor: cat.color }]} />
          <View style={styles.categoryContent}>
            <View style={styles.categoryHeader}>
              <Text style={styles.categoryIcon}>{cat.icon}</Text>
              <View style={styles.categoryInfo}>
                <Text style={styles.categoryTitleAr}>{cat.titleAr}</Text>
                <Text style={styles.categoryTitleDe}>{cat.titleDe}</Text>
              </View>
            </View>
            <View style={styles.categoryFooter}>
              <View style={[styles.questionBadge, { backgroundColor: cat.color + '20' }]}>
                <Text style={[styles.questionBadgeText, { color: cat.color }]}>
                  {cat.questions.length} سؤال
                </Text>
              </View>
              <Text style={styles.categoryArrow}>←</Text>
            </View>
          </View>
        </TouchableOpacity>
      ))}

      <View style={styles.bottomPadding} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f0f2f5' },
  heroSection: { backgroundColor: '#1a237e', overflow: 'hidden' },
  flagStripe: { flexDirection: 'row', height: 6 },
  stripe: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  flagStars: { color: '#CE1126', fontSize: 3, fontWeight: 'bold' },
  heroContent: { padding: 25, alignItems: 'center' },
  heroEmoji: { fontSize: 50, marginBottom: 10 },
  heroTitle: { fontSize: 26, fontWeight: 'bold', color: '#FFD54F', textAlign: 'center' },
  heroSubtitle: { fontSize: 16, color: '#90CAF9', marginTop: 6, textAlign: 'center', writingDirection: 'rtl' as const },
  statsRow: { flexDirection: 'row', marginTop: 20, backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: 12, padding: 12, width: '100%' },
  statBox: { flex: 1, alignItems: 'center' },
  statNumber: { fontSize: 22, fontWeight: 'bold', color: '#FFD54F' },
  statLabel: { fontSize: 12, color: '#90CAF9', marginTop: 2, writingDirection: 'rtl' as const },
  statDivider: { width: 1, backgroundColor: 'rgba(255,255,255,0.2)' },
  examButton: {
    backgroundColor: '#E53935', margin: 15, borderRadius: 16, padding: 18,
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    elevation: 4, shadowColor: '#E53935', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 8,
  },
  examButtonContent: { flexDirection: 'row', alignItems: 'center', flex: 1 },
  examButtonEmoji: { fontSize: 35, marginRight: 14 },
  examButtonTitle: { color: '#fff', fontSize: 17, fontWeight: 'bold', writingDirection: 'rtl' as const },
  examButtonDesc: { color: 'rgba(255,255,255,0.8)', fontSize: 13, marginTop: 3, writingDirection: 'rtl' as const },
  examButtonArrow: { color: '#fff', fontSize: 22, fontWeight: 'bold' },
  sectionHeader: { paddingHorizontal: 18, paddingTop: 20, paddingBottom: 8 },
  sectionTitle: { fontSize: 20, fontWeight: 'bold', color: '#1a237e', writingDirection: 'rtl' as const, textAlign: 'right' },
  sectionSubtitle: { fontSize: 13, color: '#666', writingDirection: 'rtl' as const, textAlign: 'right', marginTop: 2 },
  categoryCard: {
    backgroundColor: '#fff', marginHorizontal: 15, marginBottom: 10, borderRadius: 14,
    flexDirection: 'row', overflow: 'hidden',
    elevation: 2, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.08, shadowRadius: 4,
  },
  categoryAccent: { width: 5 },
  categoryContent: { flex: 1, padding: 16 },
  categoryHeader: { flexDirection: 'row', alignItems: 'center' },
  categoryIcon: { fontSize: 32, marginRight: 14 },
  categoryInfo: { flex: 1 },
  categoryTitleAr: { fontSize: 16, fontWeight: 'bold', color: '#333', writingDirection: 'rtl' as const, textAlign: 'left' },
  categoryTitleDe: { fontSize: 12, color: '#888', marginTop: 2 },
  categoryFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 10 },
  questionBadge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 12 },
  questionBadgeText: { fontSize: 12, fontWeight: '600' },
  categoryArrow: { fontSize: 18, color: '#999', fontWeight: 'bold' },
  bottomPadding: { height: 20 },
});

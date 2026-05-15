import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { examInfo } from '../data/categories';

export default function ExamInfoScreen() {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerEmoji}>📋</Text>
        <Text style={styles.headerTitle}>{examInfo.titleAr}</Text>
        <Text style={styles.headerTitleDe}>{examInfo.titleDe}</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>عن الامتحان</Text>
        <Text style={styles.text}>{examInfo.descriptionAr}</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>هيكل الامتحان</Text>
        {examInfo.examStructureAr.map((item, index) => (
          <View key={index} style={styles.listItem}>
            <Text style={styles.bullet}>•</Text>
            <Text style={styles.listText}>{item}</Text>
          </View>
        ))}
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>توزيع النقاط حسب الموضوع</Text>
        <View style={styles.table}>
          <View style={styles.tableHeader}>
            <Text style={[styles.tableHeaderCell, styles.cellCategory]}>الموضوع</Text>
            <Text style={[styles.tableHeaderCell, styles.cellSmall]}>الأسئلة</Text>
            <Text style={[styles.tableHeaderCell, styles.cellSmall]}>النقاط</Text>
          </View>
          {examInfo.pointDistributionAr.map((item, index) => (
            <View key={index} style={[styles.tableRow, index % 2 === 0 ? styles.tableRowEven : null]}>
              <Text style={[styles.tableCell, styles.cellCategory]}>{item.category}</Text>
              <Text style={[styles.tableCell, styles.cellSmall]}>{item.questions}</Text>
              <Text style={[styles.tableCell, styles.cellSmall]}>{item.points}</Text>
            </View>
          ))}
          <View style={styles.tableFooter}>
            <Text style={[styles.tableFooterCell, styles.cellCategory]}>المجموع</Text>
            <Text style={[styles.tableFooterCell, styles.cellSmall]}>
              {examInfo.pointDistributionAr.reduce((s, i) => s + i.questions, 0)}
            </Text>
            <Text style={[styles.tableFooterCell, styles.cellSmall]}>
              {examInfo.pointDistributionAr.reduce((s, i) => s + i.points, 0)}
            </Text>
          </View>
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>شروط النجاح</Text>
        <Text style={styles.text}>{examInfo.passingCriteriaAr}</Text>
      </View>

      <View style={styles.tipsCard}>
        <Text style={styles.sectionTitle}>نصائح للنجاح</Text>
        {[
          'ابدأ بدراسة المواضيع ذات النقاط الأعلى: قانون الأمن العام، القانون المدني، والقانون الجنائي',
          'تدرب على أسئلة الاختيار المتعدد بانتظام',
          'راجع الشرح بعد كل سؤال لفهم السبب',
          'استخدم المصادر المتعددة للدراسة',
          'لا تنسَ التحضير للامتحان الشفهي أيضاً',
          'ادرس يومياً ولو لمدة 30 دقيقة - الاستمرارية أهم من المدة',
        ].map((tip, index) => (
          <View key={index} style={styles.tipItem}>
            <Text style={styles.tipNumber}>{index + 1}</Text>
            <Text style={styles.tipText}>{tip}</Text>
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
    fontSize: 22,
    fontWeight: 'bold',
    color: '#FFD54F',
    textAlign: 'center',
    writingDirection: 'rtl' as const,
  },
  headerTitleDe: {
    fontSize: 13,
    color: '#90CAF9',
    marginTop: 8,
    textAlign: 'center',
  },
  card: {
    backgroundColor: '#fff',
    margin: 15,
    marginBottom: 5,
    padding: 20,
    borderRadius: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1a237e',
    textAlign: 'right',
    writingDirection: 'rtl' as const,
    marginBottom: 12,
  },
  text: {
    fontSize: 15,
    color: '#555',
    lineHeight: 24,
    writingDirection: 'rtl' as const,
    textAlign: 'right',
  },
  listItem: {
    flexDirection: 'row-reverse',
    marginBottom: 8,
  },
  bullet: {
    fontSize: 15,
    color: '#1a237e',
    marginLeft: 8,
  },
  listText: {
    flex: 1,
    fontSize: 14,
    color: '#555',
    lineHeight: 22,
    writingDirection: 'rtl' as const,
    textAlign: 'right',
  },
  table: {
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 8,
    overflow: 'hidden',
  },
  tableHeader: {
    flexDirection: 'row-reverse',
    backgroundColor: '#1a237e',
    padding: 10,
  },
  tableHeaderCell: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 13,
    textAlign: 'center',
  },
  tableRow: {
    flexDirection: 'row-reverse',
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  tableRowEven: {
    backgroundColor: '#F5F5F5',
  },
  tableCell: {
    fontSize: 13,
    color: '#333',
    textAlign: 'center',
  },
  cellCategory: {
    flex: 2,
    textAlign: 'right',
    writingDirection: 'rtl' as const,
  },
  cellSmall: {
    flex: 1,
  },
  tableFooter: {
    flexDirection: 'row-reverse',
    padding: 10,
    backgroundColor: '#E8EAF6',
  },
  tableFooterCell: {
    fontWeight: 'bold',
    fontSize: 13,
    color: '#1a237e',
    textAlign: 'center',
  },
  tipsCard: {
    backgroundColor: '#FFF8E1',
    margin: 15,
    marginBottom: 5,
    padding: 20,
    borderRadius: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#FFC107',
  },
  tipItem: {
    flexDirection: 'row-reverse',
    marginBottom: 12,
    alignItems: 'flex-start',
  },
  tipNumber: {
    backgroundColor: '#FFC107',
    color: '#fff',
    width: 24,
    height: 24,
    borderRadius: 12,
    textAlign: 'center',
    lineHeight: 24,
    fontWeight: 'bold',
    fontSize: 12,
    marginLeft: 10,
    overflow: 'hidden',
  },
  tipText: {
    flex: 1,
    fontSize: 14,
    color: '#555',
    lineHeight: 22,
    writingDirection: 'rtl' as const,
    textAlign: 'right',
  },
  bottomPadding: {
    height: 30,
  },
});

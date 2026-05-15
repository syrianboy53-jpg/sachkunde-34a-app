import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Linking } from 'react-native';
import { examInfo } from '../data/categories';

export default function SourcesScreen() {
  const openUrl = (url: string) => {
    Linking.openURL(url).catch(() => {
      // silently fail
    });
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerEmoji}>📚</Text>
        <Text style={styles.headerTitle}>المصادر والمراجع</Text>
        <Text style={styles.headerSubtitle}>Quellen und Referenzen</Text>
      </View>

      <View style={styles.notice}>
        <Text style={styles.noticeTitle}>ملاحظة هامة - حقوق النشر</Text>
        <Text style={styles.noticeText}>
          تم إعداد هذا التطبيق لأغراض تعليمية فقط. المحتوى مستوحى من المصادر المذكورة أدناه
          ومن قوانين جمهورية ألمانيا الاتحادية. جميع الحقوق محفوظة لأصحابها.
        </Text>
        <Text style={styles.noticeTextDe}>
          Urheberrechtshinweis: Diese App dient ausschließlich Bildungszwecken. Der Inhalt
          basiert auf den unten genannten Quellen und den Gesetzen der Bundesrepublik Deutschland.
          Alle Rechte vorbehalten.
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>المصادر الرئيسية</Text>

        {examInfo.sources.map((source, index) => (
          <TouchableOpacity
            key={index}
            style={styles.sourceCard}
            onPress={() => openUrl(source.url)}
          >
            <View style={styles.sourceIcon}>
              <Text style={styles.sourceIconText}>🔗</Text>
            </View>
            <View style={styles.sourceContent}>
              <Text style={styles.sourceName}>{source.name}</Text>
              <Text style={styles.sourceDesc}>{source.description}</Text>
              <Text style={styles.sourceUrl}>{source.url}</Text>
            </View>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>المراجع القانونية</Text>

        {[
          {
            titleDe: 'Gewerbeordnung (GewO) - §34a',
            titleAr: 'قانون التجارة والحرف - §34a',
            desc: 'القانون الأساسي الذي ينظم العمل في مجال الحراسة والأمن الخاص',
          },
          {
            titleDe: 'Bewachungsverordnung (BewachV)',
            titleAr: 'نظام الحراسة',
            desc: 'النظام التنفيذي لقانون الحراسة',
          },
          {
            titleDe: 'Bürgerliches Gesetzbuch (BGB)',
            titleAr: 'القانون المدني الألماني',
            desc: 'أهم قانون في القانون الخاص الألماني',
          },
          {
            titleDe: 'Strafgesetzbuch (StGB)',
            titleAr: 'القانون الجنائي الألماني',
            desc: 'القانون المنظم للجرائم والعقوبات',
          },
          {
            titleDe: 'Strafprozessordnung (StPO)',
            titleAr: 'قانون الإجراءات الجنائية',
            desc: 'قانون الإجراءات في القضايا الجنائية',
          },
          {
            titleDe: 'Datenschutz-Grundverordnung (DSGVO)',
            titleAr: 'اللائحة العامة لحماية البيانات',
            desc: 'قانون حماية البيانات الأوروبي',
          },
          {
            titleDe: 'Waffengesetz (WaffG)',
            titleAr: 'قانون الأسلحة',
            desc: 'القانون المنظم لحيازة واستخدام الأسلحة',
          },
          {
            titleDe: 'DGUV Vorschriften',
            titleAr: 'أنظمة التأمين ضد الحوادث',
            desc: 'أنظمة الوقاية من الحوادث والسلامة المهنية',
          },
        ].map((ref, index) => (
          <View key={index} style={styles.refCard}>
            <Text style={styles.refTitleDe}>{ref.titleDe}</Text>
            <Text style={styles.refTitleAr}>{ref.titleAr}</Text>
            <Text style={styles.refDesc}>{ref.desc}</Text>
          </View>
        ))}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>مصادر إضافية للدراسة</Text>

        {[
          {
            name: 'IHK (غرفة الصناعة والتجارة)',
            desc: 'الجهة المسؤولة عن إجراء الامتحان',
            url: 'https://www.ihk.de/',
          },
          {
            name: 'Sachkunde-34a.de',
            desc: 'بوابة معلومات عن امتحان §34a',
            url: 'https://www.sachkunde-34a.de/',
          },
        ].map((source, index) => (
          <TouchableOpacity
            key={index}
            style={styles.additionalSource}
            onPress={() => openUrl(source.url)}
          >
            <Text style={styles.additionalName}>{source.name}</Text>
            <Text style={styles.additionalDesc}>{source.desc}</Text>
            <Text style={styles.additionalUrl}>{source.url}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.disclaimer}>
        <Text style={styles.disclaimerTitle}>إخلاء المسؤولية / Haftungsausschluss</Text>
        <Text style={styles.disclaimerText}>
          هذا التطبيق لا يمكن أن يحل محل الدورة التعليمية المتخصصة. المحتوى مقدم لأغراض
          تعليمية فقط وقد لا يكون محدثاً دائماً. يُنصح بالرجوع إلى المصادر الرسمية والقوانين
          الحالية. لا نتحمل أي مسؤولية عن دقة أو اكتمال المعلومات المقدمة.
        </Text>
        <Text style={styles.disclaimerTextDe}>
          Diese App kann keinen Unterricht ersetzen. Der Inhalt dient ausschließlich
          Bildungszwecken und ist möglicherweise nicht immer aktuell. Es wird empfohlen, die
          offiziellen Quellen und geltenden Gesetze zu konsultieren. Für die Richtigkeit und
          Vollständigkeit der bereitgestellten Informationen wird keine Haftung übernommen.
        </Text>
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>© 2024 - جميع الحقوق محفوظة لأصحابها</Text>
        <Text style={styles.footerText}>Alle Rechte vorbehalten</Text>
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
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFD54F',
    textAlign: 'center',
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#90CAF9',
    marginTop: 5,
  },
  notice: {
    backgroundColor: '#FFF3E0',
    margin: 15,
    padding: 20,
    borderRadius: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#FF9800',
  },
  noticeTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#E65100',
    textAlign: 'right',
    writingDirection: 'rtl' as const,
    marginBottom: 10,
  },
  noticeText: {
    fontSize: 14,
    color: '#555',
    lineHeight: 22,
    writingDirection: 'rtl' as const,
    textAlign: 'right',
    marginBottom: 10,
  },
  noticeTextDe: {
    fontSize: 12,
    color: '#888',
    lineHeight: 20,
    fontStyle: 'italic',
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
  sourceCard: {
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
  },
  sourceIcon: {
    marginRight: 12,
  },
  sourceIconText: {
    fontSize: 30,
  },
  sourceContent: {
    flex: 1,
  },
  sourceName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1a237e',
  },
  sourceDesc: {
    fontSize: 13,
    color: '#666',
    marginTop: 2,
  },
  sourceUrl: {
    fontSize: 12,
    color: '#1565C0',
    marginTop: 4,
  },
  refCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 15,
    marginBottom: 8,
    borderLeftWidth: 3,
    borderLeftColor: '#1a237e',
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
  refTitleDe: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
  },
  refTitleAr: {
    fontSize: 14,
    color: '#1a237e',
    marginTop: 2,
    writingDirection: 'rtl' as const,
    textAlign: 'right',
  },
  refDesc: {
    fontSize: 12,
    color: '#888',
    marginTop: 4,
    writingDirection: 'rtl' as const,
    textAlign: 'right',
  },
  additionalSource: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 15,
    marginBottom: 10,
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
  additionalName: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#333',
  },
  additionalDesc: {
    fontSize: 13,
    color: '#666',
    marginTop: 2,
    writingDirection: 'rtl' as const,
    textAlign: 'right',
  },
  additionalUrl: {
    fontSize: 12,
    color: '#1565C0',
    marginTop: 4,
  },
  disclaimer: {
    backgroundColor: '#ECEFF1',
    margin: 15,
    padding: 20,
    borderRadius: 12,
  },
  disclaimerTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#546E7A',
    textAlign: 'center',
    marginBottom: 10,
  },
  disclaimerText: {
    fontSize: 12,
    color: '#78909C',
    lineHeight: 20,
    writingDirection: 'rtl' as const,
    textAlign: 'right',
    marginBottom: 10,
  },
  disclaimerTextDe: {
    fontSize: 11,
    color: '#90A4AE',
    lineHeight: 18,
    fontStyle: 'italic',
  },
  footer: {
    padding: 20,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 12,
    color: '#999',
    marginBottom: 4,
  },
  bottomPadding: {
    height: 20,
  },
});

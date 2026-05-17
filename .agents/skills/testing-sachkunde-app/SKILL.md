---
name: testing-sachkunde-34a-app
description: Test the §34a Sachkundeprüfung exam prep app end-to-end. Use when verifying UI, quiz flow, exam simulation, or content changes.
---

# Testing the §34a Sachkundeprüfung App

## Prerequisites

- Node.js and npm installed
- Run `npm install` in the repo root

## Starting the Dev Server

```bash
cd /home/ubuntu/sachkunde-34a-app
npx expo start --web --port 8081
```

The app will be available at `http://localhost:8081`. Wait for the bundler to finish (look for "Bundled XXX modules" in terminal output).

## What to Test

### 1. Home Screen
- Title "§34a Sachkundeprüfung" visible
- Stats: "410+" questions, "9" categories, German+Arabic flag
- Syrian revolution flag stripe (green-white-green with red stars) at top
- Exam simulation button: "الامتحان التجريبي الشامل" with "82 سؤال • 120 دقيقة"
- 9 category cards with correct question counts:
  - Recht: 60, Gewerbe: 45, Datenschutz: 45, BGB: 45
  - Strafrecht: 45, Umgang: 45, UVV: 45, Waffen: 40, Sicherheitstechnik: 40

### 2. Category Detail Screen
- Click any category card from Home
- Verify: icon, Arabic title, German subtitle, question count badge
- "الشرح التفصيلي" section with numbered learning content cards
- "ابدأ الاختبار" (Start Test) button at bottom
- Sample questions preview section

### 3. Quiz Flow
- Click "ابدأ الاختبار" from a category detail
- Verify progress: "السؤال X من Y" format
- Questions display in Arabic (primary) and German (secondary)
- Options labeled A, B, C, D with bilingual text
- Multi-answer questions show hint: "يمكن اختيار أكثر من إجابة واحدة"
- After clicking "تحقق من الإجابة":
  - Correct answers highlight green
  - Wrong selections highlight red
  - Score updates (e.g., "النتيجة: 1/1")
  - Arabic explanation appears below
- "السؤال التالي" advances to next question

### 4. Exam Simulation
- Click "الامتحان التجريبي الشامل" from Home
- Timer starts at ~2:00:00 (120 minutes)
- Shows "0/82 مجاب" counter
- Question navigation grid (numbers 1-82)
- Questions use checkbox-style selection
- "التالي →" button for navigation

### 5. Bottom Tab Navigation
- **الرئيسية** (Home): Main screen with stats and categories
- **المواضيع** (Categories): Colored category cards with descriptions
- **عن الامتحان** (ExamInfo): Exam structure, point distribution table, tips
- **تقدمي** (Progress): 0/9 topics, quiz attempts, best scores per category
- **المصادر** (Sources): Copyright notice, 34-a.de and 34a-jack.de attribution, legal references

## Key Technical Notes

- The app uses React Navigation v7 with tab-based + stack navigation
- Questions are stored in TypeScript files under `src/data/questions-*.ts`
- To verify question counts, run: `grep -c "id:" src/data/questions-*.ts`
- The app is bilingual (German + Arabic) with RTL text alignment for Arabic
- Expo Web may show all tab screens stacked vertically - this is normal for web; on mobile they would be separate tabs
- AsyncStorage is used for progress persistence (test by completing a quiz and checking Progress tab)

## Common Issues

- If the bundler takes too long, try `npx expo start --web --port 8081 --clear` to clear cache
- Web rendering may differ slightly from native mobile - focus on content correctness rather than pixel-perfect layout
- The exam timer runs in real-time; no need to wait for it to expire during testing

## Devin Secrets Needed

No secrets are required for testing this app locally.

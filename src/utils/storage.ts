import AsyncStorage from '@react-native-async-storage/async-storage';
import { UserProgress, QuizResult } from '../types';

const PROGRESS_KEY = '@sachkunde_progress';

const defaultProgress: UserProgress = {
  completedCategories: [],
  quizResults: [],
  bookmarkedQuestions: [],
  lastStudiedCategory: null,
};

export async function getProgress(): Promise<UserProgress> {
  try {
    const data = await AsyncStorage.getItem(PROGRESS_KEY);
    if (data) {
      return JSON.parse(data) as UserProgress;
    }
    return defaultProgress;
  } catch {
    return defaultProgress;
  }
}

export async function saveProgress(progress: UserProgress): Promise<void> {
  try {
    await AsyncStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
  } catch {
    // silently fail
  }
}

export async function saveQuizResult(result: QuizResult): Promise<void> {
  const progress = await getProgress();
  progress.quizResults.push(result);
  if (result.score / result.total >= 0.5 && !progress.completedCategories.includes(result.categoryId)) {
    progress.completedCategories.push(result.categoryId);
  }
  await saveProgress(progress);
}

export async function toggleBookmark(questionId: string): Promise<boolean> {
  const progress = await getProgress();
  const index = progress.bookmarkedQuestions.indexOf(questionId);
  if (index >= 0) {
    progress.bookmarkedQuestions.splice(index, 1);
    await saveProgress(progress);
    return false;
  } else {
    progress.bookmarkedQuestions.push(questionId);
    await saveProgress(progress);
    return true;
  }
}

export async function setLastStudiedCategory(categoryId: string): Promise<void> {
  const progress = await getProgress();
  progress.lastStudiedCategory = categoryId;
  await saveProgress(progress);
}

export async function resetProgress(): Promise<void> {
  await saveProgress(defaultProgress);
}

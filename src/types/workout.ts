export type GoalCategory = 'fat-loss' | 'calisthenics';

export type GenderTrack = 'male' | 'female';

export type WorkoutGender = 'male' | 'female' | 'both';

export type BodyZone = 'upper' | 'core' | 'lower' | 'full-body';

export type WebPageId =
  | 'home'
  | 'zone-detail'
  | 'roadmaps'
  | 'history'
  | 'video-manager'
  | 'profile';

export interface ExerciseStep {
  timestamp: number; // Thời điểm bắt đầu trong video (tính bằng giây)
  name: string; // Tên động tác
  durationOrReps: string; // Thời gian (ví dụ: "45s") hoặc số lần (ví dụ: "12 reps")
  isRest: boolean; // Có phải quãng nghỉ hay không
  restSeconds?: number; // Số giây nghỉ mặc định khi bấm hẹn giờ
}

export interface WorkoutItem {
  id: string;
  title: string;
  gender: WorkoutGender;
  bodyZone: BodyZone;
  category: GoalCategory;
  durationMinutes: number;
  youtubeId?: string;
  videoUrl?: string; // Hỗ trợ /videos/*.mp4, link MP4 trực tiếp, hoặc YouTube URL
  thumbnailUrl: string;
  sets: number;
  difficulty: 'Cơ bản' | 'Trung bình' | 'Nâng cao';
  muscleGroup: string;
  primaryMuscle?: string; // Nhóm cơ tác động chính (hiện trên góc thẻ)
  secondaryMuscle?: string; // Nhóm cơ tác động phụ (hiện bên dưới ảnh)
  tags: string[];
  description: string;
  exercises: ExerciseStep[];
}

export interface BodyAspectCard {
  zone: BodyZone;
  code: string;
  title: string;
  tagline: string;
  overview: string;
  focusAreas: string[];
  coverImage: string;
  accentHex: string;
  secondaryHex: string;
}

export interface HowItWorksStep {
  stepNumber: number;
  title: string;
  description: string;
  badge: string;
  accentHex: string;
}

export interface RoadmapPlan {
  id: string;
  title: string;
  subtitle: string;
  gender: GenderTrack;
  category: GoalCategory;
  badge: string;
  totalDays: number;
  workoutIds: string[];
}

export interface CompletedSession {
  workoutId: string;
  completedAt: string; // ISO string
  setsCompleted: number;
}

export interface UserProfile {
  name: string;
  gender?: GenderTrack;
  goal: GoalCategory;
  dailyTimeMinutes: 15 | 20 | 30;
  streak: number; // Tự động đồng bộ từ completedSessions
  lastCompletedDate: string | null; // YYYY-MM-DD
  lastWorkoutId: string | null;
  completedSessions: CompletedSession[];
  onboarded: boolean;
  soundEnabled?: boolean;
  completedChallenges?: string[];
}

export type VideoOverrideMap = Record<string, string>;

export interface MotivationalMantra {
  id: string;
  text: string;
  subtext: string;
  tag: string;
}

export interface DailyChallenge {
  id: string;
  title: string;
  funNote: string;
  xpLabel: string;
}

export interface AchievementBadge {
  id: string;
  title: string;
  description: string;
  criteriaText: string;
  color: 'crimson' | 'amber' | 'ice' | 'rose';
  unlocked: boolean;
  progressLabel: string;
}

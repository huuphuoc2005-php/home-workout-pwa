import React, { useState, useEffect, useMemo } from 'react';
import {
  BodyZone,
  GenderTrack,
  UserProfile,
  VideoOverrideMap,
  WebPageId,
  WorkoutItem,
} from './types/workout';
import { WORKOUTS } from './data/workouts';
import { EXTRA_YOUTUBE_WORKOUTS } from './data/videoSources';
import { extractYouTubeId } from './utils/video';
import { computeAutoStreak, toLocalDateKey } from './utils/streak';
import { TopNavBar } from './components/TopNavBar';
import { LandingFlow } from './components/LandingFlow';
import { BodyZoneDetail } from './components/BodyZoneDetail';
import { RoadmapHub } from './components/RoadmapHub';
import { WorkoutHistory } from './components/WorkoutHistory';
import { VideoManager } from './components/VideoManager';
import { ProfileSettings } from './components/ProfileSettings';
import { WorkoutPlayer } from './components/WorkoutPlayer';
import { GuideCornerModal } from './components/GuideCornerModal';

const STORAGE_KEY = 'home_workout_user_profile_v1';
const VIDEO_STORAGE_KEY = 'home_workout_custom_videos_v1';
const CUSTOM_WORKOUTS_KEY = 'home_workout_custom_workouts_v1';

const DEFAULT_PROFILE: UserProfile = {
  name: 'Chiến Binh',
  gender: 'male',
  goal: 'calisthenics',
  dailyTimeMinutes: 15,
  streak: 0, // Tự động tính từ completedSessions
  lastCompletedDate: null,
  lastWorkoutId: 'men-upper-push',
  completedSessions: [],
  onboarded: true,
  soundEnabled: true,
  completedChallenges: [],
};

export const App: React.FC = () => {
  const [user, setUser] = useState<UserProfile>(() => {
    try {
      // Xóa cache ảnh banner cũ nếu từng lưu ở phiên bản trước
      localStorage.removeItem('home_workout_banner_image_v1');

      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Partial<UserProfile>;
        const sessions = Array.isArray(parsed.completedSessions)
          ? parsed.completedSessions
          : [];
        const autoInfo = computeAutoStreak(sessions);
        return {
          ...DEFAULT_PROFILE,
          ...parsed,
          name: parsed.name?.trim() ? parsed.name : DEFAULT_PROFILE.name,
          gender: parsed.gender === 'female' ? 'female' : 'male',
          streak: autoInfo.currentStreak,
          onboarded: true,
          soundEnabled:
            parsed.soundEnabled !== undefined ? parsed.soundEnabled : true,
          completedChallenges: Array.isArray(parsed.completedChallenges)
            ? parsed.completedChallenges
            : [],
          completedSessions: sessions,
        };
      }
    } catch {
      // Dùng mặc định nếu localStorage lỗi
    }
    return DEFAULT_PROFILE;
  });

  const [customVideos, setCustomVideos] = useState<VideoOverrideMap>(() => {
    try {
      const saved = localStorage.getItem(VIDEO_STORAGE_KEY);
      if (saved) return JSON.parse(saved) as VideoOverrideMap;
    } catch {
      // Bỏ qua
    }
    return {};
  });

  const [customWorkouts, setCustomWorkouts] = useState<WorkoutItem[]>(() => {
    try {
      const saved = localStorage.getItem(CUSTOM_WORKOUTS_KEY);
      if (saved) return JSON.parse(saved) as WorkoutItem[];
    } catch {
      // Bỏ qua
    }
    return [];
  });

  // Hỗ trợ mở kín trang Lắp Video riêng cho chủ web qua ?admin=videos
  const isPrivateVideoAdmin =
    typeof window !== 'undefined' &&
    new URLSearchParams(window.location.search).get('admin') === 'videos';

  const [activePage, setActivePage] = useState<WebPageId>(
    isPrivateVideoAdmin ? 'video-manager' : 'home'
  );
  const [activeBodyZone, setActiveBodyZone] = useState<BodyZone>('upper');
  const [selectedWorkoutId, setSelectedWorkoutId] = useState<string | null>(
    null
  );

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
    } catch {
      // Bỏ qua
    }
  }, [user]);

  useEffect(() => {
    try {
      const persistable: VideoOverrideMap = {};
      Object.entries(customVideos).forEach(([k, v]) => {
        if (v && !v.startsWith('blob:')) {
          persistable[k] = v;
        }
      });
      localStorage.setItem(VIDEO_STORAGE_KEY, JSON.stringify(persistable));
    } catch {
      // Bỏ qua
    }
  }, [customVideos]);

  useEffect(() => {
    try {
      localStorage.setItem(CUSTOM_WORKOUTS_KEY, JSON.stringify(customWorkouts));
    } catch {
      // Bỏ qua
    }
  }, [customWorkouts]);

  const allWorkouts = useMemo<WorkoutItem[]>(() => {
    const extraMapped: WorkoutItem[] = EXTRA_YOUTUBE_WORKOUTS.map((item) => {
      const ytId = extractYouTubeId(item.youtubeUrl);
      const fallbackThumb =
        item.gender === 'male'
          ? 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=900&q=80'
          : 'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=900&q=80';
      return {
        id: item.id,
        title: item.title,
        gender: item.gender,
        bodyZone: item.bodyZone,
        category: item.bodyZone === 'full-body' ? 'fat-loss' : 'calisthenics',
        durationMinutes: item.durationMinutes || 15,
        videoUrl: item.youtubeUrl,
        thumbnailUrl: ytId
          ? `https://img.youtube.com/vi/${ytId}/hqdefault.jpg`
          : fallbackThumb,
        sets: item.sets || 4,
        difficulty: item.difficulty || 'Trung bình',
        muscleGroup: item.muscleGroup || 'Toàn thân',
        primaryMuscle: item.primaryMuscle,
        secondaryMuscle: item.secondaryMuscle,
        tags: [
          item.gender === 'both'
            ? 'Nam & Nữ'
            : item.gender === 'male'
            ? 'Nam'
            : 'Nữ',
          'YouTube',
        ],
        description: item.description || '',
        exercises:
          item.exercises && item.exercises.length > 0
            ? item.exercises
            : [
                { timestamp: 0, name: 'Khởi động & Vào nhịp', durationOrReps: '60s', isRest: false },
                { timestamp: 60, name: 'Hiệp chính 1', durationOrReps: '45s', isRest: false },
                { timestamp: 105, name: 'Nghỉ giữa hiệp', durationOrReps: '30s', isRest: true, restSeconds: 30 },
                { timestamp: 135, name: 'Hiệp chính 2', durationOrReps: '45s', isRest: false },
              ],
      };
    });

    return [...WORKOUTS, ...extraMapped, ...customWorkouts].map((w) => {
      const override = customVideos[w.id];
      return override !== undefined ? { ...w, videoUrl: override } : w;
    });
  }, [customWorkouts, customVideos]);

  const streakInfo = useMemo(
    () => computeAutoStreak(user.completedSessions),
    [user.completedSessions]
  );

  const activeGender: GenderTrack = user.gender || 'male';

  const selectedWorkout = useMemo(
    () => allWorkouts.find((w) => w.id === selectedWorkoutId) || null,
    [allWorkouts, selectedWorkoutId]
  );

  const handleNavigate = (page: WebPageId, sectionId?: string) => {
    setActivePage(page);

    if (page === 'home' && sectionId) {
      setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSelectBodyZone = (zone: BodyZone) => {
    setActiveBodyZone(zone);
    setActivePage('zone-detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectWorkout = (workout: WorkoutItem) => {
    setUser((prev) => ({
      ...prev,
      lastWorkoutId: workout.id,
    }));
    setSelectedWorkoutId(workout.id);
  };

  const handleCompleteWorkout = (workoutId: string, setsCompleted: number) => {
    const nowIso = new Date().toISOString();
    const todayKey = toLocalDateKey(new Date());

    setUser((prev) => {
      const nextSessions = [
        ...prev.completedSessions,
        {
          workoutId,
          completedAt: nowIso,
          setsCompleted,
        },
      ];
      const nextStreakInfo = computeAutoStreak(nextSessions);
      return {
        ...prev,
        streak: nextStreakInfo.currentStreak,
        lastCompletedDate: todayKey,
        lastWorkoutId: workoutId,
        completedSessions: nextSessions,
      };
    });
  };

  const handleSaveVideo = (workoutId: string, url: string) => {
    if (customWorkouts.some((w) => w.id === workoutId)) {
      setCustomWorkouts((prev) =>
        prev.map((w) => (w.id === workoutId ? { ...w, videoUrl: url } : w))
      );
    }
    setCustomVideos((prev) => ({
      ...prev,
      [workoutId]: url,
    }));
  };

  const handleResetVideo = (workoutId: string) => {
    setCustomVideos((prev) => {
      const next = { ...prev };
      delete next[workoutId];
      return next;
    });
  };

  const handleAddWorkout = (newWorkout: WorkoutItem) => {
    setCustomWorkouts((prev) => [newWorkout, ...prev]);
  };

  const handleDeleteCustomWorkout = (workoutId: string) => {
    setCustomWorkouts((prev) => prev.filter((w) => w.id !== workoutId));
    handleResetVideo(workoutId);
  };

  const handleUpdateProfile = (patch: Partial<UserProfile>) => {
    setUser((prev) => ({
      ...prev,
      ...patch,
    }));
  };

  if (selectedWorkout) {
    return (
      <WorkoutPlayer
        workout={selectedWorkout}
        currentStreak={streakInfo.currentStreak}
        trainedToday={streakInfo.trainedToday}
        soundEnabled={user.soundEnabled !== false}
        onBack={() => setSelectedWorkoutId(null)}
        onCompleteWorkout={handleCompleteWorkout}
      />
    );
  }

  const completedWorkoutIds = user.completedSessions.map((s) => s.workoutId);

  return (
    <div className="min-h-screen bg-[#BAB9C5] text-[#3D322F]">
      <TopNavBar
        activePage={activePage}
        user={user}
        onNavigate={handleNavigate}
      />

      <main>
        {activePage === 'home' && (
          <LandingFlow
            workouts={allWorkouts}
            onSelectBodyZone={handleSelectBodyZone}
            onNavigate={(page) => handleNavigate(page)}
          />
        )}

        {activePage === 'zone-detail' && (
          <BodyZoneDetail
            zone={activeBodyZone}
            workouts={allWorkouts}
            completedWorkoutIds={completedWorkoutIds}
            onChangeZone={setActiveBodyZone}
            onBackToMoveYourWay={() => handleNavigate('home', 'move-your-way')}
            onSelectWorkout={handleSelectWorkout}
          />
        )}

        {activePage === 'roadmaps' && (
          <RoadmapHub
            activeGender={activeGender}
            workouts={allWorkouts}
            completedWorkoutIds={completedWorkoutIds}
            onSelectWorkout={handleSelectWorkout}
          />
        )}

        {activePage === 'history' && (
          <WorkoutHistory
            user={user}
            workouts={allWorkouts}
            streakInfo={streakInfo}
            onSelectWorkout={handleSelectWorkout}
            onGoMoveYourWay={() => handleNavigate('home', 'move-your-way')}
          />
        )}

        {activePage === 'video-manager' && (
          <div>
            <div className="bg-[#3D322F] text-[#BAB9C5] px-4 py-2 pt-24 text-center font-mono text-xs">
              CHẾ ĐỘ QUẢN TRỊ KÍN //{' '}
              <button
                type="button"
                onClick={() => handleNavigate('home', 'hero-banner')}
                className="underline text-[#A2A363] hover:text-white font-bold"
              >
                Quay lại trang người dùng
              </button>
            </div>
            <VideoManager
              workouts={allWorkouts}
              customVideos={customVideos}
              customWorkoutIds={customWorkouts.map((w) => w.id)}
              focusedWorkoutId={null}
              onSaveVideo={handleSaveVideo}
              onResetVideo={handleResetVideo}
              onAddWorkout={handleAddWorkout}
              onDeleteCustomWorkout={handleDeleteCustomWorkout}
              onSelectWorkout={handleSelectWorkout}
            />
          </div>
        )}

        {activePage === 'profile' && (
          <ProfileSettings
            user={user}
            currentStreak={streakInfo.currentStreak}
            onUpdateProfile={handleUpdateProfile}
          />
        )}
      </main>

      <GuideCornerModal
        onGoMoveYourWay={() => handleNavigate('home', 'move-your-way')}
      />
    </div>
  );
};

export default App;

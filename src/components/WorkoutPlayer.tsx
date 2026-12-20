import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  Timer,
  Plus,
  SkipForward,
  Check,
  Play,
  Pause,
  RotateCcw,
  Volume2,
  Flame,
  Trophy,
  Sparkles,
  Video,
  Lock,
} from 'lucide-react';
import { WorkoutItem } from '../types/workout';
import { playBeepSound } from '../utils/sound';
import { parseVideoSource } from '../utils/video';

interface WorkoutPlayerProps {
  workout: WorkoutItem;
  currentStreak: number;
  trainedToday: boolean;
  soundEnabled?: boolean;
  onBack: () => void;
  onCompleteWorkout: (workoutId: string, setsCompleted: number) => void;
}

const formatTime = (totalSeconds: number): string => {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
};

export const WorkoutPlayer: React.FC<WorkoutPlayerProps> = ({
  workout,
  currentStreak,
  trainedToday,
  soundEnabled = true,
  onBack,
  onCompleteWorkout,
}) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const [activeExerciseIdx, setActiveExerciseIdx] = useState<number>(0);
  const [videoStartSec, setVideoStartSec] = useState<number>(0);

  const [completedSets, setCompletedSets] = useState<boolean[]>(() =>
    Array.from({ length: workout.sets }, () => false)
  );

  const [restSeconds, setRestSeconds] = useState<number>(30);
  const [initialRestSeconds, setInitialRestSeconds] = useState<number>(30);
  const [isTimerRunning, setIsTimerRunning] = useState<boolean>(false);
  const [beepAlert, setBeepAlert] = useState<boolean>(false);
  const [showCelebration, setShowCelebration] = useState<boolean>(false);

  useEffect(() => {
    if (!isTimerRunning) return;

    const interval = setInterval(() => {
      setRestSeconds((prev) => {
        if (prev <= 1) {
          setIsTimerRunning(false);
          setBeepAlert(true);
          if (soundEnabled) playBeepSound('finish');
          setTimeout(() => setBeepAlert(false), 3000);
          return 0;
        }
        if (prev <= 4 && soundEnabled) {
          playBeepSound('tick');
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isTimerRunning, soundEnabled]);

  const parsedVideo = parseVideoSource(workout.videoUrl || workout.youtubeId);

  const handleSelectExercise = (idx: number) => {
    const step = workout.exercises[idx];
    setActiveExerciseIdx(idx);
    setVideoStartSec(step.timestamp);

    if (parsedVideo.kind === 'direct' && videoRef.current) {
      videoRef.current.currentTime = step.timestamp;
      videoRef.current.play().catch(() => {});
    }

    if (step.isRest) {
      const target = step.restSeconds || 30;
      setRestSeconds(target);
      setInitialRestSeconds(target);
      setIsTimerRunning(true);
      setBeepAlert(false);
    }
  };

  const toggleSet = (setIdx: number) => {
    setCompletedSets((prev) => {
      const next = [...prev];
      next[setIdx] = !next[setIdx];
      if (next[setIdx] && soundEnabled) {
        playBeepSound('tick');
      }
      return next;
    });
  };

  const handleAdd15Seconds = () => {
    setRestSeconds((prev) => prev + 15);
    setInitialRestSeconds((prev) => Math.max(prev, restSeconds + 15));
    setBeepAlert(false);
  };

  const handleSkipRest = () => {
    setIsTimerRunning(false);
    setRestSeconds(30);
    setInitialRestSeconds(30);
    setBeepAlert(false);
  };

  const doneSetsCount = completedSets.filter(Boolean).length;
  const allSetsCompleted = doneSetsCount === workout.sets;

  const handleFinishSession = () => {
    if (!allSetsCompleted) return;
    if (soundEnabled) playBeepSound('celebrate');
    onCompleteWorkout(workout.id, doneSetsCount);
    setShowCelebration(true);
  };

  const restProgress =
    initialRestSeconds > 0
      ? Math.max(0, Math.min(100, (restSeconds / initialRestSeconds) * 100))
      : 0;

  return (
    <div className="min-h-screen bg-[#3F284A] text-white pb-12">
      {/* Top Studio Bar */}
      <header className="sticky top-0 z-30 bg-[#3F284A]/95 backdrop-blur-md border-b border-[#B6B5C8]/25 px-4 sm:px-6 lg:px-8 py-3">
        <div className="max-w-[1440px] mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={onBack}
              className="h-11 px-3.5 rounded-xl bg-[#3D322F] hover:bg-[#4E2A1C] border border-[#B6B5C8]/25 flex items-center gap-1.5 font-display font-black uppercase text-sm shrink-0 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Quay lại</span>
            </button>

            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span
                  className={`font-mono text-[10px] font-extrabold uppercase px-2 py-0.5 rounded ${
                    workout.gender === 'both'
                      ? 'bg-[#7F50DE]'
                      : workout.gender === 'male'
                      ? 'bg-[#727638]'
                      : 'bg-[#653C8C]'
                  }`}
                >
                  {workout.gender === 'both'
                    ? 'NAM & NỮ'
                    : workout.gender === 'male'
                    ? 'NHÓM NAM'
                    : 'NHÓM NỮ'}
                </span>
                <span className="font-mono text-[11px] font-bold text-[#BAB9C5]">
                  {workout.durationMinutes} PHÚT • {workout.difficulty}
                </span>
              </div>
              <h1 className="font-display font-black uppercase text-xl sm:text-2xl leading-tight text-white truncate">
                {workout.title}
              </h1>
            </div>
          </div>

          <button
            type="button"
            disabled={!allSetsCompleted}
            onClick={handleFinishSession}
            className={`min-h-[44px] px-5 rounded-xl font-display font-black uppercase tracking-wide text-base sm:text-lg flex items-center gap-2 transition-all ${
              allSetsCompleted
                ? 'bg-[#7F50DE] hover:bg-[#653C8C] text-white shadow-violet-glow cursor-pointer'
                : 'bg-[#3D322F] text-[#A2A3AF] border border-[#B6B5C8]/20 cursor-not-allowed'
            }`}
          >
            {allSetsCompleted ? (
              <span>HOÀN THÀNH BUỔI TẬP ✓ (TÍNH STREAK)</span>
            ) : (
              <>
                <Lock className="w-4 h-4 text-[#A2A363]" />
                <span>
                  TICK ĐỦ {doneSetsCount}/{workout.sets} HIỆP ĐỂ TÍNH STREAK
                </span>
              </>
            )}
          </button>
        </div>
      </header>

      {/* Main Split Studio */}
      <main className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* CỘT TRÁI (7 cols) */}
          <div className="lg:col-span-7 space-y-5">
            <div className="w-full aspect-video bg-[#3D322F] rounded-3xl overflow-hidden border border-[#B6B5C8]/25 shadow-editorial flex items-center justify-center">
              {parsedVideo.kind === 'direct' ? (
                <video
                  ref={videoRef}
                  key={parsedVideo.src}
                  src={parsedVideo.src}
                  controls
                  playsInline
                  className="w-full h-full object-contain bg-black"
                />
              ) : parsedVideo.kind === 'youtube' ? (
                <iframe
                  key={`${parsedVideo.youtubeId}-${videoStartSec}`}
                  className="w-full h-full"
                  src={`https://www.youtube-nocookie.com/embed/${parsedVideo.youtubeId}?start=${videoStartSec}&autoplay=0&rel=0&iv_load_policy=3&playsinline=1`}
                  title={workout.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : (
                <div className="text-center p-6 space-y-2">
                  <Video className="w-10 h-10 text-[#A2A363] mx-auto" />
                  <p className="font-display font-black uppercase text-2xl">
                    VIDEO HƯỚNG DẪN ĐANG ĐƯỢC CẬP NHẬT
                  </p>
                  <p className="text-xs text-[#BAB9C5]">
                    Bạn vẫn có thể tập theo Timeline động tác và đồng hồ đếm giờ nghỉ bên dưới.
                  </p>
                </div>
              )}
            </div>

            {/* Checklist từng hiệp */}
            <section className="bg-[#BAB9C5] text-[#3D322F] rounded-3xl p-5 border border-[#3D322F]/20 shadow-editorial">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3.5">
                <h2 className="font-display font-black uppercase text-xl text-[#3D322F]">
                  Đánh Dấu Hoàn Thành Hiệp ({doneSetsCount}/{workout.sets} hiệp)
                </h2>
                <span className="font-mono text-xs font-extrabold text-[#4E2A1C]">
                  {allSetsCompleted
                    ? 'Đủ điều kiện chốt Streak ✓'
                    : 'Tick đủ toàn bộ hiệp để tính Streak'}
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {completedSets.map((isChecked, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => toggleSet(idx)}
                    className={`min-h-[48px] px-3 rounded-2xl font-display font-black uppercase text-lg flex items-center justify-center gap-2 border transition-all ${
                      isChecked
                        ? 'bg-[#727638] text-white border-[#727638]'
                        : 'bg-[#B6B5C8] text-[#3D322F] border-[#3D322F]/25 hover:bg-[#A2A3AF]'
                    }`}
                  >
                    <span>SET {idx + 1}</span>
                    {isChecked ? (
                      <Check className="w-4 h-4 stroke-[3]" />
                    ) : (
                      <span className="w-4 h-4 rounded-full border-2 border-[#3D322F]/40 inline-block" />
                    )}
                  </button>
                ))}
              </div>
            </section>

            {/* Rest Timer */}
            <section
              className={`rounded-3xl p-5 border shadow-editorial transition-colors ${
                beepAlert
                  ? 'bg-[#7F50DE] text-white border-white/30'
                  : 'bg-[#3D322F] text-[#BAB9C5] border-[#B6B5C8]/20'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <div className="flex items-center gap-2">
                  <Timer className="w-5 h-5 text-[#A2A363]" />
                  <span className="font-mono text-xs font-extrabold uppercase tracking-wider text-white">
                    ĐỒNG HỒ ĐẾM GIỜ NGHỈ (REST TIMER)
                  </span>
                </div>

                {beepAlert && (
                  <span className="inline-flex items-center gap-1 font-mono text-xs font-extrabold bg-[#3F284A] text-[#A2A363] px-3 py-1 rounded-full">
                    <Volume2 className="w-3.5 h-3.5" /> HẾT GIỜ NGHỈ! VÀO HIỆP!
                  </span>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 my-2">
                <div className="font-mono text-5xl sm:text-6xl font-extrabold tracking-wider tabular-nums text-white">
                  {formatTime(restSeconds)}
                </div>

                <div className="flex flex-wrap items-center gap-1.5">
                  {[15, 30, 45, 60].map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => {
                        setRestSeconds(preset);
                        setInitialRestSeconds(preset);
                        setIsTimerRunning(true);
                        setBeepAlert(false);
                      }}
                      className="min-h-[40px] px-3 rounded-xl bg-[#4E2A1C] hover:bg-[#653C8C] text-white font-mono text-xs font-extrabold transition-colors"
                    >
                      {preset}s
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => {
                      setIsTimerRunning(false);
                      setRestSeconds(30);
                      setInitialRestSeconds(30);
                      setBeepAlert(false);
                    }}
                    aria-label="Đặt lại đồng hồ"
                    className="w-10 h-10 rounded-xl bg-[#4E2A1C] hover:bg-[#653C8C] flex items-center justify-center text-white"
                  >
                    <RotateCcw className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="w-full h-2.5 rounded-full bg-[#3F284A] overflow-hidden my-3">
                <div
                  className="h-full bg-[#A2A363] transition-all duration-300"
                  style={{ width: `${restProgress}%` }}
                />
              </div>

              <div className="grid grid-cols-3 gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    if (restSeconds === 0) {
                      setRestSeconds(30);
                      setInitialRestSeconds(30);
                    }
                    setIsTimerRunning((prev) => !prev);
                    setBeepAlert(false);
                  }}
                  className="min-h-[46px] rounded-2xl bg-[#7F50DE] hover:bg-[#653C8C] text-white font-display font-black uppercase text-base flex items-center justify-center gap-1.5 transition-colors"
                >
                  {isTimerRunning ? (
                    <>
                      <Pause className="w-4 h-4 fill-white" />
                      <span>Tạm dừng</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-4 h-4 fill-white" />
                      <span>Đếm ngược</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleAdd15Seconds}
                  className="min-h-[46px] rounded-2xl bg-[#4E2A1C] hover:bg-[#727638] text-white font-display font-black uppercase text-base flex items-center justify-center gap-1 transition-colors"
                >
                  <Plus className="w-4 h-4" />
                  <span>+15 giây</span>
                </button>

                <button
                  type="button"
                  onClick={handleSkipRest}
                  className="min-h-[46px] rounded-2xl bg-[#4E2A1C] hover:bg-[#653C8C] text-white font-display font-black uppercase text-base flex items-center justify-center gap-1.5 transition-colors"
                >
                  <SkipForward className="w-4 h-4" />
                  <span>Bỏ qua</span>
                </button>
              </div>
            </section>
          </div>

          {/* CỘT PHẢI (5 cols): Timeline động tác */}
          <aside className="lg:col-span-5 bg-[#BAB9C5] text-[#3D322F] rounded-3xl p-5 border border-[#3D322F]/20 shadow-editorial lg:sticky lg:top-24 lg:max-h-[calc(100vh-120px)] flex flex-col">
            <div className="flex items-center justify-between gap-2 pb-3 mb-3 border-b border-[#3D322F]/20">
              <div>
                <span className="font-mono text-[10px] font-extrabold uppercase tracking-widest text-[#4E2A1C]">
                  TIMELINE ĐỘNG TÁC ({workout.exercises.length} BƯỚC)
                </span>
                <h2 className="font-display font-black uppercase text-2xl text-[#3D322F]">
                  Trình Tự Thực Hiện
                </h2>
              </div>
              <span className="font-mono text-[11px] font-bold bg-[#B6B5C8] border border-[#3D322F]/25 px-2.5 py-1 rounded-lg">
                Bấm để tua video
              </span>
            </div>

            <div className="space-y-2.5 overflow-y-auto pr-1">
              {workout.exercises.map((step, idx) => {
                const isActive = activeExerciseIdx === idx;
                return (
                  <button
                    key={`${step.timestamp}-${idx}`}
                    type="button"
                    onClick={() => handleSelectExercise(idx)}
                    className={`w-full min-h-[56px] p-3.5 rounded-2xl border text-left flex items-center justify-between gap-3 transition-all ${
                      isActive
                        ? 'bg-[#3F284A] text-white border-[#3F284A]'
                        : step.isRest
                        ? 'bg-[#A2A3AF] border-[#727638]/40 text-[#3D322F]'
                        : 'bg-[#B6B5C8] border-[#3D322F]/20 hover:bg-[#A2A3AF] text-[#3D322F]'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        className={`px-2.5 py-1 rounded-lg font-mono text-xs font-extrabold tabular-nums shrink-0 ${
                          isActive
                            ? 'bg-[#7F50DE] text-white'
                            : step.isRest
                            ? 'bg-[#727638] text-white'
                            : 'bg-[#3D322F] text-[#BAB9C5]'
                        }`}
                      >
                        {formatTime(step.timestamp)}
                      </span>

                      <div className="min-w-0">
                        <p className="text-xs sm:text-sm font-extrabold leading-snug">
                          {step.isRest ? `⏱️ ${step.name}` : step.name}
                        </p>
                        {isActive && (
                          <span className="font-mono text-[10px] font-bold text-[#A2A363] uppercase">
                            ● Đang phát đoạn này
                          </span>
                        )}
                      </div>
                    </div>

                    <span
                      className={`font-mono text-xs font-extrabold px-2.5 py-1 rounded-xl shrink-0 ${
                        isActive
                          ? 'bg-[#653C8C] text-white'
                          : 'bg-[#BAB9C5] text-[#3D322F]'
                      }`}
                    >
                      {step.durationOrReps}
                    </span>
                  </button>
                );
              })}
            </div>
          </aside>
        </div>
      </main>

      {/* Celebration Modal */}
      <AnimatePresence>
        {showCelebration && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#3D322F]/85 backdrop-blur-sm flex items-center justify-center p-5"
          >
            <motion.div
              initial={{ scale: 0.85, y: 24, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.85, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 320, damping: 24 }}
              className="w-full max-w-md bg-[#BAB9C5] text-[#3D322F] border-2 border-[#3F284A] rounded-3xl p-7 shadow-editorial text-center"
            >
              <div className="w-16 h-16 mx-auto mb-3 rounded-2xl bg-[#7F50DE] flex items-center justify-center shadow-violet-glow">
                <Trophy className="w-9 h-9 text-white" />
              </div>

              <span className="inline-flex items-center gap-1 bg-[#727638] text-white px-3 py-0.5 rounded-full font-mono text-xs font-extrabold uppercase mb-2">
                <Sparkles className="w-3.5 h-3.5" /> Hoàn thành nhiệm vụ!
              </span>

              <h3 className="font-display font-black uppercase text-4xl leading-tight mb-1 text-[#3D322F]">
                ĐÃ CHỐT BUỔI TẬP!
              </h3>
              <p className="text-xs font-bold text-[#4E2A1C] mb-5">
                {workout.title}
              </p>

              <div className="bg-[#3F284A] text-white rounded-2xl p-4 mb-5 flex flex-col items-center justify-center gap-1">
                <div className="flex items-center gap-2 text-[#A2A363]">
                  <Flame className="w-6 h-6" />
                  <span className="font-display font-black uppercase text-3xl">
                    AUTO-STREAK: {currentStreak} NGÀY
                  </span>
                </div>
                <span className="font-mono text-[11px] text-[#BAB9C5]">
                  {trainedToday
                    ? 'Đã ghi nhận thêm 1 buổi tập cho hôm nay ✓'
                    : 'Đã kích hoạt chuỗi ngày kỷ luật hôm nay ✓'}
                </span>
              </div>

              <button
                type="button"
                onClick={() => {
                  setShowCelebration(false);
                  onBack();
                }}
                className="w-full min-h-[52px] rounded-2xl bg-[#7F50DE] hover:bg-[#653C8C] font-display font-black uppercase text-xl text-white shadow-violet-glow transition-colors"
              >
                QUAY LẠI TRANG TRƯỚC →
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

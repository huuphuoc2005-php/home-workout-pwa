import React from 'react';
import {
  Flame,
  Calendar,
  CheckCircle2,
  Play,
  Clock,
  Shield,
  Lock,
} from 'lucide-react';
import { UserProfile, WorkoutItem } from '../types/workout';
import { AutoStreakInfo, getLast14DaysMatrix } from '../utils/streak';
import { parseVideoSource } from '../utils/video';

interface WorkoutHistoryProps {
  user: UserProfile;
  workouts: WorkoutItem[];
  streakInfo: AutoStreakInfo;
  onSelectWorkout: (workout: WorkoutItem) => void;
  onGoMoveYourWay: () => void;
}

const getDisciplineRank = (sessionsCount: number, streak: number): string => {
  if (sessionsCount >= 20 || streak >= 14) return 'HUYỀN THOẠI SẮT';
  if (sessionsCount >= 8 || streak >= 7) return 'KỶ LUẬT THÉP';
  if (sessionsCount >= 1 || streak >= 1) return 'CHIẾN BINH NHẬP CUỘC';
  return 'CHỜ KÍCH HOẠT';
};

export const WorkoutHistory: React.FC<WorkoutHistoryProps> = ({
  user,
  workouts,
  streakInfo,
  onSelectWorkout,
  onGoMoveYourWay,
}) => {
  const totalMinutes = user.completedSessions.reduce((acc, s) => {
    const w = workouts.find((item) => item.id === s.workoutId);
    return acc + (w ? w.durationMinutes : 15);
  }, 0);

  const rankLabel = getDisciplineRank(
    user.completedSessions.length,
    streakInfo.currentStreak
  );
  const last14Days = getLast14DaysMatrix(user.completedSessions);

  return (
    <div className="min-h-screen bg-[#BAB9C5] text-[#3D322F] pb-16">
      <section className="bg-[#3F284A] text-white pt-28 pb-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-[1280px] mx-auto flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="w-11 h-11 rounded-xl bg-[#7F50DE] text-white flex items-center justify-center shrink-0">
              <Lock className="w-5 h-5" />
            </div>
            <div>
              <span className="font-mono text-[11px] font-extrabold uppercase tracking-widest text-[#A2A363]">
                STREAK TỰ ĐỘNG THEO NGÀY THỰC TẾ
              </span>
              <h1 className="font-display font-black uppercase text-4xl sm:text-5xl mt-0.5">
                NHẬT KÝ & CHUỖI KỶ LUẬT
              </h1>
              <p className="text-xs sm:text-sm text-[#BAB9C5] mt-1 max-w-2xl">
                Chuỗi Streak tự động kích hoạt khi bạn tick đủ toàn bộ hiệp và hoàn thành 1 bài tập trong Phòng Tập.
              </p>
            </div>
          </div>

          <span
            className={`font-mono text-xs font-extrabold px-4 py-2 rounded-xl ${
              streakInfo.trainedToday
                ? 'bg-[#727638] text-white'
                : 'bg-[#4E2A1C] text-[#A2A363]'
            }`}
          >
            {streakInfo.trainedToday
              ? 'HÔM NAY: ĐÃ KÍCH HOẠT ✓'
              : 'HÔM NAY: CHƯA HOÀN THÀNH'}
          </span>
        </div>
      </section>

      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-8">
        {/* 4 Monumental Stat Cards */}
        <section className="grid grid-cols-2 xl:grid-cols-4 gap-4">
          <div className="bg-[#3F284A] text-white rounded-3xl p-5 shadow-editorial">
            <div className="flex items-center justify-between mb-2">
              <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#A2A363]">
                AUTO-STREAK HIỆN TẠI
              </span>
              <Flame className="w-5 h-5 text-[#A2A363]" />
            </div>
            <div className="font-display font-black text-5xl leading-none">
              {String(streakInfo.currentStreak).padStart(2, '0')}
            </div>
            <div className="text-xs text-[#BAB9C5] mt-1">
              Kỷ lục dài nhất: {streakInfo.longestStreak} ngày
            </div>
          </div>

          <div className="bg-[#B6B5C8] rounded-3xl border border-[#3D322F]/20 p-5 shadow-editorial">
            <div className="flex items-center justify-between mb-2">
              <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#4E2A1C]">
                BUỔI HOÀN THÀNH
              </span>
              <CheckCircle2 className="w-5 h-5 text-[#727638]" />
            </div>
            <div className="font-display font-black text-5xl leading-none text-[#3D322F]">
              {String(user.completedSessions.length).padStart(2, '0')}
            </div>
            <div className="text-xs font-semibold text-[#3D322F]/75 mt-1">
              Tổng {streakInfo.uniqueDaysCount} ngày có tập
            </div>
          </div>

          <div className="bg-[#B6B5C8] rounded-3xl border border-[#3D322F]/20 p-5 shadow-editorial">
            <div className="flex items-center justify-between mb-2">
              <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#4E2A1C]">
                TỔNG THỜI GIAN
              </span>
              <Clock className="w-5 h-5 text-[#653C8C]" />
            </div>
            <div className="font-display font-black text-5xl leading-none text-[#3D322F]">
              {totalMinutes}
              <span className="text-2xl ml-1 text-[#4E2A1C]">PHÚT</span>
            </div>
            <div className="text-xs font-semibold text-[#3D322F]/75 mt-1">
              Thời gian thực tế tại nhà
            </div>
          </div>

          <div className="bg-[#4E2A1C] text-white rounded-3xl p-5 shadow-editorial">
            <div className="flex items-center justify-between mb-2">
              <span className="font-mono text-[10px] font-extrabold uppercase tracking-widest text-[#A2A363]">
                CẤP BẬC HIỆN TẠI
              </span>
              <Shield className="w-5 h-5 text-[#A2A363]" />
            </div>
            <div className="font-display font-black text-2xl sm:text-3xl leading-tight">
              {rankLabel}
            </div>
            <div className="text-xs text-[#BAB9C5] mt-1">
              Tự động thăng hạng theo buổi tập
            </div>
          </div>
        </section>

        {/* Ma trận 14 ngày trên nền #A2A3AF */}
        <section className="bg-[#A2A3AF] rounded-3xl border border-[#3D322F]/20 p-6 shadow-editorial">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <div>
              <span className="font-mono text-[11px] font-extrabold uppercase tracking-widest text-[#3F284A]">
                MA TRẬN NHỊP ĐIỆU 14 NGÀY THỰC TẾ
              </span>
              <h2 className="font-display font-black uppercase text-2xl text-[#3D322F]">
                LỊCH SỬ RÈN LUYỆN 2 TUẦN GẦN NHẤT
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-7 gap-2.5">
            {last14Days.map((day) => (
              <div
                key={day.iso}
                className={`rounded-xl border p-2.5 text-center transition-all ${
                  day.active
                    ? 'bg-[#727638] border-[#727638] text-white'
                    : 'bg-[#BAB9C5] border-[#3D322F]/20 text-[#3D322F]/70'
                }`}
              >
                <div className="font-mono text-[10px] font-extrabold">
                  {day.label}
                </div>
                <div className="mt-1 text-sm font-mono font-bold">
                  {day.active ? `✓×${day.count}` : '—'}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Nhật ký chi tiết */}
        <section className="space-y-4">
          <div className="flex items-center gap-2">
            <Calendar className="w-5 h-5 text-[#3F284A]" />
            <h2 className="font-display font-black uppercase text-2xl text-[#3D322F]">
              Nhật Ký Buổi Tập Đã Chốt
            </h2>
          </div>

          {user.completedSessions.length === 0 ? (
            <div className="bg-[#B6B5C8] rounded-3xl p-10 text-center border border-[#3D322F]/25 shadow-editorial">
              <p className="font-display font-black uppercase text-2xl text-[#3D322F] mb-1">
                Chưa có buổi tập nào được ghi nhận
              </p>
              <p className="text-sm text-[#3D322F]/80 max-w-md mx-auto mb-5">
                Hãy vào mục Move Your Way, chọn một khía cạnh cơ thể và hoàn thành đủ hiệp của 1 bài tập để tự động mở khóa Streak ngày 1!
              </p>
              <button
                type="button"
                onClick={onGoMoveYourWay}
                className="min-h-[46px] px-6 rounded-xl bg-[#7F50DE] hover:bg-[#653C8C] text-white font-display font-black uppercase text-base shadow-violet-glow"
              >
                Mở Move Your Way →
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {[...user.completedSessions].reverse().map((session, idx) => {
                const workout = workouts.find((w) => w.id === session.workoutId);
                const dateFormatted = new Date(
                  session.completedAt
                ).toLocaleString('vi-VN', {
                  day: '2-digit',
                  month: '2-digit',
                  year: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit',
                });

                return (
                  <div
                    key={`${session.completedAt}-${idx}`}
                    className="bg-[#B6B5C8] p-4 rounded-2xl border border-[#3D322F]/20 flex items-center justify-between gap-4 shadow-editorial"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      {workout &&
                        (() => {
                          const parsed = parseVideoSource(
                            workout.videoUrl || workout.youtubeId
                          );
                          return parsed.kind === 'direct' ? (
                            <video
                              src={`${parsed.src}#t=1.5`}
                              muted
                              playsInline
                              preload="metadata"
                              className="w-20 h-16 rounded-xl object-cover border border-[#3D322F]/20 shrink-0 pointer-events-none"
                            />
                          ) : (
                            <img
                              src={workout.thumbnailUrl}
                              alt={workout.title}
                              className="w-20 h-16 rounded-xl object-cover border border-[#3D322F]/20 shrink-0"
                            />
                          );
                        })()}
                      <div className="min-w-0">
                        <span className="inline-block font-mono text-[10px] font-extrabold text-white bg-[#727638] px-2 py-0.5 rounded-md">
                          ✓ {session.setsCompleted} HIỆP • {dateFormatted}
                        </span>
                        <h3 className="font-display font-black uppercase text-lg text-[#3D322F] mt-1 truncate">
                          {workout
                            ? workout.title
                            : `Bài tập (${session.workoutId})`}
                        </h3>
                      </div>
                    </div>

                    {workout && (
                      <button
                        type="button"
                        onClick={() => onSelectWorkout(workout)}
                        className="min-h-[42px] px-3.5 rounded-xl bg-[#7F50DE] hover:bg-[#653C8C] text-white font-display font-black uppercase text-sm flex items-center gap-1.5 shrink-0 transition-colors"
                      >
                        <Play className="w-3.5 h-3.5 fill-white" />
                        <span>Tập lại</span>
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

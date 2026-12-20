import React, { useState } from 'react';
import {
  ArrowLeft,
  Play,
  Clock,
  Shield,
  Sparkles,
  CheckCircle2,
} from 'lucide-react';
import { BodyZone, WorkoutItem } from '../types/workout';
import { BODY_ASPECT_CARDS } from '../data/workouts';
import { parseVideoSource } from '../utils/video';

interface BodyZoneDetailProps {
  zone: BodyZone;
  workouts: WorkoutItem[];
  completedWorkoutIds: string[];
  onChangeZone: (zone: BodyZone) => void;
  onBackToMoveYourWay: () => void;
  onSelectWorkout: (workout: WorkoutItem) => void;
}

const DIFFICULTIES = ['Tất cả', 'Cơ bản', 'Trung bình', 'Nâng cao'] as const;

export const BodyZoneDetail: React.FC<BodyZoneDetailProps> = ({
  zone,
  workouts,
  completedWorkoutIds,
  onChangeZone,
  onBackToMoveYourWay,
  onSelectWorkout,
}) => {
  const [groupFilter, setGroupFilter] = useState<'all' | 'male' | 'female'>('all');
  const [difficultyFilter, setDifficultyFilter] =
    useState<(typeof DIFFICULTIES)[number]>('Tất cả');
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const aspect =
    BODY_ASPECT_CARDS.find((c) => c.zone === zone) || BODY_ASPECT_CARDS[0];

  const zoneWorkouts = workouts.filter((w) => {
    if (w.bodyZone !== zone) return false;
    if (difficultyFilter !== 'Tất cả' && w.difficulty !== difficultyFilter) {
      return false;
    }
    return true;
  });

  const menGroup = zoneWorkouts.filter(
    (w) => w.gender === 'male' || w.gender === 'both'
  );
  const womenGroup = zoneWorkouts.filter(
    (w) => w.gender === 'female' || w.gender === 'both'
  );

  const renderWorkoutCard = (workout: WorkoutItem, idx: number) => {
    const isDone = completedWorkoutIds.includes(workout.id);
    const parsedVideo = parseVideoSource(workout.videoUrl || workout.youtubeId);
    const cardKey = `${workout.id}-${idx}`;

    return (
      <div
        key={cardKey}
        className="h-full bg-[#B6B5C8] rounded-3xl border border-[#3D322F]/25 shadow-editorial overflow-hidden flex flex-col justify-between"
      >
        <div>
          <div className="relative aspect-[16/10] bg-[#3F284A] overflow-hidden border-b border-[#3D322F]/20">
            {parsedVideo.kind === 'direct' ? (
              <video
                src={`${parsedVideo.src}#t=1.5`}
                muted
                playsInline
                preload="metadata"
                className="w-full h-full object-cover pointer-events-none"
              />
            ) : (
              <img
                src={workout.thumbnailUrl}
                alt={workout.title}
                className="w-full h-full object-cover"
              />
            )}
            <span
              className={`absolute top-3 left-3 font-mono text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-md text-white ${
                workout.gender === 'both'
                  ? 'bg-[#3F284A]'
                  : workout.gender === 'male'
                  ? 'bg-[#727638]'
                  : 'bg-[#653C8C]'
              }`}
            >
              {workout.primaryMuscle || workout.muscleGroup}
            </span>

            <span className="absolute bottom-3 right-3 bg-[#3D322F]/90 text-[#BAB9C5] font-mono text-xs font-extrabold px-2.5 py-1 rounded-lg flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-[#A2A363]" /> {workout.durationMinutes}p
            </span>

            {isDone && (
              <span className="absolute top-3 right-3 bg-[#727638] text-white font-mono text-[10px] font-extrabold px-2.5 py-1 rounded-md flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3" /> ĐÃ TẬP
              </span>
            )}
          </div>

          <div className="p-5 space-y-2.5">
            <div className="flex items-center justify-between gap-2 font-mono text-[11px] font-bold text-[#4E2A1C]">
              <span className="truncate">
                {workout.secondaryMuscle || workout.muscleGroup}
              </span>
              <span className="shrink-0">
                {workout.difficulty} • {workout.sets} HIỆP
              </span>
            </div>

            <h3 className="font-display font-black uppercase text-2xl leading-tight text-[#3D322F] line-clamp-2 min-h-[3.6rem]">
              {workout.title}
            </h3>

            {workout.description ? (
              <div className="space-y-1 min-h-[4.25rem]">
                <p
                  className={`text-xs text-[#3D322F]/85 font-medium leading-relaxed whitespace-pre-line ${
                    expandedIds[cardKey]
                      ? 'max-h-28 overflow-y-auto pr-1'
                      : 'line-clamp-2'
                  }`}
                >
                  {workout.description}
                </p>
                {workout.description.length > 90 && (
                  <button
                    type="button"
                    onClick={() => toggleExpand(cardKey)}
                    className="font-mono text-[11px] font-extrabold text-[#3F284A] hover:text-[#7F50DE] underline underline-offset-2 transition-colors"
                  >
                    {expandedIds[cardKey] ? 'Thu gọn' : 'Xem thêm'}
                  </button>
                )}
              </div>
            ) : (
              <div className="min-h-[4.25rem]" />
            )}
          </div>
        </div>

        <div className="px-5 pb-5">
          <button
            type="button"
            onClick={() => onSelectWorkout(workout)}
            className="w-full min-h-[46px] rounded-xl bg-[#7F50DE] hover:bg-[#653C8C] text-white font-display font-black uppercase tracking-wide text-lg flex items-center justify-center gap-2 shadow-violet-glow transition-colors"
          >
            <Play className="w-4 h-4 fill-white" />
            <span>VÀO PHÒNG TẬP</span>
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-[#BAB9C5] text-[#3D322F] pb-16">
      {/* Header #3F284A giới thiệu khía cạnh Body đang chọn */}
      <section className="bg-[#3F284A] text-white pt-28 pb-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-[1280px] mx-auto space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={onBackToMoveYourWay}
              className="px-4 py-2 rounded-xl bg-[#653C8C] hover:bg-[#7F50DE] text-white text-xs font-extrabold flex items-center gap-2 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Quay lại Move Your Way</span>
            </button>

            <div className="flex flex-wrap gap-1.5">
              {BODY_ASPECT_CARDS.map((c) => (
                <button
                  key={c.zone}
                  type="button"
                  onClick={() => onChangeZone(c.zone)}
                  className={`px-3 py-1.5 rounded-xl font-display font-black uppercase text-sm transition-colors ${
                    c.zone === zone
                      ? 'bg-[#7F50DE] text-white'
                      : 'bg-white/10 text-[#BAB9C5] hover:bg-white/20'
                  }`}
                >
                  {c.title}
                </button>
              ))}
            </div>
          </div>

          <div className="max-w-3xl space-y-2">
            <span className="inline-block font-mono text-[11px] font-extrabold uppercase tracking-widest text-[#A2A363]">
              {aspect.code} // {aspect.tagline}
            </span>
            <h1 className="font-display font-black uppercase text-4xl sm:text-6xl leading-[0.95]">
              {aspect.title}
            </h1>
            <p className="text-sm sm:text-base text-[#BAB9C5] leading-relaxed">
              {aspect.overview}
            </p>
          </div>
        </div>
      </section>

      {/* Thanh lọc nhóm & độ khó trên nền #A2A3AF */}
      <section className="bg-[#A2A3AF] border-b border-[#3D322F]/20 px-4 sm:px-6 lg:px-8 py-4">
        <div className="max-w-[1280px] mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-[11px] font-extrabold uppercase text-[#3D322F] mr-1">
              HIỂN THỊ NHÓM:
            </span>
            {[
              { id: 'all', label: 'Tất cả nhóm' },
              { id: 'male', label: `Nhóm Nam (${menGroup.length})` },
              { id: 'female', label: `Nhóm Nữ (${womenGroup.length})` },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setGroupFilter(tab.id as 'all' | 'male' | 'female')}
                className={`px-3.5 py-1.5 rounded-xl font-display font-black uppercase text-sm transition-colors ${
                  groupFilter === tab.id
                    ? 'bg-[#3F284A] text-white'
                    : 'bg-[#B6B5C8] text-[#3D322F] hover:bg-[#BAB9C5]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {DIFFICULTIES.map((diff) => (
              <button
                key={diff}
                type="button"
                onClick={() => setDifficultyFilter(diff)}
                className={`px-3 py-1 rounded-lg font-mono text-[11px] font-bold transition-colors ${
                  difficultyFilter === diff
                    ? 'bg-[#7F50DE] text-white'
                    : 'bg-[#B6B5C8] text-[#3D322F] hover:bg-[#BAB9C5]'
                }`}
              >
                {diff}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Danh sách bài tập được phân chia rõ ràng theo từng Nhóm */}
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-10 space-y-12">
        {(groupFilter === 'all' || groupFilter === 'male') && (
          <section className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b-2 border-[#727638]">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#727638] text-white flex items-center justify-center">
                  <Shield className="w-5 h-5" />
                </div>
                <div>
                  <span className="font-mono text-[10px] font-extrabold uppercase tracking-widest text-[#4E2A1C]">
                    NHÓM 01 // CHUYÊN BIỆT NAM
                  </span>
                  <h2 className="font-display font-black uppercase text-3xl text-[#3D322F] leading-none">
                    GIÁO ÁN DÀNH CHO NAM ({menGroup.length} BÀI)
                  </h2>
                </div>
              </div>
            </div>

            {menGroup.length === 0 ? (
              <div className="bg-[#B6B5C8] rounded-2xl p-6 text-sm font-bold text-[#3D322F]">
                Không có bài tập nhóm Nam khớp độ khó đang chọn.
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {menGroup.map((w, idx) => renderWorkoutCard(w, idx))}
              </div>
            )}
          </section>
        )}

        {(groupFilter === 'all' || groupFilter === 'female') && (
          <section className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b-2 border-[#653C8C]">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#653C8C] text-white flex items-center justify-center">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <span className="font-mono text-[10px] font-extrabold uppercase tracking-widest text-[#3F284A]">
                    NHÓM 02 // CHUYÊN BIỆT NỮ
                  </span>
                  <h2 className="font-display font-black uppercase text-3xl text-[#3D322F] leading-none">
                    GIÁO ÁN DÀNH CHO NỮ ({womenGroup.length} BÀI)
                  </h2>
                </div>
              </div>
            </div>

            {womenGroup.length === 0 ? (
              <div className="bg-[#B6B5C8] rounded-2xl p-6 text-sm font-bold text-[#3D322F]">
                Không có bài tập nhóm Nữ khớp độ khó đang chọn.
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {womenGroup.map((w, idx) => renderWorkoutCard(w, idx))}
              </div>
            )}
          </section>
        )}
      </div>
    </div>
  );
};

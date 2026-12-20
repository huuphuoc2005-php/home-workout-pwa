import React, { useState } from 'react';
import {
  CheckCircle2,
  Clock,
  ArrowRight,
  Shield,
  Sparkles,
  Layers,
} from 'lucide-react';
import { GenderTrack, WorkoutItem } from '../types/workout';
import { ROADMAPS } from '../data/workouts';
import { DisciplineConstellation } from './AbstractVisuals';

interface RoadmapHubProps {
  activeGender: GenderTrack;
  workouts: WorkoutItem[];
  completedWorkoutIds: string[];
  onSelectWorkout: (workout: WorkoutItem) => void;
}

export const RoadmapHub: React.FC<RoadmapHubProps> = ({
  workouts,
  completedWorkoutIds,
  onSelectWorkout,
}) => {
  const [filter, setFilter] = useState<'all' | GenderTrack>('all');
  const completedSet = new Set(completedWorkoutIds);

  const visibleRoadmaps = ROADMAPS.filter(
    (rm) => filter === 'all' || rm.gender === filter
  );

  return (
    <div className="min-h-screen bg-[#BAB9C5] text-[#3D322F] pb-16">
      {/* Header #3F284A */}
      <section className="bg-[#3F284A] text-white pt-28 pb-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-[1280px] mx-auto flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <span className="font-mono text-[11px] font-extrabold uppercase tracking-widest text-[#A2A363]">
              LỘ TRÌNH VĨ MÔ • KẾ HOẠCH DÀI HẠN
            </span>
            <h1 className="font-display font-black uppercase text-4xl sm:text-5xl mt-1">
              LỘ TRÌNH RÈN LUYỆN 7–14 NGÀY
            </h1>
          </div>

          <div className="flex items-center bg-[#3D322F] p-1.5 rounded-2xl shrink-0">
            <button
              type="button"
              onClick={() => setFilter('all')}
              className={`px-3.5 py-2 rounded-xl font-display font-black uppercase text-sm flex items-center gap-1.5 transition-colors ${
                filter === 'all'
                  ? 'bg-[#7F50DE] text-white'
                  : 'text-[#BAB9C5] hover:text-white'
              }`}
            >
              <Layers className="w-4 h-4" />
              <span>Tất cả ({ROADMAPS.length})</span>
            </button>
            <button
              type="button"
              onClick={() => setFilter('male')}
              className={`px-3.5 py-2 rounded-xl font-display font-black uppercase text-sm flex items-center gap-1.5 transition-colors ${
                filter === 'male'
                  ? 'bg-[#727638] text-white'
                  : 'text-[#BAB9C5] hover:text-white'
              }`}
            >
              <Shield className="w-4 h-4" />
              <span>Nam</span>
            </button>
            <button
              type="button"
              onClick={() => setFilter('female')}
              className={`px-3.5 py-2 rounded-xl font-display font-black uppercase text-sm flex items-center gap-1.5 transition-colors ${
                filter === 'female'
                  ? 'bg-[#653C8C] text-white'
                  : 'text-[#BAB9C5] hover:text-white'
              }`}
            >
              <Sparkles className="w-4 h-4" />
              <span>Nữ</span>
            </button>
          </div>
        </div>
      </section>

      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        {visibleRoadmaps.length === 0 ? (
          <div className="bg-[#B6B5C8] rounded-3xl border border-[#3D322F]/25 p-10 text-center shadow-editorial">
            <h2 className="font-display font-black uppercase text-2xl text-[#3D322F]">
              Chưa có lộ trình mẫu nào
            </h2>
            <p className="text-sm text-[#3D322F]/80 mt-1">
              Bạn có thể chọn trực tiếp từng bài tập của riêng mình tại mục Move Your Way.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
            {visibleRoadmaps.map((roadmap) => {
          const doneCount = roadmap.workoutIds.filter((id) =>
            completedSet.has(id)
          ).length;
          const percent = (doneCount / roadmap.workoutIds.length) * 100;
          const firstWorkout =
            workouts.find((w) => w.id === roadmap.workoutIds[0]) || workouts[0];
          const isMale = roadmap.gender === 'male';

          return (
            <article
              key={roadmap.id}
              className="bg-[#B6B5C8] rounded-3xl border border-[#3D322F]/25 p-6 flex flex-col justify-between gap-5 shadow-editorial"
            >
              <div>
                <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#3D322F]/15">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <span
                        className={`font-mono text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded-md text-white ${
                          isMale ? 'bg-[#727638]' : 'bg-[#653C8C]'
                        }`}
                      >
                        {isMale ? 'GIÁO ÁN NAM' : 'GIÁO ÁN NỮ'}
                      </span>
                      <span className="font-mono text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded-md bg-[#4E2A1C] text-white">
                        {roadmap.badge}
                      </span>
                    </div>

                    <div className="font-display font-black text-4xl leading-none text-[#3F284A] mb-1">
                      {String(roadmap.totalDays).padStart(2, '0')} NGÀY
                    </div>

                    <h2 className="font-display font-black uppercase text-2xl leading-tight text-[#3D322F]">
                      {roadmap.title}
                    </h2>
                    <p className="text-xs sm:text-sm text-[#3D322F]/80 mt-1">
                      {roadmap.subtitle}
                    </p>
                  </div>

                  <DisciplineConstellation
                    percent={percent}
                    accent={isMale ? 'olive' : 'violet'}
                    size={88}
                  />
                </div>

                <div className="my-4">
                  <div className="flex items-center justify-between font-mono text-[11px] font-bold text-[#4E2A1C] mb-1.5">
                    <span>TIẾN ĐỘ HOÀN THÀNH</span>
                    <span>
                      {doneCount}/{roadmap.workoutIds.length} BÀI MẪU
                    </span>
                  </div>
                  <div className="w-full h-3 rounded-full bg-[#A2A3AF] overflow-hidden">
                    <div
                      className={`h-full transition-all duration-500 ${
                        isMale ? 'bg-[#727638]' : 'bg-[#7F50DE]'
                      }`}
                      style={{ width: `${percent}%` }}
                    />
                  </div>
                </div>

                <div className="space-y-2.5">
                  {roadmap.workoutIds.map((wid, idx) => {
                    const w = workouts.find((item) => item.id === wid);
                    if (!w) return null;
                    const isDone = completedSet.has(w.id);

                    return (
                      <button
                        key={wid}
                        type="button"
                        onClick={() => onSelectWorkout(w)}
                        className="w-full min-h-[50px] px-3.5 py-2.5 rounded-2xl bg-[#BAB9C5] hover:bg-[#A2A3AF] border border-[#3D322F]/20 flex items-center justify-between gap-3 text-left transition-colors"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <span
                            className={`w-7 h-7 rounded-lg font-mono text-xs font-extrabold flex items-center justify-center shrink-0 ${
                              isDone
                                ? 'bg-[#727638] text-white'
                                : 'bg-[#3D322F] text-[#BAB9C5]'
                            }`}
                          >
                            {isDone ? (
                              <CheckCircle2 className="w-4 h-4" />
                            ) : (
                              String(idx + 1).padStart(2, '0')
                            )}
                          </span>
                          <div className="min-w-0">
                            <div className="text-xs sm:text-sm font-extrabold text-[#3D322F] truncate">
                              {w.title}
                            </div>
                            <div className="font-mono text-[10px] font-bold text-[#4E2A1C]">
                              {w.muscleGroup} • {w.sets} hiệp
                            </div>
                          </div>
                        </div>

                        <span className="font-mono text-xs font-extrabold text-[#3D322F] bg-[#B6B5C8] px-2.5 py-1 rounded-lg shrink-0 flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5" /> {w.durationMinutes}p
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <button
                type="button"
                onClick={() => onSelectWorkout(firstWorkout)}
                className="w-full min-h-[48px] rounded-2xl bg-[#7F50DE] hover:bg-[#653C8C] text-white font-display font-black uppercase tracking-wide text-lg flex items-center justify-center gap-2 shadow-violet-glow transition-colors"
              >
                <span>BẮT ĐẦU LỘ TRÌNH NÀY</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </article>
          );
        })}
          </div>
        )}
      </div>
    </div>
  );
};

import React, { useState } from 'react';
import {
  Video,
  Upload,
  Check,
  RotateCcw,
  Plus,
  Play,
  Copy,
  Trash2,
  FolderOpen,
} from 'lucide-react';
import {
  BodyZone,
  GenderTrack,
  GoalCategory,
  VideoOverrideMap,
  WorkoutItem,
} from '../types/workout';
import { parseVideoSource } from '../utils/video';

interface VideoManagerProps {
  workouts: WorkoutItem[];
  customVideos: VideoOverrideMap;
  customWorkoutIds: string[];
  focusedWorkoutId: string | null;
  onSaveVideo: (workoutId: string, url: string) => void;
  onResetVideo: (workoutId: string) => void;
  onAddWorkout: (newWorkout: WorkoutItem) => void;
  onDeleteCustomWorkout: (workoutId: string) => void;
  onSelectWorkout: (workout: WorkoutItem) => void;
}

export const VideoManager: React.FC<VideoManagerProps> = ({
  workouts,
  customVideos,
  customWorkoutIds,
  focusedWorkoutId,
  onSaveVideo,
  onResetVideo,
  onAddWorkout,
  onDeleteCustomWorkout,
  onSelectWorkout,
}) => {
  const [genderFilter, setGenderFilter] = useState<'all' | GenderTrack>('all');
  const [draftUrls, setDraftUrls] = useState<Record<string, string>>({});
  const [savedId, setSavedId] = useState<string | null>(null);
  const [copiedCode, setCopiedCode] = useState<boolean>(false);
  const [showAddForm, setShowAddForm] = useState<boolean>(true);

  const [newTitle, setNewTitle] = useState('');
  const [newGender, setNewGender] = useState<GenderTrack>('male');
  const [newZone, setNewZone] = useState<BodyZone>('upper');
  const [newCategory, setNewCategory] = useState<GoalCategory>('calisthenics');
  const [newDuration, setNewDuration] = useState<number>(15);
  const [newSets, setNewSets] = useState<number>(4);
  const [newMuscle, setNewMuscle] = useState('');
  const [newVideoUrl, setNewVideoUrl] = useState('');

  const visibleWorkouts = workouts.filter((w) =>
    genderFilter === 'all' ? true : w.gender === genderFilter
  );

  const handleSaveRow = (workoutId: string, fallbackValue: string) => {
    const val = (draftUrls[workoutId] ?? fallbackValue).trim();
    onSaveVideo(workoutId, val);
    setSavedId(workoutId);
    setTimeout(() => setSavedId(null), 1800);
  };

  const handlePickLocalFile = (
    workoutId: string,
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const blobUrl = URL.createObjectURL(file);
    setDraftUrls((prev) => ({ ...prev, [workoutId]: blobUrl }));
    onSaveVideo(workoutId, blobUrl);
    setSavedId(workoutId);
    setTimeout(() => setSavedId(null), 2000);
  };

  const handleCopyExportCode = () => {
    const map: Record<string, string> = {};
    workouts.forEach((w) => {
      const val = w.videoUrl || w.youtubeId || '';
      if (!val.startsWith('blob:')) {
        map[w.id] = val;
      }
    });
    const code = `export const DEFAULT_VIDEO_SOURCES: Record<string, string> = ${JSON.stringify(
      map,
      null,
      2
    )};`;
    navigator.clipboard?.writeText(code).catch(() => {});
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2200);
  };

  const handleCreateWorkout = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    const id = `custom-${Date.now()}`;
    const created: WorkoutItem = {
      id,
      title: newTitle.trim(),
      gender: newGender,
      bodyZone: newZone,
      category: newCategory,
      durationMinutes: Number(newDuration) || 15,
      videoUrl: newVideoUrl.trim(),
      thumbnailUrl:
        newGender === 'male'
          ? 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=900&q=80'
          : 'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=900&q=80',
      sets: Number(newSets) || 3,
      difficulty: 'Trung bình',
      muscleGroup: newMuscle.trim() || 'Toàn thân',
      tags: [newGender === 'male' ? 'Nam' : 'Nữ', 'Tự tạo'],
      description: 'Bài tập do bạn tự thiết lập và lắp video riêng.',
      exercises: [
        { timestamp: 0, name: 'Khởi động & Vào nhịp', durationOrReps: '60s', isRest: false },
        { timestamp: 60, name: 'Hiệp chính 1', durationOrReps: '45s', isRest: false },
        { timestamp: 105, name: 'Nghỉ giữa hiệp', durationOrReps: '30s', isRest: true, restSeconds: 30 },
        { timestamp: 135, name: 'Hiệp chính 2', durationOrReps: '45s', isRest: false },
      ],
    };
    onAddWorkout(created);
    setNewTitle('');
    setNewMuscle('');
    setNewVideoUrl('');
    setShowAddForm(false);
  };

  return (
    <div className="min-h-screen bg-[#BAB9C5] text-[#3D322F] pt-16 pb-16">
      <section className="bg-[#3F284A] text-white py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-[1280px] mx-auto space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <span className="font-mono text-[11px] font-extrabold uppercase tracking-widest text-[#A2A363]">
                VIDEO STUDIO • TỰ CHỦ GIÁO ÁN
              </span>
              <h1 className="font-display font-black uppercase text-4xl sm:text-5xl mt-1">
                LẮP VIDEO RIÊNG CHO TỪNG BÀI TẬP
              </h1>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={handleCopyExportCode}
                className="min-h-[44px] px-4 rounded-xl bg-[#3D322F] hover:bg-[#4E2A1C] font-mono text-xs font-extrabold text-[#BAB9C5] hover:text-white flex items-center gap-2 transition-colors"
              >
                <Copy className="w-4 h-4 text-[#A2A363]" />
                <span>
                  {copiedCode ? 'Đã sao chép code ✓' : 'Copy code videoSources.ts'}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setShowAddForm((v) => !v)}
                className="min-h-[44px] px-5 rounded-xl bg-[#7F50DE] hover:bg-[#653C8C] text-white font-display font-black uppercase tracking-wide text-base flex items-center gap-1.5 shadow-violet-glow transition-colors"
              >
                <Plus className="w-4 h-4" />
                <span>Thêm bài tập mới</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
            <div className="bg-[#3D322F]/75 border border-[#B6B5C8]/20 rounded-2xl p-4">
              <div className="font-mono font-extrabold text-[#A2A363] mb-1">
                CÁCH 1: FILE TRONG DỰ ÁN
              </div>
              <p className="text-[#BAB9C5]">
                Chép video vào <code className="text-white">public/videos/</code> rồi điền <code className="text-white">/videos/ten-file.mp4</code> hoặc sửa trực tiếp file <code className="text-white">src/data/videoSources.ts</code>.
              </p>
            </div>

            <div className="bg-[#3D322F]/75 border border-[#B6B5C8]/20 rounded-2xl p-4">
              <div className="font-mono font-extrabold text-[#A2A363] mb-1">
                CÁCH 2: LINK YOUTUBE / MP4
              </div>
              <p className="text-[#BAB9C5]">
                Dán link <code className="text-white">youtube.com/watch?v=...</code>, <code className="text-white">youtu.be/...</code> hoặc link file <code className="text-white">.mp4</code> rồi bấm Lưu.
              </p>
            </div>

            <div className="bg-[#3D322F]/75 border border-[#B6B5C8]/20 rounded-2xl p-4">
              <div className="font-mono font-extrabold text-[#A2A363] mb-1">
                CÁCH 3: CHỌN FILE TỪ MÁY
              </div>
              <p className="text-[#BAB9C5]">
                Bấm <span className="text-white font-bold">Chọn file máy</span> để mở ngay file video trong máy tính bạn (áp dụng cho phiên duyệt web hiện tại).
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-6">
        {showAddForm && (
          <form
            onSubmit={handleCreateWorkout}
            className="bg-[#B6B5C8] rounded-3xl border-2 border-[#7F50DE] p-6 space-y-4 shadow-editorial"
          >
            <h2 className="font-display font-black uppercase text-2xl text-[#3D322F]">
              Tạo Bài Tập Mới & Lắp Video
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
              <input
                type="text"
                required
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="Tên bài tập (VD: 15p Ngực Vai Nâng Cao)"
                className="lg:col-span-2 h-11 px-3.5 rounded-xl bg-[#BAB9C5] border border-[#3D322F]/30 text-sm font-semibold text-[#3D322F]"
              />

              <select
                value={newGender}
                onChange={(e) => setNewGender(e.target.value as GenderTrack)}
                className="h-11 px-3 rounded-xl bg-[#BAB9C5] border border-[#3D322F]/30 text-sm font-bold text-[#3D322F]"
              >
                <option value="male">Nhóm Nam</option>
                <option value="female">Nhóm Nữ</option>
              </select>

              <select
                value={newZone}
                onChange={(e) => setNewZone(e.target.value as BodyZone)}
                className="h-11 px-3 rounded-xl bg-[#BAB9C5] border border-[#3D322F]/30 text-sm font-bold text-[#3D322F]"
              >
                <option value="upper">Thân trên & Tư thế</option>
                <option value="core">Lõi thép & Vòng eo</option>
                <option value="lower">Thân dưới & Sức bền</option>
                <option value="full-body">Toàn thân & Tim mạch</option>
              </select>

              <input
                type="text"
                value={newMuscle}
                onChange={(e) => setNewMuscle(e.target.value)}
                placeholder="Nhóm cơ (VD: Ngực & Vai)"
                className="h-11 px-3.5 rounded-xl bg-[#BAB9C5] border border-[#3D322F]/30 text-sm font-semibold text-[#3D322F]"
              />

              <select
                value={newCategory}
                onChange={(e) => setNewCategory(e.target.value as GoalCategory)}
                className="h-11 px-3 rounded-xl bg-[#BAB9C5] border border-[#3D322F]/30 text-sm font-bold text-[#3D322F]"
              >
                <option value="calisthenics">Calisthenics / Sức mạnh</option>
                <option value="fat-loss">Đốt mỡ / Cardio</option>
              </select>

              <input
                type="number"
                min={5}
                max={90}
                value={newDuration}
                onChange={(e) => setNewDuration(Number(e.target.value))}
                placeholder="Số phút"
                className="h-11 px-3.5 rounded-xl bg-[#BAB9C5] border border-[#3D322F]/30 text-sm font-semibold text-[#3D322F]"
              />

              <input
                type="number"
                min={1}
                max={10}
                value={newSets}
                onChange={(e) => setNewSets(Number(e.target.value))}
                placeholder="Số hiệp"
                className="h-11 px-3.5 rounded-xl bg-[#BAB9C5] border border-[#3D322F]/30 text-sm font-semibold text-[#3D322F]"
              />
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="text"
                value={newVideoUrl}
                onChange={(e) => setNewVideoUrl(e.target.value)}
                placeholder="Link YouTube, link MP4 hoặc /videos/ten-file.mp4"
                className="flex-1 h-11 px-3.5 rounded-xl bg-[#BAB9C5] border border-[#3D322F]/30 text-sm font-mono text-[#3D322F]"
              />
              <button
                type="submit"
                className="h-11 px-6 rounded-xl bg-[#7F50DE] hover:bg-[#653C8C] text-white font-display font-black uppercase text-base"
              >
                Lưu bài tập mới
              </button>
            </div>
          </form>
        )}

        {/* Bộ lọc Nam / Nữ */}
        <div className="flex items-center gap-2">
          {[
            { id: 'all', label: `Tất cả (${workouts.length})` },
            { id: 'male', label: 'Nhóm Nam' },
            { id: 'female', label: 'Nhóm Nữ' },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setGenderFilter(item.id as 'all' | GenderTrack)}
              className={`px-4 py-2 rounded-xl font-display font-black uppercase text-sm transition-colors ${
                genderFilter === item.id
                  ? 'bg-[#3F284A] text-white'
                  : 'bg-[#A2A3AF] text-[#3D322F] hover:bg-[#B6B5C8]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Danh sách gắn video */}
        <div className="space-y-3">
          {visibleWorkouts.map((workout) => {
            const currentSource = workout.videoUrl || workout.youtubeId || '';
            const draftValue = draftUrls[workout.id] ?? currentSource;
            const parsed = parseVideoSource(draftValue);
            const isFocused = focusedWorkoutId === workout.id;
            const isCustomOverride = Boolean(customVideos[workout.id]);
            const isUserWorkout = customWorkoutIds.includes(workout.id);

            return (
              <div
                key={workout.id}
                className={`rounded-2xl border p-4 sm:p-5 transition-all shadow-editorial ${
                  isFocused
                    ? 'bg-[#B6B5C8] border-2 border-[#7F50DE]'
                    : 'bg-[#A2A3AF] border-[#3D322F]/20'
                }`}
              >
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  <div className="min-w-0 lg:w-[34%]">
                    <div className="flex flex-wrap items-center gap-1.5 mb-1">
                      <span
                        className={`font-mono text-[10px] font-extrabold px-2 py-0.5 rounded text-white ${
                          workout.gender === 'male' ? 'bg-[#727638]' : 'bg-[#653C8C]'
                        }`}
                      >
                        {workout.gender === 'male' ? 'NAM' : 'NỮ'}
                      </span>

                      <span className="font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-[#BAB9C5] text-[#3D322F]">
                        ID: {workout.id}
                      </span>

                      <span
                        className={`font-mono text-[10px] font-extrabold px-2 py-0.5 rounded text-white ${
                          parsed.kind === 'direct'
                            ? 'bg-[#727638]'
                            : parsed.kind === 'youtube'
                            ? 'bg-[#4E2A1C]'
                            : 'bg-[#3D322F]'
                        }`}
                      >
                        {parsed.kind === 'direct'
                          ? 'MP4 / LOCAL'
                          : parsed.kind === 'youtube'
                          ? 'YOUTUBE'
                          : 'CHƯA GẮN'}
                      </span>

                      {isCustomOverride && (
                        <span className="font-mono text-[10px] font-extrabold px-2 py-0.5 rounded bg-[#7F50DE] text-white">
                          ĐÃ GẮN RIÊNG
                        </span>
                      )}
                    </div>

                    <h3 className="font-display font-black uppercase text-xl text-[#3D322F] truncate">
                      {workout.title}
                    </h3>
                    <p className="text-xs text-[#4E2A1C] font-semibold truncate">
                      {workout.muscleGroup} • {workout.durationMinutes}p • {workout.sets} hiệp
                    </p>
                  </div>

                  <div className="flex-1 flex flex-wrap items-center gap-2">
                    <div className="flex-1 min-w-[220px] relative">
                      <Video className="w-4 h-4 text-[#3D322F]/60 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        value={draftValue}
                        onChange={(e) =>
                          setDraftUrls((prev) => ({
                            ...prev,
                            [workout.id]: e.target.value,
                          }))
                        }
                        placeholder="/videos/bai-tap.mp4 hoặc link YouTube..."
                        className="w-full h-10 pl-9 pr-3 rounded-xl bg-[#BAB9C5] border border-[#3D322F]/30 font-mono text-xs text-[#3D322F] focus:outline-none focus:border-[#7F50DE]"
                      />
                    </div>

                    <label className="h-10 px-3 rounded-xl bg-[#3D322F] hover:bg-[#4E2A1C] text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer shrink-0 transition-colors">
                      <FolderOpen className="w-3.5 h-3.5 text-[#A2A363]" />
                      <span>Chọn file máy</span>
                      <input
                        type="file"
                        accept="video/*"
                        onChange={(e) => handlePickLocalFile(workout.id, e)}
                        className="hidden"
                      />
                    </label>

                    <button
                      type="button"
                      onClick={() => handleSaveRow(workout.id, currentSource)}
                      className="h-10 px-3.5 rounded-xl bg-[#7F50DE] hover:bg-[#653C8C] text-white font-display font-black uppercase text-sm flex items-center gap-1 shrink-0 transition-colors"
                    >
                      {savedId === workout.id ? (
                        <>
                          <Check className="w-4 h-4" />
                          <span>Đã lưu</span>
                        </>
                      ) : (
                        <>
                          <Upload className="w-3.5 h-3.5" />
                          <span>Lưu</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => onSelectWorkout(workout)}
                      title="Mở thử trong phòng tập"
                      className="h-10 px-3 rounded-xl bg-[#3F284A] hover:bg-[#653C8C] text-white text-xs font-extrabold flex items-center gap-1 shrink-0 transition-colors"
                    >
                      <Play className="w-3.5 h-3.5" />
                      <span>Tập</span>
                    </button>

                    {isCustomOverride && (
                      <button
                        type="button"
                        onClick={() => {
                          setDraftUrls((prev) => {
                            const next = { ...prev };
                            delete next[workout.id];
                            return next;
                          });
                          onResetVideo(workout.id);
                        }}
                        title="Khôi phục video mặc định"
                        className="h-10 w-10 rounded-xl bg-[#B6B5C8] hover:bg-[#3D322F] text-[#3D322F] hover:text-white flex items-center justify-center shrink-0 transition-colors"
                      >
                        <RotateCcw className="w-4 h-4" />
                      </button>
                    )}

                    {isUserWorkout && (
                      <button
                        type="button"
                        onClick={() => onDeleteCustomWorkout(workout.id)}
                        title="Xóa bài tập tự tạo"
                        className="h-10 w-10 rounded-xl bg-[#4E2A1C] text-white flex items-center justify-center shrink-0"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

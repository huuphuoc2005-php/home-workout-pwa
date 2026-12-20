import React, { useState } from 'react';
import {
  Shield,
  Sparkles,
  Clock,
  Volume2,
  VolumeX,
  CheckCircle2,
  Save,
} from 'lucide-react';
import { GenderTrack, UserProfile } from '../types/workout';
import { playBeepSound } from '../utils/sound';

interface ProfileSettingsProps {
  user: UserProfile;
  currentStreak: number;
  onUpdateProfile: (patch: Partial<UserProfile>) => void;
}

export const ProfileSettings: React.FC<ProfileSettingsProps> = ({
  user,
  currentStreak,
  onUpdateProfile,
}) => {
  const [nameInput, setNameInput] = useState<string>(user.name || 'Chiến Binh');
  const [savedNotice, setSavedNotice] = useState<boolean>(false);

  const isSoundOn = user.soundEnabled !== false;
  const activeGender: GenderTrack = user.gender || 'male';

  const handleSaveName = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = nameInput.trim() || 'Chiến Binh';
    setNameInput(cleaned);
    onUpdateProfile({ name: cleaned });
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2000);
  };

  const handleSelectGender = (gender: GenderTrack) => {
    onUpdateProfile({ gender });
  };

  const handleSelectTime = (dailyTimeMinutes: 15 | 20 | 30) => {
    onUpdateProfile({ dailyTimeMinutes });
  };

  const handleToggleSound = () => {
    const next = !isSoundOn;
    onUpdateProfile({ soundEnabled: next });
    if (next) playBeepSound('tick');
  };

  const displayName = nameInput.trim() || 'Chiến Binh';

  return (
    <div className="min-h-screen bg-[#BAB9C5] text-[#3D322F] pb-16">
      <section className="bg-[#3F284A] text-white pt-28 pb-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-[1280px] mx-auto">
          <span className="font-mono text-[11px] font-extrabold uppercase tracking-widest text-[#A2A363]">
            CÁ NHÂN HÓA CHIẾN BINH
          </span>
          <h1 className="font-display font-black uppercase text-4xl sm:text-5xl mt-1">
            HỒ SƠ & THIẾT LẬP HỆ TẬP
          </h1>
        </div>
      </section>

      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Form cài đặt */}
        <div className="lg:col-span-7 bg-[#B6B5C8] rounded-3xl border border-[#3D322F]/25 p-6 space-y-6 shadow-editorial">
          <form onSubmit={handleSaveName} className="space-y-2">
            <label className="block font-mono text-xs font-extrabold uppercase text-[#3D322F]">
              Tên / Biệt danh của bạn
            </label>
            <div className="flex flex-col sm:flex-row gap-2.5">
              <input
                type="text"
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
                maxLength={24}
                placeholder="VD: Minh, Hùng Calis..."
                className="flex-1 h-12 px-4 rounded-xl bg-[#BAB9C5] border border-[#3D322F]/30 font-bold text-base text-[#3D322F] focus:outline-none focus:border-[#7F50DE]"
              />
              <button
                type="submit"
                className="h-12 px-5 rounded-xl bg-[#7F50DE] hover:bg-[#653C8C] text-white font-display font-black uppercase tracking-wide text-base flex items-center justify-center gap-2 transition-colors shrink-0"
              >
                <Save className="w-4 h-4" />
                <span>{savedNotice ? 'Đã lưu ✓' : 'Lưu tên'}</span>
              </button>
            </div>
          </form>

          {/* Nhóm ưu tiên */}
          <div className="space-y-2.5">
            <span className="block font-mono text-xs font-extrabold uppercase text-[#3D322F]">
              Nhóm giáo án ưu tiên
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => handleSelectGender('male')}
                className={`p-4 rounded-2xl border text-left transition-all flex items-start gap-3 ${
                  activeGender === 'male'
                    ? 'bg-[#727638] text-white border-[#727638]'
                    : 'bg-[#BAB9C5] text-[#3D322F] border-[#3D322F]/20 hover:bg-[#A2A3AF]'
                }`}
              >
                <Shield className="w-6 h-6 shrink-0 mt-0.5" />
                <div>
                  <div className="font-display font-black uppercase text-xl leading-none">
                    Nhóm Nam
                  </div>
                  <p className="text-xs opacity-85 mt-1">
                    Ngực, Lưng Xô, Bụng 6 múi, Chân thép & HIIT.
                  </p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => handleSelectGender('female')}
                className={`p-4 rounded-2xl border text-left transition-all flex items-start gap-3 ${
                  activeGender === 'female'
                    ? 'bg-[#653C8C] text-white border-[#653C8C]'
                    : 'bg-[#BAB9C5] text-[#3D322F] border-[#3D322F]/20 hover:bg-[#A2A3AF]'
                }`}
              >
                <Sparkles className="w-6 h-6 shrink-0 mt-0.5" />
                <div>
                  <div className="font-display font-black uppercase text-xl leading-none">
                    Nhóm Nữ
                  </div>
                  <p className="text-xs opacity-85 mt-1">
                    Eo thon, Mông tròn, Tay vai gọn & Cardio êm khớp.
                  </p>
                </div>
              </button>
            </div>
          </div>

          {/* Thời lượng cam kết */}
          <div className="space-y-2.5">
            <span className="block font-mono text-xs font-extrabold uppercase text-[#3D322F]">
              Cam kết thời lượng mỗi ngày
            </span>
            <div className="grid grid-cols-3 gap-3">
              {([15, 20, 30] as const).map((mins) => {
                const selected = user.dailyTimeMinutes === mins;
                return (
                  <button
                    key={mins}
                    type="button"
                    onClick={() => handleSelectTime(mins)}
                    className={`p-3.5 rounded-2xl border flex flex-col items-center justify-center transition-all ${
                      selected
                        ? 'bg-[#7F50DE] text-white border-[#7F50DE] shadow-violet-glow'
                        : 'bg-[#BAB9C5] text-[#3D322F] border-[#3D322F]/20 hover:bg-[#A2A3AF]'
                    }`}
                  >
                    <Clock className="w-5 h-5 mb-1" />
                    <span className="font-display font-black text-2xl leading-none">
                      {mins} PHÚT
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Âm thanh */}
          <div className="pt-4 border-t border-[#3D322F]/20 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleToggleSound}
              className={`min-h-[44px] px-4 rounded-xl font-display font-black uppercase text-sm flex items-center gap-2 transition-colors ${
                isSoundOn
                  ? 'bg-[#727638] text-white'
                  : 'bg-[#A2A3AF] text-[#3D322F]'
              }`}
            >
              {isSoundOn ? (
                <>
                  <Volume2 className="w-4 h-4" />
                  <span>Âm thanh Bíp: BẬT</span>
                </>
              ) : (
                <>
                  <VolumeX className="w-4 h-4" />
                  <span>Âm thanh Bíp: TẮT</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Thẻ Chiến Binh */}
        <div className="lg:col-span-5 bg-[#3F284A] text-white rounded-3xl p-6 space-y-5 shadow-editorial">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#A2A363]">
              PUMP HUB WARRIOR ID // 2026
            </span>
            <span className="px-2.5 py-0.5 rounded-full bg-[#7F50DE] text-white font-mono text-[10px] font-bold">
              ACTIVE
            </span>
          </div>

          <div className="border-y border-[#B6B5C8]/20 py-5">
            <div className="font-mono text-xs text-[#BAB9C5] uppercase">
              CHIẾN BINH TẠI GIA
            </div>
            <div className="font-display font-black uppercase text-4xl sm:text-5xl text-white tracking-tight mt-1 truncate">
              {displayName}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="bg-[#3D322F] rounded-2xl p-3.5">
              <div className="font-mono text-[10px] text-[#BAB9C5] uppercase">
                AUTO-STREAK
              </div>
              <div className="font-display font-black text-3xl text-[#A2A363] mt-0.5">
                🔥 {currentStreak} NGÀY
              </div>
            </div>

            <div className="bg-[#3D322F] rounded-2xl p-3.5">
              <div className="font-mono text-[10px] text-[#BAB9C5] uppercase">
                CAM KẾT
              </div>
              <div className="font-display font-black text-3xl text-white mt-0.5">
                {user.dailyTimeMinutes} PHÚT/NGÀY
              </div>
            </div>
          </div>

          <div
            className={`rounded-2xl p-4 flex items-center justify-between gap-3 ${
              activeGender === 'male' ? 'bg-[#727638]' : 'bg-[#653C8C]'
            }`}
          >
            <div>
              <div className="font-mono text-[10px] font-extrabold uppercase text-[#BAB9C5]">
                NHÓM ƯU TIÊN
              </div>
              <div className="font-display font-black uppercase text-2xl leading-none mt-1">
                {activeGender === 'male' ? 'GIÁO ÁN NAM' : 'GIÁO ÁN NỮ'}
              </div>
            </div>
            <CheckCircle2 className="w-8 h-8 shrink-0" />
          </div>
        </div>
      </div>
    </div>
  );
};

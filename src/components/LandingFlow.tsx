import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowDown,
  Dumbbell,
  Coffee,
  Copy,
  Check,
  X,
  Heart,
} from 'lucide-react';
import { BodyZone, WebPageId, WorkoutItem } from '../types/workout';
import {
  BANNER_SLOGAN,
  BANNER_SUBCOPY,
  DEFAULT_BANNER_IMAGE,
} from '../data/bannerConfig';
import { BODY_ASPECT_CARDS } from '../data/workouts';
import { SUPPORT_CONFIG } from '../data/supportConfig';
import { PushUpLogo } from './AbstractVisuals';

interface LandingFlowProps {
  workouts: WorkoutItem[];
  onSelectBodyZone: (zone: BodyZone) => void;
  onNavigate: (page: WebPageId) => void;
}

export const LandingFlow: React.FC<LandingFlowProps> = ({
  workouts,
  onSelectBodyZone,
  onNavigate,
}) => {
  const [showSupportModal, setShowSupportModal] = useState(false);
  const [copiedAccount, setCopiedAccount] = useState(false);

  const scrollToMoveYourWay = () => {
    document
      .getElementById('move-your-way')
      ?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleCopyAccount = () => {
    navigator.clipboard?.writeText(SUPPORT_CONFIG.accountNumber).catch(() => {});
    setCopiedAccount(true);
    setTimeout(() => setCopiedAccount(false), 2000);
  };

  return (
    <div className="w-full">
      {/* ====================================================================
          1. BANNER TOÀN MÀN HÌNH (FULL-SCREEN HERO)
         ==================================================================== */}
      <section
        id="hero-banner"
        className="relative min-h-screen w-full flex flex-col items-center justify-center overflow-hidden bg-[#3F284A]"
      >
        <img
          src={DEFAULT_BANNER_IMAGE}
          alt={BANNER_SLOGAN}
          className="absolute inset-0 w-full h-full object-cover object-center"
        />

        <div className="absolute inset-0 bg-gradient-to-b from-[#3F284A]/70 via-[#3D322F]/60 to-[#3F284A]/88" />

        <div className="relative z-10 max-w-4xl mx-auto px-5 text-center space-y-6 pt-16">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="font-display font-black uppercase text-white tracking-tight leading-[0.9] text-6xl sm:text-8xl xl:text-[116px] drop-shadow-lg"
          >
            {BANNER_SLOGAN}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12 }}
            className="text-sm sm:text-lg text-[#BAB9C5] max-w-xl mx-auto leading-relaxed font-medium"
          >
            {BANNER_SUBCOPY}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.22 }}
            className="pt-2"
          >
            <button
              type="button"
              onClick={scrollToMoveYourWay}
              className="min-h-[58px] px-9 rounded-2xl bg-[#7F50DE] hover:bg-[#653C8C] text-white font-display font-black uppercase tracking-wider text-2xl shadow-violet-glow inline-flex items-center gap-3 transition-all hover:-translate-y-0.5"
            >
              <span>Bắt đầu ngay</span>
              <ArrowDown className="w-5 h-5" />
            </button>
          </motion.div>
        </div>
      </section>

      {/* ====================================================================
          2. MOVE YOUR WAY — THẺ BAO QUÁT TỪNG KHÍA CẠNH CƠ THỂ
         ==================================================================== */}
      <section
        id="move-your-way"
        className="w-full bg-[#BAB9C5] bg-editorial-dots text-[#3D322F] py-20 sm:py-28 px-4 sm:px-6 lg:px-8 scroll-mt-16"
      >
        <div className="max-w-[1280px] mx-auto space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <span className="inline-block px-3 py-1 rounded-lg bg-[#727638] text-white font-mono text-[11px] font-extrabold uppercase tracking-widest">
                CHỌN KHÍA CẠNH CƠ THỂ CỦA BẠN
              </span>
              <h2 className="font-display font-black uppercase text-5xl sm:text-7xl leading-[0.9] text-[#3D322F]">
                MOVE YOUR WAY
              </h2>
              <p className="text-sm sm:text-base text-[#3D322F]/80 font-medium">
                Mỗi thẻ dưới đây tóm tắt một khía cạnh cốt lõi của cơ thể. Bấm <strong className="text-[#3F284A]">"Xem chi tiết"</strong> để mở danh sách bài tập đã phân chia rõ theo từng nhóm Nam & Nữ.
              </p>
            </div>

            <div className="font-mono text-xs font-extrabold bg-[#B6B5C8] border border-[#3D322F]/25 px-4 py-2.5 rounded-xl text-[#3D322F]">
              4 KHÍA CẠNH CƠ THỂ • {workouts.length} BÀI TẬP
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {BODY_ASPECT_CARDS.map((card) => {
              const zoneWorkouts = workouts.filter((w) => w.bodyZone === card.zone);
              const menCount = zoneWorkouts.filter(
                (w) => w.gender === 'male' || w.gender === 'both'
              ).length;
              const womenCount = zoneWorkouts.filter(
                (w) => w.gender === 'female' || w.gender === 'both'
              ).length;

              return (
                <article
                  key={card.zone}
                  className="bg-[#B6B5C8] rounded-3xl border border-[#3D322F]/25 overflow-hidden shadow-editorial flex flex-col justify-between group"
                >
                  <div>
                    <div className="relative h-56 overflow-hidden bg-[#3F284A]">
                      <img
                        src={card.coverImage}
                        alt={card.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div
                        className="absolute inset-0 opacity-75"
                        style={{
                          background: `linear-gradient(180deg, rgba(61,50,47,0.15) 0%, ${card.accentHex} 100%)`,
                        }}
                      />
                      <div className="absolute top-4 left-4 flex items-center gap-2">
                        <span
                          className="font-mono text-[11px] font-extrabold uppercase px-3 py-1 rounded-lg text-white"
                          style={{ backgroundColor: card.accentHex }}
                        >
                          {card.code}
                        </span>
                      </div>

                      <div className="absolute bottom-4 left-5 right-5 text-white">
                        <div className="font-mono text-[11px] font-bold text-[#BAB9C5] uppercase">
                          {card.tagline}
                        </div>
                        <h3 className="font-display font-black uppercase text-3xl sm:text-4xl leading-none mt-1">
                          {card.title}
                        </h3>
                      </div>
                    </div>

                    <div className="p-6 space-y-4">
                      <p className="text-sm text-[#3D322F] leading-relaxed font-medium">
                        {card.overview}
                      </p>

                      <div className="flex flex-wrap gap-1.5">
                        {card.focusAreas.map((area) => (
                          <span
                            key={area}
                            className="font-mono text-[11px] font-bold px-2.5 py-1 rounded-lg bg-[#BAB9C5] border border-[#3D322F]/20 text-[#3D322F]"
                          >
                            • {area}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="px-6 pb-6 pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-[#3D322F]/15">
                    <div className="font-mono text-xs font-bold text-[#4E2A1C] flex items-center gap-2">
                      <Dumbbell className="w-4 h-4" />
                      <span>
                        Nhóm Nam ({menCount}) • Nhóm Nữ ({womenCount})
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectBodyZone(card.zone)}
                      className="min-h-[46px] px-6 rounded-xl bg-[#7F50DE] hover:bg-[#653C8C] text-white font-display font-black uppercase tracking-wide text-lg inline-flex items-center gap-2 shadow-violet-glow transition-colors"
                    >
                      <span>Xem chi tiết</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ====================================================================
          3. CHÂN TRANG CHUYÊN NGHIỆP & ĐẦY ĐỦ + MỤC ỦNG HỘ NHỎ
         ==================================================================== */}
      <footer className="w-full bg-[#3D322F] text-[#BAB9C5] pt-14 pb-10 px-4 sm:px-6 lg:px-8 border-t-4 border-[#3F284A]">
        <div className="max-w-[1280px] mx-auto space-y-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8">
            {/* Cột 1: Thương hiệu & Sứ mệnh */}
            <div className="lg:col-span-4 space-y-3">
              <div className="flex items-center gap-2.5">
                <PushUpLogo className="w-11 h-8" />
                <span className="font-brand italic font-black text-3xl tracking-wider uppercase text-white">
                  PUMP HUB
                </span>
              </div>
              <p className="text-xs sm:text-sm text-[#A2A3AF] leading-relaxed max-w-sm">
                Nền tảng tự tập luyện tại nhà 100% miễn phí dành cho cộng đồng. Không cần thiết bị đắt tiền — kỷ luật từng ngày tạo nên phiên bản mạnh mẽ nhất của bạn.
              </p>
              <div className="inline-flex items-center gap-2 font-mono text-[11px] font-bold text-[#A2A363]">
                <span className="w-2 h-2 rounded-full bg-[#A2A363]" />
                <span>MIỄN PHÍ 100% • KHÔNG QUẢNG CÁO</span>
              </div>
            </div>

            {/* Cột 2: Điều hướng nhanh */}
            <div className="lg:col-span-2 space-y-3">
              <h3 className="font-mono text-xs font-extrabold uppercase tracking-widest text-white">
                Điều hướng
              </h3>
              <ul className="space-y-2 text-xs sm:text-sm">
                <li>
                  <button
                    type="button"
                    onClick={() =>
                      document
                        .getElementById('hero-banner')
                        ?.scrollIntoView({ behavior: 'smooth' })
                    }
                    className="hover:text-white transition-colors"
                  >
                    Trang chủ
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={scrollToMoveYourWay}
                    className="hover:text-white transition-colors"
                  >
                    Move Your Way
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('roadmaps')}
                    className="hover:text-white transition-colors"
                  >
                    Lộ trình tập luyện
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('history')}
                    className="hover:text-white transition-colors"
                  >
                    Nhật ký & Streak
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('profile')}
                    className="hover:text-white transition-colors"
                  >
                    Hồ sơ Chiến binh
                  </button>
                </li>
              </ul>
            </div>

            {/* Cột 3: Nhóm cơ Move Your Way */}
            <div className="lg:col-span-3 space-y-3">
              <h3 className="font-mono text-xs font-extrabold uppercase tracking-widest text-white">
                Nhóm cơ tập luyện
              </h3>
              <ul className="space-y-2 text-xs sm:text-sm">
                {BODY_ASPECT_CARDS.map((c) => (
                  <li key={c.zone}>
                    <button
                      type="button"
                      onClick={() => onSelectBodyZone(c.zone)}
                      className="hover:text-white transition-colors text-left"
                    >
                      {c.title}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Cột 4: Phần Ủng hộ nhỏ (vì web làm free cho cộng đồng) */}
            <div className="lg:col-span-3">
              <div className="bg-[#4E2A1C]/75 border border-[#A2A363]/35 rounded-2xl p-4 space-y-2.5">
                <div className="flex items-center gap-2 text-white font-display font-black uppercase text-lg">
                  <Coffee className="w-4 h-4 text-[#A2A363]" />
                  <span>Ủng hộ dự án miễn phí</span>
                </div>
                <p className="text-xs text-[#BAB9C5] leading-relaxed">
                  Web được làm hoàn toàn miễn phí cho mọi người. Nếu bài tập hữu ích, bạn có thể mời mình 1 ly cà phê nhỏ nhé!
                </p>
                <button
                  type="button"
                  onClick={() => setShowSupportModal(true)}
                  className="w-full h-9 rounded-xl bg-[#7F50DE] hover:bg-[#653C8C] text-white font-mono text-xs font-extrabold uppercase tracking-wider flex items-center justify-center gap-1.5 transition-colors"
                >
                  <Heart className="w-3.5 h-3.5" />
                  <span>Ủng hộ ☕</span>
                </button>
              </div>
            </div>
          </div>

          {/* Dòng bản quyền đáy */}
          <div className="pt-6 border-t border-[#BAB9C5]/15 flex flex-wrap items-center justify-between gap-3 text-xs text-[#A2A3AF] pr-14 sm:pr-16">
            <div>
              © {new Date().getFullYear()} <strong className="text-white">PUMP HUB</strong> • Tự tập tại nhà — Kỷ luật tạo sức mạnh.
            </div>
            <div className="font-mono text-[11px]">
              Streak tự động • Dành cho Nam & Nữ
            </div>
          </div>
        </div>
      </footer>

      {/* Modal thông tin Ủng hộ nhỏ */}
      <AnimatePresence>
        {showSupportModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowSupportModal(false)}
            className="fixed inset-0 z-50 bg-[#3D322F]/80 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.94, y: 14, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.94, y: 10, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md bg-[#BAB9C5] text-[#3D322F] rounded-3xl border-2 border-[#3F284A] p-6 shadow-editorial space-y-4"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <div className="w-10 h-10 rounded-xl bg-[#7F50DE] text-white flex items-center justify-center shrink-0">
                    <Coffee className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="font-mono text-[10px] font-extrabold uppercase text-[#3F284A]">
                      CỘNG ĐỒNG MIỄN PHÍ
                    </span>
                    <h3 className="font-display font-black uppercase text-2xl leading-none">
                      {SUPPORT_CONFIG.title}
                    </h3>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setShowSupportModal(false)}
                  className="w-8 h-8 rounded-lg bg-[#3D322F] text-white flex items-center justify-center"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <p className="text-xs sm:text-sm text-[#3D322F]/85 leading-relaxed font-medium">
                {SUPPORT_CONFIG.subtitle}
              </p>

              {SUPPORT_CONFIG.qrImageUrl && (
                <div className="bg-white rounded-2xl p-3 border border-[#3D322F]/20 flex justify-center">
                  <img
                    src={SUPPORT_CONFIG.qrImageUrl}
                    alt="QR ủng hộ"
                    className="w-44 h-44 object-contain"
                  />
                </div>
              )}

              <div className="bg-[#B6B5C8] rounded-2xl border border-[#3D322F]/25 p-4 space-y-2 text-xs">
                <div className="flex justify-between gap-2">
                  <span className="font-bold text-[#4E2A1C]">Ngân hàng / Ví:</span>
                  <span className="font-extrabold">{SUPPORT_CONFIG.bankName}</span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="font-bold text-[#4E2A1C]">Chủ tài khoản:</span>
                  <span className="font-extrabold">{SUPPORT_CONFIG.accountOwner}</span>
                </div>
                <div className="flex items-center justify-between gap-2 pt-1 border-t border-[#3D322F]/15">
                  <span className="font-mono font-extrabold text-sm text-[#3F284A] truncate">
                    {SUPPORT_CONFIG.accountNumber}
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyAccount}
                    className="px-2.5 py-1 rounded-lg bg-[#3F284A] hover:bg-[#7F50DE] text-white font-mono text-[11px] font-bold flex items-center gap-1 shrink-0 transition-colors"
                  >
                    {copiedAccount ? (
                      <>
                        <Check className="w-3 h-3" />
                        <span>Đã chép</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" />
                        <span>Sao chép</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

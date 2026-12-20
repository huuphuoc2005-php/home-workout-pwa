import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, ArrowRight, BookOpen, MessageCircleQuestion, ChevronDown } from 'lucide-react';
import { FAQ_ITEMS, HOW_IT_WORKS_STEPS } from '../data/workouts';

interface GuideCornerModalProps {
  onGoMoveYourWay: () => void;
}

export const GuideCornerModal: React.FC<GuideCornerModalProps> = ({
  onGoMoveYourWay,
}) => {
  const [open, setOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'guide' | 'faq'>('guide');
  const [openFaqId, setOpenFaqId] = useState<string>(FAQ_ITEMS[0]?.id || '');

  return (
    <>
      {/* Nút góc phải bên dưới: chỉ hiện dấu hỏi chấm (?) gọn gàng */}
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Hướng dẫn & Giải đáp"
        title="Hướng dẫn & Giải đáp"
        className="fixed bottom-6 right-6 z-40 w-12 h-12 rounded-full bg-[#3F284A]/95 hover:bg-[#7F50DE] text-white border border-[#BAB9C5]/40 backdrop-blur-md shadow-editorial flex items-center justify-center font-display font-black text-2xl transition-all hover:scale-105"
      >
        ?
      </button>

      {/* Modal cho user chọn: 1. Hướng dẫn | 2. Giải đáp */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-50 bg-[#3D322F]/75 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          >
            <motion.div
              initial={{ scale: 0.94, y: 16, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.94, y: 12, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 320, damping: 26 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-3xl max-h-[88vh] overflow-y-auto bg-[#A2A3AF] text-[#3D322F] rounded-3xl border-2 border-[#3D322F]/30 p-6 sm:p-8 shadow-editorial space-y-6"
            >
              {/* Header */}
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1.5">
                  <span className="inline-block px-3 py-1 rounded-lg bg-[#3F284A] text-[#A2A363] font-mono text-[10px] font-extrabold uppercase tracking-widest">
                    TRUNG TÂM HỖ TRỢ PUMP HUB
                  </span>
                  <h2 className="font-display font-black uppercase text-3xl sm:text-4xl leading-none text-[#3D322F]">
                    {activeTab === 'guide'
                      ? '1. HƯỚNG DẪN SỬ DỤNG'
                      : '2. CÂU HỎI GIẢI ĐÁP (FAQ)'}
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Đóng"
                  className="w-10 h-10 rounded-xl bg-[#3D322F] hover:bg-[#4E2A1C] text-white flex items-center justify-center shrink-0 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* 2 Lựa chọn cho User: 1 là Hướng dẫn, 2 là Giải đáp */}
              <div className="grid grid-cols-2 gap-3 bg-[#BAB9C5] p-1.5 rounded-2xl border border-[#3D322F]/20">
                <button
                  type="button"
                  onClick={() => setActiveTab('guide')}
                  className={`min-h-[46px] px-4 rounded-xl font-display font-black uppercase text-lg flex items-center justify-center gap-2 transition-colors ${
                    activeTab === 'guide'
                      ? 'bg-[#3F284A] text-white shadow-sm'
                      : 'text-[#3D322F] hover:bg-[#B6B5C8]'
                  }`}
                >
                  <BookOpen className="w-4 h-4" />
                  <span>1. Hướng dẫn</span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveTab('faq')}
                  className={`min-h-[46px] px-4 rounded-xl font-display font-black uppercase text-lg flex items-center justify-center gap-2 transition-colors ${
                    activeTab === 'faq'
                      ? 'bg-[#7F50DE] text-white shadow-sm'
                      : 'text-[#3D322F] hover:bg-[#B6B5C8]'
                  }`}
                >
                  <MessageCircleQuestion className="w-4 h-4" />
                  <span>2. Giải đáp</span>
                </button>
              </div>

              {/* Nội dung Tab 1: Hướng dẫn đánh số 1 -> 4 */}
              {activeTab === 'guide' && (
                <ol className="space-y-3">
                  {HOW_IT_WORKS_STEPS.map((item) => (
                    <li
                      key={item.stepNumber}
                      className="bg-[#B6B5C8] rounded-2xl border border-[#3D322F]/25 p-4 flex items-start gap-4"
                    >
                      <div
                        className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0 font-display font-black text-2xl text-white"
                        style={{ backgroundColor: item.accentHex }}
                      >
                        {item.stepNumber}
                      </div>
                      <div className="space-y-1">
                        <span className="font-mono text-[10px] font-extrabold uppercase px-2 py-0.5 rounded bg-[#3D322F] text-[#BAB9C5] inline-block">
                          BƯỚC {item.stepNumber} • {item.badge}
                        </span>
                        <h3 className="font-display font-black uppercase text-xl leading-tight text-[#3D322F]">
                          {item.stepNumber}. {item.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-[#3D322F]/85 leading-relaxed font-medium">
                          {item.description}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              )}

              {/* Nội dung Tab 2: Câu hỏi giải đáp (FAQ) */}
              {activeTab === 'faq' && (
                <div className="space-y-2.5">
                  {FAQ_ITEMS.map((faq, idx) => {
                    const isOpen = openFaqId === faq.id;
                    return (
                      <div
                        key={faq.id}
                        className="bg-[#B6B5C8] rounded-2xl border border-[#3D322F]/25 overflow-hidden"
                      >
                        <button
                          type="button"
                          onClick={() => setOpenFaqId(isOpen ? '' : faq.id)}
                          className="w-full px-4 py-3.5 text-left flex items-center justify-between gap-3 hover:bg-[#BAB9C5] transition-colors"
                        >
                          <div className="flex items-center gap-3">
                            <span className="w-7 h-7 rounded-lg bg-[#3F284A] text-[#A2A363] font-mono text-xs font-extrabold flex items-center justify-center shrink-0">
                              {idx + 1}
                            </span>
                            <span className="font-display font-black uppercase text-lg text-[#3D322F]">
                              {faq.question}
                            </span>
                          </div>
                          <ChevronDown
                            className={`w-4 h-4 text-[#3D322F] shrink-0 transition-transform ${
                              isOpen ? 'rotate-180' : ''
                            }`}
                          />
                        </button>

                        {isOpen && (
                          <div className="px-4 pb-4 pt-1 text-xs sm:text-sm text-[#3D322F]/90 font-medium leading-relaxed border-t border-[#3D322F]/10">
                            {faq.answer}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}

              {/* Footer */}
              <div className="flex flex-wrap items-center justify-end gap-3 pt-2 border-t border-[#3D322F]/20">
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="h-11 px-5 rounded-xl bg-[#BAB9C5] hover:bg-[#3D322F] text-[#3D322F] hover:text-white font-display font-black uppercase text-base transition-colors"
                >
                  Đóng
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    onGoMoveYourWay();
                  }}
                  className="h-11 px-6 rounded-xl bg-[#7F50DE] hover:bg-[#653C8C] text-white font-display font-black uppercase text-base inline-flex items-center gap-2 shadow-violet-glow transition-colors"
                >
                  <span>Đi tới Move Your Way</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

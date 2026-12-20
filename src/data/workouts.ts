import {
  WorkoutItem,
  RoadmapPlan,
  MotivationalMantra,
  DailyChallenge,
  BodyAspectCard,
  HowItWorksStep,
} from '../types/workout';

export const HOW_IT_WORKS_STEPS: HowItWorksStep[] = [
  {
    stepNumber: 1,
    badge: 'BƯỚC KHỞI ĐẦU',
    title: 'Chọn đúng khía cạnh cơ thể tại mục Move Your Way',
    description:
      'Tại mục Move Your Way, xem tổng quan 4 vùng cơ thể (Thân trên, Lõi & Eo, Thân dưới, Toàn thân), sau đó bấm "Xem chi tiết" vào vùng bạn muốn rèn hôm nay.',
    accentHex: '#3F284A',
  },
  {
    stepNumber: 2,
    badge: 'PHÂN NHÓM RÕ RÀNG',
    title: 'Lọc bài tập theo nhóm Nam hoặc Nữ chuyên biệt',
    description:
      'Bên trong từng vùng cơ thể, mọi bài tập đều được phân tách rõ ràng theo nhóm giáo án Nam và Nữ để bạn chọn đúng bài vừa sức và đúng mục tiêu thẩm mỹ.',
    accentHex: '#7F50DE',
  },
  {
    stepNumber: 3,
    badge: 'THỰC HIỆN',
    title: 'Vào Phòng Tập, bám sát Timeline động tác & Đồng hồ đếm giờ nghỉ',
    description:
      'Trong Phòng Tập, chạm vào từng bước động tác để tua video tới đúng thời điểm và bật đồng hồ nghỉ tích hợp âm báo giúp giữ nhịp kỷ luật chặt chẽ.',
    accentHex: '#727638',
  },
  {
    stepNumber: 4,
    badge: 'STREAK TỰ ĐỘNG',
    title: 'Hoàn thành đủ toàn bộ hiệp để tự động kích hoạt Streak',
    description:
      'Chuỗi Streak không thể bấm tay. Bạn phải đánh dấu đủ toàn bộ số hiệp của bài tập rồi bấm chốt buổi tập thì hệ thống mới tự động tính và cộng chuỗi ngày thực tế.',
    accentHex: '#4E2A1C',
  },
];

export const BODY_ASPECT_CARDS: BodyAspectCard[] = [
  {
    zone: 'upper',
    code: '01 / UPPER BODY',
    title: 'THÂN TRÊN & TƯ THẾ',
    tagline: 'Ngực • Vai • Lưng Xô • Bắp Tay',
    overview:
      'Xây dựng khung vai vững chãi, cải thiện độ dày ngực – lưng xô, làm thon bắp tay sau và mở rộng lồng ngực chống gù lưng cho người ngồi nhiều.',
    focusAreas: ['Ngực & Vai', 'Lưng Xô', 'Tay Sau & Tay Trước', 'Mở vai chống gù'],
    coverImage:
      '/images/canhan.png',
    accentHex: '#3F284A',
    secondaryHex: '#7F50DE',
  },
  {
    zone: 'core',
    code: '02 / CORE & WAIST',
    title: 'LÕI THÉP & VÒNG EO',
    tagline: 'Bụng 6 Múi • Bụng Dưới • Eo Thon',
    overview:
      'Siết chặt nhóm cơ lõi sâu bảo vệ cột sống thắt lưng, đánh tan mỡ bụng dưới và định hình đường nét cơ bụng – vòng eo rõ ràng.',
    focusAreas: ['Bụng trên & dưới', 'Cơ liên sườn', 'Hollow Body', 'Siết eo sâu'],
    coverImage:
      '/images/canhan2.png',
    accentHex: '#727638',
    secondaryHex: '#A2A363',
  },
  {
    zone: 'lower',
    code: '03 / LOWER BODY',
    title: 'THÂN DƯỚI & SỨC BỀN',
    tagline: 'Đùi Trước • Đùi Sau • Mông Tròn • Khớp Hông',
    overview:
      'Phát triển trụ chân vững chắc như thép, nâng form mông cao săn gọn và tăng độ linh hoạt khớp hông – cổ chân chỉ bằng trọng lượng cơ thể.',
    focusAreas: ['Tempo Squat', 'Glute Bridge', 'Đùi trong & ngoài', 'Thăng bằng trụ'],
    coverImage:
      '/images/image copy.png',
    accentHex: '#4E2A1C',
    secondaryHex: '#A2A363',
  },
  {
    zone: 'full-body',
    code: '04 / FULL BODY & ENGINE',
    title: 'TOÀN THÂN & TIM MẠCH',
    tagline: 'HIIT Đốt Calo • Cardio Không Tiếng Ồn',
    overview:
      'Đẩy nhịp tim vào vùng đốt mỡ tối đa và giải phóng sức bền toàn thân với các tổ hợp chuyển động liên hoàn, bảo vệ khớp gối và êm ái trong phòng.',
    focusAreas: ['HIIT bứt phá', 'Cardio đứng', 'Low-Impact êm khớp', 'Đốt calo toàn thân'],
    coverImage:
      'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1000&q=80',
    accentHex: '#653C8C',
    secondaryHex: '#7F50DE',
  },
];

export const WORKOUTS: WorkoutItem[] = [];

export const ROADMAPS: RoadmapPlan[] = [];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-free',
    question: 'Website này có hoàn toàn miễn phí không?',
    answer:
      'Có! 100% bài tập, lộ trình và tính năng trên PUMP HUB đều miễn phí hoàn toàn, không khóa tính năng hay thu phí tháng.',
  },
  {
    id: 'faq-streak',
    question: 'Tại sao tôi không thể tự bấm tăng chuỗi Streak?',
    answer:
      'Streak trên PUMP HUB được thiết kế tự động để đảm bảo kỷ luật thật. Bạn cần mở bài tập trong Phòng Tập, tick hoàn thành đủ tất cả các hiệp rồi bấm chốt buổi tập thì hệ thống mới tự động cộng ngày Streak.',
  },
  {
    id: 'faq-gender',
    question: 'Sự khác nhau giữa Nhóm Nam, Nhóm Nữ và Nam & Nữ là gì?',
    answer:
      'Nhóm Nam ưu tiên sức mạnh thân trên, bụng 6 múi và lực đẩy/kéo; Nhóm Nữ ưu tiên eo thon, mông tròn và các bài đốt mỡ êm khớp. Một số bài cốt lõi (như Core hoặc Cardio) phù hợp cho cả 2 giới sẽ hiện ở cả hai nhóm.',
  },
  {
    id: 'faq-equipment',
    question: 'Tập ở phòng trọ hoặc chung cư có cần tạ hay gây ồn không?',
    answer:
      'Hầu hết các bài trên PUMP HUB sử dụng trọng lượng cơ thể (Bodyweight) và hạn chế nhảy mạnh, rất phù hợp cho không gian phòng ngủ, phòng trọ hoặc chung cư.',
  },
  {
    id: 'faq-save',
    question: 'Dữ liệu lịch sử tập và Streak của tôi được lưu ở đâu?',
    answer:
      'Toàn bộ tiến độ, tên chiến binh và chuỗi Streak được lưu trực tiếp trên trình duyệt của bạn (localStorage), không cần đăng ký tài khoản rườm rà.',
  },
];

export const MOTIVATIONAL_MANTRAS: MotivationalMantra[] = [
  {
    id: 'm1',
    tag: 'KỶ LUẬT SẮT',
    text: 'ĐỪNG CHỜ CÓ HỨNG MỚI TẬP. HÃY TẬP ĐỂ TẠO RA SỰ KỶ LUẬT.',
    subtext: 'Cảm hứng chỉ kéo dài vài phút. Kỷ luật sắt mới là thứ đưa bạn đi qua 90 ngày biến đổi.',
  },
  {
    id: 'm2',
    tag: 'ÁP LỰC TẠO KIM CƯƠNG',
    text: 'MỘT HIỆP BỎ DỞ LÀ MỘT LẦN THỎA HIỆP VỚI SỰ YẾU ĐUỐI.',
    subtext: 'Chuỗi Streak chỉ sáng lên khi bạn hoàn thành trọn vẹn từng hiệp cuối cùng.',
  },
  {
    id: 'm3',
    tag: 'KHÔNG BÀO CHỮA',
    text: '15 PHÚT KHẮC NGHIỆT HÔM NAY = SỰ TỰ TIN CẢ NGÀY MAI.',
    subtext: 'Không phòng gym, không thiết bị đắt tiền — sàn nhà trước mặt chính là đấu trường.',
  },
];

export const DAILY_CHALLENGES: DailyChallenge[] = [
  {
    id: 'dc-water',
    title: 'Nạp đủ 500ml nước trước khi bước vào buổi tập',
    funNote: 'Giữ cơ thể tỉnh táo và duy trì hiệu suất cơ bắp suốt cả buổi.',
    xpLabel: '+20 NHIỆT HUYẾT',
  },
  {
    id: 'dc-squat',
    title: 'Thực hiện 15 cái Squat kiểm soát ngay lúc khởi động',
    funNote: 'Đánh thức khớp hông và toàn bộ hệ tuần hoàn chỉ trong 45 giây.',
    xpLabel: '+30 SỨC BỀN',
  },
  {
    id: 'dc-focus',
    title: 'Chế độ Không Làm Phiền: 15 phút không chạm điện thoại',
    funNote: 'Tập trung tuyệt đối vào từng hiệp, không lướt tin nhắn giữa chừng.',
    xpLabel: '+40 KỶ LUẬT',
  },
  {
    id: 'dc-stretch',
    title: 'Giãn cơ vai, lưng và hông đủ 60 giây cuối buổi',
    funNote: 'Bảo vệ khớp và giảm nhức mỏi để ngày mai tiếp tục giữ chuỗi Streak.',
    xpLabel: '+25 PHỤC HỒI',
  },
];

export const TICKER_ITEMS: string[] = [
  'BỨT PHÁ GIỚI HẠN',
  'MOVE YOUR WAY',
  'KỶ LUẬT TỰ ĐỘNG',
  'NAM & NỮ CHUYÊN BIỆT',
];

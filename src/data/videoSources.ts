import { BodyZone, ExerciseStep, WorkoutGender } from '../types/workout';

/**
 * BẢNG GẮN VIDEO BÀI TẬP TRỰC TIẾP TRONG CODE
 * --------------------------------------------------------------------------
 * 1) Thay video cho các bài có sẵn ở `DEFAULT_VIDEO_SOURCES` bên dưới.
 * 2) Hoặc thêm bài MỚI hoàn toàn từ link YouTube vào `EXTRA_YOUTUBE_WORKOUTS`:
 *    Mỗi dòng bạn thêm vào `EXTRA_YOUTUBE_WORKOUTS` sẽ tự động thành 1 BÀI MỚI
 *    trong đúng nhóm Nam/Nữ và vùng cơ thể tương ứng!
 */
export const DEFAULT_VIDEO_SOURCES: Record<string, string> = {
  // ===== GIÁO ÁN NAM (MEN) =====


  // ===== GIÁO ÁN NỮ (WOMEN) =====

};

export interface ExtraYouTubeWorkoutConfig {
  id: string;
  title: string;
  youtubeUrl: string;
  gender: WorkoutGender; // 'male' (Nam) | 'female' (Nữ) | 'both' (Cả Nam & Nữ)
  bodyZone: BodyZone;
  durationMinutes?: number;
  sets?: number;
  difficulty?: 'Cơ bản' | 'Trung bình' | 'Nâng cao';
  muscleGroup?: string;
  primaryMuscle?: string;   // Tác động chính (hiện trên góc ảnh thẻ)
  secondaryMuscle?: string; // Nhóm cơ phụ (hiện dòng dưới ảnh)
  description?: string;
  exercises?: ExerciseStep[];
}

/**
 * THÊM BÀI TẬP MỚI BẰNG LINK YOUTUBE TẠI ĐÂY:
 * Mỗi phần tử trong mảng này = 1 bài tập mới tự động hiện trên web.
 * Ví dụ:
 * {
 *   id: 'yt-nam-nguc-1',
 *   title: '15p Ngực & Tay Sau Bùng Nổ',
 *   youtubeUrl: 'https://www.youtube.com/watch?v=IODxDxX7oi4',
 *   gender: 'male',       // 'male' (Nam) hoặc 'female' (Nữ)
 *   bodyZone: 'upper',    // 'upper' | 'core' | 'lower' | 'full-body'
 *   durationMinutes: 15,
 *   sets: 4,
 *   muscleGroup: 'Ngực & Tay sau',
 * },
 */
export const EXTRA_YOUTUBE_WORKOUTS: ExtraYouTubeWorkoutConfig[] = [
  {
    id: 'yt-nam-nguc-1',
    title: 'Nhận rương SHREDDED trong 4 phút',
    youtubeUrl: '/Video/Nguc1.mp4',
    gender: 'male',       // 'male' (Nam) hoặc 'female' (Nữ)
    bodyZone: 'upper',    // 'upper' (Thân trên/Ngực) | 'core' | 'lower' | 'full-body'
    durationMinutes: 5,
    sets: 4,
    muscleGroup: 'Ngực & Tay',
    primaryMuscle: 'Ngực',
    secondaryMuscle: 'Phụ: Tay sau • Vai trước',
    difficulty: 'Trung bình',
    description: 'Quá trình tập luyện chỉ diễn ra trong 4 phút và bao gồm 8 bài tập hiệu quả. Làm việc trong văn phòng và không có thời gian để tập thể dục? Chỉ tập luyện này thay vì nghỉ ngơi! Nó hoàn hảo cho những người coi trọng thời gian của họ.',
  },

  {
    id: 'yt-nam-nguc-2',
    title: 'Bài tập ngực trong 4 phút',
    youtubeUrl: '/Video/Nguc3.mp4',
    gender: 'male',       // 'male' (Nam) hoặc 'female' (Nữ)
    bodyZone: 'upper',    // 'upper' (Thân trên/Ngực) | 'core' | 'lower' | 'full-body'
    durationMinutes: 5,
    sets: 4,
    muscleGroup: 'Ngực & Tay',
    primaryMuscle: 'Ngực',
    secondaryMuscle: 'Phụ: Tay sau • Lõi',
    description: 'Trong tập luyện, chỉ có 8 bài tập rất hiệu quả và bản thân bạn có thể cảm nhận được điều đó. Và một vòng tròn kéo dài 4 phút và đây là mức tối thiểu bạn nên làm, lý tưởng nhất là bạn nên thực hiện ít nhất 3-4 vòng tròn với thời gian nghỉ là 5 phút.',
  },

  {
    id: 'yt-nam-nguc-3',
    title: 'Tăng cường cơ ngực',
    youtubeUrl: '/Video/Nguc2.mp4',
    gender: 'male',       // 'male' (Nam) hoặc 'female' (Nữ)
    bodyZone: 'upper',    // 'upper' (Thân trên/Ngực) | 'core' | 'lower' | 'full-body'
    durationMinutes: 5,
    sets: 4,
    muscleGroup: 'Ngực & Tay',
    primaryMuscle: 'Ngực',
    secondaryMuscle: 'Phụ: Tay sau • Vai',
    description: 'Một bài tập sẽ giúp bạn thực sự cảm nhận được cơ ngực của mình, và bạn sẽ nhớ điều đó trong nhiều ngày sau này. 4 phút và 8 bài tập. Có thể thực hiện vào cuối bài tập ngực chính, nhưng tốt nhất là nên nhớ giãn cơ sau khi tập để phục hồi tốt hơn và tăng cường sức mạnh trong tương lai.',
  },

  {
    id: 'yt-nam-vai-1',
    title: 'VAI TRƯỚC KHI ĐỐT TRONG 5 PHÚT!!',
    youtubeUrl: '/Video/Vai1.mp4',
    gender: 'male',       // 'male' (Nam) hoặc 'female' (Nữ)
    bodyZone: 'upper',    // 'upper' (Thân trên/Ngực) | 'core' | 'lower' | 'full-body'
    durationMinutes: 5,
    sets: 4,
    primaryMuscle: 'Vai',
    secondaryMuscle: 'Vai + Tay',
    description: 'Bơm vai chỉ trong 5 phút dù bạn ở bất cứ đâu, vì tất cả những gì bạn cần là sàn nhà. Tập luyện mà không cần bất kỳ thiết bị hay bàn ủi nào, chỉ với trọng lượng của chính bạn. 7 kiểu chống đẩy, thời gian nghỉ ngắn khoảng 15 giây.Tập luyện 3-4 ngày một tuần, điều này sẽ đủ để giữ dáng và phát triển sức mạnh và sức bền. Ngoài ra, hãy theo dõi chế độ ăn uống của bạn, ăn uống cân bằng và phục hồi tốt.',
  },

  {
    id: 'yt-nam-vai-2',
    title: 'Bài tập vai tại nhà trong 4 phút!! (Không Sắt)',
    youtubeUrl: '/Video/Vai2.mp4',
    gender: 'male',       // 'male' (Nam) hoặc 'female' (Nữ)
    bodyZone: 'upper',    // 'upper' (Thân trên/Ngực) | 'core' | 'lower' | 'full-body'
    durationMinutes: 4,
    sets: 4,
    primaryMuscle: 'Vai',
    secondaryMuscle: 'Vai + Tay',
    description: 'Các cơ vai bao gồm 3 bó: trước, giữa và sau. Trong bài tập này, sẽ sử dụng cả 3 thanh xà, vì vậy điều này thực sự tuyệt vời. Điều chính là chọn tốc độ dựa trên các chỉ số thể chất của bạn và đi!Hôm nay chúng ta có một buổi tập thể hình. Khi kết thúc buổi tập, hãy nhớ giãn cơ và khi bắt đầu buổi tập, hãy khởi động!',
  },

  {
    id: 'yt-nam-vai-3',
    title: '5 phút để cải thiện VAI của bạn (Tổ hợp chống đẩy tại nhà)',
    youtubeUrl: '/Video/Vai3.mp4',
    gender: 'male',       // 'male' (Nam) hoặc 'female' (Nữ)
    bodyZone: 'upper',    // 'upper' (Thân trên/Ngực) | 'core' | 'lower' | 'full-body'
    durationMinutes: 4,
    sets: 4,
    primaryMuscle: 'Vai',
    secondaryMuscle: 'Vai + Tay',
    description: 'Bài tập vai này chỉ mất 5 phút và rất hiệu quả. Bài tập thể hình này cũng không cần thêm thiết bị hoặc tạ. Bài tập được chia thành các khoảng thời gian 30 giây và 15 giây nghỉ, khá khó thực hiện và không phải ai cũng có thể hoàn thành ngay lần đầu tiên. Do đó, đối với những người cảm thấy khó khăn, tôi khuyên bạn nên thực hiện các bài tập trong 30 giây hoặc lặp lại 10-12 lần và nghỉ tối đa 1 phút giữa các bài tập cho đến khi bạn khỏe hơn và có thể thực hiện các bài tập phức tạp như trong video.',
  },

  {
    id: 'yt-nam-lưng sau-1',
    title: 'Nhận SHREDDED Lưng sau 4 phút !!',
    youtubeUrl: '/Video/lungsau1.mp4',
    gender: 'male',       // 'male' (Nam) hoặc 'female' (Nữ)
    bodyZone: 'upper',    // 'upper' (Thân trên/Ngực) | 'core' | 'lower' | 'full-body'
    durationMinutes: 4,
    sets: 4,
    primaryMuscle: 'Lưng sau',
    secondaryMuscle: 'Lưng sau + Tay + bụng',
    description: 'Giới thiệu cho bạn một bài tập lưng có thể thực hiện ở bất cứ đâu, điều bạn cần là 4 phút rảnh rỗi mỗi ngày! 4 phút là mức tối thiểu để luyện tập, tốt hơn và hiệu quả hơn nếu hoàn thành 2 đến 4 mạch này với khoảng thời gian nghỉ 5 phút giữa các vòng. Chỉ với 8 bài tập cho lưng, được trình bày dưới nhiều dạng biến thể khác nhau để phát triển cơ lưng, nhờ đó bạn có thể giữ lưng trong trạng thái đẹp, hết đau lưng và sửa tư thế!'
  },

  {
    id: 'yt-nam-lưng sau-2',
    title: '4 PHÚT TẬP LƯNG SAu HOÀN HẢO TẠI NHÀ !!',
    youtubeUrl: '/Video/lungsau2.mp4',
    gender: 'male',       // 'male' (Nam) hoặc 'female' (Nữ)
    bodyZone: 'upper',    // 'upper' (Thân trên/Ngực) | 'core' | 'lower' | 'full-body'
    durationMinutes: 4,
    sets: 4,
    primaryMuscle: 'Lưng sau',
    secondaryMuscle: 'Lưng sau + Tay + bụng',
    description: 'Việc đào tạo cũng hữu ích cho những người có vấn đề về lưng: đau lưng, thoát vị và cong vẹo cột sống. Tôi khuyên bạn nên thực hiện bài tập theo 2-3 vòng với thời gian nghỉ 5 phút giữa các vòng. Thời lượng của các bài tập có thể được tăng lên theo mong muốn của bạn.'
  },

  {
    id: 'yt-nam-lưng sau-3',
    title: '5 MIN PERFECT BACK Workout (AT HOME. NO EQUIPMENT)',
    youtubeUrl: '/Video/lungsau3.mp4',
    gender: 'male',       // 'male' (Nam) hoặc 'female' (Nữ)
    bodyZone: 'upper',    // 'upper' (Thân trên/Ngực) | 'core' | 'lower' | 'full-body'
    durationMinutes: 4,
    sets: 4,
    primaryMuscle: 'Lưng sau',
    secondaryMuscle: 'Lưng sau + Tay + bụng',
    description: 'Việc đào tạo cũng hữu ích cho những người có vấn đề về lưng: đau lưng, thoát vị và cong vẹo cột sống. Tôi khuyên bạn nên thực hiện bài tập theo 2-3 vòng với thời gian nghỉ 5 phút giữa các vòng. Thời lượng của các bài tập có thể được tăng lên theo mong muốn của bạn.'
  },

  {
    id: 'yt-nam-Tay sau',
    title: 'Bài tập cơ tam đầu hiệu quả giúp đốt cháy mỡ tay',
    youtubeUrl: '/Video/taysau.mp4',
    gender: 'male',       // 'male' (Nam) hoặc 'female' (Nữ)
    bodyZone: 'upper',    // 'upper' (Thân trên/Ngực) | 'core' | 'lower' | 'full-body'
    durationMinutes: 4,
    sets: 4,
    primaryMuscle: 'Tay sau',
    secondaryMuscle: 'Tay sau + Tay trước + Vai',
    description: 'Bài tập cơ tam đầu hiệu quả chỉ trong 5 phút! Cảm giác nóng rát không tưởng và bài tập không bao giờ rời khỏi giác quan của bạn sẽ kéo dài trong nhiều ngày. Nếu bạn thấy khó thực hiện một số bài tập, hãy thử thực hiện chúng từ đầu gối của bạn. Bài tập được thực hiện theo nguyên tắc cổ điển 20 giây tập và 20 giây nghỉ. Bạn cũng có thể thực hiện 2-3 hiệp cho mỗi bài tập trong 12-15 lần lặp lại.'
  },

  {
    id: 'yt-nam-Bắp tay',
    title: 'Xây dựng bắp tay to',
    youtubeUrl: '/Video/baptay.mp4',
    gender: 'male',       // 'male' (Nam) hoặc 'female' (Nữ)
    bodyZone: 'upper',    // 'upper' (Thân trên/Ngực) | 'core' | 'lower' | 'full-body'
    durationMinutes: 8,
    sets: 4,
    primaryMuscle: 'Bắp Tay',
    secondaryMuscle: 'Tay sau + Tay trước + Vai',
    description: 'Bài tập trong 8 phút, hãy chuẩn bị một chiếc khăn đủ to để thực hiện các bài tập. Bài tập dễ áp dụng, dễ thực hiện và vô cùng hiệu hãy thể hiện sự kỷ luật của bạn.'
  },

  {
    id: 'yt-nam-Tay trước',
    title: '5 BEST Biceps HOME Exercises (FOR GROWTH)',
    youtubeUrl: '/Video/taytruoc1.mp4',
    gender: 'male',       // 'male' (Nam) hoặc 'female' (Nữ)
    bodyZone: 'upper',    // 'upper' (Thân trên/Ngực) | 'core' | 'lower' | 'full-body'
    durationMinutes: 14,
    sets: 1,
    primaryMuscle: 'Tay trước',
    secondaryMuscle: ' Tay trước + Vai',
    description: 'Bài tập trong 4 phút, hãy chuẩn bị một chiếc khăn hoặc dây kháng lực đủ để thực hiện các bài tập. Bài tập dễ áp dụng, dễ thực hiện và vô cùng hiệu hãy thể hiện sự kỷ luật của bạn.'
  },

  {
    id: 'yt-nam-bụng',
    title: 'Tập bụng trong 10 phút. Super Abs',
    youtubeUrl: '/Video/superabs.mp4',
    gender: 'male',       // 'male' (Nam) hoặc 'female' (Nữ)
    bodyZone: 'core',    // 'upper' (Thân trên/Ngực) | 'core' | 'lower' | 'full-body'
    durationMinutes: 10,
    sets: 1,
    primaryMuscle: 'Core',
    secondaryMuscle: 'bụng + mạng sườn',
    description: 'Đây là một bài tập luyện tuyệt vời cho cơ bụng của bạn được thực hiện trong 10 phút và không nghỉ ngơi để dạ dày của chúng ta hoạt động tối đa và hiệu quả. Vì không có thời gian nghỉ ngơi trong quá trình tập luyện, đừng vội vàng thực hiện các bài tập, hãy chọn một tốc độ đồng đều và thoải mái để bạn có thể đi đến cuối buổi tập! Chú ý theo dõi nhịp thở của bạn trong quá trình tập, không chảy xệ ở vùng thắt lưng và nếu bạn cảm thấy đau hoặc khó chịu, bạn nên ngừng tập.'
  },

  {
    id: 'yt-nam-bụng',
    title: 'INTENSE Bài tập cơ bụng trong 10 phút.',
    youtubeUrl: '/Video/intense.mp4',
    gender: 'male',       // 'male' (Nam) hoặc 'female' (Nữ)
    bodyZone: 'core',    // 'upper' (Thân trên/Ngực) | 'core' | 'lower' | 'full-body'
    durationMinutes: 10,
    sets: 1,
    primaryMuscle: 'Core',
    secondaryMuscle: 'bụng + mạng sườn',
    description: ' Một bài tập thể dục bụng điên cuồng khác trong 10 phút nữa. Điều đáng chú ý là trong bài tập này không được nghỉ ngơi và thực hiện lần lượt từng bài tập mang lại hiệu quả tối đa cho vùng bụng và ý chí của bạn! Mỗi bài tập được thực hiện trong 30 giây, tổng cộng có 20 bài tập trong quá trình tập luyện liên quan đến các vùng khác nhau của bụng. Chọn tốc độ tối ưu để không bỏ cuộc giữa chừng mà vẫn đạt được kết quả cuối cùng! Chú ý theo dõi nhịp thở trong quá trình thực hiện, không cúi gập người ở vùng thắt lưng, nếu cảm thấy đau hoặc khó chịu thì nên dừng bài tập.'
  },

  {
    id: 'yt-nam-nu-bung1',
    title: 'Cố gắng thử bài tập bụng mãnh liệt | No Equipment, No Repeats',
    youtubeUrl: '/Video/intense2.mp4',
    gender: 'both',       // 'male' (Nam) | 'female' (Nữ) | 'both' (Cả Nam & Nữ)
    bodyZone: 'core',    // 'upper' (Thân trên/Ngực) | 'core' | 'lower' | 'full-body'
    durationMinutes: 14,
    sets: 1,
    primaryMuscle: 'Core',
    secondaryMuscle: 'bụng + mạng sườn',
    description: 'Chúng ta sẽ thực hiện bốn chuỗi bài tập bụng, nhắm vào các nhóm cơ bụng trên, bụng dưới, cơ liên sườn và các cơ lõi sâu. Với các khoảng thời gian tập ngắn cùng thời gian nghỉ tối thiểu, cường độ vận động luôn được duy trì ở mức cao, giúp các cơ vùng lõi của bạn liên tục được kích hoạt trong suốt quá trình tập.'
  },

  {
    id: 'yt-nam-bụng',
    title: 'Đây là bài tập bụng dưới cực kì hiệu quả',
    youtubeUrl: '/Video/lower.mp4',
    gender: 'male',       // 'male' (Nam) | 'female' (Nữ) | 'both' (Cả Nam & Nữ)
    bodyZone: 'core',    // 'upper' (Thân trên/Ngực) | 'core' | 'lower' | 'full-body'
    durationMinutes: 5,
    sets: 4,
    primaryMuscle: 'bụng dưới',
    secondaryMuscle: 'bụng dưới + sườn',
    description: 'Nếu như bạn chỉ có 5 phút và b muốn làm một thứ gì đó để giảm bụng dưới khi ngồi gập bụng nhiều thì đây là nó. 30s mỗi bài không nghỉ và tập liên tục.'
  },

  {
    id: 'yt-nam-bung2',
    title: 'Bài tập tăng cường bụng dưới và vùng cơ trọng tâm',
    youtubeUrl: '/Video/lower2.mp4',
    gender: 'male',       // 'male' (Nam) | 'female' (Nữ) | 'both' (Cả Nam & Nữ)
    bodyZone: 'core',    // 'upper' (Thân trên/Ngực) | 'core' | 'lower' | 'full-body'
    durationMinutes: 5,
    sets: 4,
    primaryMuscle: 'bụng dưới',
    secondaryMuscle: 'bụng dưới + cơ bụng',
    description: 'Bài này là phiên bản nâng cấp hơn của bài 5 phút khi muốn tăng độ khó không cần thiết và tập trung thêm về vùng cơ trọng tâm của bụng.'
  },

  {
    id: 'yt-nam-bung3',
    title: 'BÀI TẬP CƠ BỤNG TRÊN',
    youtubeUrl: '/Video/upper.mp4',
    gender: 'male',       // 'male' (Nam) | 'female' (Nữ) | 'both' (Cả Nam & Nữ)
    bodyZone: 'core',    // 'upper' (Thân trên/Ngực) | 'core' | 'lower' | 'full-body'
    durationMinutes: 5,
    sets: 4,
    primaryMuscle: 'bụng trên',
    secondaryMuscle: 'bụng trên + cơ bụng',
    description: 'Có phải bạn đang tìm bài tập để làm khó cơ bụng trên? Đây sẽ là 5 phút để trả lời cho câu hỏi này. Phần cơ bụng trên sẽ là nơi mà bạn nhìn thấy cơ đầu tiên sau quá trình tập core. Hãy thực hiện nó đi.'
  },

  {
    id: 'yt-nam-bung4',
    title: 'BÀI TẬP CƠ BỤNG TRÊN TRONG 8 PHÚT',
    youtubeUrl: '/Video/upper2.mp4',
    gender: 'male',       // 'male' (Nam) | 'female' (Nữ) | 'both' (Cả Nam & Nữ)
    bodyZone: 'core',    // 'upper' (Thân trên/Ngực) | 'core' | 'lower' | 'full-body'
    durationMinutes: 5,
    sets: 4,
    primaryMuscle: 'bụng trên',
    secondaryMuscle: 'bụng trên + cơ bụng',
    description: 'Phần cơ bụng trên sẽ là nơi mà bạn nhìn thấy cơ đầu tiên sau quá trình tập core. Đây cũng là phần khiến b có cơ bụng nhanh chóng vì vậy hãy thực hiện nó thường xuyên.'
  },

  {
    id: 'yt-nam-bung5',
    title: 'Bài tập mạng sườn bên bụng | Loại bỏ mỡ thừa bên sườn',
    youtubeUrl: '/Video/obliques.mp4',
    gender: 'male',       // 'male' (Nam) | 'female' (Nữ) | 'both' (Cả Nam & Nữ)
    bodyZone: 'core',    // 'upper' (Thân trên/Ngực) | 'core' | 'lower' | 'full-body'
    durationMinutes: 5,
    sets: 4,
    primaryMuscle: 'mạng sườn',
    secondaryMuscle: 'bụng + cơ bụng + sườn',
    description: 'Các bài tập này hỗ trợ cho vùng cơ trọng tâm, giảm mỡ thừa tích tụ để cơ bụng của b phát triển rõ hơn và tốt hơn.'
  },

  {
    id: 'yt-nam-bung6',
    title: 'Bài tập tổng hợp cho cơ bụng săn chắc',
    youtubeUrl: '/Video/toal.mp4',
    gender: 'male',       // 'male' (Nam) | 'female' (Nữ) | 'both' (Cả Nam & Nữ)
    bodyZone: 'core',    // 'upper' (Thân trên/Ngực) | 'core' | 'lower' | 'full-body'
    durationMinutes: 5,
    sets: 4,
    primaryMuscle: 'Core',
    secondaryMuscle: 'cơ bụng + sườn',
    description: 'Nếu như bạn muốn xây dựng cơ bụng rõ hơn và có múi nhanh hơn. Bạn sẽ phải nên tập trung nhiều hơn vào bài tập này để hỗ trợ cho những điều đó.'
  },

  {
    id: 'yt-nam-bung7',
    title: 'Tổng hợp cho cơ bụng săn chắc',
    youtubeUrl: '/Video/bung.mp4',
    gender: 'male',       // 'male' (Nam) | 'female' (Nữ) | 'both' (Cả Nam & Nữ)
    bodyZone: 'core',    // 'upper' (Thân trên/Ngực) | 'core' | 'lower' | 'full-body'
    durationMinutes: 5,
    sets: 4,
    primaryMuscle: 'Core',
    secondaryMuscle: 'cơ bụng + sườn',
    description: 'Bài tập khá toàn diện về core, bụng dưới và bụng trên. '
  },



  {
    id: 'yt-nam-lower1',
    title: 'Bài tập chân 4 phút',
    youtubeUrl: '/Video/leg1.mp4',
    gender: 'male',       // 'male' (Nam) | 'female' (Nữ) | 'both' (Cả Nam & Nữ)
    bodyZone: 'lower',    // 'upper' (Thân trên/Ngực) | 'core' | 'lower' | 'full-body'
    durationMinutes: 5,
    sets: 4,
    primaryMuscle: 'Leg',
    description: 'Bài tập này không chỉ giúp bạn tiết kiệm thời gian mà còn có thể thực sự rèn luyện cơ bắp của chân một cách hiệu quả. Bạn có thể tự mình khám phá bằng cách tập luyện với tôi! Chỉ có 8 bài tập trong bài tập này, với khoảng thời gian nghỉ 10 giây giữa các bài tập để nghỉ ngắn và thay đổi vị trí. Chúng được chọn theo cách để chú ý đến gần như tất cả các cơ của chân, chỉ cần lấy nó và làm điều đó!'
  },

  {
    id: 'yt-nam-lower2',
    title: 'Bài tập chân 8 phút',
    youtubeUrl: '/Video/leg2.mp4',
    gender: 'male',       // 'male' (Nam) | 'female' (Nữ) | 'both' (Cả Nam & Nữ)
    bodyZone: 'lower',    // 'upper' (Thân trên/Ngực) | 'core' | 'lower' | 'full-body'
    durationMinutes: 8,
    sets: 3,
    primaryMuscle: 'Leg',
    description: 'Đã đến lúc cho một buổi tập tại nhà nữa rồi—hôm nay, chúng ta sẽ tập trung vào đôi chân. Để có một vóc dáng cân đối, bạn tuyệt đối không được bỏ qua các bài tập cho chân! Chương trình này chỉ gồm 5 bài tập, được lựa chọn kỹ lưỡng để tác động đến hầu hết các nhóm cơ ở chân—giờ thì bạn chỉ cần bắt tay vào tập luyện thôi! '
  },

  {
    id: 'yt-nam-lower2',
    title: 'Hoàn thành bài tập chân 20 phút',
    youtubeUrl: '/Video/leg3.mp4',
    gender: 'male',       // 'male' (Nam) | 'female' (Nữ) | 'both' (Cả Nam & Nữ)
    bodyZone: 'lower',    // 'upper' (Thân trên/Ngực) | 'core' | 'lower' | 'full-body'
    durationMinutes: 20,
    sets: 1,
    primaryMuscle: 'Leg',
    description: 'Việc tập luyện cho đôi chân còn kích thích phản ứng đồng hóa (anabolic response) mạnh mẽ hơn nhiều so với khi tập các nhóm cơ khác; nói cách khác, khi phát triển đôi chân, bạn cũng đang gián tiếp hỗ trợ sự phát triển cho phần thân trên của mình.'
  },

  {
    id: 'yt-nam-lower3',
    title: 'Bài tập chân 20 phút',
    youtubeUrl: '/Video/leg4.mp4',
    gender: 'male',       // 'male' (Nam) | 'female' (Nữ) | 'both' (Cả Nam & Nữ)
    bodyZone: 'lower',    // 'upper' (Thân trên/Ngực) | 'core' | 'lower' | 'full-body'
    durationMinutes: 20,
    sets: 1,
    primaryMuscle: 'Leg',
    description: 'Bài tập này được thiết kế để tác động vào cơ đùi trước, cơ đùi sau, cơ mông và cơ bắp chân trong cùng một buổi tập. Đây là lựa chọn hoàn hảo để tập luyện tại nhà vì không yêu cầu bất kỳ thiết bị nào. Chúng ta sẽ bắt đầu với phần khởi động, chuyển sang chuỗi bài tập chân cường độ cao, và kết thúc bằng các động tác giãn cơ sau buổi tập để hỗ trợ quá trình phục hồi cũng như tăng độ linh hoạt cho cơ thể.'
  },

  {
    id: 'yt-both-lower',
    title: 'Bài tập thon gọn đùi đáng kể',
    youtubeUrl: '/Video/leg7.mp4',
    gender: 'both',       // 'male' (Nam) | 'female' (Nữ) | 'both' (Cả Nam & Nữ)
    bodyZone: 'lower',    // 'upper' (Thân trên/Ngực) | 'core' | 'lower' | 'full-body'
    durationMinutes: 10,
    sets: 2,
    primaryMuscle: 'Đùi',
    description: 'Bài tập này được thiết kế để tác động vào việc giảm mỡ đùi, giúp đôi chân thon gọn. Đùi là nơi tích trữ nhiều mỡ nhất trên cơ thể vì vậy hãy nhỡ tập luyện bài tập thường xuyên. '
  },

  {
    id: 'yt-nam-lower4',
    title: 'Và có lẽ đây là bài tập ở cấp độ mãnh liệt nhất',
    youtubeUrl: '/Video/leg5.mp4',
    gender: 'male',       // 'male' (Nam) | 'female' (Nữ) | 'both' (Cả Nam & Nữ)
    bodyZone: 'lower',    // 'upper' (Thân trên/Ngực) | 'core' | 'lower' | 'full-body'
    durationMinutes: 8,
    sets: 2,
    primaryMuscle: 'Chân + Đùi',
    description: 'Bài tập điên rồ nhất mình từng tập về chân và đùi, cực kì phê và hiệu quả. Ai tập lần đầu sáng sau dậy vẫn còn thấy phê. Hãy lưu nó lại. '
  },

  {
    id: 'yt-nam-lower5',
    title: 'Bài tập chân điên rồ',
    youtubeUrl: '/Video/leg6.mp4',
    gender: 'male',       // 'male' (Nam) | 'female' (Nữ) | 'both' (Cả Nam & Nữ)
    bodyZone: 'lower',    // 'upper' (Thân trên/Ngực) | 'core' | 'lower' | 'full-body'
    durationMinutes: 8,
    sets: 2,
    primaryMuscle: 'Chân + Đùi',
    description: 'Bài tập điên rồ nhất tiếp theo, giúp thon gọn đùi, giảm mỡ đùi và tăng cường chân khỏe hơn, trụ vững và tốt hơn b tưởng tượng. '
  },


];

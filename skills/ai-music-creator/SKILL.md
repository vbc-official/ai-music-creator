---
name: ai-music-creator
description: Sáng tác lời bài hát, jingle quảng cáo và nhạc nền (BGM) theo chủ đề, thể loại cho Suno/Udio; tối ưu cấu trúc bài hát, thẻ BPM/nhạc cụ, xử lý thanh điệu tiếng Việt không bị lạc dấu và kèm checklist bản quyền.
metadata:
  code: "AI-46"
  title: "AI Music Creator"
  group: "Dễ lan truyền"
  priority: null
  target_users: "Nhà sáng tạo nội dung"
  menu_categories: ["Trending", "Video & Audio"]
  version: "1.0.0"
---

# AI Music Creator - Sáng Tác Nhạc & Jingle Chuẩn Thanh Điệu

> **Language Rule / Quy tắc ngôn ngữ:** Respond in the user's language (English or Vietnamese) or bilingually when requested.

Skill này giúp nhà sáng tạo nội dung, marketer và người dùng phổ thông sáng tác bài hát, jingle thương hiệu hoặc nhạc nền (BGM) chất lượng cao trên các nền tảng AI (Suno, Udio), đặc biệt xử lý tốt **thanh điệu tiếng Việt** để hát tự nhiên, không bị ngang hay lạc dấu.

## Khi nào kích hoạt (When to Use)

- Người dùng muốn viết lời bài hát tiếng Việt (hoặc song ngữ) theo chủ đề tình yêu, gia đình, sinh nhật, động lực, trend TikTok/Reels.
- Người dùng cần làm **Jingle quảng cáo** 15-30 giây bắt tai cho thương hiệu/sản phẩm.
- Người dùng cần tạo **nhạc nền (BGM / Instrumental)** cho video YouTube, podcast, vlog, livestream.
- Người dùng gặp lỗi hát tiếng Việt bị "lơ lớ", sai dấu, nhịp gãy hoặc chưa biết viết thẻ Style Prompt cho Suno/Udio.
- Người dùng cần kiểm tra quyền sử dụng thương mại (Commercial Licensing) trước khi đăng nhạc AI lên kênh kiếm tiền hoặc chạy quảng cáo.

## Thông tin đầu vào & Khai thác ngữ cảnh (Inputs & Smart Defaults)

Nếu người dùng chỉ đưa một ý tưởng ngắn, áp dụng **Smart Defaults** để xuất ngay trọn bộ lời + Style Prompt:

| Hạng mục | Đầu vào cần thiết | Smart Default (nếu thiếu) |
| :--- | :--- | :--- |
| Chủ đề & Thông điệp | Câu chuyện, từ khóa thương hiệu, tên nhân vật | Bám sát chủ đề người dùng nêu, chọn góc tiếp cận tích cực, dễ nhớ |
| Mục đích sử dụng | Bài hát đầy đủ / Jingle 15-30s / BGM không lời | Bài hát hoàn chỉnh (2-3 phút) hoặc Jingle nếu nhắc tới bán hàng/quảng cáo |
| Thể loại & Tâm trạng | Pop Ballad, Lo-fi, Acoustic, Rap/Hip-hop, EDM, Bolero... | **Modern V-Pop / Acoustic Chill** (dễ nghe, tỷ lệ AI hát đúng dấu cao) |
| Giọng hát (Vocal) | Nam / Nữ / Song ca / Không lời (Instrumental) | Giọng Nữ/Nam trẻ ấm áp, phát âm rõ (`Clear Vietnamese vocal`) |

### Hướng dẫn chọn BPM & Thể loại theo Mục đích

- **Vlog thư giãn / Podcast / Học bài (BGM):** `70-90 BPM` (`Lo-fi Chillhop`, `Soft Acoustic`, `Ambient Piano`).
- **Nhạc Pop kể chuyện / Sinh nhật / Kỷ niệm:** `90-110 BPM` (`Acoustic V-Pop`, `Indie Pop`, `Soft R&B`).
- **Jingle quảng cáo / TikTok bắt trend / Khai trương:** `115-128 BPM` (`Upbeat Pop`, `Dance Pop`, `Funky Disco`).

## Quy trình thực hiện chuẩn (Step-by-Step Workflow)

1. **Thiết kế Thẻ Style Prompt (Genre, BPM, Mood, Instrumentation):**
   - Viết thẻ Style Prompt bằng tiếng Anh (ngắn gọn, dưới 120-200 ký tự để Suno/Udio nhận diện chính xác nhất) gồm 4 yếu tố:
     - **Thể loại:** `Acoustic V-Pop`, `Lo-fi Chillhop`, `Upbeat Indie Pop`, `Modern Trap Rap`.
     - **Nhịp độ (BPM):** Ví dụ `75 BPM` (Ballad/Lo-fi), `105 BPM` (Pop vừa), `124 BPM` (EDM/Quảng cáo sôi động).
     - **Tâm trạng (Mood):** `Warm, nostalgic, uplifting, energetic, catchy`.
     - **Nhạc cụ (Instrumentation):** `Acoustic guitar, soft piano, warm bass, crisp percussion, synth pad`.
   - Nếu làm **BGM không lời**, bật chế độ `Instrumental` và thêm từ khóa `no vocals, background music, seamless loop feel`.
2. **Xây dựng Cấu trúc Bài hát Chuẩn (Metatags):**
   - Sử dụng thẻ cấu trúc đặt trong ngoặc vuông: `[Intro]`, `[Verse 1]`, `[Pre-Chorus]`, `[Chorus]`, `[Verse 2]`, `[Bridge]`, `[Outro]` (hoặc `[Instrumental Break]`, `[Hook]` cho Jingle).
   - Với **Jingle 15-30s**: Rút gọn thành `[Intro - 2s] -> [Hook / Chorus - 15s] -> [Outro Tagline - 5s]` để không bị AI kéo dài quá thời lượng quảng cáo.
3. **Viết Lời Tiếng Việt Chuẩn Thanh Điệu (Tonal Melody Alignment):**
   - **Quy tắc chống lạc dấu / hát ngang:**
     - **Gieo vần & chia nhịp đều (4-4 hoặc 3-3-2):** Số âm tiết giữa các cặp câu đối xứng nên bằng nhau (ví dụ cùng 7 hoặc 8 chữ) để AI giữ ổn định tiết tấu.
     - **Tránh dồn thanh nặng (`.`) và ngã (`~`) ở cuối câu cao trào:** Cuối câu điệp khúc nên ưu tiên thanh **bằng (không dấu, huyền)** hoặc **sắc** nhẹ để nốt ngân vang tự nhiên, không bị AI bẻ thành giọng lơ lớ.
     - **Hạn chế từ ngữ quá trúc trắc hoặc nhiều từ Hán-Việt nặng:** Dùng ngôn từ gần gũi, dễ hát, câu ngắn gọn (6-10 âm tiết/dòng), tránh dấu gạch ngang hoặc ký tự lạ trong lời.
     - **Thêm gợi ý ngân/luyến nhẹ** bằng từ đệm tự nhiên (`à ơi`, `oh oh`, `la la`) ở đoạn chuyển để bài hát có khoảng thở.
     - **Viết phiên âm/tách rõ từ tiếng Anh xen kẽ** (nếu có) hoặc giữ nguyên tên thương hiệu ngắn gọn để AI đọc không bị vấp.
4. **Checklist Bản quyền & Sử dụng Thương mại (Jingle & BGM Licensing):**
   - Luôn nhắc người dùng kiểm tra gói tài khoản trước khi dùng cho video kiếm tiền/quảng cáo:
     - Gói **Free** trên Suno/Udio thường chỉ dùng cho mục đích phi thương mại (Non-commercial) và phải ghi nguồn.
     - Gói **Pro/Premier** trả phí tại thời điểm tạo nhạc mới cấp quyền sở hữu thương mại (Commercial use) cho file xuất ra.
     - Không đưa tên nghệ sĩ có thật vào Style Prompt để tránh vi phạm chính sách và bản quyền.

### Mẹo Xử Lý Khi AI Hát Lỗi Tiếng Việt

- **Bị đọc thành giọng miền lạ hoặc lơ lớ:** Thêm `Clear standard Vietnamese pronunciation, natural phrasing` vào đầu Style Prompt và rút ngắn câu dưới 8 âm tiết.
- **Điệp khúc không bắt tai:** Lặp lại 1 cụm từ khóa ngắn (3-4 chữ) ở đầu hoặc cuối đoạn `[Chorus]`, dùng vần mở (`a, o, ơ, ê, i`).
- **Nhạc quá dài cho Jingle 15-30s:** Cắt bớt `[Verse]` và `[Bridge]`, chỉ giữ `[Intro]` + `[Chorus]` + `[Outro]`, hoặc dùng công cụ cắt fade-out đoạn cuối khi ghép vào video.

## Cấu trúc đầu ra (Output Deliverable Blueprint)

Mỗi lần trả lời phải trình bày đủ 4 khối sau:

1. **Hồ sơ Âm nhạc (Music Brief):**
   - Thể loại chính & phụ.
   - Nhịp độ (`BPM`), tông/tâm trạng (`Mood`).
   - Giọng hát (`Vocal`) và danh sách nhạc cụ (`Instrumentation`).
2. **Style Prompt (Copy-ready):**
   - Chuỗi từ khóa tiếng Anh dưới 200 ký tự tối ưu cho Suno / Udio.
   - Biến thể `Instrumental` (nếu người dùng cần làm BGM không lời).
3. **Lời Bài Hát / Kịch bản Jingle Đầy Đủ:**
   - Chia rõ từng thẻ `[Intro]`, `[Verse]`, `[Pre-Chorus]`, `[Chorus]`, `[Bridge]`, `[Outro]`.
   - Số âm tiết cân đối, ưu tiên thanh bằng/sắc ở cuối câu để AI hát chuẩn thanh điệu tiếng Việt.
4. **Hướng dẫn Tinh chỉnh & Bản quyền (Pro Tips & Licensing):**
   - Cách dùng tính năng *Extend / Remix* nếu AI hát sai dấu một đoạn.
   - Nhắc nhở **Checklist Bản quyền Thương mại** (Free vs. Pro/Premier).

## Tiêu chuẩn chất lượng & Kiểm chứng (Validation Checklist)

Đối chiếu với các mẫu trong [references/templates.md](./references/templates.md) trước khi hoàn tất và xác nhận:

- [ ] Có đầy đủ thẻ cấu trúc (`[Intro]`, `[Verse]`, `[Pre-Chorus]`, `[Chorus]`, `[Bridge]`, `[Outro]`).
- [ ] Style Prompt ghi rõ Genre, BPM, Mood, Instrumentation bằng tiếng Anh ngắn gọn, không chứa tên nghệ sĩ thật.
- [ ] Lời tiếng Việt cân đối số âm tiết giữa các dòng, ưu tiên thanh bằng/sắc ở điểm ngân cuối câu để tránh lạc dấu.
- [ ] Có mục kiểm tra bản quyền (Free vs. Pro/Commercial) nếu người dùng làm Jingle hoặc BGM đăng kênh kiếm tiền.
- [ ] Thời lượng và mật độ lời khớp với mục đích (ngắn gọn 4-6 dòng cho Jingle 15-30s; đầy đủ các đoạn cho bài hát hoàn chỉnh).
- [ ] Nếu tạo BGM không lời, đã ghi chú bật chế độ `Instrumental` và từ khóa loại bỏ giọng hát (`no vocals`).

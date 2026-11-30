// The "Đất Võ Bình Định" section under Chuyện nhà võ. Each story is approved by the shop before it goes up.
// A topic is shown only once it has a story. Photos from Wikimedia Commons carry their credit as a caption.
import type { ArticleBlock, ArticlePhoto } from './articles';

export type TopicId = 'dat-vo' | 'lich-su' | 'di-san-van-hoa' | 'danh-thang-am-thuc';

export interface Topic {
  id: TopicId;
  title: string;
  short: string;
  seoTitle: string;
  description: string;
}

export const TOPICS: Topic[] = [
  {
    id: 'dat-vo',
    title: 'Đất võ',
    short: 'Làng võ, võ đường, võ sư',
    seoTitle: 'Đất võ: võ cổ truyền và làng võ Bình Định',
    description: 'Bài viết về võ cổ truyền Bình Định, các làng võ, võ đường và nếp tập luyện ở miền đất võ.'
  },
  {
    id: 'lich-su',
    title: 'Lịch sử',
    short: 'Tây Sơn, Champa, Vijaya',
    seoTitle: 'Lịch sử vùng đất Bình Định',
    description: 'Bài viết về lịch sử vùng đất Bình Định: Champa, Vijaya, Tây Sơn và các nhân vật lịch sử.'
  },
  {
    id: 'di-san-van-hoa',
    title: 'Di sản & Văn hóa',
    short: 'Di tích, lễ hội, nghệ thuật',
    seoTitle: 'Di sản và văn hóa Bình Định',
    description: 'Bài viết về di tích, lễ hội, nghệ thuật và phong tục của vùng đất Bình Định.'
  },
  {
    id: 'danh-thang-am-thuc',
    title: 'Danh thắng & Ẩm thực',
    short: 'Cảnh đẹp, món ngon, đặc sản',
    seoTitle: 'Danh thắng và ẩm thực Bình Định',
    description: 'Bài viết về cảnh đẹp, biển đảo, món ngon và đặc sản của vùng đất Bình Định.'
  }
];

export const BINH_DINH_COVER: ArticlePhoto = {
  "src": "/dat-vo-binh-dinh/eo-gio-nhon-ly.webp",
  "width": 1280,
  "height": 686,
  "alt": "Eo Gió, Nhơn Lý: lối mòn giữa vách đá nhìn ra biển",
  "caption": "Eo Gió, Nhơn Lý. Ảnh: [Hưng Hồ Bá](https://commons.wikimedia.org/wiki/File:Eo_Gi%C3%B3_-_Nh%C6%A1n_L%C3%BD.jpg), Wikimedia Commons, [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) (đã thu nhỏ)."
};

export interface Story {
  slug: string;
  topic: TopicId;
  title: string;
  seoTitle: string;
  description: string;
  excerpt: string;
  published: string; // YYYY-MM-DD
  lead?: string;
  hero: ArticlePhoto;
  blocks: ArticleBlock[];
  notes: string[];
}

// The first one is featured on the section page; the rest are listed under it.
export const STORIES: Story[] = [
{
  "slug": "vo-co-truyen-binh-dinh",
  "topic": "dat-vo",
  "title": "Võ cổ truyền Bình Định: từ làng võ bên sông Côn đến sân tập trước nhà",
  "seoTitle": "Võ cổ truyền Bình Định: Lịch sử, làng võ và võ đường",
  "description": "Tìm hiểu lịch sử võ cổ truyền Bình Định, những làng võ bên sông Côn và ký ức về võ đường Hồng Khanh trong câu chuyện của một gia đình đất võ.",
  "excerpt": "Lịch sử, những làng võ bên sông Côn và ký ức về võ đường Hồng Khanh.",
  "published": "2026-11-30",
  "lead": "Ca dao còn truyền: \"Ai về Bình Định mà coi, con gái Bình Định bỏ roi đi quyền\". Với người xứ Nẫu, võ không chỉ ở trên sàn đấu mà còn ở sân nhà, trong nếp rèn thân từ nhỏ.",
  "hero": {
    "src": "/dat-vo-binh-dinh/bieu-dien-vo-co-truyen-bao-tang-quang-trung.webp",
    "width": 1280,
    "height": 960,
    "alt": "Biểu diễn võ cổ truyền tại Bảo tàng Quang Trung",
    "caption": "Ảnh: [Bùi Thụy Đào Nguyên](https://commons.wikimedia.org/wiki/File:Bi%E1%BB%83u_di%E1%BB%85n_v%C3%B5_thu%E1%BA%ADt.jpg), Wikimedia Commons, giấy phép [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) (đã thu nhỏ)."
  },
  "blocks": [
    {
      "type": "p",
      "text": "Bài này kể lại những mốc chính của võ cổ truyền Bình Định theo tư liệu đã công bố, rồi đến chuyện của riêng tôi với võ đường Hồng Khanh."
    },
    {
      "type": "h2",
      "text": "1. Võ Bình Định hình thành ra sao?"
    },
    {
      "type": "p",
      "text": "Võ cổ truyền Bình Định không hình thành trong một thời điểm duy nhất, mà được bồi đắp qua nhiều thế hệ trên vùng đất giao thoa của nhiều cộng đồng cư dân. [Báo Nhân Dân](https://nhandan.vn/de-vo-co-truyen-binh-dinh-thang-hoa-post937793.html) mô tả đây là sự kết tinh của ba dòng võ Đại Việt, Chăm-pa và Trung Hoa."
    },
    {
      "type": "p",
      "text": "Năm 1471, vua Lê Thánh Tông lập phủ Hoài Nhơn gồm ba huyện Bồng Sơn, Phù Ly và Tuy Viễn. Từ đó, người Việt [từng bước đến sinh sống](https://gialai.gov.vn/tin-tuc/tin-tu-so-ban-nganh/vo-co-truyen-linh-hon-cua-dat-va-nguoi-binh-dinh.html) trên vùng đất này."
    },
    {
      "type": "p",
      "text": "Đến thế kỷ 18, phong trào Tây Sơn là một giai đoạn đặc biệt quan trọng. Nhu cầu tổ chức và luyện quân trên quy mô lớn đã thúc đẩy nhiều dòng võ, võ sư và người giỏi võ cùng hội tụ. Từ đó, võ Bình Định dần có diện mạo riêng."
    },
    {
      "type": "h2",
      "text": "2. Những làng võ bên sông Côn"
    },
    {
      "type": "p",
      "text": "Dọc lưu vực sông Côn và những vùng lân cận có nhiều làng võ gắn với lịch sử lâu đời. Bài viết của [VietnamPlus](https://www.vietnamplus.vn/bao-ton-phat-huy-gia-tri-vo-co-truyen-binh-dinh-lang-vo-ben-song-con-post752931.vnp) và Cổng thông tin tỉnh nhắc tới An Vinh, Thuận Truyền, Phú Lạc (Tây Sơn), An Thái (An Nhơn), An Hòa, Kỳ Sơn (Tuy Phước)."
    },
    {
      "type": "p",
      "text": "Người Bình Định thường nhắc câu \"Roi Thuận Truyền, quyền An Thái\", gắn hai địa danh với nét riêng trong truyền thống luyện võ. Mỗi làng, mỗi võ đường có cách truyền dạy và sở trường riêng, bài này không so hơn kém."
    },
    {
      "type": "p",
      "text": "Từ ngày 1/7/2025, tỉnh Bình Định và tỉnh Gia Lai được sắp xếp thành tỉnh Gia Lai mới. Tên làng, tên huyện trong phần lịch sử được ghi theo cách gọi trước khi sắp xếp."
    },
    {
      "type": "h2",
      "text": "3. Người Bình Định tập những gì?"
    },
    {
      "type": "li",
      "text": "Tấn pháp và bộ pháp: đứng cho vững, di chuyển cho đúng."
    },
    {
      "type": "li",
      "text": "Quyền: các bài tay không, từ căn bản đến nâng cao."
    },
    {
      "type": "li",
      "text": "Binh khí: roi (côn), đao và nhiều loại khác."
    },
    {
      "type": "p",
      "text": "Ở nhiều võ đường, người mới học làm quen với các thế tấn, cách di chuyển và bài quyền căn bản trước khi tập binh khí. Trình tự truyền dạy có thể khác nhau tùy môn phái và võ đường."
    },
    {
      "type": "img",
      "src": "/dat-vo-binh-dinh/tuong-vo-si-bo-bien-quy-nhon.webp",
      "width": 1280,
      "height": 853,
      "alt": "Tượng võ sĩ với thế roi trên bờ biển Quy Nhơn",
      "caption": "Tượng bên bờ biển Quy Nhơn, bệ ghi một thế trong bài roi Trực Chỉ và câu ca dao mở đầu bài. Ảnh: [Lê Hồ Bắc](https://commons.wikimedia.org/wiki/File:Martial-arts-statue,-Quy-Nhon-beach,-1500px.jpg), Wikimedia Commons, giấy phép [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) (đã thu nhỏ)."
    },
    {
      "type": "h2",
      "text": "4. Võ cổ truyền Bình Định hôm nay"
    },
    {
      "type": "li",
      "text": "Năm 2012, Bộ Văn hóa, Thể thao và Du lịch [đưa võ cổ truyền Bình Định vào Danh mục di sản văn hóa phi vật thể quốc gia](https://dantri.com.vn/doi-song/trinh-unesco-dua-vo-co-truyen-binh-dinh-thanh-di-san-van-hoa-the-gioi-20250329154226299.htm)."
    },
    {
      "type": "li",
      "text": "Ngày 28/3/2025, Chính phủ [đồng ý trình hồ sơ](https://dantri.com.vn/doi-song/trinh-unesco-dua-vo-co-truyen-binh-dinh-thanh-di-san-van-hoa-the-gioi-20250329154226299.htm) để UNESCO xem xét ghi danh vào Danh sách di sản văn hóa phi vật thể đại diện của nhân loại."
    },
    {
      "type": "li",
      "text": "Đến tháng 11/2026, [trang của UNESCO](https://ich.unesco.org/en/state/viet-nam-VN) ghi hồ sơ này trong nhóm đang chờ xử lý. Di sản chưa được ghi danh."
    },
    {
      "type": "li",
      "text": "Từ ngày 2 đến 5/8/2026, [Liên hoan quốc tế Võ cổ truyền Việt Nam lần thứ IX](https://baovanhoa.vn/the-thao/tinh-hoa-vo-viet-tiep-tuc-ngoi-sang-253564.html) được tổ chức tại Gia Lai."
    },
    {
      "type": "h2",
      "text": "5. Võ đường Hồng Khanh trong ký ức của tôi"
    },
    {
      "type": "p",
      "text": "Võ đường Hồng Khanh do bác tôi lập năm 1983, ban đầu để truyền dạy cho con cháu và anh em trong xóm ở Chợ Cát, thôn Tấn Thạnh 1, xã Hoài Hảo, huyện Hoài Nhơn. Tôi theo tập từ những năm tiểu học cho đến hết phổ thông, rồi đi học xa và bận rộn công việc."
    },
    {
      "type": "p",
      "text": "Buổi tập thường bắt đầu chừng 5 giờ sáng, ngay khoảng sân trước nhà. Trước hết là xoay khớp, rồi đứng trung bình tấn cho vững chân. Sau đó đi các bài quyền căn bản, cuối cùng mới tập binh khí như côn, đao."
    },
    {
      "type": "p",
      "text": "Điều tôi nhớ nhất là cái se lạnh của buổi sớm ở quê, tiếng bước chân đều tăm tắp, lưng áo ướt đẫm mồ hôi, và mùi dầu thảo dược thoang thoảng lúc cả nhóm ngồi nghỉ, tự xoa bóp cho nhau."
    },
    {
      "type": "img",
      "src": "/dat-vo-binh-dinh/san-tap-vo-luc-sang-som.webp",
      "width": 1280,
      "height": 720,
      "alt": "Roi tre và đao dựng bên sân tập lúc sáng sớm"
    },
    {
      "type": "p",
      "text": "Nay võ đường không mở lớp đại trà, không đi thi đấu. Gia đình giữ nếp tập và truyền lại cho con cháu ở quê, thuộc phường Hoài Nhơn Tây, tỉnh Gia Lai ngày nay. Chúng tôi không có giải thưởng lớn để kể, chỉ giữ tinh thần rèn thân. Đọc thêm [Chuyện nhà võ](/ve-chung-toi)."
    },
    {
      "type": "h2",
      "text": "6. Bài thuốc xoa bóp của gia đình"
    },
    {
      "type": "p",
      "text": "Sau buổi tập, khi người đã ráo mồ hôi hoặc đã tắm rửa sạch, chúng tôi xoa dầu vào những vùng cơ khớp mỏi. Dầu làm từ thảo dược chọn lọc, ngâm ủ tự nhiên 30 – 45 ngày. Tỷ lệ phối các vị là phần gia đình giữ riêng."
    },
    {
      "type": "img",
      "src": "/dat-vo-binh-dinh/hu-ruou-ngam-thao-duoc-xoa-bop.webp",
      "width": 1280,
      "height": 1024,
      "alt": "Hũ rượu ngâm thảo dược theo lối thủ công"
    },
    {
      "type": "p",
      "text": "Dầu chỉ để xoa ngoài da trên vùng da lành. Dầu không thay cho khởi động, nghỉ ngơi, sơ cứu hay đi khám khi có chấn thương. Chỗ đang sưng, nóng, đỏ, bầm sau va chạm thì không xoa. Không dùng cho phụ nữ mang thai, trẻ dưới 30 tháng tuổi và người có tiền sử động kinh, co giật."
    },
    {
      "type": "p",
      "text": "Sản phẩm [Dầu Xoa Bóp Võ Thuật Cổ Truyền Bình Định](/san-pham/dau-vo) của AYOYA được phát triển từ bài thuốc gia đình ấy. Xem thêm [cách dùng dầu cho người tập thể thao](/bai-viet/dau-xoa-bop-vo-thuat-binh-dinh-cho-nguoi-tap-the-thao)."
    },
    {
      "type": "h2",
      "text": "Nguồn tham khảo"
    },
    {
      "type": "li",
      "text": "[Để võ cổ truyền Bình Định thăng hoa](https://nhandan.vn/de-vo-co-truyen-binh-dinh-thang-hoa-post937793.html), Báo Nhân Dân."
    },
    {
      "type": "li",
      "text": "[Võ cổ truyền, linh hồn của đất và người Bình Định](https://gialai.gov.vn/tin-tuc/tin-tu-so-ban-nganh/vo-co-truyen-linh-hon-cua-dat-va-nguoi-binh-dinh.html), Cổng thông tin tỉnh Gia Lai."
    },
    {
      "type": "li",
      "text": "[Làng võ bên sông Côn](https://www.vietnamplus.vn/bao-ton-phat-huy-gia-tri-vo-co-truyen-binh-dinh-lang-vo-ben-song-con-post752931.vnp), VietnamPlus, 2021."
    },
    {
      "type": "li",
      "text": "[Trình UNESCO đưa võ cổ truyền Bình Định thành di sản văn hóa thế giới](https://dantri.com.vn/doi-song/trinh-unesco-dua-vo-co-truyen-binh-dinh-thanh-di-san-van-hoa-the-gioi-20250329154226299.htm), Dân trí, 2025."
    },
    {
      "type": "li",
      "text": "[Hồ sơ của Việt Nam](https://ich.unesco.org/en/state/viet-nam-VN), UNESCO, xem tháng 11/2026 (tiếng Anh)."
    },
    {
      "type": "li",
      "text": "[Liên hoan quốc tế Võ cổ truyền Việt Nam lần thứ IX](https://baovanhoa.vn/the-thao/tinh-hoa-vo-viet-tiep-tuc-ngoi-sang-253564.html), Báo Văn hóa, 2026."
    }
  ],
  "notes": [
    "Người viết: Nguyễn Tuấn Kiệt, Ayoya Shop. Điện thoại/Zalo: 0933.458.485. Địa chỉ: 6A/3 Nguyễn Du, Phường Bình Hòa, TP.HCM.",
    "Phần lịch sử viết theo các nguồn đã dẫn; phần võ đường là ký ức của người viết."
  ]
},
{
  "slug": "lich-su-binh-dinh-qua-cac-thoi-ky",
  "topic": "lich-su",
  "title": "Lịch sử Bình Định qua các thời kỳ: từ văn hóa Sa Huỳnh đến đất Tây Sơn",
  "seoTitle": "Lịch sử Bình Định: Từ Sa Huỳnh, Champa đến Tây Sơn",
  "description": "Tìm hiểu lịch sử Bình Định qua các thời kỳ: văn hóa Sa Huỳnh, kinh đô Champa Vijaya, phủ Hoài Nhơn, phong trào Tây Sơn và tên gọi Bình Định.",
  "excerpt": "Các mốc chính: Sa Huỳnh, Champa, phủ Hoài Nhơn, Tây Sơn và tên gọi Bình Định.",
  "published": "2026-11-30",
  "lead": "Bình Định từng là vùng kinh đô của vương quốc Champa, là nơi khởi phát phong trào Tây Sơn, và được người đời gọi là miền \"đất võ, trời văn\".",
  "hero": {
    "src": "/dat-vo-binh-dinh/thap-banh-it-binh-dinh.webp",
    "width": 1280,
    "height": 960,
    "alt": "Cụm tháp Bánh Ít, di tích kiến trúc Champa tại Bình Định",
    "caption": "Cụm tháp Bánh Ít. Ảnh: [Ms Sarah Welch](https://commons.wikimedia.org/wiki/File:0040323_Thap_Banh_It_complex,_Nhon_Hoa,_Binh_Dinh_Vietnam_012.jpg), Wikimedia Commons, [CC0](https://creativecommons.org/publicdomain/zero/1.0/) (đã thu nhỏ)."
  },
  "blocks": [
    {
      "type": "p",
      "text": "Bài này tóm lại các mốc chính theo tư liệu đã công bố. Những giai đoạn lớn như Champa hay Tây Sơn sẽ có bài riêng."
    },
    {
      "type": "h2",
      "text": "1. Thời xa xưa: văn hóa Sa Huỳnh"
    },
    {
      "type": "p",
      "text": "Khảo cổ học cho thấy cách đây [trên 2.000 năm](https://www.vietnamplus.vn/lich-su-tinh-binh-dinh-mien-dat-vo-troi-van-giau-truyen-thong-post1023615.vnp), vùng đất Bình Định ngày nay đã có cư dân thuộc văn hóa Sa Huỳnh sinh sống."
    },
    {
      "type": "h2",
      "text": "2. Thời Champa và kinh đô Vijaya"
    },
    {
      "type": "p",
      "text": "Sau thời kỳ văn hóa Sa Huỳnh, vùng đất miền Trung tiếp tục trải qua những biến đổi về dân cư, văn hóa và tổ chức xã hội. Trong tiến trình ấy, nhà nước Champa hình thành, phát triển và giao lưu với nhiều nền văn hóa trong khu vực, trong đó có ảnh hưởng từ Ấn Độ và Trung Hoa."
    },
    {
      "type": "p",
      "text": "Vùng Bình Định gắn với giai đoạn Vijaya. [Thành Đồ Bàn](https://gialai.dcs.vn/gioi-thieu-tinh-binh-dinh/-/view-content/61303/lich-su-van-hoa-binh-dinh), kinh đô thời này, tồn tại gần 5 thế kỷ. Đến nay trên đất Bình Định vẫn còn nhiều cụm tháp Chăm, như Tháp Đôi, Bánh Ít, Cánh Tiên, Dương Long."
    },
    {
      "type": "img",
      "src": "/dat-vo-binh-dinh/thap-canh-tien-thanh-do-ban.webp",
      "width": 1280,
      "height": 1280,
      "alt": "Tháp Cánh Tiên, di tích Champa trong khu thành Đồ Bàn",
      "caption": "Tháp Cánh Tiên. Ảnh: [Ms Sarah Welch](https://commons.wikimedia.org/wiki/File:0040423_Thap_Canh_Tien_Cham_Hindu_temple,_Binh_Dinh_Vietnam_021.jpg), Wikimedia Commons, [CC0](https://creativecommons.org/publicdomain/zero/1.0/) (đã cắt và thu nhỏ)."
    },
    {
      "type": "img",
      "src": "/dat-vo-binh-dinh/thap-doi-quy-nhon.webp",
      "width": 1280,
      "height": 1280,
      "alt": "Tháp Đôi, di tích kiến trúc Champa ở Quy Nhơn",
      "caption": "Tháp Đôi ở Quy Nhơn. Ảnh: [Ms Sarah Welch](https://commons.wikimedia.org/wiki/File:0040323_Thap_Doi_Cham_Hindu_complex,_Quy_Nhon,_Binh_Dinh_Vietnam_036.jpg), Wikimedia Commons, [CC0](https://creativecommons.org/publicdomain/zero/1.0/) (đã cắt và thu nhỏ)."
    },
    {
      "type": "h2",
      "text": "3. Năm 1471: phủ Hoài Nhơn ra đời"
    },
    {
      "type": "p",
      "text": "Năm 1471, sau khi Đại Việt mở rộng lãnh thổ về phía Nam, vua Lê Thánh Tông cho lập [phủ Hoài Nhơn](https://www.vietnamplus.vn/lich-su-tinh-binh-dinh-mien-dat-vo-troi-van-giau-truyen-thong-post1023615.vnp) gồm ba huyện Bồng Sơn, Phù Ly và Tuy Viễn. Từ đây, vùng đất này được tổ chức trong hệ thống hành chính của Đại Việt, và quá trình người Việt đến khai khẩn, lập làng, mở rộng cư trú tiếp tục diễn ra."
    },
    {
      "type": "h2",
      "text": "4. Thời các chúa Nguyễn"
    },
    {
      "type": "li",
      "text": "Năm 1602, chúa Nguyễn Hoàng đổi phủ Hoài Nhơn thành phủ Quy Nhơn."
    },
    {
      "type": "li",
      "text": "Năm 1651, chúa Nguyễn Phúc Tần đổi phủ Quy Nhơn thành phủ Quy Ninh."
    },
    {
      "type": "li",
      "text": "Năm 1742, chúa Nguyễn Phúc Khoát [cho lấy lại tên phủ Quy Nhơn](https://baogialai.com.vn/420-nam-danh-xung-quy-nhon-post376864.html), tên này được dùng suốt thời Tây Sơn."
    },
    {
      "type": "p",
      "text": "Một số tài liệu ghi mốc lấy lại tên là năm 1702, nhưng khi ấy chúa Nguyễn Phúc Khoát chưa ra đời."
    },
    {
      "type": "h2",
      "text": "5. Đất khởi nghiệp của phong trào Tây Sơn"
    },
    {
      "type": "li",
      "text": "Năm 1771, anh em Tây Sơn dấy nghĩa ở vùng Tây Sơn."
    },
    {
      "type": "li",
      "text": "Năm 1773, nghĩa quân chiếm phủ thành Quy Nhơn."
    },
    {
      "type": "li",
      "text": "Tháng 3/1776, Nguyễn Nhạc cho sửa chữa, mở rộng thành Đồ Bàn và đổi tên là thành Hoàng Đế."
    },
    {
      "type": "li",
      "text": "Năm 1778, nơi đây trở thành [kinh đô của vương triều Thái Đức](https://baotanglichsu.vn/vi/Articles/3127/11176/thanh-hoang-dje-va-nhung-ton-nghi.html) do Nguyễn Nhạc đứng đầu."
    },
    {
      "type": "p",
      "text": "Từ phủ Quy Nhơn, phong trào lan ra cả nước, gắn với tên tuổi Nguyễn Huệ, vua Quang Trung, và chiến thắng đại phá quân Thanh mùa xuân Kỷ Dậu 1789."
    },
    {
      "type": "img",
      "src": "/dat-vo-binh-dinh/bao-tang-quang-trung-tay-son.webp",
      "width": 1280,
      "height": 960,
      "alt": "Bảo tàng Quang Trung tại vùng đất Tây Sơn, Bình Định cũ",
      "caption": "Bảo tàng Quang Trung. Ảnh: [Liftold](https://commons.wikimedia.org/wiki/File:B%E1%BA%A3o_T%C3%A0ng_Quang_Trung.JPG), Wikimedia Commons, [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) (đã thu nhỏ)."
    },
    {
      "type": "h2",
      "text": "6. Tên \"Bình Định\" có từ bao giờ?"
    },
    {
      "type": "li",
      "text": "Năm 1799, sau khi chiếm thành Hoàng Đế, Nguyễn Ánh [đổi tên thành thành Bình Định](https://baotanglichsu.vn/vi/Articles/3127/11176/thanh-hoang-dje-va-nhung-ton-nghi.html)."
    },
    {
      "type": "li",
      "text": "Năm 1802, triều Nguyễn đặt dinh Bình Định; đến năm 1808 đổi thành trấn Bình Định."
    },
    {
      "type": "li",
      "text": "Năm 1832, dưới triều vua Minh Mạng, Bình Định trở thành một tỉnh."
    },
    {
      "type": "p",
      "text": "Như vậy, tên Bình Định đã có từ trước khi thành tên tỉnh. Thời Nguyễn, Bình Định được mở trường thi hương và cả trường thi võ để tuyển người tài. Trong thế kỷ 19, đô thị Quy Nhơn hình thành và trở thành trung tâm kinh tế của tỉnh."
    },
    {
      "type": "h2",
      "text": "7. Thời Pháp thuộc và những biến đổi hành chính"
    },
    {
      "type": "p",
      "text": "Trong thời Pháp thuộc, Bình Định trải qua nhiều thay đổi về địa giới và tổ chức hành chính, có thời điểm được gộp với vùng lân cận rồi lại tách ra. Sau năm 1945, Bình Định tiếp tục trải qua những biến động lịch sử cùng tiến trình chung của đất nước."
    },
    {
      "type": "h2",
      "text": "8. Từ Nghĩa Bình đến Gia Lai hôm nay"
    },
    {
      "type": "li",
      "text": "Cuối năm 1975, Bình Định hợp nhất với Quảng Ngãi thành tỉnh Nghĩa Bình."
    },
    {
      "type": "li",
      "text": "Ngày 30/6/1989, tỉnh Bình Định được tái lập."
    },
    {
      "type": "li",
      "text": "Từ ngày 1/7/2025, toàn bộ tỉnh Bình Định và tỉnh Gia Lai [được sắp xếp thành tỉnh Gia Lai mới](https://luatvietnam.vn/hanh-chinh/nghi-quyet-202-2025-qh15-cua-quoc-hoi-ve-viec-sap-xep-don-vi-hanh-chinh-cap-tinh-402728-d1.html)."
    },
    {
      "type": "p",
      "text": "Trong dòng chảy ấy, câu chuyện của gia đình tôi cũng gắn với đất võ Bình Định. Năm 1983, bác tôi lập võ đường Hồng Khanh tại huyện Hoài Nhơn, khi vùng đất này còn thuộc tỉnh Nghĩa Bình. Chuyện võ đường và những ký ức gia đình được kể riêng trong bài [võ cổ truyền Bình Định](/dat-vo-binh-dinh/vo-co-truyen-binh-dinh)."
    },
    {
      "type": "h2",
      "text": "Tóm tắt các mốc"
    },
    {
      "type": "table",
      "rows": [
        [
          "Thời gian",
          "Sự kiện"
        ],
        [
          "Trên 2.000 năm trước",
          "Cư dân văn hóa Sa Huỳnh"
        ],
        [
          "Thời Champa",
          "Kinh đô Vijaya, thành Đồ Bàn"
        ],
        [
          "1471",
          "Lập phủ Hoài Nhơn"
        ],
        [
          "1602",
          "Đổi thành phủ Quy Nhơn"
        ],
        [
          "1742",
          "Lấy lại tên phủ Quy Nhơn"
        ],
        [
          "1771",
          "Khởi nghĩa Tây Sơn"
        ],
        [
          "1778",
          "Thành Hoàng Đế là kinh đô triều Thái Đức"
        ],
        [
          "1799",
          "Có tên thành Bình Định"
        ],
        [
          "1832",
          "Lập tỉnh Bình Định"
        ],
        [
          "1975 – 1989",
          "Thuộc tỉnh Nghĩa Bình"
        ],
        [
          "2025",
          "Sắp xếp thành tỉnh Gia Lai mới"
        ]
      ]
    },
    {
      "type": "h2",
      "text": "Nguồn tham khảo"
    },
    {
      "type": "li",
      "text": "[Lịch sử tỉnh Bình Định, miền \"Đất võ, Trời văn\" giàu truyền thống](https://www.vietnamplus.vn/lich-su-tinh-binh-dinh-mien-dat-vo-troi-van-giau-truyen-thong-post1023615.vnp), VietnamPlus."
    },
    {
      "type": "li",
      "text": "[Thành Hoàng Đế và những tồn nghi](https://baotanglichsu.vn/vi/Articles/3127/11176/thanh-hoang-dje-va-nhung-ton-nghi.html), Bảo tàng Lịch sử Quốc gia."
    },
    {
      "type": "li",
      "text": "[420 năm danh xưng Quy Nhơn](https://baogialai.com.vn/420-nam-danh-xung-quy-nhon-post376864.html), Báo Gia Lai."
    },
    {
      "type": "li",
      "text": "[Lịch sử văn hóa Bình Định](https://gialai.dcs.vn/gioi-thieu-tinh-binh-dinh/-/view-content/61303/lich-su-van-hoa-binh-dinh), Trang thông tin điện tử Đảng bộ tỉnh."
    },
    {
      "type": "li",
      "text": "[Nghị quyết 202/2025/QH15 về sắp xếp đơn vị hành chính cấp tỉnh](https://luatvietnam.vn/hanh-chinh/nghi-quyet-202-2025-qh15-cua-quoc-hoi-ve-viec-sap-xep-don-vi-hanh-chinh-cap-tinh-402728-d1.html), LuatVietnam."
    }
  ],
  "notes": [
    "Người viết: Nguyễn Tuấn Kiệt, Ayoya Shop. Điện thoại/Zalo: 0933.458.485. Địa chỉ: 6A/3 Nguyễn Du, Phường Bình Hòa, TP.HCM.",
    "Phần lịch sử viết theo các nguồn đã dẫn, một số mốc năm giữa các tài liệu có thể chênh nhau; phần võ đường là câu chuyện của người viết."
  ]
},
{
  "slug": "di-san-van-hoa-binh-dinh",
  "topic": "di-san-van-hoa",
  "title": "Di sản văn hóa Bình Định: Tiếng bài chòi, câu hát bội và hào khí ngày hội",
  "seoTitle": "Di sản văn hóa Bình Định: Bài chòi, hát bội và lễ hội",
  "description": "Khám phá di sản văn hóa Bình Định qua bài chòi, hát bội, lễ hội Đống Đa, tháp Chăm và những nét sinh hoạt dân gian ngày Tết.",
  "excerpt": "Tiếng bài chòi, câu hát bội, ngày hội Đống Đa, tháp Chăm và trò Cổ Nhơn ngày Tết.",
  "published": "2026-11-30",
  "lead": "Nhắc đến Bình Định, nhiều người nghĩ ngay đến những đường quyền, những võ đường lâu đời và hào khí Tây Sơn. Nhưng đất này còn có tiếng trống hát bội trong đêm diễn, câu hô bài chòi rộn ràng sân đình ngày Tết, lễ hội đầu xuân và những ngọn tháp Chăm đứng qua nhiều thế kỷ.",
  "hero": {
    "src": "/dat-vo-binh-dinh/bai-choi-hoi-an.webp",
    "width": 1280,
    "height": 960,
    "alt": "Anh hiệu và người chơi trong hội bài chòi ở Hội An",
    "caption": "Hội bài chòi ở Hội An, di sản chung của Trung Bộ. Ảnh: [Lê Tấn Lộc](https://commons.wikimedia.org/wiki/File:B%C3%A0i_ch%C3%B2i_H%E1%BB%99i_An_3.JPG), Wikimedia Commons, [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) (đã thu nhỏ)."
  },
  "blocks": [
    {
      "type": "p",
      "text": "Văn hóa của một vùng đất không chỉ nằm trong sách sử hay những tấm bằng công nhận. Nó còn ở cách người dân vui Tết, ở lời ca truyền từ đời này sang đời khác, ở lễ hội chung và ở những ký ức tưởng rất nhỏ của mỗi gia đình."
    },
    {
      "type": "h2",
      "text": "1. Bài chòi: tiếng hô dân gian vang ra thế giới"
    },
    {
      "type": "p",
      "text": "Ngày Tết ở miền Trung, bạn có thể gặp những chiếc chòi nhỏ dựng quanh sân, tiếng trống thúc, tiếng người xem trò chuyện và giọng anh hiệu, chị hiệu cất lên những câu hô đầy ngẫu hứng. Đó là hội bài chòi."
    },
    {
      "type": "p",
      "text": "Bài chòi kết hợp âm nhạc, thơ ca, diễn xướng và trò chơi. Người tham gia ngồi trong chòi tre, nghe anh hiệu hoặc chị hiệu rút thẻ bài rồi hô những câu thai tương ứng. Sức hấp dẫn nằm ở giọng hô, cách ứng tác linh hoạt, những câu thơ dí dỏm và sự đối đáp tự nhiên giữa người diễn với người xem."
    },
    {
      "type": "p",
      "text": "Ngày 7/12/2017, [Nghệ thuật Bài chòi Trung Bộ Việt Nam](https://ich.unesco.org/en/RL/the-art-of-bai-choi-in-central-viet-nam-01222) được UNESCO ghi danh vào Danh sách Di sản văn hóa phi vật thể đại diện của nhân loại. Đây là di sản chung của nhiều tỉnh miền Trung, trong đó Bình Định là nơi có truyền thống thực hành và gìn giữ bài chòi."
    },
    {
      "type": "p",
      "text": "Một di sản chỉ thật sự sống khi còn người muốn nghe, muốn hát và muốn truyền lại cho con cháu."
    },
    {
      "type": "h2",
      "text": "2. Hát bội Bình Định: sân khấu của những vai diễn hào hùng"
    },
    {
      "type": "p",
      "text": "Nếu bài chòi gần với không khí hội hè, hát bội đưa người xem vào một sân khấu giàu tính ước lệ, nơi từng động tác, ánh mắt, bộ râu, màu mặt và nhịp trống đều có ý nghĩa riêng. Hát bội, còn gọi là tuồng, kết hợp diễn xuất, ca hát, múa và âm nhạc."
    },
    {
      "type": "p",
      "text": "Một ánh mắt, một cái vuốt râu hay một nhịp chân cũng diễn tả được sự uy nghiêm, giận dữ hay đau đớn. Chính ngôn ngữ tượng trưng ấy làm nên nét riêng của hát bội."
    },
    {
      "type": "p",
      "text": "Truyền thống hát bội ở đây gắn với tên tuổi danh nhân Đào Tấn, người quê Tuy Phước, một tác gia và nhà hoạt động sân khấu có đóng góp đặc biệt cho nghệ thuật tuồng Việt Nam."
    },
    {
      "type": "p",
      "text": "Năm 2014, [Hát bội Bình Định được đưa vào Danh mục di sản văn hóa phi vật thể quốc gia](https://tuoitre.vn/hat-boi-binh-dinh-la-di-san-van-hoa-phi-vat-the-quoc-gia-968010.htm). Ngày nay, nghệ nhân và những người yêu tuồng vẫn gìn giữ, truyền dạy; những đêm diễn trong dịp lễ hội vẫn là lúc khán giả gặp lại câu hát cổ."
    },
    {
      "type": "img",
      "src": "/dat-vo-binh-dinh/hat-boi-phuoc-an-dem-dien.webp",
      "width": 900,
      "height": 658,
      "alt": "Sân khấu hát bội của đoàn tuồng Phước An trong một đêm diễn, khán giả ngồi xem",
      "caption": "Một đêm diễn của Đoàn nghệ thuật tuồng Phước An, Tuy Phước."
    },
    {
      "type": "h2",
      "text": "3. Lễ hội Đống Đa Tây Sơn: hào khí mùa xuân"
    },
    {
      "type": "p",
      "text": "Đầu năm, Tây Sơn thành điểm hẹn của người dân và du khách khi [Lễ hội Đống Đa](https://baogialai.com.vn/diem-tin-trua-hon-10000-luot-nguoi-tray-hoi-dong-da-mung-5-tet-post580559.html) diễn ra tại khu vực Bảo tàng Quang Trung, với ngày chính là mùng 5 tháng Giêng."
    },
    {
      "type": "p",
      "text": "Lễ hội tưởng nhớ chiến thắng Ngọc Hồi – Đống Đa mùa xuân Kỷ Dậu 1789 dưới sự chỉ huy của vua Quang Trung. Chương trình có thể khác nhau từng năm, nhưng thường có phần nghi lễ trang trọng và phần hội sôi nổi, với tiếng trống trận Tây Sơn và những màn biểu diễn võ cổ truyền."
    },
    {
      "type": "p",
      "text": "Với người dân vùng đất này, đó còn là dịp các thế hệ cùng trở về, nhắc lại chuyện quê và dạy con cháu lòng biết ơn tiền nhân."
    },
    {
      "type": "img",
      "src": "/dat-vo-binh-dinh/tuong-dai-quang-trung-tay-son.webp",
      "width": 1280,
      "height": 1280,
      "alt": "Tượng đài Quang Trung ở Tây Sơn",
      "caption": "Tượng đài Quang Trung trước Bảo tàng Quang Trung. Ảnh: [Bùi Thụy Đào Nguyên](https://commons.wikimedia.org/wiki/File:T%C6%B0%E1%BB%A3ng_%C4%91%C3%A0i_Quang_Trung.jpg), Wikimedia Commons, [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) (đã cắt và thu nhỏ)."
    },
    {
      "type": "h2",
      "text": "4. Tháp Chăm: di sản bằng gạch của một nền văn minh"
    },
    {
      "type": "p",
      "text": "Bên cạnh những di sản sống trong tiếng hát, trò chơi và lễ hội, vùng đất Bình Định còn giữ một hệ thống kiến trúc Champa có giá trị. Đây là di sản vật thể."
    },
    {
      "type": "li",
      "text": "Tháp Bánh Ít vươn lên trên một ngọn đồi thoáng rộng."
    },
    {
      "type": "li",
      "text": "Tháp Đôi là hai ngọn tháp đứng cạnh nhau giữa lòng Quy Nhơn."
    },
    {
      "type": "li",
      "text": "Tháp Cánh Tiên có dáng thanh thoát."
    },
    {
      "type": "li",
      "text": "Tháp Dương Long gây chú ý bởi quy mô và những chi tiết trang trí bằng đá."
    },
    {
      "type": "p",
      "text": "Tháp Dương Long được xếp hạng [di tích quốc gia đặc biệt](https://dsvh.gov.vn/di-tich-kien-truc-nghe-thuat-thap-duong-long-1289); Tháp Đôi, Bánh Ít và Cánh Tiên là di tích cấp quốc gia. Chuyện kinh đô Vijaya được kể trong bài [lịch sử Bình Định qua các thời kỳ](/dat-vo-binh-dinh/lich-su-binh-dinh-qua-cac-thoi-ky)."
    },
    {
      "type": "img",
      "src": "/dat-vo-binh-dinh/thap-banh-it-binh-dinh.webp",
      "width": 1280,
      "height": 960,
      "alt": "Tháp Bánh Ít, kiến trúc Champa ở Bình Định",
      "caption": "Cụm tháp Bánh Ít. Ảnh: [Ms Sarah Welch](https://commons.wikimedia.org/wiki/File:0040323_Thap_Banh_It_complex,_Nhon_Hoa,_Binh_Dinh_Vietnam_012.jpg), Wikimedia Commons, [CC0](https://creativecommons.org/publicdomain/zero/1.0/) (đã thu nhỏ)."
    },
    {
      "type": "h2",
      "text": "5. Cổ Nhơn ngày Tết: thú chơi chữ trong ký ức quê nhà"
    },
    {
      "type": "p",
      "text": "Ngoài những di sản đã được ghi danh và công trình được xếp hạng, văn hóa địa phương còn đến từ những trò chơi và ký ức đời thường."
    },
    {
      "type": "p",
      "text": "Ở quê tôi, Tết còn có trò Cổ Nhơn. Một câu thai được đưa ra, thường là vài câu thơ hay ca dao, rồi người lớn người nhỏ bàn nhau giải ý ẩn trong chữ."
    },
    {
      "type": "p",
      "text": "Điều tôi nhớ là sự rộn ràng quanh câu thai: người một câu, người một ý, ai cũng có cách luận của mình."
    },
    {
      "type": "p",
      "text": "Tết 2026 vừa rồi, ở Hoài Nhơn quê tôi có câu thai:"
    },
    {
      "type": "quote",
      "text": "Đào Duy Từ trí hơn người,\nMưu sâu bày lược rạng ngời sử xanh.\nLũy Thầy Nhật Lệ xây thành,\nMột lòng vì nước công danh muôn đời."
    },
    {
      "type": "p",
      "text": "Câu thai nhắc đến Đào Duy Từ (1572 – 1634), người [gắn bó sâu với đất Hoài Nhơn](https://baogialai.com.vn/dao-duy-tu-dat-lanh-hoai-nhon-post335731.html). Ông sinh ở Thanh Hóa, vào đất Tùng Châu chăn trâu cho một nhà phú hộ, rồi được quan Khám lý Trần Đức Hòa tiến cử lên chúa Nguyễn Phúc Nguyên. Ông giúp chúa Nguyễn đắp lũy Trường Dục và lũy Thầy ở Quảng Bình. Đền thờ ông ở Hoài Nhơn được xếp hạng di tích quốc gia năm 1994."
    },
    {
      "type": "p",
      "text": "Cổ Nhơn là trò chơi dân gian gắn với ngày Tết ở một số nơi thuộc vùng Hoài Nhơn và An Nhơn xưa; nguồn gốc của nó chưa có kết luận thống nhất. Tôi nhắc đến ở đây không phải như một di sản đã được công nhận, mà vì nó giữ một nét sinh hoạt rất riêng của người quê tôi."
    },
    {
      "type": "h2",
      "text": "6. Võ cổ truyền: di sản làm nên bản sắc đất võ"
    },
    {
      "type": "p",
      "text": "Nói văn hóa Bình Định mà không nói đến võ thì thiếu. Đằng sau những bài quyền, thế đánh và binh khí là quá trình chọn lọc, truyền dạy qua nhiều thế hệ võ nhân, võ đường và cộng đồng."
    },
    {
      "type": "p",
      "text": "Năm 2012, [Võ cổ truyền Bình Định được đưa vào Danh mục di sản văn hóa phi vật thể quốc gia](https://dantri.com.vn/doi-song/trinh-unesco-dua-vo-co-truyen-binh-dinh-thanh-di-san-van-hoa-the-gioi-20250329154226299.htm). Mời bạn đọc bài [võ cổ truyền Bình Định: từ làng võ bên sông Côn đến sân tập trước nhà](/dat-vo-binh-dinh/vo-co-truyen-binh-dinh)."
    },
    {
      "type": "img",
      "src": "/dat-vo-binh-dinh/bieu-dien-vo-co-truyen-bao-tang-quang-trung.webp",
      "width": 1280,
      "height": 960,
      "alt": "Biểu diễn võ cổ truyền tại Bảo tàng Quang Trung",
      "caption": "Biểu diễn võ cổ truyền tại Bảo tàng Quang Trung. Ảnh: [Bùi Thụy Đào Nguyên](https://commons.wikimedia.org/wiki/File:Bi%E1%BB%83u_di%E1%BB%85n_v%C3%B5_thu%E1%BA%ADt.jpg), Wikimedia Commons, [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) (đã thu nhỏ)."
    },
    {
      "type": "h2",
      "text": "Di sản không chỉ nằm trong quá khứ"
    },
    {
      "type": "p",
      "text": "Bài chòi vẫn cần người cất tiếng hô. Hát bội vẫn cần nghệ nhân truyền nghề và khán giả. Lễ hội Đống Đa cần được tổ chức với sự trân trọng lịch sử. Tháp Chăm cần được gìn giữ và nghiên cứu. Những trò như Cổ Nhơn cũng cần được kể lại đúng với ký ức."
    },
    {
      "type": "p",
      "text": "Muốn hiểu một vùng đất, không thể chỉ nhìn vào chiến công và danh nhân. Còn phải nghe người dân hát, xem họ vui hội ngày xuân và tìm hiểu những điều bình dị đã giữ qua bao đời."
    },
    {
      "type": "h2",
      "text": "Nguồn tham khảo"
    },
    {
      "type": "li",
      "text": "[The art of Bài Chòi in Central Viet Nam](https://ich.unesco.org/en/RL/the-art-of-bai-choi-in-central-viet-nam-01222), UNESCO (tiếng Anh)."
    },
    {
      "type": "li",
      "text": "[Nghệ thuật Bài chòi Trung Bộ trở thành di sản của nhân loại](https://bvhttdl.gov.vn/nghe-thuat-bai-choi-trung-bo-viet-nam-tro-thanh-di-san-van-hoa-phi-vat-the-dai-dien-cua-nhan-loai-619704.htm), Bộ Văn hóa, Thể thao và Du lịch."
    },
    {
      "type": "li",
      "text": "[Hát bội Bình Định là di sản văn hóa phi vật thể quốc gia](https://tuoitre.vn/hat-boi-binh-dinh-la-di-san-van-hoa-phi-vat-the-quoc-gia-968010.htm), Tuổi Trẻ."
    },
    {
      "type": "li",
      "text": "[Trẩy hội Đống Đa mùng 5 Tết](https://baogialai.com.vn/diem-tin-trua-hon-10000-luot-nguoi-tray-hoi-dong-da-mung-5-tet-post580559.html), Báo Gia Lai."
    },
    {
      "type": "li",
      "text": "[Di tích kiến trúc nghệ thuật tháp Dương Long](https://dsvh.gov.vn/di-tich-kien-truc-nghe-thuat-thap-duong-long-1289), Cục Di sản văn hóa."
    },
    {
      "type": "li",
      "text": "[Trình UNESCO đưa võ cổ truyền Bình Định thành di sản văn hóa thế giới](https://dantri.com.vn/doi-song/trinh-unesco-dua-vo-co-truyen-binh-dinh-thanh-di-san-van-hoa-the-gioi-20250329154226299.htm), Dân trí."
    },
    {
      "type": "li",
      "text": "[Đào Duy Từ và đất lành Hoài Nhơn](https://baogialai.com.vn/dao-duy-tu-dat-lanh-hoai-nhon-post335731.html), Báo Gia Lai."
    }
  ],
  "notes": [
    "Người viết: Nguyễn Tuấn Kiệt, Ayoya Shop. Điện thoại/Zalo: 0933.458.485. Địa chỉ: 6A/3 Nguyễn Du, Phường Bình Hòa, TP.HCM.",
    "Phần di sản viết theo các nguồn đã dẫn; phần Cổ Nhơn là ký ức của người viết. \"Bình Định\" và tên huyện được dùng theo cách gọi trước khi sắp xếp thành tỉnh Gia Lai mới ngày 1/7/2025."
  ]
},
{
  "slug": "danh-thang-dac-san-binh-dinh",
  "topic": "danh-thang-am-thuc",
  "title": "Danh thắng và món ngon Bình Định: Từ Eo Gió đến bánh ít lá gai",
  "seoTitle": "Danh thắng và đặc sản Bình Định: Cảnh đẹp, món ngon quê nhà",
  "description": "Khám phá Eo Gió, Kỳ Co, Ghềnh Ráng, đầm Thị Nại, Hầm Hô và thưởng thức 3 món ngon Bình Định đậm hương vị quê nhà.",
  "excerpt": "Từ Eo Gió, Ghềnh Ráng, Hầm Hô đến ba món quê tôi nhớ nhất.",
  "published": "2026-11-30",
  "lead": "Bình Định có biển xanh, có những dãy núi đá vươn ra đại dương, có đầm nước mênh mang và những dòng suối len qua ghềnh đá giữa núi rừng. Vẻ đẹp ấy còn nằm trong những món ăn dân dã, thứ hương vị mà người đi xa bao năm vẫn nhớ.",
  "hero": {
    "src": "/dat-vo-binh-dinh/eo-gio-nhon-ly.webp",
    "width": 1280,
    "height": 686,
    "alt": "Eo Gió, Nhơn Lý: lối mòn giữa vách đá nhìn ra biển",
    "caption": "Eo Gió, Nhơn Lý. Ảnh: [Hưng Hồ Bá](https://commons.wikimedia.org/wiki/File:Eo_Gi%C3%B3_-_Nh%C6%A1n_L%C3%BD.jpg), Wikimedia Commons, [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) (đã thu nhỏ)."
  },
  "blocks": [
    {
      "type": "p",
      "text": "Bài này đi từ biển Quy Nhơn, qua đầm nước mặn, lên miền suối đá Tây Sơn, rồi trở về với ba món quê tôi nhớ nhất."
    },
    {
      "type": "h2",
      "text": "1. Eo Gió và Kỳ Co: biển trời vùng Nhơn Lý"
    },
    {
      "type": "p",
      "text": "[Eo Gió](https://baogialai.com.vn/kham-pha-ve-dep-hoang-so-cua-eo-gio-giua-menh-mong-bien-troi-post247471.html) nằm ở Nhơn Lý, trên bán đảo Phương Mai, là một eo biển được núi đá nhô sát biển ôm thành vòng cung. Đi trên những lối men sườn núi, bạn nghe gió thổi, sóng vỗ dưới chân vách đá và nhìn thấy mặt nước trải đến chân trời."
    },
    {
      "type": "p",
      "text": "Buổi sáng, nắng làm mặt biển trong và tươi. Về chiều, vách núi và mặt nước phủ một màu vàng ấm, nên Eo Gió nổi tiếng với cảnh hoàng hôn."
    },
    {
      "type": "p",
      "text": "Cách đó không xa là bãi Kỳ Co, cát sáng màu, nước xanh trong, núi ôm lấy bãi tắm. Khoảng tháng 3 đến tháng 9 thường là mùa thuận lợi, nhưng bạn vẫn nên xem dự báo thời tiết và tình hình biển trước khi đi, nhất là khi đi cano hay xuống nước."
    },
    {
      "type": "img",
      "src": "/dat-vo-binh-dinh/bai-ky-co-nhon-ly.webp",
      "width": 1280,
      "height": 788,
      "alt": "Nước biển xanh ở bãi Kỳ Co, Nhơn Lý",
      "caption": "Bãi Kỳ Co, Nhơn Lý. Ảnh: [Lê Hồ Bắc](https://commons.wikimedia.org/wiki/File:Ky-Co-Beach,-Quy-Nhon,-Vietnam-1300px.jpg), Wikimedia Commons, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) (đã thu nhỏ)."
    },
    {
      "type": "h2",
      "text": "2. Ghềnh Ráng – Tiên Sa: nơi biển gặp thi ca"
    },
    {
      "type": "p",
      "text": "[Ghềnh Ráng](https://baogialai.com.vn/ve-dat-vo-binh-dinh-tham-noi-an-nghi-cua-nha-tho-han-mac-tu-post245023.html) cách trung tâm Quy Nhơn cũ chừng 3 km, là quần thể bãi đá và triền đồi nhìn ra biển, được xếp hạng cấp quốc gia năm 1991. Bãi đá Trứng, còn gọi là bãi tắm Hoàng Hậu, với những viên đá tròn nhẵn nằm chen nhau, là nét rất riêng ở đây."
    },
    {
      "type": "p",
      "text": "Ghềnh Ráng còn gắn với nhà thơ Hàn Mặc Tử. Ông sinh năm 1912 ở Quảng Bình, gắn bó với Quy Nhơn và mất tại trại phong Quy Hòa năm 1940. Phần mộ ông về sau được chuyển lên đồi Thi Nhân ở Ghềnh Ráng, nơi người yêu thơ vẫn tìm đến."
    },
    {
      "type": "img",
      "src": "/dat-vo-binh-dinh/mo-han-mac-tu-ghenh-rang.webp",
      "width": 1280,
      "height": 960,
      "alt": "Mộ nhà thơ Hàn Mặc Tử trên đồi ở Ghềnh Ráng",
      "caption": "Mộ nhà thơ Hàn Mặc Tử ở Ghềnh Ráng. Ảnh: [Liftold](https://commons.wikimedia.org/wiki/File:M%E1%BB%99_h%C3%A0n_m%E1%BA%A1c_T%E1%BB%AD.JPG), Wikimedia Commons, [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) (đã thu nhỏ)."
    },
    {
      "type": "h2",
      "text": "3. Đầm Thị Nại: mênh mang giữa đầm và biển"
    },
    {
      "type": "p",
      "text": "Đầm Thị Nại là một đầm nước mặn lớn ở phía đông bắc Quy Nhơn cũ, có cầu Thị Nại bắc qua, nối đất liền với bán đảo Phương Mai. Vùng cửa biển này cũng từng giữ vai trò trong giao thương, quân sự và đời sống cư dân ven biển."
    },
    {
      "type": "p",
      "text": "Đến Thị Nại, điều đáng nhớ đôi khi chỉ là đứng ngắm một vùng nước rộng và nhịp sống của người làm nghề biển. Chuyện xưa của vùng đất được kể trong bài [lịch sử Bình Định qua các thời kỳ](/dat-vo-binh-dinh/lich-su-binh-dinh-qua-cac-thoi-ky)."
    },
    {
      "type": "img",
      "src": "/dat-vo-binh-dinh/dam-thi-nai.webp",
      "width": 1280,
      "height": 850,
      "alt": "Mặt nước rộng của đầm Thị Nại",
      "caption": "Đầm Thị Nại. Ảnh: [Lê Thy](https://commons.wikimedia.org/wiki/File:DamThiNai.jpg), Wikimedia Commons, [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/) (đã thu nhỏ)."
    },
    {
      "type": "h2",
      "text": "4. Hầm Hô: suối đá giữa núi rừng Tây Sơn"
    },
    {
      "type": "p",
      "text": "Rời biển Quy Nhơn đi về phía tây bắc, cảnh đổi thành núi đồi và cây xanh. Ở Tây Sơn có [thắng cảnh Hầm Hô](https://baogialai.com.vn/ham-ho-mon-qua-thien-nhien-ban-tang-co-1-0-2-cho-vung-dat-vo-tay-son-binh-dinh-post355599.html), một khúc sông suối nhiều ghềnh đá lớn nhỏ, nước len qua đá thành từng đoạn thác, có chỗ trong vắt, có chỗ sâu và lặng."
    },
    {
      "type": "p",
      "text": "Người địa phương còn gọi nơi này là thác Cá Bay, gắn với những đàn cá ngược dòng vượt thác và những chuyện kể quanh vùng. Nếu Eo Gió là vẻ phóng khoáng của biển thì Hầm Hô là một Bình Định xanh mát, tĩnh lặng."
    },
    {
      "type": "img",
      "src": "/dat-vo-binh-dinh/ham-ho-tay-son.webp",
      "width": 1280,
      "height": 960,
      "alt": "Suối đá ở thắng cảnh Hầm Hô",
      "caption": "Thắng cảnh Hầm Hô, Tây Sơn. Ảnh: [Uranus2808](https://commons.wikimedia.org/wiki/File:HamHo.jpg), Wikimedia Commons, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) (đã thu nhỏ)."
    },
    {
      "type": "h2",
      "text": "5. Ba món ngon Bình Định tôi nhớ nhất"
    },
    {
      "type": "p",
      "text": "Đất này nhiều món ngon, như nem Chợ Huyện, bún Song Thằn, bánh xèo tôm nhảy hay hải sản. Nhưng nếu hỏi tôi nhớ nhất món gì, thì vẫn là ba món bình dị dưới đây."
    },
    {
      "type": "h3",
      "text": "Bánh ít lá gai"
    },
    {
      "type": "p",
      "text": "Ca dao có câu: [\"Muốn ăn bánh ít lá gai, lấy chồng Bình Định sợ dài đường đi\"](https://vnexpress.net/thuong-tham-banh-it-la-gai-2952924.html)."
    },
    {
      "type": "p",
      "text": "Bánh thường gói lá chuối thành hình chóp nhỏ. Lá gai được sơ chế kỹ, nấu nhừ, giã nhuyễn rồi trộn với bột nếp và đường mật làm vỏ; nhân là đậu xanh, có khi thêm dừa. Bóc lớp lá ra, phần bánh đen bóng, dẻo thơm mùi lá gai. Bánh thường có mặt trong lễ Tết, cưới hỏi, giỗ chạp và là quà quê người ta mang theo."
    },
    {
      "type": "img",
      "src": "/dat-vo-binh-dinh/banh-it-la-gai.webp",
      "width": 1280,
      "height": 720,
      "alt": "Bánh ít lá gai gói lá, có chiếc bóc vỏ và cắt đôi"
    },
    {
      "type": "h3",
      "text": "Bún chả cá Quy Nhơn"
    },
    {
      "type": "p",
      "text": "Món quen của buổi sáng thành phố biển. Cái ngon trước hết ở chả: cá biển tươi lọc thịt, quết cùng gia vị rồi hấp hoặc chiên. [Nước dùng](https://baogialai.com.vn/5-dac-san-doc-dao-phai-thu-mot-lan-khi-ghe-tham-binh-dinh-post233015.html) ninh từ xương và đầu cá, vớt bọt kỹ cho trong và ngọt. Chan nước nóng lên bún, thêm chả, hành, rau và chút tương ớt kiểu địa phương là đủ."
    },
    {
      "type": "img",
      "src": "/dat-vo-binh-dinh/to-bun-cha-ca.webp",
      "width": 1280,
      "height": 960,
      "alt": "Tô bún chả cá nóng",
      "caption": "Một tô bún chả cá. Ảnh: [Everyday English](https://commons.wikimedia.org/wiki/File:Bun_cha_ca.jpg), Wikimedia Commons, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) (đã thu nhỏ)."
    },
    {
      "type": "h3",
      "text": "Bánh hỏi lòng heo"
    },
    {
      "type": "p",
      "text": "Bánh hỏi làm từ gạo, ép thành những sợi nhỏ mảnh đan khít thành từng miếng, thường phết dầu hẹ cho thơm và đỡ khô. [Ăn sáng](https://vietnamnet.vn/nhung-mon-ngon-dat-vo-binh-dinh-thu-la-ghien-208670.html) là bánh hỏi với đĩa lòng heo luộc, thêm rau sống, nước mắm tỏi ớt và một chén cháo nóng."
    },
    {
      "type": "img",
      "src": "/dat-vo-binh-dinh/dia-banh-hoi.webp",
      "width": 1280,
      "height": 960,
      "alt": "Đĩa bánh hỏi rắc hành lá",
      "caption": "Đĩa bánh hỏi. Ảnh: [Ngô Trung](https://commons.wikimedia.org/wiki/File:Banh-hoi-1500px.jpg), Wikimedia Commons, [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) (đã thu nhỏ)."
    },
    {
      "type": "h2",
      "text": "Một vùng đất, nhiều điều để nhớ"
    },
    {
      "type": "p",
      "text": "Eo Gió với vách đá nhìn ra đại dương, Kỳ Co nước xanh, Ghềnh Ráng nơi biển gặp thơ, đầm Thị Nại rộng lớn, Hầm Hô giữa núi rừng. Và chiếc bánh ít nhỏ, tô bún chả cá nóng, đĩa bánh hỏi lòng heo buổi sáng."
    },
    {
      "type": "p",
      "text": "Với tôi, Bình Định không chỉ là nơi có cảnh đẹp để người ta đến thăm. Đó là quê nhà, có những hương vị đi xa rồi mới thấy nhớ. Nếu ghé vùng đất này, bạn đừng chỉ đến những điểm chụp ảnh: hãy ngồi ăn một tô bún chả cá buổi sáng, thử chiếc bánh ít lá gai, qua cầu Thị Nại lúc chiều muộn và ngắm biển từ Eo Gió."
    },
    {
      "type": "h2",
      "text": "Nguồn tham khảo"
    },
    {
      "type": "li",
      "text": "[Eo Gió giữa mênh mông biển trời](https://baogialai.com.vn/kham-pha-ve-dep-hoang-so-cua-eo-gio-giua-menh-mong-bien-troi-post247471.html), Báo Gia Lai."
    },
    {
      "type": "li",
      "text": "[Thăm nơi an nghỉ của nhà thơ Hàn Mặc Tử](https://baogialai.com.vn/ve-dat-vo-binh-dinh-tham-noi-an-nghi-cua-nha-tho-han-mac-tu-post245023.html), Báo Gia Lai."
    },
    {
      "type": "li",
      "text": "[Thiên nhiên Hầm Hô](https://baogialai.com.vn/ham-ho-mon-qua-thien-nhien-ban-tang-co-1-0-2-cho-vung-dat-vo-tay-son-binh-dinh-post355599.html), Báo Gia Lai."
    },
    {
      "type": "li",
      "text": "[Đặc sản nên thử ở Bình Định](https://baogialai.com.vn/5-dac-san-doc-dao-phai-thu-mot-lan-khi-ghe-tham-binh-dinh-post233015.html), Báo Gia Lai."
    },
    {
      "type": "li",
      "text": "[Những món ngon đất võ](https://vietnamnet.vn/nhung-mon-ngon-dat-vo-binh-dinh-thu-la-ghien-208670.html), VietNamNet."
    },
    {
      "type": "li",
      "text": "[Thương thầm bánh ít lá gai](https://vnexpress.net/thuong-tham-banh-it-la-gai-2952924.html), VnExpress."
    },
    {
      "type": "li",
      "text": "[Phường Quy Nhơn Đông sau sắp xếp](https://thuvienphapluat.vn/phap-luat/phuong-quy-nhon-dong-moi-tinh-gia-lai-sau-sap-nhap-tu-ngay-172025-hinh-thanh-tu-nhung-phuong-xa-nao-238574.html), Thư viện Pháp luật."
    }
  ],
  "notes": [
    "Người viết: Nguyễn Tuấn Kiệt, Ayoya Shop. Điện thoại/Zalo: 0933.458.485. Địa chỉ: 6A/3 Nguyễn Du, Phường Bình Hòa, TP.HCM.",
    "Bài dùng tên địa phương quen thuộc trước khi sắp xếp. Nay Bình Định thuộc tỉnh Gia Lai; Nhơn Lý thuộc phường Quy Nhơn Đông, Ghềnh Ráng thuộc phường Quy Nhơn Nam."
  ]
},
{
  "slug": "nhung-vo-duong-noi-tieng-o-binh-dinh",
  "topic": "dat-vo",
  "title": "Những võ đường nổi tiếng ở Bình Định: Nơi lưu giữ tinh hoa võ học",
  "seoTitle": "Những võ đường nổi tiếng ở Bình Định: Hồn cốt đất võ",
  "description": "Khám phá những làng võ, võ đường nổi tiếng ở Bình Định như An Thái, Thuận Truyền, Chùa Long Phước, Phan Thọ và Phi Long Vịnh.",
  "excerpt": "Làng võ bên sông Côn, vài võ đường được báo chí nhắc đến và đôi điều khi ghé thăm.",
  "published": "2026-11-30",
  "lead": "Ca dao có câu: \"Ai về Bình Định mà coi, con gái Bình Định bỏ roi đi quyền\". Nhắc đến đất võ, người ta nhớ tới những khoảng sân tập, những làng quê bên sông Côn và những thầy võ bền bỉ truyền nghề qua nhiều thế hệ.",
  "hero": {
    "src": "/dat-vo-binh-dinh/vo-sinh-tap-binh-khi-binh-dinh.webp",
    "width": 1024,
    "height": 683,
    "alt": "Võ sinh tập binh khí trên sân bên ruộng lúa ở Bình Định",
    "caption": "Một buổi tập võ cổ truyền với binh khí ở Bình Định, 2016. Ảnh: [Lê Hồ Bắc](https://www.flickr.com/photos/26796585@N07/27648591032), Flickr, giấy phép [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) (đã thu nhỏ)."
  },
  "blocks": [
    {
      "type": "p",
      "text": "Bài này giới thiệu vài làng võ và võ đường đã được báo chí nhắc đến, rồi gợi ý đôi điều khi bạn muốn ghé thăm. Thứ tự trong bài không phải thứ hạng, và còn rất nhiều lò võ đáng quý mà một bài viết không kể hết."
    },
    {
      "type": "h2",
      "text": "1. Làng võ An Vinh, An Thái, Thuận Truyền bên sông Côn"
    },
    {
      "type": "p",
      "text": "Làng võ và võ đường không phải là một. Làng võ là một vùng quê có truyền thống luyện võ lâu đời; võ đường là nơi truyền dạy của một thầy, một gia đình hay một dòng võ cụ thể, có thể nằm trong làng võ ấy hoặc ở nơi khác."
    },
    {
      "type": "p",
      "text": "[VietnamPlus](https://www.vietnamplus.vn/bao-ton-phat-huy-gia-tri-vo-co-truyen-binh-dinh-lang-vo-ben-song-con-post752931.vnp) cho biết Bình Định có hàng chục làng võ, trong đó có An Vinh, Thuận Truyền, Phú Lạc, Xuân Hòa (Tây Sơn), An Thái, Thắng Công (An Nhơn), An Hòa, Kỳ Sơn (Tuy Phước)."
    },
    {
      "type": "li",
      "text": "An Thái: được nhắc nhiều với quyền, đường nét sắc sảo, bay bướm, tiến thoái linh hoạt."
    },
    {
      "type": "li",
      "text": "An Vinh: quyền nghiêng về lối đánh móc."
    },
    {
      "type": "li",
      "text": "Thuận Truyền: nổi tiếng về roi (côn), với những phép roi riêng của vùng."
    },
    {
      "type": "p",
      "text": "Người Bình Định truyền nhau câu \"Roi Thuận Truyền, quyền An Thái\". Đó là cách dân gian ghi nhớ sở trường của mỗi nơi, không phải phép so hơn kém."
    },
    {
      "type": "img",
      "src": "/dat-vo-binh-dinh/song-con-doan-phu-phong.webp",
      "width": 1280,
      "height": 605,
      "alt": "Sông Côn đoạn qua thị trấn Phú Phong lúc trời xế",
      "caption": "Sông Côn đoạn qua Phú Phong. Ảnh: [Uranus2808](https://commons.wikimedia.org/wiki/File:Kon_river_and_PhuPhong_town.jpg), Wikimedia Commons, giấy phép [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) (đã thu nhỏ)."
    },
    {
      "type": "h2",
      "text": "2. Võ đường chùa Long Phước (Tuy Phước)"
    },
    {
      "type": "p",
      "text": "Chùa Long Phước ở thôn Tân Thuận, xã Phước Thuận, huyện Tuy Phước. Theo [Báo Giác Ngộ](https://giacngo.vn/vo-nha-chua-giup-thanh-thieu-nien-huong-thien-post4978.html), câu lạc bộ võ của chùa do thầy trụ trì Thích Hạnh Hòa lập từ đầu thập niên 1980, để thanh thiếu niên địa phương và tăng ni sinh rèn sức khỏe, tu dưỡng đạo đức."
    },
    {
      "type": "p",
      "text": "Sân võ nhà chùa dạy cả quyền, binh khí như roi, thương, kiếm, đao và các bài đấu tập. Đến năm 2008, [Tuổi Trẻ](https://tuoitre.vn/vo-binh-dinh---gin-giu-cua-bau-ky-2-nhung-ngoi-chua-thieu-lam-tu-278812.htm) ghi nhận nơi đây đã dạy cho hàng ngàn võ sinh, trong đó có người trở thành võ sư, huấn luyện viên."
    },
    {
      "type": "h2",
      "text": "3. Võ đường Phan Thọ (Tây Sơn)"
    },
    {
      "type": "p",
      "text": "Đại võ sư Phan Thọ (1926 – 2014) là một tên tuổi quen thuộc của võ Tây Sơn. Ông học nhiều thầy, [tinh thông thập bát ban binh khí](https://dantri.com.vn/xa-hoi/vinh-biet-cay-dai-thu-cua-dat-vo-binh-dinh-1399422674.htm) (mười tám loại binh khí), sở trường là quyền An Vinh, và nhiều năm truyền dạy cho học trò."
    },
    {
      "type": "p",
      "text": "Võ đường mang tên ông ở thôn Thủ Thiện Thượng, xã Bình Nghi, huyện Tây Sơn. Năm 2019, [Báo Gia Lai](https://baogialai.com.vn/vo-duong-phan-tho-tiep-noi-va-phat-trien-post445558.html) cho biết võ đường đã có lịch sử gần 70 năm; từ năm 2018, huấn luyện viên Phan Minh Hải, cháu ngoại của đại võ sư, làm chưởng môn đời thứ ba. Học trò từ nhiều tỉnh, thành tìm về đây tập luyện."
    },
    {
      "type": "h2",
      "text": "4. Võ đường Phi Long Vịnh (Tuy Phước)"
    },
    {
      "type": "p",
      "text": "Võ đường Phi Long Vịnh gắn với võ sư Trương Văn Vịnh ở làng Kỳ Sơn, xã Phước Sơn, huyện Tuy Phước. Theo [Báo ảnh Việt Nam](https://vietnam.vnanet.vn/vietnamese/tin-tuc/vo-duong-phi-long-vinh-18821.html) năm 2010, nghề võ của dòng họ có từ đời ông cố của ông; bản thân ông được ông nội và cha dạy võ từ năm 9 tuổi."
    },
    {
      "type": "p",
      "text": "Bài báo nhắc đến Ngọc trản, bài quyền gắn nhiều với tên tuổi ông, cùng việc ông truyền lại võ nghệ cho các con và nhiều thế hệ học trò. Theo bài báo, võ đường cũng chính là ngôi nhà của ông."
    },
    {
      "type": "h2",
      "text": "5. Những lò võ gia truyền"
    },
    {
      "type": "p",
      "text": "Bên cạnh những địa chỉ được biết đến rộng rãi, ở nhiều làng quê Bình Định còn có những lò võ nhỏ, truyền trong gia đình, dòng họ hay xóm giềng. Không bảng hiệu lớn, không giải thưởng để kể, nhưng đó là nơi nếp rèn thân được giữ qua từng buổi tập."
    },
    {
      "type": "p",
      "text": "Gia đình tôi cũng có một sân tập như vậy. Võ đường Hồng Khanh do bác tôi lập năm 1983 để dạy con cháu và anh em trong xóm; nay gia đình giữ nếp tập và truyền lại trong nhà. Chuyện ấy tôi kể trong bài [võ cổ truyền Bình Định](/dat-vo-binh-dinh/vo-co-truyen-binh-dinh)."
    },
    {
      "type": "p",
      "text": "Năm 2012, võ cổ truyền Bình Định được [đưa vào Danh mục di sản văn hóa phi vật thể quốc gia](https://dantri.com.vn/doi-song/trinh-unesco-dua-vo-co-truyen-binh-dinh-thanh-di-san-van-hoa-the-gioi-20250329154226299.htm). Di sản ấy được nuôi dưỡng từ cả những võ đường có tiếng lẫn những khoảng sân lặng lẽ."
    },
    {
      "type": "img",
      "src": "/dat-vo-binh-dinh/bai-kiem-truoc-nha-co-binh-dinh.webp",
      "width": 1024,
      "height": 683,
      "alt": "Nữ võ sinh đi bài kiếm trên sân trước ngôi nhà cổ",
      "caption": "Một bài kiếm trước ngôi nhà cổ ở Bình Định, 2016. Ảnh: [Lê Hồ Bắc](https://www.flickr.com/photos/26796585@N07/27648661562), Flickr, giấy phép [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) (đã thu nhỏ)."
    },
    {
      "type": "h2",
      "text": "6. Võ đường dạy điều gì ngoài đòn thế?"
    },
    {
      "type": "li",
      "text": "Kỷ luật: đến đúng giờ, tập đều, kiên nhẫn từ thế tấn đầu tiên."
    },
    {
      "type": "li",
      "text": "Lễ nghĩa: kính thầy, quý bạn tập, giữ lời."
    },
    {
      "type": "li",
      "text": "Biết kiểm soát sức mạnh: học võ để rèn thân và tự vệ, không phải để gây sự."
    },
    {
      "type": "h2",
      "text": "7. Muốn ghé thăm võ đường, nên lưu ý gì?"
    },
    {
      "type": "li",
      "text": "Liên hệ trước để hỏi giờ tập và xin phép. Nhiều võ đường cũng là nhà ở của thầy."
    },
    {
      "type": "li",
      "text": "Ăn mặc gọn gàng, lịch sự; ở chùa thì mặc trang phục kín đáo, giữ yên tĩnh."
    },
    {
      "type": "li",
      "text": "Hỏi ý trước khi quay phim, chụp ảnh, nhất là khi trong khung hình có trẻ em."
    },
    {
      "type": "li",
      "text": "Không tự ý cầm hoặc thử binh khí."
    },
    {
      "type": "li",
      "text": "Từ ngày 1/7/2025, Bình Định thuộc tỉnh Gia Lai mới. Địa danh trong bài ghi theo tên trước khi sắp xếp, khi tìm đường bạn nên hỏi lại địa chỉ hiện nay."
    },
    {
      "type": "h2",
      "text": "Lời kết"
    },
    {
      "type": "p",
      "text": "Mỗi võ đường một cách dạy, một câu chuyện. Điều chung là sự truyền thừa: người đi trước cầm tay chỉ từng thế, người đi sau giữ lấy và dạy tiếp. Nếu bạn quen dùng dầu xoa bóp sau buổi tập, có thể xem thêm [Dầu Xoa Bóp Võ Thuật Cổ Truyền Bình Định](/san-pham/dau-vo) của AYOYA, chỉ xoa ngoài da trên vùng da lành."
    },
    {
      "type": "h2",
      "text": "Nguồn tham khảo"
    },
    {
      "type": "li",
      "text": "[Làng võ bên sông Côn](https://www.vietnamplus.vn/bao-ton-phat-huy-gia-tri-vo-co-truyen-binh-dinh-lang-vo-ben-song-con-post752931.vnp), VietnamPlus, 2021."
    },
    {
      "type": "li",
      "text": "[Võ nhà chùa giúp thanh thiếu niên hướng thiện](https://giacngo.vn/vo-nha-chua-giup-thanh-thieu-nien-huong-thien-post4978.html), Báo Giác Ngộ, 2009."
    },
    {
      "type": "li",
      "text": "[Những ngôi chùa \"Thiếu Lâm tự\"](https://tuoitre.vn/vo-binh-dinh---gin-giu-cua-bau-ky-2-nhung-ngoi-chua-thieu-lam-tu-278812.htm), Tuổi Trẻ, 2008."
    },
    {
      "type": "li",
      "text": "[Võ đường Phan Thọ: Tiếp nối và phát triển](https://baogialai.com.vn/vo-duong-phan-tho-tiep-noi-va-phat-trien-post445558.html), Báo Gia Lai, 2019."
    },
    {
      "type": "li",
      "text": "[Vĩnh biệt \"cây đại thụ\" của đất võ Bình Định](https://dantri.com.vn/xa-hoi/vinh-biet-cay-dai-thu-cua-dat-vo-binh-dinh-1399422674.htm), Dân trí, 2014."
    },
    {
      "type": "li",
      "text": "[Võ đường Phi Long Vịnh](https://vietnam.vnanet.vn/vietnamese/tin-tuc/vo-duong-phi-long-vinh-18821.html), Báo ảnh Việt Nam, 2010."
    },
    {
      "type": "li",
      "text": "[Trình UNESCO đưa võ cổ truyền Bình Định thành di sản văn hóa thế giới](https://dantri.com.vn/doi-song/trinh-unesco-dua-vo-co-truyen-binh-dinh-thanh-di-san-van-hoa-the-gioi-20250329154226299.htm), Dân trí, 2025."
    }
  ],
  "notes": [
    "Người viết: Nguyễn Tuấn Kiệt, Ayoya Shop. Điện thoại/Zalo: 0933.458.485. Địa chỉ: 6A/3 Nguyễn Du, Phường Bình Hòa, TP.HCM.",
    "Thông tin về các võ đường lấy từ những bài báo đã dẫn, đúng tại thời điểm bài báo đăng; hoạt động hiện nay có thể đã thay đổi."
  ]
},
{
  "slug": "vuong-trieu-tay-son-tu-dat-vo-binh-dinh",
  "topic": "lich-su",
  "title": "Vương triều Tây Sơn: Từ đất võ Bình Định đến một triều đại làm nên lịch sử",
  "seoTitle": "Vương triều Tây Sơn: Lịch sử, chiến công và di sản",
  "description": "Khám phá Vương triều Tây Sơn (1778–1802), từ cuộc khởi nghĩa ở Bình Định đến chiến thắng Rạch Gầm – Xoài Mút, Ngọc Hồi – Đống Đa và di sản còn lại.",
  "excerpt": "Từ ngày dấy binh năm 1771 đến Ngọc Hồi – Đống Đa và những dấu tích còn lại trên đất Bình Định xưa.",
  "published": "2026-11-30",
  "lead": "Có những triều đại được nhớ vì tồn tại lâu dài, cũng có triều đại chỉ hơn hai mươi năm mà để lại dấu ấn rất sâu. Vương triều Tây Sơn (1778–1802) là một trường hợp như thế.",
  "hero": {
    "src": "/dat-vo-binh-dinh/tuong-quang-trung-bao-tang-tay-son.webp",
    "width": 1280,
    "height": 960,
    "alt": "Tượng Hoàng đế Quang Trung tại Bảo tàng Quang Trung",
    "caption": "Tượng Hoàng đế Quang Trung tại Bảo tàng Quang Trung. Ảnh: [Bùi Thụy Đào Nguyên](https://commons.wikimedia.org/wiki/File:T%C6%B0%E1%BB%A3ng_%C4%91%C3%A0i_Ho%C3%A0ng_%C4%91%E1%BA%BF_Quang_Trung.jpg), Wikimedia Commons, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) (đã cắt và thu nhỏ)."
  },
  "blocks": [
    {
      "type": "p",
      "text": "Khởi đầu từ cuộc nổi dậy ở vùng Tây Sơn, phủ Quy Nhơn, gắn với ba anh em Nguyễn Nhạc, Nguyễn Huệ và Nguyễn Lữ, phong trào đã lớn thành một lực lượng có ảnh hưởng trên cả nước. Bài này kể lại những mốc chính và vài địa chỉ còn lưu dấu trên đất Bình Định xưa, nay thuộc tỉnh Gia Lai."
    },
    {
      "type": "h2",
      "text": "1. Bối cảnh và buổi đầu khởi nghĩa năm 1771"
    },
    {
      "type": "p",
      "text": "Nửa sau thế kỷ 18, Đại Việt khủng hoảng: đất nước chia hai Đàng Trong – Đàng Ngoài, thuế khóa và sưu dịch nặng nề. Ở Đàng Trong, chính quyền chúa Nguyễn Phúc Thuần rối ren, quyền thần Trương Phúc Loan thao túng triều chính, mâu thuẫn xã hội ngày càng gay gắt."
    },
    {
      "type": "p",
      "text": "Mùa xuân năm 1771, ba anh em Tây Sơn dựng cờ khởi nghĩa. Căn cứ buổi đầu đặt ở Tây Sơn thượng đạo, vùng gắn với An Khê ngày nay, thuận lợi để gây dựng lực lượng, liên kết với cư dân miền núi rồi phát triển xuống đồng bằng."
    },
    {
      "type": "img",
      "src": "/dat-vo-binh-dinh/di-tich-an-khe-dinh.webp",
      "width": 1280,
      "height": 960,
      "alt": "Ao sen và mái ngói ở di tích An Khê Đình",
      "caption": "Một góc di tích An Khê Đình, vùng Tây Sơn thượng đạo. Ảnh: [Thuhm](https://commons.wikimedia.org/wiki/File:M%E1%BB%99t_g%C3%B3c_di_t%C3%ADch_An_Kh%C3%AA_%C4%90%C3%ACnh_%28%C4%90i%E1%BB%87n_th%E1%BB%9D_tam_ki%E1%BB%87t%29_-_thu%E1%BB%99c_Qu%E1%BA%A7n_th%E1%BB%83_di_t%C3%ADch_l%E1%BB%8Bch_s%E1%BB%AD_qu%E1%BB%91c_gia_%C4%91%E1%BA%B7c_bi%E1%BB%87t_T%C3%A2y_S%C6%A1n_Th%C6%B0%E1%BB%A3ng_%C4%91%E1%BA%A1o.jpg), Wikimedia Commons, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) (đã thu nhỏ)."
    },
    {
      "type": "p",
      "text": "Năm 1773, nghĩa quân chiếm được thành Quy Nhơn, một bước ngoặt của phong trào. Tây Sơn thu hút nhiều tầng lớp tham gia, trong đó có những người về sau nổi tiếng như Bùi Thị Xuân, Trần Quang Diệu, Võ Văn Dũng, Ngô Văn Sở."
    },
    {
      "type": "h2",
      "text": "2. Ba anh em Tây Sơn và sự hình thành một triều đại"
    },
    {
      "type": "li",
      "text": "Nguyễn Nhạc là anh cả, giữ vai trò lớn trong việc khởi dựng và tổ chức lực lượng. Năm 1778, ông lên ngôi hoàng đế, niên hiệu Thái Đức, mở đầu vương triều Tây Sơn."
    },
    {
      "type": "li",
      "text": "Nguyễn Huệ nổi bật về tài cầm quân, chỉ huy nhiều chiến dịch lớn. Năm 1788, ông lên ngôi, lấy niên hiệu Quang Trung."
    },
    {
      "type": "li",
      "text": "Nguyễn Lữ cũng tham gia chính quyền và hoạt động quân sự, đặc biệt ở vùng Gia Định."
    },
    {
      "type": "p",
      "text": "[Bảo tàng Lịch sử Quốc gia](https://baotanglichsu.vn/en/Articles/4204/tay-son-dynasty-1778-1802-ad) ghi triều Tây Sơn trải qua ba đời vua: Nguyễn Nhạc, Nguyễn Huệ và Nguyễn Quang Toản. Chính quyền ấy hình thành giữa chiến tranh và biến động, nội bộ có lúc phân chia quyền lực giữa các thủ lĩnh."
    },
    {
      "type": "h2",
      "text": "3. Những chiến công làm nên tên tuổi Tây Sơn"
    },
    {
      "type": "h3",
      "text": "Thay đổi cục diện Đàng Trong – Đàng Ngoài"
    },
    {
      "type": "p",
      "text": "Năm 1777, quân Tây Sơn đánh đổ chính quyền chúa Nguyễn ở Đàng Trong, dù lực lượng của Nguyễn Ánh vẫn còn và về sau là đối thủ lâu dài. Năm 1786, Nguyễn Huệ tiến quân ra Bắc, lật đổ chính quyền chúa Trịnh, trả quyền cho vua Lê trên danh nghĩa. Cục diện chia cắt kéo dài bị phá vỡ, mở ra bước ngoặt lớn trong tiến trình thống nhất đất nước."
    },
    {
      "type": "h3",
      "text": "Rạch Gầm – Xoài Mút, đầu năm 1785"
    },
    {
      "type": "p",
      "text": "Cuối năm 1784, quân Xiêm vào Gia Định, phối hợp với lực lượng của Nguyễn Ánh; con số thường được ghi là khoảng 5 vạn quân. Tháng 1/1785, Nguyễn Huệ chọn đoạn sông Tiền từ Rạch Gầm đến Xoài Mút làm trận địa, tận dụng địa hình sông nước để phục kích. Quân Xiêm thua nặng và phải rút khỏi Gia Định."
    },
    {
      "type": "img",
      "src": "/dat-vo-binh-dinh/khu-di-tich-rach-gam-xoai-mut.webp",
      "width": 1280,
      "height": 954,
      "alt": "Tượng đài tại khu di tích chiến thắng Rạch Gầm – Xoài Mút",
      "caption": "Khu di tích chiến thắng Rạch Gầm – Xoài Mút (tỉnh Tiền Giang trước đây). Ảnh: [Bùi Thụy Đào Nguyên](https://commons.wikimedia.org/wiki/File:Khu_di_t%C3%ADch_chi%E1%BA%BFn_th%E1%BA%AFng_G%E1%BA%A1ch_G%E1%BA%A7m_Xo%C3%A0i_M%C3%BAt.jpg), Wikimedia Commons, [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) (đã thu nhỏ)."
    },
    {
      "type": "h3",
      "text": "Ngọc Hồi – Đống Đa, xuân Kỷ Dậu 1789"
    },
    {
      "type": "p",
      "text": "Cuối năm 1788, quân Thanh tiến vào nước ta với danh nghĩa giúp Lê Chiêu Thống. Nguyễn Huệ lên ngôi hoàng đế tại Phú Xuân rồi nhanh chóng tiến quân ra Bắc. Từ đêm giao thừa đến mùng 5 Tết, quân Tây Sơn liên tiếp đánh Hà Hồi, Ngọc Hồi và khu vực Đống Đa. Quân Thanh tan rã, Tôn Sĩ Nghị phải rút chạy khỏi Thăng Long."
    },
    {
      "type": "p",
      "text": "Giá trị của chiến thắng không chỉ ở tốc độ hành quân, mà còn ở khả năng nắm thời cơ, tổ chức lực lượng và quyết đoán trong chỉ huy."
    },
    {
      "type": "img",
      "src": "/dat-vo-binh-dinh/tuong-quang-trung-go-dong-da.webp",
      "width": 1200,
      "height": 805,
      "alt": "Tượng Quang Trung trước đền thờ ở gò Đống Đa, Hà Nội",
      "caption": "Tượng Quang Trung ở gò Đống Đa, Hà Nội. Ảnh: [Tonbi ko](https://commons.wikimedia.org/wiki/File:G%C3%B2_%C4%90%E1%BB%91ng_%C4%90a.JPG), Wikimedia Commons, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) (đã thu nhỏ)."
    },
    {
      "type": "h2",
      "text": "4. Hoàng đế Quang Trung và việc xây dựng đất nước"
    },
    {
      "type": "p",
      "text": "Sau chiến thắng là nhiệm vụ khó không kém: ổn định một đất nước vừa qua nhiều thập kỷ chiến tranh. Quang Trung trị vì từ năm 1788 đến năm 1792 và đề ra nhiều chủ trương."
    },
    {
      "type": "li",
      "text": "Khuyến nông: đưa dân lưu tán về quê, khôi phục ruộng đồng. Bảo tàng Lịch sử Quốc gia hiện lưu giữ [văn bản lệnh thi hành chiếu khuyến nông](https://baotanglichsu.vn/vi/Articles/3101/18710/van-ban-quang-trung-luu-giu-tai-bao-tang-lich-su-quoc-gia.html) đề ngày 15/5 năm Quang Trung thứ 3 (1790)."
    },
    {
      "type": "li",
      "text": "Chữ Nôm và việc học: triều đình đề cao chữ Nôm; La Sơn Phu tử Nguyễn Thiếp được giao trông coi Sùng Chính viện, lo việc dịch kinh sách và giáo dục."
    },
    {
      "type": "li",
      "text": "Trọng dụng người tài: Nguyễn Thiếp, Ngô Thì Nhậm, Phan Huy Ích là những tên tuổi tiêu biểu, trong đó có người từng làm quan triều Lê."
    },
    {
      "type": "img",
      "src": "/dat-vo-binh-dinh/chieu-quang-trung-chu-nom.webp",
      "width": 1280,
      "height": 960,
      "alt": "Bản chiếu của vua Quang Trung đóng khung trưng bày",
      "caption": "Chiếu của vua Quang Trung về việc dịch sách chữ Hán ra chữ Nôm; chú thích trên khung ghi năm 1792. Ảnh: [Nguyễn Thanh Quang](https://commons.wikimedia.org/wiki/File:Chi%E1%BA%BFu_ch%E1%BB%89_Quang_Trung.JPG), Wikimedia Commons, [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) (đã thu nhỏ)."
    },
    {
      "type": "p",
      "text": "Thời gian trị vì ngắn nên nhiều dự định chưa kịp triển khai rộng và đánh giá hết kết quả lâu dài."
    },
    {
      "type": "h2",
      "text": "5. Vì sao vương triều Tây Sơn suy yếu?"
    },
    {
      "type": "p",
      "text": "Năm 1792, Quang Trung đột ngột qua đời. Con ông là Nguyễn Quang Toản nối ngôi khi còn nhỏ tuổi, niên hiệu Cảnh Thịnh. Triều đình có nhiều mâu thuẫn, trong khi ở phía Nam, Nguyễn Ánh củng cố lực lượng và mở nhiều chiến dịch."
    },
    {
      "type": "p",
      "text": "Năm 1801, quân Nguyễn Ánh chiếm Phú Xuân. Năm 1802, họ tiến ra Bắc, Nguyễn Quang Toản bị bắt và triều Tây Sơn kết thúc."
    },
    {
      "type": "p",
      "text": "Tài năng của một cá nhân có thể tạo nên bước ngoặt, nhưng để giữ được một triều đại còn cần bộ máy ổn định, người kế tục vững vàng và khả năng hóa giải mâu thuẫn bên trong."
    },
    {
      "type": "h2",
      "text": "6. Di sản Tây Sơn trên đất Bình Định xưa"
    },
    {
      "type": "h3",
      "text": "Bảo tàng Quang Trung, cây me và giếng nước"
    },
    {
      "type": "p",
      "text": "Bảo tàng Quang Trung là nơi trưng bày tư liệu, hiện vật về phong trào Tây Sơn. Năm 2014, khu di tích Đền thờ Tây Sơn Tam Kiệt, gồm Điện thờ Tây Sơn và bến Trường Trầu, được [xếp hạng di tích quốc gia đặc biệt](https://nhandan.vn/post-796965.html)."
    },
    {
      "type": "p",
      "text": "Trong khuôn viên còn cây me và giếng nước, [tương truyền do cụ Hồ Phi Phúc](https://baovanhoa.vn/di-san/ve-bao-tang-quang-trung-tham-cay-me-gieng-co-cua-nha-tay-son-13686.html), thân sinh ba anh em Tây Sơn, trồng và đào trong vườn nhà."
    },
    {
      "type": "img",
      "src": "/dat-vo-binh-dinh/cay-me-vuon-nha-tay-son.webp",
      "width": 1280,
      "height": 960,
      "alt": "Cây me cổ thụ tại Bảo tàng Quang Trung",
      "caption": "Cây me trong khu vườn nhà Tây Sơn xưa, tại Bảo tàng Quang Trung. Ảnh: [Bùi Thụy Đào Nguyên](https://commons.wikimedia.org/wiki/File:C%C3%A2y_me.jpg), Wikimedia Commons, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) (đã cắt và thu nhỏ)."
    },
    {
      "type": "h3",
      "text": "Đàn tế Trời Đất trên núi Ấn"
    },
    {
      "type": "p",
      "text": "[Tương truyền](https://thanhnien.vn/tham-dan-te-troi-dat-noi-troi-trao-xa-tac-cho-nha-tay-son-185251016163752311.htm), Nguyễn Nhạc có được quả ấn khắc bốn chữ \"Sơn hà xã tắc\" tại ngọn núi này, từ đó núi mang tên Ấn Sơn. Đây là truyền thuyết dân gian. Công trình Đàn tế Trời Đất (còn gọi là Đài Kính Thiên) mà du khách thấy ngày nay được xây từ năm 2011 và hoàn thành năm 2012."
    },
    {
      "type": "img",
      "src": "/dat-vo-binh-dinh/nhin-tu-dan-te-troi-dat-tay-son.webp",
      "width": 1280,
      "height": 960,
      "alt": "Thung lũng và núi nhìn từ Đàn tế Trời Đất lúc chiều muộn",
      "caption": "Cảnh vùng Tây Sơn nhìn từ Đàn tế Trời Đất. Ảnh: [Uranus2808](https://commons.wikimedia.org/wiki/File:DanTeTroi.jpg), Wikimedia Commons, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) (đã thu nhỏ)."
    },
    {
      "type": "h3",
      "text": "Mạch nối với võ cổ truyền"
    },
    {
      "type": "p",
      "text": "Nhắc đến Tây Sơn, người ta nhớ đến đất võ. Ngày nay, quyền, roi và binh khí vẫn được truyền dạy ở các võ đường, câu lạc bộ và lò võ gia truyền. Mời bạn đọc [Những võ đường nổi tiếng ở Bình Định](/dat-vo-binh-dinh/nhung-vo-duong-noi-tieng-o-binh-dinh)."
    },
    {
      "type": "h2",
      "text": "7. Từ hào khí Tây Sơn đến đất võ hôm nay"
    },
    {
      "type": "p",
      "text": "Từ Tây Sơn thượng đạo đến phủ thành Quy Nhơn, từ những ngày dấy binh đến chiến thắng Ngọc Hồi – Đống Đa, hành trình ấy để lại dấu ấn sâu đậm trong lịch sử Việt Nam. Trở lại đất Bình Định xưa, ta vẫn gặp dấu tích của một thời qua bảo tàng, di tích, lễ hội và những câu chuyện truyền từ đời này sang đời khác."
    },
    {
      "type": "p",
      "text": "Đọc thêm: [Lịch sử Bình Định qua các thời kỳ](/dat-vo-binh-dinh/lich-su-binh-dinh-qua-cac-thoi-ky), [Di sản văn hóa Bình Định](/dat-vo-binh-dinh/di-san-van-hoa-binh-dinh)."
    },
    {
      "type": "h2",
      "text": "Nguồn tham khảo"
    },
    {
      "type": "li",
      "text": "[Triều Tây Sơn (1778–1802)](https://baotanglichsu.vn/en/Articles/4204/tay-son-dynasty-1778-1802-ad), Bảo tàng Lịch sử Quốc gia (tiếng Anh)."
    },
    {
      "type": "li",
      "text": "[Văn bản Quang Trung lưu giữ tại Bảo tàng Lịch sử Quốc gia](https://baotanglichsu.vn/vi/Articles/3101/18710/van-ban-quang-trung-luu-giu-tai-bao-tang-lich-su-quoc-gia.html)."
    },
    {
      "type": "li",
      "text": "[Về nơi xuất phát Tây Sơn tam kiệt](https://nhandan.vn/post-796965.html), Báo Nhân Dân."
    },
    {
      "type": "li",
      "text": "[Về Bảo tàng Quang Trung, thăm cây me, giếng cổ của nhà Tây Sơn](https://baovanhoa.vn/di-san/ve-bao-tang-quang-trung-tham-cay-me-gieng-co-cua-nha-tay-son-13686.html), Báo Văn hóa."
    },
    {
      "type": "li",
      "text": "[Thăm đàn tế trời đất](https://thanhnien.vn/tham-dan-te-troi-dat-noi-troi-trao-xa-tac-cho-nha-tay-son-185251016163752311.htm), Báo Thanh Niên."
    },
    {
      "type": "li",
      "text": "Sách giáo khoa Lịch sử và Địa lí, phần phong trào Tây Sơn thế kỷ 18."
    }
  ],
  "notes": [
    "Người viết: Nguyễn Tuấn Kiệt, Ayoya Shop. Điện thoại/Zalo: 0933.458.485. Địa chỉ: 6A/3 Nguyễn Du, Phường Bình Hòa, TP.HCM.",
    "Những chi tiết ghi \"tương truyền\" là truyền thuyết, không phải sử liệu đã kiểm chứng."
  ]
},
{
  "slug": "nghe-thuat-bai-choi-binh-dinh",
  "topic": "di-san-van-hoa",
  "title": "Nghệ thuật Bài chòi Bình Định: Tiếng hô dân gian và hồn cốt văn hóa xứ Nẫu",
  "seoTitle": "Nghệ thuật Bài chòi Bình Định: Di sản văn hóa miền Trung",
  "description": "Khám phá bài chòi Bình Định: nguồn gốc, cách chơi, vai trò anh Hiệu, câu hô thai và di sản được UNESCO ghi danh năm 2017.",
  "excerpt": "Chòi tre ngày xuân, tiếng hô thai của anh Hiệu và câu chuyện một di sản miền Trung.",
  "published": "2026-11-30",
  "lead": "Nếu võ cổ truyền làm nên khí phách đất Bình Định, thì bài chòi mang đến một sắc thái khác: mộc mạc, dí dỏm mà sâu lắng. Đó là tiếng hô ngân nga giữa sân làng, những câu thơ khiến người nghe bật cười, tiếng mõ vang lên từ chiếc chòi tre ngày đầu xuân.",
  "hero": {
    "src": "/dat-vo-binh-dinh/hat-bai-choi-dem-hoi.webp",
    "width": 1280,
    "height": 960,
    "alt": "Nghệ nhân hô hát bài chòi giữa sân hội ban đêm",
    "caption": "Hô hát bài chòi trong một đêm hội ở miền Trung. Ảnh: [Liftold](https://commons.wikimedia.org/wiki/File:H%C3%A1t_b%C3%A0i_ch%C3%B2i.JPG), Wikimedia Commons, [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) (đã thu nhỏ)."
  },
  "blocks": [
    {
      "type": "p",
      "text": "Bài chòi không chỉ là trò chơi dân gian. Từ sinh hoạt cộng đồng, nó đã thành một nghệ thuật diễn xướng kết hợp thơ ca, âm nhạc, ứng tác và diễn xuất, và Bình Định là một trong những vùng đất tiêu biểu gìn giữ loại hình này."
    },
    {
      "type": "h2",
      "text": "1. Bài chòi bắt nguồn từ đâu?"
    },
    {
      "type": "p",
      "text": "Đến nay [chưa tìm thấy văn bản nào ghi lại nguồn gốc](https://baochinhphu.vn/vai-net-ve-nguon-goc-nghe-thuat-bai-choi-102231461.htm) của bài chòi, và vẫn có nhiều cách lý giải. Câu chuyện được lưu truyền rộng rãi kể rằng thuở trước, người dân làm nương rẫy ven rừng dựng những chiếc chòi cao để canh thú dữ phá hoa màu."
    },
    {
      "type": "p",
      "text": "Những đêm dài canh rẫy buồn, người ở chòi này gọi, hát, đối đáp với người ở chòi kia. Dần dà, lối vui ấy thành hô bài chòi rồi thành hội đánh bài chòi."
    },
    {
      "type": "p",
      "text": "Đây là lời kể truyền miệng, chưa phải kết luận lịch sử. Điều thấy rõ hơn là bài chòi đã gắn bó lâu đời với đời sống nhiều làng quê miền Trung."
    },
    {
      "type": "h2",
      "text": "2. Hội đánh bài chòi diễn ra thế nào?"
    },
    {
      "type": "p",
      "text": "Theo [Cục Di sản văn hóa](https://dsvh.gov.vn/nghe-thuat-bai-choi-binh-dinh-1194), ở Bình Định, hội thường mở dịp đầu xuân tại sân đình hoặc khoảng đất rộng gần khu dân cư. Người ta dựng 9 hoặc 11 chòi bằng tre, nứa, lợp tranh, xếp theo hình chữ U. Chòi ở đáy chữ U gọi là chòi Cái, nơi anh Hiệu hoặc chị Hiệu điều khiển cuộc chơi. Mỗi nơi có thể tổ chức khác đi đôi chút."
    },
    {
      "type": "img",
      "src": "/dat-vo-binh-dinh/choi-bai-choi-lop-tranh.webp",
      "width": 1280,
      "height": 852,
      "alt": "Những chiếc chòi tre lợp tranh dựng quanh sân hội",
      "caption": "Chòi bài lợp tranh trong một ngày hội. Ảnh: [Lưu Ly](https://commons.wikimedia.org/wiki/File:Choi_Bai.jpg), Wikimedia Commons, [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/) (đã thu nhỏ)."
    },
    {
      "type": "h3",
      "text": "Bộ bài và cách chơi"
    },
    {
      "type": "p",
      "text": "Bài chòi dùng bộ bài dân gian chia ba pho Văn, Vạn và Sách, mỗi quân có tên và hình vẽ riêng, như Nhứt Nọc, Nhì Nghèo, Ba Gà, Tứ Tượng, Bạch Huê."
    },
    {
      "type": "p",
      "text": "Mỗi người chơi có ba quân bài rồi ngồi trên chòi đợi. Anh Hiệu rút thẻ trong ống và không đọc thẳng tên quân bài, mà hát một câu gợi ý để mọi người đoán. Đó là hô thai."
    },
    {
      "type": "p",
      "text": "Nghe trúng quân bài mình có, người chơi gõ mõ báo hiệu. Chòi nào đủ ba quân trước được nhận phần thưởng lấy hên đầu năm, rồi lượt mới lại bắt đầu."
    },
    {
      "type": "img",
      "src": "/dat-vo-binh-dinh/cu-ba-cam-bai-trong-choi.webp",
      "width": 1280,
      "height": 960,
      "alt": "Các cụ bà ngồi trong chòi, tay cầm quân bài",
      "caption": "Người chơi cầm bài ngồi đợi trong chòi, hội bài chòi làng Thanh Toàn, Huế. Ảnh: [Lưu Ly](https://commons.wikimedia.org/wiki/File:B%C3%A0i_Ch%C3%B2i.jpg), Wikimedia Commons, [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/) (đã cắt và thu nhỏ)."
    },
    {
      "type": "h3",
      "text": "Anh Hiệu, linh hồn của hội bài chòi"
    },
    {
      "type": "p",
      "text": "Anh Hiệu vừa điều khiển cuộc chơi vừa biểu diễn. Một người hô giỏi thuộc nhiều thơ, ca dao, rành các điệu hát, biết pha trò và ứng đối nhanh trước tình huống bất ngờ."
    },
    {
      "type": "p",
      "text": "Giọng hát thôi chưa đủ. Nghệ nhân còn phải nhấn nhá, ngắt nhịp, diễn bằng ánh mắt, cử chỉ và kéo được cả sân hội cùng vui. Nhiều người đến hội chủ yếu để nghe hô."
    },
    {
      "type": "img",
      "src": "/dat-vo-binh-dinh/hoi-bai-choi-dem-hoi-an.webp",
      "width": 1024,
      "height": 768,
      "alt": "Không khí hội bài chòi đêm ở Hội An",
      "caption": "Một hội bài chòi đêm ở Hội An. Ảnh: [LÊ TẤN LỘC](https://commons.wikimedia.org/wiki/File:B%C3%A0i_ch%C3%B2i_H%E1%BB%99i_An_2.JPG), Wikimedia Commons, [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) (đã thu nhỏ)."
    },
    {
      "type": "h2",
      "text": "3. Câu hô thai: trí tuệ dân gian gặp tiếng cười"
    },
    {
      "type": "p",
      "text": "Một quân bài rút ra có thể mở đầu cho một câu lục bát, một lời đối đáp hay một đoạn hát đầy ẩn dụ. Người nghe phải để ý từng chữ, từng hình ảnh mà người hô gửi gắm."
    },
    {
      "type": "p",
      "text": "Có câu làm cả sân bật cười vì hóm hỉnh. Có câu gợi cảnh làng quê, ruộng đồng, nghĩa vợ chồng, công ơn cha mẹ. Cũng có câu châm biếm thói tham lam, lười biếng, ăn ở thiếu tình nghĩa."
    },
    {
      "type": "p",
      "text": "Vì thế bài chòi không chỉ để giải trí. Đó còn là cách cộng đồng kể chuyện về mình, truyền lại kinh nghiệm sống và phép ứng xử qua nhiều thế hệ."
    },
    {
      "type": "h2",
      "text": "4. Âm nhạc làm nên bản sắc"
    },
    {
      "type": "p",
      "text": "Nhạc đệm trong hội bài chòi [thường gồm](https://dsvh.gov.vn/nghe-thuat-bai-choi-binh-dinh-1194) đàn nhị, song loan, kèn bóp và trống chiến. Anh Hiệu hô theo nhịp, có tiếng đàn, tiếng kèn đỡ giọng."
    },
    {
      "type": "p",
      "text": "Trong quá trình phát triển, bài chòi hình thành nhiều làn điệu, quen thuộc là Xuân nữ, Xàng xê, Cổ bản và Hò Quảng. Người hát đổi điệu theo nội dung và không khí cuộc chơi, nên hội kéo dài mà không đơn điệu."
    },
    {
      "type": "h2",
      "text": "5. Không chỉ là trò chơi ngày Tết"
    },
    {
      "type": "p",
      "text": "[UNESCO](https://ich.unesco.org/en/RL/the-art-of-bai-choi-in-central-viet-nam-01222) nêu hai hình thức chính của bài chòi:"
    },
    {
      "type": "li",
      "text": "Trò chơi bài chòi: người chơi ngồi trong chòi tre, nghe anh Hiệu hô thai, thường vào dịp Tết."
    },
    {
      "type": "li",
      "text": "Trình diễn bài chòi: nghệ nhân hát và diễn trên chiếu, có thể đi nhiều nơi hoặc phục vụ tại gia đình."
    },
    {
      "type": "p",
      "text": "Từ nền ấy, bài chòi còn phát triển lên sân khấu với ca kịch bài chòi, và tiếp tục được truyền dạy ở câu lạc bộ, trường học và cộng đồng."
    },
    {
      "type": "h2",
      "text": "6. Từ Bình Định đến di sản của nhân loại"
    },
    {
      "type": "li",
      "text": "Ngày 25/8/2014, [Nghệ thuật Bài chòi Bình Định được đưa vào Danh mục di sản văn hóa phi vật thể quốc gia](https://dsvh.gov.vn/nghe-thuat-bai-choi-binh-dinh-1194)."
    },
    {
      "type": "li",
      "text": "Ngày 7/12/2017, [Nghệ thuật Bài chòi Trung Bộ Việt Nam được UNESCO ghi danh](https://ich.unesco.org/en/RL/the-art-of-bai-choi-in-central-viet-nam-01222) vào Danh sách Di sản văn hóa phi vật thể đại diện của nhân loại."
    },
    {
      "type": "p",
      "text": "Danh hiệu UNESCO dành cho bài chòi Trung Bộ, [di sản chung của nhiều tỉnh miền Trung](https://baochinhphu.vn/vai-net-ve-nguon-goc-nghe-thuat-bai-choi-102231461.htm), không riêng Bình Định. Nghệ nhân, câu lạc bộ và người dân địa phương đã góp phần giữ tiếng hô ấy qua nhiều thế hệ."
    },
    {
      "type": "p",
      "text": "Một di sản chỉ thật sự sống khi còn có người hát, người nghe, người hiểu và người muốn trao truyền."
    },
    {
      "type": "h2",
      "text": "7. Giữ tiếng hô, giữ một phần ký ức quê hương"
    },
    {
      "type": "p",
      "text": "Có những giá trị không nằm trong công trình đồ sộ hay hiện vật quý hiếm, mà ở giọng nói, câu hát và những sinh hoạt rất bình thường. Bài chòi là một giá trị như thế: tiếng hô giữa sân hội, tiếng mõ từ chiếc chòi tre, câu thai khiến người già nhớ lại một thời và trẻ nhỏ tò mò vì sao mọi người cười vui đến vậy."
    },
    {
      "type": "p",
      "text": "Mai này những câu hô có thể vang trên sân khấu hiện đại, nhưng điều đáng giữ vẫn là sự gần gũi, trí tuệ, hóm hỉnh và tình làng nghĩa xóm."
    },
    {
      "type": "p",
      "text": "Đọc thêm: [Di sản văn hóa Bình Định](/dat-vo-binh-dinh/di-san-van-hoa-binh-dinh), [Võ cổ truyền Bình Định](/dat-vo-binh-dinh/vo-co-truyen-binh-dinh), [Vương triều Tây Sơn](/dat-vo-binh-dinh/vuong-trieu-tay-son-tu-dat-vo-binh-dinh)."
    },
    {
      "type": "h2",
      "text": "Nguồn tham khảo"
    },
    {
      "type": "li",
      "text": "[Nghệ thuật Bài chòi Bình Định](https://dsvh.gov.vn/nghe-thuat-bai-choi-binh-dinh-1194), Cục Di sản văn hóa."
    },
    {
      "type": "li",
      "text": "[Nghệ thuật Bài chòi Trung Bộ Việt Nam](https://ich.unesco.org/en/RL/the-art-of-bai-choi-in-central-viet-nam-01222), UNESCO (tiếng Anh)."
    },
    {
      "type": "li",
      "text": "[Vài nét về nguồn gốc nghệ thuật bài chòi](https://baochinhphu.vn/vai-net-ve-nguon-goc-nghe-thuat-bai-choi-102231461.htm), Báo Điện tử Chính phủ."
    }
  ],
  "notes": [
    "Người viết: Nguyễn Tuấn Kiệt, Ayoya Shop. Điện thoại/Zalo: 0933.458.485. Địa chỉ: 6A/3 Nguyễn Du, Phường Bình Hòa, TP.HCM.",
    "Chuyện chòi canh rẫy là lời kể dân gian về nguồn gốc, chưa phải sử liệu đã kiểm chứng."
  ]
}
];

export const storiesOf = (topic: TopicId) => STORIES.filter(story => story.topic === topic);
export const activeTopics = () => TOPICS.filter(topic => storiesOf(topic.id).length > 0);

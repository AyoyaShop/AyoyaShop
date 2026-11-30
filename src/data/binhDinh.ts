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
    short: 'Làng võ, võ đường, võ sư, tinh hoa võ học',
    seoTitle: 'Đất võ: võ cổ truyền và làng võ Bình Định',
    description: 'Bài viết về võ cổ truyền Bình Định, các làng võ, võ đường và nếp tập luyện ở miền đất võ.'
  },
  {
    id: 'lich-su',
    title: 'Lịch sử',
    short: 'Tây Sơn, Champa, Vijaya và những dấu mốc lịch sử',
    seoTitle: 'Lịch sử vùng đất Bình Định',
    description: 'Bài viết về lịch sử vùng đất Bình Định: Champa, Vijaya, Tây Sơn và các nhân vật lịch sử.'
  },
  {
    id: 'di-san-van-hoa',
    title: 'Di sản & Văn hóa',
    short: 'Di tích, lễ hội, nghệ thuật và phong tục',
    seoTitle: 'Di sản và văn hóa Bình Định',
    description: 'Bài viết về di tích, lễ hội, nghệ thuật và phong tục của vùng đất Bình Định.'
  },
  {
    id: 'danh-thang-am-thuc',
    title: 'Danh thắng & Ẩm thực',
    short: 'Cảnh đẹp, món ngon và đặc sản quê hương',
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
  places?: { name: string; url: string }[]; // "Xem trên Google Maps" links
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
    "Người viết: Nguyễn Tuấn Kiệt, Ayoya Shop.",
    "Phần lịch sử viết theo các nguồn đã dẫn; phần võ đường là ký ức của người viết."
  ],
  "places": [
    {
      "name": "Bảo tàng Quang Trung",
      "url": "https://www.google.com/maps/search/?api=1&query=B%E1%BA%A3o%20t%C3%A0ng%20Quang%20Trung%2C%20T%C3%A2y%20S%C6%A1n%2C%20Gia%20Lai"
    }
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
    "Người viết: Nguyễn Tuấn Kiệt, Ayoya Shop.",
    "Phần lịch sử viết theo các nguồn đã dẫn, một số mốc năm giữa các tài liệu có thể chênh nhau; phần võ đường là câu chuyện của người viết."
  ],
  "places": [
    {
      "name": "Tháp Bánh Ít",
      "url": "https://www.google.com/maps/search/?api=1&query=Th%C3%A1p%20B%C3%A1nh%20%C3%8Dt%2C%20Tuy%20Ph%C6%B0%E1%BB%9Bc"
    },
    {
      "name": "Thành Hoàng Đế",
      "url": "https://www.google.com/maps/search/?api=1&query=Th%C3%A0nh%20Ho%C3%A0ng%20%C4%90%E1%BA%BF%2C%20An%20Nh%C6%A1n"
    },
    {
      "name": "Tháp Cánh Tiên",
      "url": "https://www.google.com/maps/search/?api=1&query=Th%C3%A1p%20C%C3%A1nh%20Ti%C3%AAn%2C%20An%20Nh%C6%A1n"
    },
    {
      "name": "Tháp Đôi",
      "url": "https://www.google.com/maps/search/?api=1&query=Th%C3%A1p%20%C4%90%C3%B4i%2C%20Quy%20Nh%C6%A1n"
    },
    {
      "name": "Bảo tàng Quang Trung",
      "url": "https://www.google.com/maps/search/?api=1&query=B%E1%BA%A3o%20t%C3%A0ng%20Quang%20Trung%2C%20T%C3%A2y%20S%C6%A1n%2C%20Gia%20Lai"
    }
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
    "Người viết: Nguyễn Tuấn Kiệt, Ayoya Shop.",
    "Phần di sản viết theo các nguồn đã dẫn; phần Cổ Nhơn là ký ức của người viết. \"Bình Định\" và tên huyện được dùng theo cách gọi trước khi sắp xếp thành tỉnh Gia Lai mới ngày 1/7/2025."
  ],
  "places": [
    {
      "name": "Bảo tàng Quang Trung",
      "url": "https://www.google.com/maps/search/?api=1&query=B%E1%BA%A3o%20t%C3%A0ng%20Quang%20Trung%2C%20T%C3%A2y%20S%C6%A1n%2C%20Gia%20Lai"
    },
    {
      "name": "Tháp Bánh Ít",
      "url": "https://www.google.com/maps/search/?api=1&query=Th%C3%A1p%20B%C3%A1nh%20%C3%8Dt%2C%20Tuy%20Ph%C6%B0%E1%BB%9Bc"
    }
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
    "Người viết: Nguyễn Tuấn Kiệt, Ayoya Shop.",
    "Bài dùng tên địa phương quen thuộc trước khi sắp xếp. Nay Bình Định thuộc tỉnh Gia Lai; Nhơn Lý thuộc phường Quy Nhơn Đông, Ghềnh Ráng thuộc phường Quy Nhơn Nam."
  ],
  "places": [
    {
      "name": "Eo Gió",
      "url": "https://www.google.com/maps/search/?api=1&query=Eo%20Gi%C3%B3%2C%20Nh%C6%A1n%20L%C3%BD%2C%20Quy%20Nh%C6%A1n"
    },
    {
      "name": "Bãi Kỳ Co",
      "url": "https://www.google.com/maps/search/?api=1&query=K%E1%BB%B3%20Co%2C%20Quy%20Nh%C6%A1n"
    },
    {
      "name": "Mộ Hàn Mặc Tử, Ghềnh Ráng",
      "url": "https://www.google.com/maps/search/?api=1&query=M%E1%BB%99%20H%C3%A0n%20M%E1%BA%B7c%20T%E1%BB%AD%2C%20Gh%E1%BB%81nh%20R%C3%A1ng%2C%20Quy%20Nh%C6%A1n"
    },
    {
      "name": "Đầm Thị Nại",
      "url": "https://www.google.com/maps/search/?api=1&query=%C4%90%E1%BA%A7m%20Th%E1%BB%8B%20N%E1%BA%A1i"
    },
    {
      "name": "Hầm Hô",
      "url": "https://www.google.com/maps/search/?api=1&query=Khu%20du%20l%E1%BB%8Bch%20H%E1%BA%A7m%20H%C3%B4%2C%20T%C3%A2y%20S%C6%A1n"
    }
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
    "Người viết: Nguyễn Tuấn Kiệt, Ayoya Shop.",
    "Thông tin về các võ đường lấy từ những bài báo đã dẫn, đúng tại thời điểm bài báo đăng; hoạt động hiện nay có thể đã thay đổi."
  ],
  "places": [
    {
      "name": "Chùa Long Phước",
      "url": "https://maps.google.com/?cid=2199379125228075480"
    }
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
  "lead": "Trong lịch sử Việt Nam, có những triều đại được nhớ đến bởi thời gian tồn tại lâu dài, có những triều đại được nhắc tên bởi những công trình đồ sộ hay những thành tựu văn hóa rực rỡ. Nhưng cũng có một triều đại, dù chỉ tồn tại trong một khoảng thời gian ngắn, vẫn để lại dấu ấn sâu đậm bởi những biến động lớn lao mà nó tạo nên.",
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
      "text": "Đó là Vương triều Tây Sơn (1778–1802) – triều đại khởi nguồn từ phong trào khởi nghĩa ở vùng đất Tây Sơn, phủ Quy Nhơn, gắn với tên tuổi ba anh em Nguyễn Nhạc, Nguyễn Huệ và Nguyễn Lữ."
    },
    {
      "type": "p",
      "text": "Từ một cuộc nổi dậy ở miền đất võ Bình Định, phong trào Tây Sơn đã phát triển thành một lực lượng chính trị và quân sự có ảnh hưởng trên phạm vi cả nước. Những chiến thắng trước quân Xiêm, quân Thanh, cùng những chủ trương cải cách dưới thời Hoàng đế Quang Trung đã trở thành những dấu mốc quan trọng trong lịch sử dân tộc."
    },
    {
      "type": "p",
      "text": "Hơn hai thế kỷ đã trôi qua, câu chuyện Tây Sơn vẫn còn được nhắc lại qua sử sách, những di tích trên quê hương Bình Định xưa và ký ức văn hóa của người dân đất võ."
    },
    {
      "type": "h2",
      "text": "1. Bối cảnh lịch sử và sự ra đời của phong trào Tây Sơn năm 1771"
    },
    {
      "type": "p",
      "text": "Nửa sau thế kỷ XVIII, Đại Việt rơi vào một giai đoạn khủng hoảng sâu sắc. Đất nước bị chia cắt bởi cục diện Đàng Trong – Đàng Ngoài, quyền lực của các tập đoàn phong kiến suy yếu, trong khi đời sống người dân ngày càng khó khăn bởi thuế khóa, sưu dịch và những cuộc tranh giành quyền lực kéo dài."
    },
    {
      "type": "p",
      "text": "Ở Đàng Trong, chính quyền chúa Nguyễn dưới thời chúa Nguyễn Phúc Thuần gặp nhiều bất ổn. Việc Trương Phúc Loan thao túng triều chính, cùng những chính sách cai trị gây bất bình, khiến mâu thuẫn xã hội ngày càng tích tụ."
    },
    {
      "type": "p",
      "text": "Trong bối cảnh ấy, mùa xuân năm 1771, ba anh em Nguyễn Nhạc, Nguyễn Huệ và Nguyễn Lữ dựng cờ khởi nghĩa tại vùng Tây Sơn, thuộc phủ Quy Nhơn, nay nằm trong địa bàn tỉnh Gia Lai mới, phần Bình Định trước đây."
    },
    {
      "type": "p",
      "text": "Ban đầu, nghĩa quân xây dựng căn cứ ở Tây Sơn thượng đạo, khu vực gắn với vùng An Khê ngày nay. Đây là địa bàn có vị trí chiến lược, thuận lợi cho việc xây dựng lực lượng, liên kết với cư dân miền núi và phát triển phong trào xuống vùng đồng bằng."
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
      "text": "Từ một lực lượng khởi nghĩa địa phương, nghĩa quân Tây Sơn nhanh chóng mở rộng ảnh hưởng. Năm 1773, quân Tây Sơn chiếm được thành Quy Nhơn, tạo nên bước ngoặt quan trọng trong quá trình phát triển của phong trào."
    },
    {
      "type": "p",
      "text": "Điều đáng chú ý là Tây Sơn không chỉ là một cuộc nổi dậy đơn lẻ. Trong hoàn cảnh xã hội nhiều biến động, phong trào đã thu hút sự tham gia của nhiều tầng lớp nhân dân và những nhân vật có tài năng quân sự, chính trị. Những cái tên như Bùi Thị Xuân, Trần Quang Diệu, Võ Văn Dũng, Ngô Văn Sở về sau đã trở thành những nhân vật tiêu biểu trong lịch sử Tây Sơn."
    },
    {
      "type": "p",
      "text": "Từ vùng đất Bình Định, một phong trào khởi nghĩa đã từng bước bước ra khỏi phạm vi địa phương, làm thay đổi cục diện chính trị của cả nước."
    },
    {
      "type": "h2",
      "text": "2. Ba anh em Tây Sơn và sự hình thành một triều đại"
    },
    {
      "type": "p",
      "text": "Ba anh em Nguyễn Nhạc, Nguyễn Huệ và Nguyễn Lữ là những nhân vật trung tâm trong buổi đầu của phong trào Tây Sơn. Tuy cùng chung một sự nghiệp khởi nghĩa, mỗi người lại đảm nhận những vai trò khác nhau trong quá trình xây dựng và mở rộng thế lực."
    },
    {
      "type": "p",
      "text": "Nguyễn Nhạc là người anh cả, giữ vai trò quan trọng trong việc khởi dựng và tổ chức lực lượng ban đầu. Năm 1778, ông lên ngôi Hoàng đế, lấy niên hiệu Thái Đức, đánh dấu sự hình thành chính thức của vương triều Tây Sơn."
    },
    {
      "type": "p",
      "text": "Nguyễn Huệ, người em nổi bật về tài năng quân sự, trở thành vị tướng chủ chốt trong nhiều chiến dịch lớn. Tên tuổi của ông gắn liền với chiến thắng Rạch Gầm – Xoài Mút năm 1785 và đại thắng quân Thanh mùa xuân năm 1789. Sau khi lên ngôi Hoàng đế năm 1788, ông lấy niên hiệu Quang Trung."
    },
    {
      "type": "p",
      "text": "Nguyễn Lữ cũng giữ vai trò trong bộ máy chính quyền và hoạt động quân sự của Tây Sơn, đặc biệt tại khu vực Gia Định."
    },
    {
      "type": "p",
      "text": "Trong quá trình phát triển, phong trào Tây Sơn từng bước hình thành một chính quyền có phạm vi ảnh hưởng rộng lớn. Tuy nhiên, không nên hình dung vương triều này như một bộ máy thống nhất, ổn định ngay từ đầu. Nội bộ Tây Sơn có những biến động và phân chia quyền lực giữa các thủ lĩnh, nhất là sau khi phong trào giành được những thắng lợi lớn."
    },
    {
      "type": "p",
      "text": "[Bảo tàng Lịch sử Quốc gia](https://baotanglichsu.vn/en/Articles/4204/tay-son-dynasty-1778-1802-ad) ghi triều Tây Sơn trải qua ba đời vua: Nguyễn Nhạc, Nguyễn Huệ và Nguyễn Quang Toản."
    },
    {
      "type": "p",
      "text": "Đó cũng là một trong những đặc điểm đáng chú ý khi nghiên cứu lịch sử triều đại này: Tây Sơn vừa là một phong trào khởi nghĩa có sức lan tỏa mạnh mẽ, vừa là một chính quyền quân chủ được hình thành trong bối cảnh chiến tranh và biến động liên tục."
    },
    {
      "type": "h2",
      "text": "3. Những chiến công làm nên tên tuổi Tây Sơn"
    },
    {
      "type": "p",
      "text": "Từ một phong trào khởi nghĩa ở miền Trung, quân Tây Sơn đã tạo nên những bước ngoặt quân sự quan trọng. Trong đó, ba sự kiện nổi bật nhất là quá trình lật đổ các chính quyền phong kiến cũ, chiến thắng Rạch Gầm – Xoài Mút và đại thắng Ngọc Hồi – Đống Đa."
    },
    {
      "type": "h3",
      "text": "Lật đổ các tập đoàn phong kiến, làm thay đổi cục diện đất nước"
    },
    {
      "type": "p",
      "text": "Năm 1777, quân Tây Sơn đánh đổ chính quyền chúa Nguyễn ở Đàng Trong. Đây là một bước ngoặt lớn, dù lực lượng Nguyễn Ánh vẫn tiếp tục tồn tại và về sau trở thành đối thủ lâu dài của Tây Sơn."
    },
    {
      "type": "p",
      "text": "Năm 1786, dưới sự chỉ huy của Nguyễn Huệ, quân Tây Sơn tiến ra Bắc, lật đổ chính quyền chúa Trịnh và đưa vua Lê trở lại nắm quyền trên danh nghĩa."
    },
    {
      "type": "p",
      "text": "Cục diện phân chia Đàng Trong – Đàng Ngoài từng tồn tại trong thời gian dài bị phá vỡ, mở ra một bước ngoặt lớn trong tiến trình thống nhất đất nước."
    },
    {
      "type": "h3",
      "text": "Chiến thắng Rạch Gầm – Xoài Mút năm 1785"
    },
    {
      "type": "p",
      "text": "Một trong những chiến công tiêu biểu nhất của Nguyễn Huệ là trận Rạch Gầm – Xoài Mút, diễn ra vào tháng 1 năm 1785 trên sông Tiền, thuộc vùng Mỹ Tho ngày nay."
    },
    {
      "type": "p",
      "text": "Cuối năm 1784, quân Xiêm tiến vào Gia Định với lực lượng được sử liệu thường ghi khoảng 5 vạn quân, phối hợp với lực lượng của Nguyễn Ánh. Trước tình thế đó, Nguyễn Huệ đưa quân vào miền Nam, lựa chọn khu vực Rạch Gầm – Xoài Mút để bố trí trận địa."
    },
    {
      "type": "p",
      "text": "Ông tận dụng địa hình sông nước, bố trí lực lượng phục kích và tổ chức tiến công khi đối phương lọt vào khu vực đã chuẩn bị."
    },
    {
      "type": "p",
      "text": "Trận đánh diễn ra quyết liệt, quân Xiêm chịu tổn thất nặng nề và phải rút khỏi Gia Định."
    },
    {
      "type": "p",
      "text": "Chiến thắng Rạch Gầm – Xoài Mút không chỉ bảo vệ vùng đất phía Nam mà còn cho thấy khả năng tổ chức chiến dịch, lựa chọn địa hình và điều khiển lực lượng rất linh hoạt của Nguyễn Huệ."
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
      "text": "Đại thắng Ngọc Hồi – Đống Đa mùa xuân Kỷ Dậu 1789"
    },
    {
      "type": "p",
      "text": "Nếu Rạch Gầm – Xoài Mút là dấu son trên chiến trường phương Nam, thì chiến thắng Ngọc Hồi – Đống Đa năm 1789 là một trong những trang sử rực rỡ nhất của phong trào Tây Sơn."
    },
    {
      "type": "p",
      "text": "Cuối năm 1788, quân Thanh tiến vào nước ta với danh nghĩa giúp Lê Chiêu Thống khôi phục quyền lực. Trước tình thế nguy cấp, Nguyễn Huệ lên ngôi Hoàng đế tại Phú Xuân, lấy niên hiệu Quang Trung, rồi nhanh chóng tổ chức cuộc tiến quân ra Bắc."
    },
    {
      "type": "p",
      "text": "Cuộc hành quân thần tốc của nghĩa quân Tây Sơn đã trở thành một dấu ấn đặc biệt trong lịch sử quân sự Việt Nam. Quang Trung tổ chức lực lượng, động viên quân sĩ và triển khai kế hoạch tiến công trong thời gian rất ngắn."
    },
    {
      "type": "p",
      "text": "Từ đêm giao thừa đến mùng 5 Tết Kỷ Dậu, quân Tây Sơn liên tiếp tiến công các vị trí quan trọng của quân Thanh. Những trận đánh tại Hà Hồi, Ngọc Hồi và khu vực Đống Đa khiến đội quân xâm lược nhanh chóng tan rã, tướng Tôn Sĩ Nghị phải bỏ chạy khỏi Thăng Long."
    },
    {
      "type": "p",
      "text": "Chiến thắng này đã bảo vệ nền độc lập của đất nước và đưa tên tuổi Hoàng đế Quang Trung trở thành một trong những biểu tượng lớn của lịch sử chống ngoại xâm Việt Nam."
    },
    {
      "type": "p",
      "text": "Điều làm nên giá trị của chiến thắng không chỉ là tốc độ hành quân hay sức mạnh tiến công, mà còn là khả năng nắm bắt thời cơ, tổ chức lực lượng và quyết đoán trong chỉ huy quân sự."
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
      "text": "4. Hoàng đế Quang Trung và những chủ trương xây dựng đất nước"
    },
    {
      "type": "p",
      "text": "Sau những chiến thắng quân sự, Quang Trung đứng trước một nhiệm vụ không kém phần khó khăn: ổn định đất nước sau nhiều thập kỷ chiến tranh và xây dựng một chính quyền đủ sức duy trì nền độc lập vừa giành được."
    },
    {
      "type": "p",
      "text": "Trong thời gian trị vì từ năm 1788 đến năm 1792, ông đã đề ra nhiều chủ trương trên các lĩnh vực kinh tế, văn hóa, giáo dục và tổ chức nhà nước."
    },
    {
      "type": "h3",
      "text": "Khôi phục sản xuất, phát triển nông nghiệp"
    },
    {
      "type": "p",
      "text": "Sau nhiều năm chiến tranh, ruộng đất bị bỏ hoang, dân cư ly tán, sản xuất nông nghiệp suy giảm. Chính sách khuyến nông của triều đình hướng đến việc đưa dân lưu tán trở về quê cũ, khôi phục sản xuất và ổn định đời sống."
    },
    {
      "type": "p",
      "text": "Chiếu khuyến nông là một trong những văn bản thể hiện rõ chủ trương này. Hiện Bảo tàng Lịch sử Quốc gia còn lưu giữ [văn bản lệnh thi hành chiếu khuyến nông](https://baotanglichsu.vn/vi/Articles/3101/18710/van-ban-quang-trung-luu-giu-tai-bao-tang-lich-su-quoc-gia.html), ban hành năm 1790 dưới niên hiệu Quang Trung."
    },
    {
      "type": "p",
      "text": "Đây là một tư liệu có giá trị, cho thấy những chủ trương khôi phục kinh tế không chỉ dừng lại ở lời kêu gọi mà đã được cụ thể hóa bằng văn bản hành chính."
    },
    {
      "type": "h3",
      "text": "Đề cao chữ Nôm và phát triển giáo dục"
    },
    {
      "type": "p",
      "text": "Một dấu ấn đáng chú ý trong chính sách văn hóa của Quang Trung là chủ trương đề cao chữ Nôm, thể hiện nỗ lực khẳng định bản sắc văn hóa dân tộc trong hoạt động của triều đình."
    },
    {
      "type": "p",
      "text": "Ông trọng dụng La Sơn Phu tử Nguyễn Thiếp, giao cho ông tham gia những công việc liên quan đến giáo dục và học thuật. Sùng Chính thư viện được thành lập với mục tiêu góp phần phát triển việc học và dịch thuật kinh sách."
    },
    {
      "type": "p",
      "text": "Những chủ trương này cho thấy triều đình Tây Sơn đã quan tâm đến việc xây dựng nền tảng văn hóa, giáo dục bên cạnh nhiệm vụ quân sự."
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
      "text": "Tuy nhiên, do thời gian trị vì của Quang Trung ngắn, nhiều kế hoạch cải cách chưa có đủ điều kiện để triển khai sâu rộng và đánh giá đầy đủ kết quả lâu dài."
    },
    {
      "type": "h3",
      "text": "Trọng dụng nhân tài"
    },
    {
      "type": "p",
      "text": "Trong quá trình xây dựng chính quyền, Quang Trung tìm cách thu hút và sử dụng những người có tài năng, kể cả các sĩ phu từng phục vụ triều Lê."
    },
    {
      "type": "p",
      "text": "Nguyễn Thiếp, Ngô Thì Nhậm, Phan Huy Ích là những nhân vật tiêu biểu được trọng dụng trong thời kỳ này."
    },
    {
      "type": "p",
      "text": "Việc tìm kiếm người tài từ nhiều nguồn khác nhau phản ánh nhu cầu cấp thiết của một chính quyền mới: không chỉ cần những vị tướng giỏi trên chiến trường, mà còn cần những người có kiến thức và năng lực để tổ chức, điều hành đất nước."
    },
    {
      "type": "p",
      "text": "Nhìn lại, những chủ trương của Quang Trung cho thấy ông không chỉ là một nhà quân sự xuất sắc. Ông còn nhận thức được rằng chiến thắng trên chiến trường mới chỉ là bước đầu; muốn giữ vững nền độc lập, đất nước cần được phục hồi về kinh tế, ổn định về chính trị và phát triển về văn hóa, giáo dục."
    },
    {
      "type": "h2",
      "text": "5. Vì sao vương triều Tây Sơn nhanh chóng suy yếu?"
    },
    {
      "type": "p",
      "text": "Năm 1792, Hoàng đế Quang Trung đột ngột qua đời. Sự ra đi của ông là tổn thất lớn đối với triều đình Tây Sơn, bởi ông là nhân vật có uy tín và vai trò đặc biệt trong việc điều hành chính quyền cũng như tổ chức quân sự."
    },
    {
      "type": "p",
      "text": "Người kế vị là Nguyễn Quang Toản, lên ngôi với niên hiệu Cảnh Thịnh khi tuổi đời còn trẻ. Trong bối cảnh nội bộ triều đình tồn tại những mâu thuẫn, các thế lực chống đối vẫn tiếp tục hoạt động, chính quyền Tây Sơn ngày càng gặp nhiều khó khăn."
    },
    {
      "type": "p",
      "text": "Ở phía Nam, Nguyễn Ánh từng bước củng cố lực lượng, mở rộng địa bàn kiểm soát và tiến hành nhiều chiến dịch nhằm đánh bại Tây Sơn."
    },
    {
      "type": "p",
      "text": "Những bất ổn trong nội bộ, khó khăn về tổ chức và sức ép quân sự kéo dài khiến triều đình Tây Sơn ngày càng suy yếu."
    },
    {
      "type": "p",
      "text": "Năm 1801, Nguyễn Ánh chiếm được Phú Xuân. Năm 1802, ông tiến ra Bắc và đánh bại chính quyền Tây Sơn. Nguyễn Quang Toản bị bắt, triều đại Tây Sơn kết thúc."
    },
    {
      "type": "p",
      "text": "Một triều đại từng làm thay đổi cục diện đất nước, lập nên những chiến công vang dội và nuôi dưỡng nhiều khát vọng cải cách đã khép lại sau hơn hai thập kỷ tồn tại."
    },
    {
      "type": "p",
      "text": "Sự sụp đổ ấy cũng để lại một bài học lịch sử: tài năng của một cá nhân có thể tạo nên bước ngoặt lớn, nhưng để duy trì một triều đại, cần có một hệ thống chính quyền ổn định, sự kế tục vững vàng và khả năng giải quyết những mâu thuẫn bên trong."
    },
    {
      "type": "h2",
      "text": "6. Di sản Tây Sơn còn lưu dấu trên quê hương Bình Định xưa"
    },
    {
      "type": "p",
      "text": "Dù triều đại Tây Sơn đã kết thúc từ năm 1802, những dấu tích lịch sử và ký ức văn hóa gắn với phong trào này vẫn được lưu giữ trên vùng đất Bình Định trước đây."
    },
    {
      "type": "p",
      "text": "Đây không chỉ là những địa điểm tham quan, mà còn là những không gian giúp người hôm nay hiểu thêm về nguồn gốc, con người và một giai đoạn đặc biệt trong lịch sử dân tộc."
    },
    {
      "type": "h3",
      "text": "Bảo tàng Quang Trung – Nơi lưu giữ ký ức về người anh hùng áo vải"
    },
    {
      "type": "p",
      "text": "Tọa lạc tại vùng đất Tây Sơn, Bảo tàng Quang Trung là địa chỉ quan trọng để tìm hiểu về phong trào khởi nghĩa và triều đại Tây Sơn."
    },
    {
      "type": "p",
      "text": "Nơi đây trưng bày nhiều tư liệu, hiện vật liên quan đến ba anh em Tây Sơn, Hoàng đế Quang Trung và những chiến công của nghĩa quân."
    },
    {
      "type": "p",
      "text": "Năm 2014, khu di tích Đền thờ Tây Sơn Tam Kiệt, gồm Điện thờ Tây Sơn và bến Trường Trầu, được [xếp hạng di tích quốc gia đặc biệt](https://nhandan.vn/post-796965.html)."
    },
    {
      "type": "p",
      "text": "Khu di tích còn có những hình ảnh quen thuộc như [cây me cổ thụ và giếng nước](https://baovanhoa.vn/di-san/ve-bao-tang-quang-trung-tham-cay-me-gieng-co-cua-nha-tay-son-13686.html) được người dân địa phương gắn với ký ức về quê nhà của gia đình Tây Sơn."
    },
    {
      "type": "p",
      "text": "Tương truyền, cây me và giếng nước do cụ Hồ Phi Phúc, thân sinh ba anh em Tây Sơn, trồng và đào trong vườn nhà."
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
      "type": "p",
      "text": "Đối với những người muốn tìm hiểu sâu hơn về lịch sử vùng đất này, Bảo tàng Quang Trung là một điểm đến không nên bỏ qua."
    },
    {
      "type": "h3",
      "text": "Đàn tế Trời Đất – Dấu ấn tâm linh trong ký ức Tây Sơn"
    },
    {
      "type": "p",
      "text": "Đàn tế Trời Đất tại khu vực núi Ấn Sơn là một địa điểm gắn với truyền thuyết và ký ức lịch sử về phong trào Tây Sơn."
    },
    {
      "type": "p",
      "text": "[Theo truyền thuyết địa phương](https://thanhnien.vn/tham-dan-te-troi-dat-noi-troi-trao-xa-tac-cho-nha-tay-son-185251016163752311.htm), nơi đây gắn với nghi lễ tế cáo trời đất của nghĩa quân trước khi tiến hành sự nghiệp lớn."
    },
    {
      "type": "p",
      "text": "Cũng theo truyền thuyết, Nguyễn Nhạc có được quả ấn khắc bốn chữ \"Sơn hà xã tắc\" tại ngọn núi này, từ đó núi mang tên Ấn Sơn. Công trình Đàn tế Trời Đất (còn gọi là Đài Kính Thiên) mà du khách thấy ngày nay được xây từ năm 2011 và hoàn thành năm 2012."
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
      "text": "Võ cổ truyền Bình Định – Mạch nối từ truyền thống đến hiện tại"
    },
    {
      "type": "p",
      "text": "Nhắc đến Tây Sơn, không thể không nhắc đến truyền thống võ học của vùng đất Bình Định."
    },
    {
      "type": "p",
      "text": "Phong trào Tây Sơn gắn với hình ảnh những người anh hùng xuất thân từ miền đất võ, những cuộc hành quân thần tốc và các chiến công quân sự vang dội. Những câu chuyện ấy đã góp phần bồi đắp niềm tự hào về truyền thống thượng võ của người dân địa phương."
    },
    {
      "type": "p",
      "text": "Ngày nay, võ cổ truyền Bình Định vẫn được truyền dạy qua các võ đường, câu lạc bộ và những lò võ gia truyền. Các bài quyền, bài roi, kỹ thuật sử dụng binh khí cùng tinh thần kỷ luật, kiên trì tiếp tục được gìn giữ và phát triển."
    },
    {
      "type": "p",
      "text": "Bạn có thể tìm hiểu sâu hơn qua bài viết [Những võ đường nổi tiếng ở Bình Định: Nơi lưu giữ tinh hoa võ học](/dat-vo-binh-dinh/nhung-vo-duong-noi-tieng-o-binh-dinh) để khám phá những địa chỉ đang góp phần duy trì truyền thống võ thuật của vùng đất này."
    },
    {
      "type": "h2",
      "text": "7. Từ hào khí Tây Sơn đến bản sắc đất võ hôm nay"
    },
    {
      "type": "p",
      "text": "Lịch sử Tây Sơn không chỉ được ghi nhớ bằng những chiến thắng trên chiến trường. Giá trị của phong trào còn nằm ở sức mạnh của một vùng đất đã sản sinh ra những con người có ý chí, bản lĩnh và khát vọng làm nên việc lớn."
    },
    {
      "type": "p",
      "text": "Từ vùng Tây Sơn thượng đạo đến phủ thành Quy Nhơn, từ những bước chân khởi nghĩa đầu tiên đến chiến thắng Ngọc Hồi – Đống Đa, hành trình của phong trào Tây Sơn đã để lại dấu ấn sâu sắc trong lịch sử Việt Nam."
    },
    {
      "type": "p",
      "text": "Ngày nay, khi trở về vùng đất Bình Định xưa, người ta vẫn có thể tìm thấy những dấu tích của một thời đại qua bảo tàng, di tích, lễ hội, võ đường và những câu chuyện được truyền từ thế hệ này sang thế hệ khác."
    },
    {
      "type": "p",
      "text": "Có lẽ điều đáng quý nhất mà lịch sử Tây Sơn để lại không chỉ là niềm tự hào về những chiến công, mà còn là lời nhắc nhở về ý chí vượt lên hoàn cảnh, tinh thần đoàn kết và trách nhiệm đối với vận mệnh đất nước."
    },
    {
      "type": "p",
      "text": "Đất võ Bình Định không chỉ có những đường quyền, thế võ. Nơi đây còn lưu giữ ký ức về một phong trào đã làm nên một triều đại và góp phần viết nên những trang sử quan trọng của dân tộc."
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
    "Người viết: Nguyễn Tuấn Kiệt, Ayoya Shop.",
    "Những chi tiết ghi \"tương truyền\" là truyền thuyết, không phải sử liệu đã kiểm chứng."
  ],
  "places": [
    {
      "name": "Bảo tàng Quang Trung",
      "url": "https://www.google.com/maps/search/?api=1&query=B%E1%BA%A3o%20t%C3%A0ng%20Quang%20Trung%2C%20T%C3%A2y%20S%C6%A1n%2C%20Gia%20Lai"
    },
    {
      "name": "Đàn tế Trời Đất",
      "url": "https://www.google.com/maps/search/?api=1&query=%C4%90%C3%A0n%20t%E1%BA%BF%20Tr%E1%BB%9Di%20%C4%90%E1%BA%A5t%20T%C3%A2y%20S%C6%A1n"
    },
    {
      "name": "An Khê Đình",
      "url": "https://www.google.com/maps/search/?api=1&query=An%20Kh%C3%AA%20%C4%90%C3%ACnh%2C%20An%20Kh%C3%AA%2C%20Gia%20Lai"
    },
    {
      "name": "Thành Hoàng Đế",
      "url": "https://www.google.com/maps/search/?api=1&query=Th%C3%A0nh%20Ho%C3%A0ng%20%C4%90%E1%BA%BF%2C%20An%20Nh%C6%A1n"
    },
    {
      "name": "Di tích Rạch Gầm – Xoài Mút",
      "url": "https://www.google.com/maps/search/?api=1&query=Di%20t%C3%ADch%20chi%E1%BA%BFn%20th%E1%BA%AFng%20R%E1%BA%A1ch%20G%E1%BA%A7m%20Xo%C3%A0i%20M%C3%BAt"
    },
    {
      "name": "Gò Đống Đa (Hà Nội)",
      "url": "https://www.google.com/maps/search/?api=1&query=G%C3%B2%20%C4%90%E1%BB%91ng%20%C4%90a%2C%20H%C3%A0%20N%E1%BB%99i"
    }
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
  "lead": "Nếu võ cổ truyền làm nên khí phách của đất Bình Định, thì Bài chòi lại mang đến một sắc thái khác: mộc mạc, dí dỏm mà sâu lắng. Đó là tiếng hô ngân nga giữa sân làng, là những câu thơ khiến người nghe bật cười, là tiếng mõ vang lên từ những chiếc chòi tre trong ngày hội đầu xuân.",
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
      "text": "Bài chòi không chỉ là một trò chơi dân gian. Qua thời gian, từ sinh hoạt cộng đồng, loại hình này đã phát triển thành một nghệ thuật diễn xướng độc đáo, kết hợp thơ ca, âm nhạc, ứng tác và diễn xuất. Trong đó, Bình Định là một trong những vùng đất tiêu biểu đã góp phần gìn giữ và phát triển nghệ thuật Bài chòi ở miền Trung."
    },
    {
      "type": "p",
      "text": "Năm 2014, Nghệ thuật Bài chòi Bình Định [được đưa vào Danh mục di sản văn hóa phi vật thể quốc gia](https://dsvh.gov.vn/nghe-thuat-bai-choi-binh-dinh-1194). Đến ngày 7/12/2017, Nghệ thuật Bài chòi Trung Bộ Việt Nam [được UNESCO ghi danh](https://ich.unesco.org/en/RL/the-art-of-bai-choi-in-central-viet-nam-01222) vào Danh sách Di sản văn hóa phi vật thể đại diện của nhân loại."
    },
    {
      "type": "p",
      "text": "Đằng sau danh hiệu ấy không chỉ là những giá trị nghệ thuật, mà còn là câu chuyện về một cộng đồng đã biết gửi tiếng nói, tâm tư và nếp sống của mình vào những câu hát dân gian."
    },
    {
      "type": "h2",
      "text": "1. Bài chòi bắt nguồn từ đâu? Câu chuyện về những chiếc chòi canh rẫy"
    },
    {
      "type": "p",
      "text": "Cho đến nay, [nguồn gốc chính xác của Bài chòi](https://baochinhphu.vn/vai-net-ve-nguon-goc-nghe-thuat-bai-choi-102231461.htm) vẫn còn những cách lý giải khác nhau. Một trong những câu chuyện được lưu truyền rộng rãi ở miền Trung kể rằng, thuở trước, khi người dân khai phá đất đai, làm nương rẫy ở những vùng ven rừng, thú dữ thường xuống phá hoại hoa màu."
    },
    {
      "type": "p",
      "text": "Để bảo vệ mùa màng, người dân dựng những chiếc chòi cao bằng tre, nứa và tranh lá. Từ các chòi canh nằm gần nhau, họ có thể quan sát, báo hiệu và hỗ trợ nhau khi có thú rừng xuất hiện."
    },
    {
      "type": "p",
      "text": "Những đêm dài canh rẫy, con người không chỉ cần sự cảnh giác mà còn cần một cách để xua đi nỗi buồn tẻ. Tiếng gọi, tiếng hát, những câu đối đáp giữa các chòi dần trở thành một hình thức sinh hoạt vui chơi. Từ đó, theo cách lý giải dân gian, trò chơi đánh Bài chòi được hình thành và phát triển."
    },
    {
      "type": "p",
      "text": "Cần hiểu rằng đây là câu chuyện truyền miệng về nguồn gốc, chưa phải một kết luận lịch sử đã được xác định chắc chắn. Điều có thể thấy rõ hơn là Bài chòi đã gắn bó lâu đời với đời sống cộng đồng các tỉnh miền Trung, đặc biệt phát triển mạnh ở vùng Bình Định."
    },
    {
      "type": "p",
      "text": "Từ những sinh hoạt ban đầu, Bài chòi dần vượt khỏi phạm vi một trò chơi. Người dẫn cuộc chơi không chỉ gọi tên quân bài mà còn biết hát, biết kể chuyện, biết ứng tác và tạo tiếng cười. Những câu hô ngắn được mở rộng thành những câu thai có vần điệu, có nội dung và giàu tính biểu cảm."
    },
    {
      "type": "p",
      "text": "Chính quá trình sáng tạo ấy đã làm nên một loại hình nghệ thuật dân gian mang bản sắc riêng."
    },
    {
      "type": "h2",
      "text": "2. Hội đánh Bài chòi diễn ra như thế nào?"
    },
    {
      "type": "p",
      "text": "Hình dung một hội Bài chòi ngày Tết, ta sẽ thấy một khoảng sân rộng, những chiếc chòi tre lợp tranh được dựng thành hình chữ U. Ở giữa là không gian dành cho người điều khiển cuộc chơi và phần nhạc đệm. Xung quanh là người dân, người xem và những chòi dành cho người tham gia."
    },
    {
      "type": "p",
      "text": "Tùy từng địa phương và cách tổ chức, [hội chơi thường có 9 hoặc 11 chòi](https://dsvh.gov.vn/nghe-thuat-bai-choi-binh-dinh-1194). Chiếc chòi ở đáy chữ U được gọi là chòi Cái, nơi anh Hiệu hoặc chị Hiệu điều hành cuộc chơi."
    },
    {
      "type": "p",
      "text": "Theo [Cục Di sản văn hóa](https://dsvh.gov.vn/nghe-thuat-bai-choi-binh-dinh-1194), ở Bình Định, hội thường mở dịp đầu xuân tại sân đình hoặc khoảng đất rộng gần khu dân cư. Anh Hiệu rút thẻ bài trong ống rồi hô."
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
      "text": "Bài chòi sử dụng bộ bài dân gian với những quân bài mang tên gọi, hình vẽ và ý nghĩa riêng. Các quân bài thường được chia thành ba pho: Văn, Vạn và Sách. Một số tên quân bài quen thuộc có thể kể đến như Nhứt Nọc, Nhì Nghèo, Ba Gà, Tứ Tượng, Bạch Huê..."
    },
    {
      "type": "p",
      "text": "Khi bắt đầu cuộc chơi, mỗi chòi nhận những quân bài theo thể lệ của hội. Trong cách chơi phổ biến, người tham gia có ba quân bài và chờ xem những quân bài nào được anh hoặc chị Hiệu xướng lên."
    },
    {
      "type": "p",
      "text": "Điều thú vị là người dẫn cuộc chơi thường không đơn giản đọc thẳng tên quân bài. Thay vào đó, họ dùng những câu hát, câu thơ có tính gợi ý, ẩn dụ hoặc chơi chữ để người nghe suy đoán. Đó chính là phần hô thai làm nên sức hấp dẫn đặc biệt của Bài chòi."
    },
    {
      "type": "p",
      "text": "Khi nghe thấy quân bài mình có, người chơi báo hiệu theo quy ước của hội. Chòi nào có đủ các quân bài cần thiết trước sẽ được nhận phần thưởng mang tính vui xuân."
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
      "text": "Anh Hiệu – linh hồn của hội Bài chòi"
    },
    {
      "type": "p",
      "text": "Nếu phải chọn một nhân vật tiêu biểu nhất của hội Bài chòi, đó chính là anh Hiệu hoặc chị Hiệu."
    },
    {
      "type": "p",
      "text": "Họ vừa là người điều khiển cuộc chơi, vừa là người biểu diễn. Một anh Hiệu giỏi phải thuộc nhiều câu ca dao, tục ngữ, thơ vè, nắm vững các làn điệu dân gian và có khả năng ứng biến nhanh nhạy trước những tình huống bất ngờ."
    },
    {
      "type": "p",
      "text": "Có lúc, câu hô mang đến tiếng cười bởi một lối nói dí dỏm. Có lúc, nó khiến người nghe suy ngẫm bởi một lời nhắc nhở về đạo nghĩa, tình thân hay cách đối nhân xử thế."
    },
    {
      "type": "p",
      "text": "Anh Hiệu không chỉ cần giọng hát tốt. Người nghệ nhân còn phải biết nhấn nhá, ngắt nhịp, diễn xuất bằng ánh mắt, cử chỉ và tạo sự kết nối với người chơi bên dưới."
    },
    {
      "type": "p",
      "text": "Có thể nói, nếu những chiếc chòi tạo nên không gian của hội chơi, thì anh Hiệu chính là người thổi hồn vào không gian ấy."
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
      "text": "3. Câu hô thai – nơi trí tuệ dân gian gặp gỡ tiếng cười"
    },
    {
      "type": "p",
      "text": "Điều khiến Bài chòi khác biệt với nhiều trò chơi dân gian khác nằm ở những câu hô thai."
    },
    {
      "type": "p",
      "text": "Một quân bài được rút ra có thể trở thành điểm khởi đầu cho một câu chuyện ngắn, một câu thơ lục bát, một lời đối đáp hoặc một đoạn hát đầy tính ẩn dụ. Người nghe phải chú ý đến từng chữ, từng hình ảnh và những liên tưởng mà người hô gửi gắm."
    },
    {
      "type": "p",
      "text": "Có những câu hô khiến cả sân hội bật cười vì sự hóm hỉnh. Có câu lại gợi lên hình ảnh quen thuộc của làng quê, ruộng đồng, tình nghĩa vợ chồng hay công ơn cha mẹ."
    },
    {
      "type": "p",
      "text": "Nội dung Bài chòi thường gần gũi với đời sống người dân. Đó có thể là lời ca ngợi tình yêu quê hương, lòng hiếu thảo, sự thủy chung; cũng có thể là những câu châm biếm thói tham lam, ích kỷ, lười biếng hay cách sống thiếu tình nghĩa."
    },
    {
      "type": "p",
      "text": "Cái hay của câu hô thai không chỉ nằm ở vần điệu. Đó còn là khả năng dùng những hình ảnh bình dị để nói những điều sâu xa."
    },
    {
      "type": "p",
      "text": "Một câu ca dao có thể trở thành lời nhắc nhở. Một câu nói đùa có thể chứa đựng bài học về cách sống. Một hình ảnh tưởng như rất đời thường lại có thể khiến người nghe liên tưởng đến cả một câu chuyện."
    },
    {
      "type": "p",
      "text": "Bởi vậy, Bài chòi không đơn thuần giúp người ta giải trí. Nó còn là một cách để cộng đồng kể chuyện về chính mình, truyền lại những kinh nghiệm sống và những chuẩn mực ứng xử qua nhiều thế hệ."
    },
    {
      "type": "h2",
      "text": "4. Âm nhạc và những làn điệu làm nên bản sắc Bài chòi"
    },
    {
      "type": "p",
      "text": "Bài chòi không chỉ có lời ca mà còn có một không gian âm nhạc riêng."
    },
    {
      "type": "p",
      "text": "Trong hội chơi truyền thống, tiếng đàn nhị, kèn bóp, trống chiến và song loan thường được sử dụng để đệm cho phần hô hát. Nhịp trống, tiếng đàn và giọng người nghệ nhân hòa quyện, tạo nên không khí vừa rộn ràng, vừa có lúc sâu lắng."
    },
    {
      "type": "p",
      "text": "Qua quá trình phát triển, nghệ thuật Bài chòi hình thành nhiều làn điệu và cách thể hiện khác nhau. Trong số đó có thể kể đến Xuân nữ, Xàng xê, Cổ bản và Hò Quảng."
    },
    {
      "type": "p",
      "text": "Mỗi làn điệu có sắc thái riêng. Có điệu ngân nga, mềm mại; có điệu mang tiết tấu nhanh, rộn ràng; có điệu phù hợp với những đoạn kể chuyện hoặc thể hiện tâm trạng nhân vật."
    },
    {
      "type": "p",
      "text": "Sự phong phú ấy giúp Bài chòi không bị giới hạn trong một kiểu hô hát duy nhất. Người nghệ nhân có thể thay đổi cách thể hiện tùy theo nội dung, không khí cuộc chơi và sự tương tác với người nghe."
    },
    {
      "type": "p",
      "text": "Đó cũng là lý do một hội Bài chòi có thể kéo dài mà không trở nên đơn điệu. Mỗi lần rút bài, mỗi câu hô lại mở ra một tình huống mới."
    },
    {
      "type": "h2",
      "text": "5. Bài chòi không chỉ là trò chơi ngày Tết"
    },
    {
      "type": "p",
      "text": "Trong đời sống văn hóa miền Trung, Bài chòi tồn tại với [hai hình thức chính](https://ich.unesco.org/en/RL/the-art-of-bai-choi-in-central-viet-nam-01222): trò chơi Bài chòi và trình diễn Bài chòi."
    },
    {
      "type": "p",
      "text": "Ở hình thức thứ nhất, người dân tham gia hội chơi, ngồi trong những chiếc chòi và chờ nghe anh Hiệu hô thai. Đây là không gian sinh hoạt cộng đồng thường được tổ chức vào dịp Tết hoặc những ngày hội làng."
    },
    {
      "type": "p",
      "text": "Ở hình thức thứ hai, nghệ nhân trình diễn Bài chòi bằng lời ca, điệu hát, diễn xuất và âm nhạc. Người biểu diễn có thể đứng trên chiếu, di chuyển giữa các địa điểm hoặc tham gia những buổi trình diễn phục vụ cộng đồng."
    },
    {
      "type": "p",
      "text": "Từ nền tảng nghệ thuật dân gian ấy, Bài chòi còn phát triển thành những hình thức biểu diễn sân khấu, trong đó có ca kịch Bài chòi."
    },
    {
      "type": "p",
      "text": "Như vậy, Bài chòi không đứng yên trong một không gian hay một thời điểm. Nó có thể hiện diện giữa sân đình ngày Tết, trong một buổi biểu diễn nghệ thuật hoặc trong hoạt động truyền dạy tại trường học, câu lạc bộ và cộng đồng."
    },
    {
      "type": "p",
      "text": "Sự chuyển biến ấy cho thấy sức sống của một di sản không chỉ nằm ở việc bảo tồn nguyên trạng những gì thuộc về quá khứ, mà còn ở khả năng tiếp tục được thực hành và sáng tạo trong đời sống hôm nay."
    },
    {
      "type": "h2",
      "text": "6. Từ Bình Định đến di sản văn hóa của nhân loại"
    },
    {
      "type": "p",
      "text": "Ngày 25/8/2014, Nghệ thuật Bài chòi Bình Định được Bộ Văn hóa, Thể thao và Du lịch đưa vào Danh mục di sản văn hóa phi vật thể quốc gia."
    },
    {
      "type": "p",
      "text": "Ba năm sau, ngày 7/12/2017, Nghệ thuật Bài chòi Trung Bộ Việt Nam được UNESCO ghi danh vào Danh sách Di sản văn hóa phi vật thể đại diện của nhân loại."
    },
    {
      "type": "p",
      "text": "Điều cần nhấn mạnh là danh hiệu UNESCO dành cho nghệ thuật Bài chòi Trung Bộ Việt Nam, một di sản có phạm vi thực hành rộng ở nhiều tỉnh miền Trung, chứ không phải chỉ riêng Bình Định."
    },
    {
      "type": "p",
      "text": "Tuy nhiên, Bình Định là một trong những địa phương có vai trò quan trọng trong việc lưu giữ, thực hành và phát huy loại hình nghệ thuật này. Những nghệ nhân, câu lạc bộ, người làm công tác văn hóa và cộng đồng địa phương đã góp phần duy trì tiếng hô Bài chòi qua nhiều thế hệ."
    },
    {
      "type": "p",
      "text": "Danh hiệu di sản không phải là điểm kết thúc của một hành trình. Trái lại, đó là lời nhắc nhở về trách nhiệm tiếp tục bảo vệ, truyền dạy và tạo điều kiện để di sản hiện diện trong đời sống thường ngày."
    },
    {
      "type": "p",
      "text": "Bởi một di sản chỉ thực sự sống khi vẫn có người hát, người nghe, người hiểu và người muốn trao truyền nó."
    },
    {
      "type": "h2",
      "text": "7. Giữ tiếng hô Bài chòi – giữ một phần ký ức quê hương"
    },
    {
      "type": "p",
      "text": "Có những giá trị văn hóa không nằm trong những công trình đồ sộ hay những hiện vật quý hiếm. Chúng tồn tại trong giọng nói, câu hát, cách ứng xử và những sinh hoạt tưởng như rất bình thường của người dân."
    },
    {
      "type": "p",
      "text": "Bài chòi là một giá trị như thế."
    },
    {
      "type": "p",
      "text": "Đó là tiếng hô của anh Hiệu giữa sân hội, là tiếng mõ báo hiệu từ một chiếc chòi tre, là những câu thai khiến người lớn tuổi nhớ lại một thời đã qua và trẻ nhỏ tò mò muốn biết vì sao mọi người lại cười vui đến vậy."
    },
    {
      "type": "p",
      "text": "Trong mỗi câu hát có bóng dáng của làng quê. Trong mỗi cách chơi có tinh thần cộng đồng. Và trong những lời ca tưởng như giản dị ấy là cả một kho tàng kinh nghiệm sống, cách nhìn người, nhìn đời của cha ông."
    },
    {
      "type": "p",
      "text": "Với người Bình Định, Bài chòi không chỉ là một di sản được ghi danh. Đó còn là một phần ký ức quê hương, một tiếng nói văn hóa được gìn giữ qua nhiều thế hệ."
    },
    {
      "type": "p",
      "text": "Mai này, những chiếc chòi tre có thể được dựng lên ở những không gian khác, những câu hô có thể được trình diễn trên những sân khấu hiện đại. Nhưng điều quan trọng nhất vẫn là giữ được tinh thần của Bài chòi: sự gần gũi, trí tuệ, hóm hỉnh và tình cảm cộng đồng."
    },
    {
      "type": "p",
      "text": "Bởi khi tiếng hô Bài chòi còn vang lên, một phần hồn cốt văn hóa miền Trung vẫn còn được tiếp nối."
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
    "Người viết: Nguyễn Tuấn Kiệt, Ayoya Shop.",
    "Chuyện chòi canh rẫy là lời kể dân gian về nguồn gốc, chưa phải sử liệu đã kiểm chứng."
  ]
},
{
  "slug": "ky-co-eo-gio-quy-nhon",
  "topic": "danh-thang-am-thuc",
  "title": "Kỳ Co – Eo Gió: Vẻ đẹp biển trời làm nên dấu ấn Quy Nhơn",
  "seoTitle": "Kỳ Co – Eo Gió Quy Nhơn: Vẻ đẹp biển trời Bình Định",
  "description": "Khám phá Kỳ Co – Eo Gió ở Quy Nhơn: biển xanh, vách đá, làng chài Nhơn Lý, hải sản địa phương và kinh nghiệm tham quan.",
  "excerpt": "Biển xanh Kỳ Co, vách đá Eo Gió, làng chài Nhơn Lý và gợi ý một ngày khám phá.",
  "published": "2026-11-30",
  "lead": "Có những vùng đất khiến người ta nhớ bởi chiều sâu lịch sử. Có những nơi lưu dấu trong lòng du khách bằng những công trình kiến trúc cổ kính. Còn với vùng biển Quy Nhơn, đôi khi chỉ cần một buổi sáng đứng trước biển Kỳ Co, hay một chiều lặng nhìn sóng vỗ dưới chân vách đá Eo Gió, người ta đã có thể hiểu vì sao nơi này được nhiều người yêu mến đến vậy.",
  "hero": {
    "src": "/dat-vo-binh-dinh/bai-ky-co-nhin-tu-tren-nui.webp",
    "width": 1280,
    "height": 853,
    "alt": "Bãi Kỳ Co với bãi cát cong và núi đá nhìn từ trên cao",
    "caption": "Bãi Kỳ Co nhìn từ trên núi. Ảnh: [Lê Hồ Bắc](https://commons.wikimedia.org/wiki/File:Ky_Co_beach,_Quy_Nhon_city,_Binh_Dinh_province,_Vietnam.jpg), Wikimedia Commons, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) (đã thu nhỏ)."
  },
  "blocks": [
    {
      "type": "p",
      "text": "Một bên là Kỳ Co với bãi cát sáng màu, làn nước biển trong xanh và những ghềnh đá tự nhiên. Một bên là Eo Gió, nơi núi đá vươn mình ra biển, tạo thành một vòng cung ôm lấy mặt nước mênh mang. Hai địa danh nằm gần nhau trên bán đảo Phương Mai, tạo nên một trong những hành trình khám phá biển đảo đáng nhớ của vùng đất Bình Định xưa."
    },
    {
      "type": "p",
      "text": "Không chỉ có cảnh sắc thiên nhiên, hành trình đến Kỳ Co – Eo Gió còn đưa du khách đi qua cầu Thị Nại, những cung đường ven biển, làng chài Nhơn Lý và những món ăn mang hương vị đặc trưng của miền biển miền Trung."
    },
    {
      "type": "h2",
      "text": "1. Kỳ Co – Eo Gió ở đâu?"
    },
    {
      "type": "p",
      "text": "Kỳ Co và Eo Gió nằm trên bán đảo Phương Mai, thuộc khu vực Nhơn Lý trước đây, nay là [phường Quy Nhơn Đông](https://thuvienphapluat.vn/phap-luat/tp-quy-nhon-cu-binh-dinh-sau-sap-nhap-don-vi-hanh-chinh-co-may-phuong-xa-ten-goi-cac-phuong-xa-cua--233694-224092.html), tỉnh Gia Lai."
    },
    {
      "type": "p",
      "text": "Hai địa danh cách trung tâm Quy Nhơn [khoảng 20–25 km](https://vnexpress.net/cam-nang-du-lich-ky-co-4475856.html) tùy điểm xuất phát và cung đường. Đây là hai điểm tham quan thường được kết hợp trong cùng một chuyến đi bởi khoảng cách tương đối gần và cảnh quan bổ trợ cho nhau."
    },
    {
      "type": "p",
      "text": "Nếu Kỳ Co hấp dẫn bởi bãi biển và làn nước xanh trong, thì Eo Gió lại gây ấn tượng bằng địa hình núi đá ven biển, những vách đá có hình dáng độc đáo và con đường đi bộ men theo sườn núi."
    },
    {
      "type": "p",
      "text": "Một chuyến đi trong ngày có thể bắt đầu từ trung tâm Quy Nhơn, đi qua cầu Thị Nại, tiếp tục theo tuyến đường trên bán đảo Phương Mai để đến khu vực Nhơn Lý."
    },
    {
      "type": "p",
      "text": "Từ đây, du khách có thể lựa chọn tham quan Kỳ Co trước, sau đó trở về làng chài dùng bữa và tiếp tục khám phá Eo Gió. Tuy nhiên, thứ tự tham quan nên linh hoạt theo thời tiết, lịch cano và thời gian mở cửa của từng điểm."
    },
    {
      "type": "img",
      "src": "/dat-vo-binh-dinh/bien-quy-nhon-ban-dao-phuong-mai.webp",
      "width": 1280,
      "height": 853,
      "alt": "Biển Quy Nhơn và bán đảo Phương Mai nhìn từ trên cao",
      "caption": "Biển Quy Nhơn và bán đảo Phương Mai nhìn từ trên cao. Ảnh: [Khachoangmmo](https://commons.wikimedia.org/wiki/File:B%C3%A1n_%C4%91%E1%BA%A3o_Ph%C6%B0%C6%A1ng_Mai.jpg), Wikimedia Commons, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) (đã thu nhỏ)."
    },
    {
      "type": "h2",
      "text": "2. Kỳ Co – Bãi biển xanh trong nép mình bên núi đá"
    },
    {
      "type": "p",
      "text": "Nếu có một nơi khiến du khách muốn dừng lại lâu hơn để ngắm biển, đó có lẽ là Kỳ Co."
    },
    {
      "type": "p",
      "text": "Bãi biển này có địa hình đặc biệt, được bao quanh bởi những dãy núi đá và mở ra phía biển. Sự kết hợp giữa bãi cát, ghềnh đá và mặt nước tạo nên một khung cảnh vừa khoáng đạt vừa có nét riêng của một vùng vịnh ven bờ."
    },
    {
      "type": "h3",
      "text": "Làn nước xanh với những sắc độ khác nhau"
    },
    {
      "type": "p",
      "text": "Điều dễ nhận ra khi đến Kỳ Co vào ngày nắng đẹp là màu nước biển thay đổi theo độ sâu và ánh sáng."
    },
    {
      "type": "p",
      "text": "Vùng nước gần bờ thường có sắc xanh nhạt, trong trẻo. Khi nhìn ra xa, màu biển chuyển dần sang xanh lam đậm. Sự chuyển sắc ấy, kết hợp với nền cát sáng và những mỏm đá tự nhiên, tạo nên khung cảnh rất đặc trưng của Kỳ Co."
    },
    {
      "type": "p",
      "text": "Đây cũng là lý do nơi này thường xuất hiện trong những bức ảnh giới thiệu du lịch Quy Nhơn."
    },
    {
      "type": "p",
      "text": "Tuy nhiên, màu nước không phải lúc nào cũng giống nhau. Sau mưa, khi biển động hoặc có nhiều phù sa, độ trong và màu sắc của nước có thể thay đổi đáng kể."
    },
    {
      "type": "h3",
      "text": "Bãi cát và những ghềnh đá tự nhiên"
    },
    {
      "type": "p",
      "text": "Không chỉ có biển xanh, Kỳ Co còn có những bãi cát nằm xen giữa các mỏm đá. Khi thủy triều thay đổi, một số khu vực có thể xuất hiện những vũng nước nhỏ giữa ghềnh đá, tạo nên cảnh quan thú vị cho người thích khám phá và chụp ảnh."
    },
    {
      "type": "p",
      "text": "Du khách nên chú ý khi di chuyển qua những khu vực này. Đá ven biển có thể trơn, sắc cạnh hoặc bị sóng đánh bất ngờ. Không nên tự ý trèo lên những mỏm đá nguy hiểm hay xuống các vũng nước không có khu vực tắm được hướng dẫn."
    },
    {
      "type": "h3",
      "text": "Đi Kỳ Co bằng cách nào?"
    },
    {
      "type": "p",
      "text": "Có hai lựa chọn phổ biến:"
    },
    {
      "type": "li",
      "text": "Đi cano: Từ khu vực Nhơn Lý, du khách có thể đi cano ra Kỳ Co. Thời gian di chuyển thường khoảng 10–20 phút tùy phương tiện và điều kiện biển. Đây là lựa chọn thuận tiện với người muốn trải nghiệm cảnh biển từ mặt nước."
    },
    {
      "type": "li",
      "text": "Đi đường bộ: Có thể tiếp cận Kỳ Co bằng tuyến đường qua sườn núi. Tuyến đường có những đoạn dốc và khúc cua, vì vậy người tự lái cần có kinh nghiệm, tuân thủ biển báo và hướng dẫn tại địa phương."
    },
    {
      "type": "p",
      "text": "Nếu đi cano, hãy lựa chọn đơn vị vận chuyển có trang bị áo phao, tuân thủ hướng dẫn của người điều khiển và không chủ quan khi thời tiết thay đổi."
    },
    {
      "type": "h2",
      "text": "3. Eo Gió – Nơi núi đá gặp gỡ đại dương"
    },
    {
      "type": "p",
      "text": "Rời Kỳ Co, du khách có thể tiếp tục đến Eo Gió. Nếu Kỳ Co mang vẻ đẹp dịu dàng của một bãi biển, thì Eo Gió lại gây ấn tượng bởi sự mạnh mẽ của núi đá và những đợt sóng biển không ngừng chuyển động."
    },
    {
      "type": "p",
      "text": "Tên gọi Eo Gió bắt nguồn từ đặc điểm địa hình nơi đây. Hai dãy núi đá vươn ra biển, tạo thành một eo nhỏ có hình vòng cung, nơi gió biển thường xuyên thổi qua."
    },
    {
      "type": "p",
      "text": "Đứng từ trên cao nhìn xuống, du khách có thể cảm nhận rõ sự giao hòa giữa núi, biển và bầu trời. Những dãy đá nối tiếp nhau, mặt nước trải rộng phía dưới và tiếng sóng va vào chân núi tạo nên một khung cảnh khó quên."
    },
    {
      "type": "h3",
      "text": "Con đường đi bộ men theo vách núi"
    },
    {
      "type": "p",
      "text": "Một trong những điểm nhấn của Eo Gió là lối đi tham quan được xây dựng men theo sườn núi."
    },
    {
      "type": "p",
      "text": "Con đường uốn lượn theo địa hình tự nhiên, có lan can bảo vệ ở những đoạn cần thiết. Từ đây, du khách có thể ngắm nhìn những lớp đá ven biển, những con sóng trắng xóa và toàn cảnh vùng biển Nhơn Lý."
    },
    {
      "type": "img",
      "src": "/dat-vo-binh-dinh/duong-di-bo-ven-nui-eo-gio.webp",
      "width": 1280,
      "height": 960,
      "alt": "Du khách trên đường đi bộ men sườn núi ở Eo Gió",
      "caption": "Đường đi bộ men sườn núi ở Eo Gió. Ảnh: [Trường Sơn](https://commons.wikimedia.org/wiki/File:Nh%C6%A1n_L%C3%BD,_Quy_Nh%C6%A1n_-_33869263562.jpg), Wikimedia Commons, [CC0](https://creativecommons.org/publicdomain/zero/1.0/) (đã thu nhỏ)."
    },
    {
      "type": "p",
      "text": "Điều thú vị là cảnh quan thay đổi theo từng bước chân. Có đoạn núi đá dựng lên sừng sững, có đoạn mở ra tầm nhìn rộng về phía đại dương. Đứng trước không gian ấy, con người dễ cảm nhận được sự nhỏ bé của mình giữa thiên nhiên rộng lớn."
    },
    {
      "type": "p",
      "text": "Khi tham quan, nên đi đúng lối quy định, không trèo qua lan can và không đứng sát mép đá để chụp ảnh. Gió biển tại đây có thể mạnh, đặc biệt vào những ngày thời tiết xấu."
    },
    {
      "type": "h3",
      "text": "Ngắm biển vào buổi sáng và chiều muộn"
    },
    {
      "type": "p",
      "text": "Buổi sáng sớm, ánh nắng còn dịu, mặt biển thường mang sắc xanh trong trẻo. Đây là thời điểm thích hợp để đi dạo và quan sát cảnh sinh hoạt của vùng biển."
    },
    {
      "type": "p",
      "text": "Vào chiều muộn, ánh nắng thay đổi màu sắc, phủ lên những vách đá và mặt nước một vẻ trầm lắng hơn. Đây cũng là khoảng thời gian được nhiều người lựa chọn để chụp ảnh và ngắm cảnh."
    },
    {
      "type": "p",
      "text": "Dù vậy, không nên mặc định Eo Gió luôn có thể ngắm hoàng hôn đẹp trong mọi điều kiện. Mây, gió, mùa biển và thời tiết từng ngày đều ảnh hưởng đến trải nghiệm."
    },
    {
      "type": "h2",
      "text": "4. Làng chài Nhơn Lý – Một phần không thể thiếu của hành trình"
    },
    {
      "type": "p",
      "text": "Kỳ Co và Eo Gió sẽ chỉ là một chuyến tham quan cảnh đẹp nếu du khách bỏ qua Nhơn Lý."
    },
    {
      "type": "p",
      "text": "Làng chài nằm gần hai danh thắng, nơi cuộc sống của người dân vẫn gắn bó với biển cả. Những con đường nhỏ, những ngôi nhà nằm san sát, những chiếc thuyền và hoạt động mua bán hải sản tạo nên một bức tranh đời sống khác hẳn không gian du lịch ngoài bãi biển."
    },
    {
      "type": "p",
      "text": "Đến Nhơn Lý, du khách có thể dành thời gian tìm hiểu cuộc sống của ngư dân, thưởng thức hải sản tại các quán ăn địa phương và cảm nhận nhịp sống của một làng biển miền Trung."
    },
    {
      "type": "img",
      "src": "/dat-vo-binh-dinh/thuyen-ca-nhon-ly.webp",
      "width": 1280,
      "height": 720,
      "alt": "Thuyền cá neo đậu trên vùng biển Nhơn Lý",
      "caption": "Thuyền cá trên vùng biển Nhơn Lý. Ảnh: [Pulencio](https://commons.wikimedia.org/wiki/File:Nhon_Ly,_Quy_Nhon,_Vietnam_%2853001404016%29.jpg), Wikimedia Commons, [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) (đã thu nhỏ)."
    },
    {
      "type": "p",
      "text": "Điều đáng quý ở một chuyến đi không chỉ là những bức ảnh đẹp, mà còn là cơ hội hiểu thêm về con người và vùng đất mình ghé thăm."
    },
    {
      "type": "h3",
      "text": "Ăn gì khi đến Nhơn Lý?"
    },
    {
      "type": "p",
      "text": "Ẩm thực biển là một trong những trải nghiệm đáng chờ đợi khi đến khu vực này. Tùy mùa đánh bắt và nguồn hàng trong ngày, du khách có thể tìm thấy nhiều món hải sản tươi ngon."
    },
    {
      "type": "h3",
      "text": "Nhum biển nướng mỡ hành"
    },
    {
      "type": "p",
      "text": "Nhum biển có phần thịt béo, mềm và mang vị đặc trưng của biển. Khi nướng cùng mỡ hành, món ăn có thêm mùi thơm của hành phi, vị béo và chút bùi của đậu phộng nếu được dùng kèm."
    },
    {
      "type": "p",
      "text": "Đây là món ăn được nhiều người yêu thích khi đến các vùng biển miền Trung."
    },
    {
      "type": "h3",
      "text": "Mực nướng hoặc hấp gừng"
    },
    {
      "type": "p",
      "text": "Mực tươi có độ giòn và vị ngọt tự nhiên. Tùy cách chế biến, mực có thể được nướng trực tiếp trên than hoặc hấp cùng gừng, hành. Mỗi cách làm mang đến một hương vị riêng, nhưng đều phù hợp với những ai thích thưởng thức hải sản theo cách giản dị."
    },
    {
      "type": "h3",
      "text": "Ốc biển và các món hải sản địa phương"
    },
    {
      "type": "p",
      "text": "Tùy mùa, thực đơn ở các quán ăn có thể có nhiều loại ốc, hàu và hải sản khác. Du khách nên hỏi rõ loại hải sản, trọng lượng và giá trước khi gọi món, đặc biệt khi chọn hải sản tính theo kilogram."
    },
    {
      "type": "h3",
      "text": "Những món ăn đặc trưng của Quy Nhơn"
    },
    {
      "type": "p",
      "text": "Nếu còn thời gian trở về trung tâm, bạn có thể thưởng thức thêm những món ăn quen thuộc của vùng đất này như bánh xèo tôm nhảy, bún chả cá Quy Nhơn hay bánh hỏi lòng heo."
    },
    {
      "type": "p",
      "text": "Đó đều là những món ăn bình dị nhưng góp phần tạo nên dấu ấn riêng của ẩm thực Bình Định."
    },
    {
      "type": "h3",
      "text": "Một chút trải nghiệm trên hành trình đến Kỳ Co – Eo Gió"
    },
    {
      "type": "p",
      "text": "Điều thú vị của hành trình đến Kỳ Co – Eo Gió đôi khi bắt đầu ngay từ khi rời trung tâm Quy Nhơn. Qua cầu Thị Nại, trước mắt mở ra một khoảng trời rộng với mặt đầm mênh mang, gió biển thổi lồng lộng và những triền cát trải dài trên bán đảo Phương Mai. Cảm giác phố thị dần lùi lại phía sau, nhường chỗ cho một không gian khoáng đạt, bình yên rất riêng của miền biển."
    },
    {
      "type": "p",
      "text": "Sau một buổi tham quan Kỳ Co và Eo Gió, ghé lại làng chài Nhơn Lý thưởng thức một bữa hải sản cũng là trải nghiệm đáng nhớ. Không cần những món ăn quá cầu kỳ, chỉ một đĩa mực tươi, vài con ốc hấp, món nhum nướng mỡ hành cùng chén nước chấm đậm vị miền Trung cũng đủ để cảm nhận sự hào sảng của vùng biển. Có lẽ, điều khiến người ta nhớ về một vùng đất không chỉ là cảnh đẹp, mà còn là hương vị và những khoảnh khắc bình dị như thế."
    },
    {
      "type": "h2",
      "text": "5. Thời điểm đẹp để khám phá Kỳ Co – Eo Gió"
    },
    {
      "type": "p",
      "text": "Khoảng thời gian từ tháng 3 đến tháng 9 thường được xem là mùa thuận lợi để khám phá biển Quy Nhơn. Trời có nhiều ngày nắng, lượng mưa thường thấp hơn so với những tháng cuối năm và điều kiện biển nhìn chung thuận lợi hơn cho các hoạt động ngoài trời."
    },
    {
      "type": "p",
      "text": "Trong khoảng thời gian này, du khách có thể kết hợp tắm biển, đi cano, tham quan ghềnh đá và chụp ảnh."
    },
    {
      "type": "p",
      "text": "Từ khoảng tháng 10 đến tháng 2 năm sau, khu vực miền Trung có thể chịu ảnh hưởng của mưa lớn, gió mùa và biển động. Những chuyến cano ra Kỳ Co có thể bị điều chỉnh hoặc tạm dừng để bảo đảm an toàn."
    },
    {
      "type": "p",
      "text": "Tuy nhiên, thời tiết biển không phải năm nào cũng giống nhau. Trước khi khởi hành, bạn nên:"
    },
    {
      "type": "li",
      "text": "Theo dõi dự báo thời tiết và cảnh báo biển."
    },
    {
      "type": "li",
      "text": "Xác nhận lịch cano với đơn vị vận chuyển."
    },
    {
      "type": "li",
      "text": "Kiểm tra giờ mở cửa và điều kiện tham quan tại từng điểm."
    },
    {
      "type": "li",
      "text": "Không cố gắng ra biển khi có cảnh báo thời tiết nguy hiểm."
    },
    {
      "type": "p",
      "text": "Một chuyến đi đẹp trước hết phải là một chuyến đi an toàn."
    },
    {
      "type": "h2",
      "text": "6. Gợi ý lịch trình khám phá Kỳ Co – Eo Gió trong một ngày"
    },
    {
      "type": "p",
      "text": "Nếu xuất phát từ trung tâm Quy Nhơn, bạn có thể tham khảo lịch trình sau:"
    },
    {
      "type": "h3",
      "text": "Buổi sáng: Khám phá Kỳ Co"
    },
    {
      "type": "li",
      "text": "Khởi hành từ trung tâm Quy Nhơn, đi qua cầu Thị Nại và hướng về bán đảo Phương Mai."
    },
    {
      "type": "li",
      "text": "Đến khu vực Nhơn Lý, lựa chọn phương tiện phù hợp để ra Kỳ Co."
    },
    {
      "type": "li",
      "text": "Tham quan bãi biển, tắm biển tại khu vực được phép và chụp ảnh cảnh quan."
    },
    {
      "type": "h3",
      "text": "Buổi trưa: Thưởng thức ẩm thực Nhơn Lý"
    },
    {
      "type": "li",
      "text": "Trở về làng chài."
    },
    {
      "type": "li",
      "text": "Dùng bữa với các món hải sản địa phương."
    },
    {
      "type": "li",
      "text": "Nghỉ ngơi trước khi tiếp tục hành trình."
    },
    {
      "type": "h3",
      "text": "Buổi chiều: Tham quan Eo Gió"
    },
    {
      "type": "li",
      "text": "Dạo bộ trên lối tham quan ven núi."
    },
    {
      "type": "li",
      "text": "Ngắm cảnh biển và chụp ảnh."
    },
    {
      "type": "li",
      "text": "Tìm hiểu thêm về đời sống làng chài trước khi trở về trung tâm."
    },
    {
      "type": "p",
      "text": "Lịch trình trên chỉ mang tính gợi ý. Bạn nên điều chỉnh theo thời tiết, thời gian hoạt động của cano và thời gian tham quan thực tế."
    },
    {
      "type": "h2",
      "text": "7. Một số lưu ý để chuyến đi trọn vẹn hơn"
    },
    {
      "type": "p",
      "text": "Để tận hưởng vẻ đẹp của Kỳ Co – Eo Gió mà vẫn bảo đảm an toàn, bạn nên chuẩn bị một số điều sau:"
    },
    {
      "type": "li",
      "text": "Trang phục: Ưu tiên quần áo thoải mái, đồ bơi phù hợp, mũ và kính chống nắng."
    },
    {
      "type": "li",
      "text": "Giày dép: Chọn dép hoặc giày có độ bám tốt, nhất là khi đi trên những đoạn đường có đá và bậc dốc."
    },
    {
      "type": "li",
      "text": "Chống nắng: Mang theo kem chống nắng, nước uống và hạn chế phơi nắng quá lâu vào giữa trưa."
    },
    {
      "type": "li",
      "text": "An toàn khi đi biển: Không bơi ra xa bờ, không tách khỏi khu vực được phép tắm và luôn chú ý hướng dẫn của nhân viên cứu hộ."
    },
    {
      "type": "li",
      "text": "Bảo vệ môi trường: Không xả rác, không bẻ san hô, không lấy sinh vật biển làm kỷ niệm và hạn chế sử dụng đồ nhựa dùng một lần."
    },
    {
      "type": "li",
      "text": "Tôn trọng đời sống địa phương: Giữ gìn vệ sinh tại làng chài, hỏi trước khi chụp ảnh người dân và lựa chọn dịch vụ có niêm yết giá rõ ràng."
    },
    {
      "type": "h2",
      "text": "8. Kỳ Co – Eo Gió: Vẻ đẹp đáng nhớ của vùng biển Bình Định xưa"
    },
    {
      "type": "p",
      "text": "Có lẽ điều khiến Kỳ Co và Eo Gió trở nên đặc biệt không chỉ nằm ở màu nước xanh hay những vách núi đá kỳ thú."
    },
    {
      "type": "p",
      "text": "Đó còn là cảm giác khi đi qua cầu Thị Nại, nhìn bán đảo Phương Mai dần hiện ra phía trước; là lúc đứng giữa gió biển Eo Gió, nghe tiếng sóng vỗ vào chân núi; là bữa hải sản giản dị ở làng chài Nhơn Lý và những câu chuyện đời thường của người dân miền biển."
    },
    {
      "type": "p",
      "text": "Một vùng đất không chỉ được nhớ đến bởi cảnh đẹp, mà còn bởi những gì con người cảm nhận và mang theo sau chuyến đi."
    },
    {
      "type": "img",
      "src": "/dat-vo-binh-dinh/vinh-bien-nhon-ly-tu-tren-nui.webp",
      "width": 1280,
      "height": 853,
      "alt": "Làng chài và vịnh biển Nhơn Lý nhìn từ trên núi",
      "caption": "Làng biển Nhơn Lý nhìn từ trên núi. Ảnh: [Boconganh Phan](https://commons.wikimedia.org/wiki/File:Ky_Co_-_Nhon_Ly_-_Quy_Nhon_-_Binh_Dinh_-_Viet_Nam.jpg), Wikimedia Commons, [Public domain](https://creativecommons.org/publicdomain/mark/1.0/) (đã thu nhỏ)."
    },
    {
      "type": "p",
      "text": "Với Kỳ Co và Eo Gió, đó có thể là một buổi sáng trong xanh, một chiều lộng gió, một món ăn đậm vị biển hay đơn giản là cảm giác được trở về gần hơn với thiên nhiên."
    },
    {
      "type": "p",
      "text": "Nếu có dịp đến Quy Nhơn, hãy dành một ngày khám phá hai địa danh này. Bởi đôi khi, vẻ đẹp của quê hương không cần được kể bằng những lời hoa mỹ. Chỉ cần một lần tận mắt nhìn thấy biển trời nơi đây, bạn sẽ hiểu vì sao người ta luôn muốn quay trở lại."
    },
    {
      "type": "p",
      "text": "Đọc thêm: [Danh thắng và món ngon Bình Định](/dat-vo-binh-dinh/danh-thang-dac-san-binh-dinh)."
    },
    {
      "type": "h2",
      "text": "Nguồn tham khảo"
    },
    {
      "type": "li",
      "text": "[Cẩm nang du lịch Kỳ Co](https://vnexpress.net/cam-nang-du-lich-ky-co-4475856.html), VnExpress, 2022."
    },
    {
      "type": "li",
      "text": "[Các phường, xã của TP Quy Nhơn cũ sau sáp nhập](https://thuvienphapluat.vn/phap-luat/tp-quy-nhon-cu-binh-dinh-sau-sap-nhap-don-vi-hanh-chinh-co-may-phuong-xa-ten-goi-cac-phuong-xa-cua--233694-224092.html), Thư Viện Pháp Luật."
    }
  ],
  "notes": [
    "Người viết: Nguyễn Tuấn Kiệt, Ayoya Shop.",
    "Giá vé, giờ mở cửa và lịch ca nô thay đổi theo thời điểm, bạn nên hỏi lại trước khi đi."
  ],
  "places": [
    {
      "name": "Bãi Kỳ Co",
      "url": "https://www.google.com/maps/search/?api=1&query=K%E1%BB%B3%20Co%2C%20Quy%20Nh%C6%A1n"
    },
    {
      "name": "Eo Gió",
      "url": "https://www.google.com/maps/search/?api=1&query=Eo%20Gi%C3%B3%2C%20Nh%C6%A1n%20L%C3%BD%2C%20Quy%20Nh%C6%A1n"
    },
    {
      "name": "Làng chài Nhơn Lý",
      "url": "https://www.google.com/maps/search/?api=1&query=L%C3%A0ng%20ch%C3%A0i%20Nh%C6%A1n%20L%C3%BD%2C%20Quy%20Nh%C6%A1n"
    },
    {
      "name": "Cầu Thị Nại",
      "url": "https://www.google.com/maps/search/?api=1&query=C%E1%BA%A7u%20Th%E1%BB%8B%20N%E1%BA%A1i%2C%20Quy%20Nh%C6%A1n"
    }
  ]
},
{
  "slug": "dao-tan-danh-nhan-binh-dinh-nghe-thuat-tuong",
  "topic": "di-san-van-hoa",
  "title": "Đào Tấn – Danh nhân Bình Định và dấu ấn lớn trong nghệ thuật tuồng",
  "seoTitle": "Đào Tấn – Danh nhân Bình Định và Hậu tổ nghệ thuật tuồng",
  "description": "Tìm hiểu cuộc đời Đào Tấn (1845–1907), danh nhân quê Bình Định được tôn vinh là Hậu tổ nghệ thuật tuồng, cùng tác phẩm và di sản sân khấu.",
  "excerpt": "Cuộc đời, kịch bản, Học bộ đình và di sản của người được tôn là Hậu tổ nghệ thuật tuồng.",
  "published": "2026-11-30",
  "lead": "Có những con người được lịch sử ghi nhớ bởi chức tước và công danh. Cũng có những người được hậu thế trân trọng bởi những giá trị họ để lại cho văn hóa dân tộc. Đào Tấn là một trường hợp như thế.",
  "hero": {
    "src": "/dat-vo-binh-dinh/den-tho-dao-tan-tuy-phuoc.webp",
    "width": 1280,
    "height": 835,
    "alt": "Đền thờ danh nhân văn hóa Đào Tấn ở Tuy Phước",
    "caption": "Đền thờ Đào Tấn ở Tuy Phước. Ảnh: [Daoduyan09](https://commons.wikimedia.org/wiki/File:%C4%90%E1%BB%81n_th%E1%BB%9D_%C4%90%C3%A0o_T%E1%BA%A5n_t%E1%BA%A1i_huy%E1%BB%87n_Tuy_Ph%C6%B0%E1%BB%9Bc,_t%E1%BB%89nh_B%C3%ACnh_%C4%90%E1%BB%8Bnh.jpg), Wikimedia Commons, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) (đã cắt và thu nhỏ)."
  },
  "blocks": [
    {
      "type": "p",
      "text": "Sinh ra trên vùng đất Bình Định, nơi võ học và nghệ thuật dân gian cùng tạo nên bản sắc văn hóa đặc sắc, Đào Tấn đã dành phần lớn cuộc đời mình cho nghệ thuật tuồng. Ông vừa là một vị quan từng giữ nhiều trọng trách dưới triều Nguyễn, vừa là nhà thơ, nhà soạn tuồng và người tổ chức sân khấu có ảnh hưởng sâu rộng."
    },
    {
      "type": "p",
      "text": "Với những đóng góp đặc biệt trong sáng tác, chỉnh lý kịch bản, đào tạo nghệ nhân và phát triển hoạt động biểu diễn, Đào Tấn được giới sân khấu cả nước tôn vinh là Hậu tổ của nghệ thuật tuồng Việt Nam."
    },
    {
      "type": "p",
      "text": "Nhưng điều làm nên tầm vóc của ông không chỉ nằm ở số lượng tác phẩm hay danh vị được hậu thế trao tặng. Đó còn là cách ông nhìn nhận sân khấu như một nghệ thuật có chiều sâu tư tưởng, có khả năng phản ánh đời sống và nuôi dưỡng những giá trị nhân văn của con người."
    },
    {
      "type": "h2",
      "text": "1. Đào Tấn – Người con ưu tú của đất Bình Định"
    },
    {
      "type": "p",
      "text": "Đào Tấn (1845–1907), tên đầy đủ là Đào Đăng Tấn, tự Chỉ Thúc, hiệu Mộng Mai, Tô Giang, biệt hiệu Mai Tăng, sinh ngày 3 tháng 4 năm 1845 tại làng Vinh Thạnh, vùng Tuy Phước, tỉnh Bình Định xưa. Quê hương ông ngày nay thuộc xã Tuy Phước, tỉnh Gia Lai."
    },
    {
      "type": "p",
      "text": "Ngay từ nhỏ, Đào Tấn đã bộc lộ tư chất thông minh, ham học và có năng khiếu văn chương. Một dấu mốc quan trọng trong quá trình trưởng thành của ông là thời gian theo học cụ Nguyễn Diêu, một nhà nho đồng thời là người am hiểu và sáng tác tuồng ở địa phương."
    },
    {
      "type": "p",
      "text": "Sự gặp gỡ với người thầy này có ý nghĩa đặc biệt. Nguyễn Diêu không chỉ truyền dạy chữ nghĩa mà còn mở ra cho Đào Tấn con đường đến với sân khấu truyền thống. Từ môi trường ấy, ông sớm tiếp xúc với nghệ thuật tuồng, tìm hiểu cách xây dựng nhân vật, tổ chức tình tiết và sử dụng ngôn từ trong kịch bản."
    },
    {
      "type": "img",
      "src": "/dat-vo-binh-dinh/chan-dung-dao-tan.webp",
      "width": 836,
      "height": 836,
      "alt": "Ảnh tư liệu Đào Tấn đứng bên ghế mây",
      "caption": "Ảnh tư liệu chân dung Đào Tấn. Ảnh: [không rõ tác giả](https://commons.wikimedia.org/wiki/File:Dao_Tan,_Ancien_Tong_Doc_du_Nghe_An._Ministre_des_Travaux_publics_%28cropped%29.jpg), Wikimedia Commons, [phạm vi công cộng](https://creativecommons.org/publicdomain/mark/1.0/) (đã cắt và thu nhỏ)."
    },
    {
      "type": "p",
      "text": "Năm 1867, Đào Tấn đỗ Cử nhân tại trường thi Bình Định. Sau đó, ông bước vào quan trường triều Nguyễn, trải qua gần ba thập niên phục vụ dưới các triều vua Tự Đức, Đồng Khánh và Thành Thái."
    },
    {
      "type": "p",
      "text": "Trong sự nghiệp làm quan, ông từng đảm nhiệm nhiều chức vụ quan trọng, trong đó có Phủ doãn Thừa Thiên, Tổng đốc An Tĩnh và các chức Thượng thư ở những bộ trọng yếu như Bộ Công, Bộ Hình, Bộ Binh."
    },
    {
      "type": "p",
      "text": "Con đường quan trường đưa Đào Tấn đến với những trung tâm chính trị và văn hóa lớn của đất nước. Tuy nhiên, dù ở vị trí nào, niềm say mê nghệ thuật vẫn luôn hiện diện trong cuộc đời ông."
    },
    {
      "type": "p",
      "text": "Điều đáng chú ý là Đào Tấn không xem tuồng như một thú vui bên lề của người trí thức. Ông dành thời gian sáng tác, chỉnh lý kịch bản, tổ chức gánh hát, xây dựng môi trường đào tạo và trực tiếp tham gia vào đời sống sân khấu. Nghệ thuật đối với ông không chỉ là sự thưởng thức, mà còn là một lĩnh vực cần được nghiên cứu, truyền dạy và phát triển nghiêm túc."
    },
    {
      "type": "h2",
      "text": "2. Đào Tấn và hành trình đưa nghệ thuật tuồng lên tầm cao mới"
    },
    {
      "type": "p",
      "text": "Trước thời Đào Tấn, tuồng đã có lịch sử phát triển lâu đời, đặc biệt trong môi trường cung đình và đời sống văn hóa miền Trung. Đây là loại hình sân khấu tổng hợp, kết hợp văn học, âm nhạc, ca hát, vũ đạo, diễn xuất và nghệ thuật hóa trang."
    },
    {
      "type": "p",
      "text": "Trong dòng chảy ấy, Đào Tấn không phải người khai sinh ra tuồng. Đóng góp của ông nằm ở việc kế thừa những thành tựu trước đó, đồng thời sáng tạo và nâng cao chất lượng nghệ thuật của loại hình sân khấu này."
    },
    {
      "type": "p",
      "text": "Ông để lại dấu ấn trên nhiều phương diện, từ kịch bản văn học đến tổ chức biểu diễn và đào tạo người làm nghề."
    },
    {
      "type": "h3",
      "text": "2.1. Sáng tác và chỉnh lý những kịch bản tuồng có giá trị"
    },
    {
      "type": "p",
      "text": "Đào Tấn để lại một di sản kịch bản đồ sộ. [Theo nhiều tài liệu nghiên cứu và thống kê](https://gialai.dcs.vn/hoat-dong-tuyen-truyen/-/view-content/365564/k-niem-180-nam-ngay-sinh-danh-nhan-van-hoa-dao-tan-03-4-1845-03-4-2025-nhung-cong-hien-to-lon-cua-danh-nhan-van-hoa-dao-tan-voi-nghe-thuat-tuong-viet-nam), ông đã sáng tác, chỉnh lý, cải biên và dàn dựng hơn 40 vở tuồng. Cần hiểu con số này bao gồm nhiều hình thức đóng góp khác nhau, chứ không phải toàn bộ đều là tác phẩm do ông sáng tác hoàn toàn từ đầu."
    },
    {
      "type": "p",
      "text": "Một số tác phẩm tiêu biểu gắn với tên tuổi Đào Tấn có thể kể đến:"
    },
    {
      "type": "li",
      "text": "Tân Dã đồn: Một trong những sáng tác tuồng sớm của ông, cho thấy tài năng nghệ thuật đã hình thành từ khi còn trẻ."
    },
    {
      "type": "li",
      "text": "Diễn võ đình: Tác phẩm thể hiện khả năng tổ chức tình huống sân khấu và xây dựng nhân vật."
    },
    {
      "type": "li",
      "text": "Cổ thành: Khai thác những tình tiết lịch sử quen thuộc, đồng thời tạo không gian cho nghệ thuật biểu diễn phát huy sức hấp dẫn."
    },
    {
      "type": "li",
      "text": "Trầm Hương các: Một trong những kịch bản tiêu biểu trong di sản sáng tác của ông."
    },
    {
      "type": "li",
      "text": "Hộ sanh đàn: Tác phẩm cho thấy sự phong phú trong đề tài và cách đưa những tình huống đời sống vào sân khấu."
    },
    {
      "type": "li",
      "text": "Hoàng Phi Hổ quá Giới Bài quan: Một tác phẩm tiêu biểu khác trong hệ thống kịch bản gắn với tên tuổi Đào Tấn."
    },
    {
      "type": "li",
      "text": "Sơn Hậu: Vở tuồng cổ nổi tiếng được ông tham gia chỉnh lý, nhuận sắc, góp phần làm giàu thêm giá trị nghệ thuật của tác phẩm."
    },
    {
      "type": "p",
      "text": "Điểm đáng chú ý trong tuồng Đào Tấn là sự kết hợp giữa tính bác học và sức biểu cảm của sân khấu truyền thống. Ngôn từ trong kịch bản được trau chuốt, giàu hình ảnh, có nhịp điệu và khả năng biểu đạt cảm xúc. Những đoạn thơ, lời ca, lời thoại không chỉ phục vụ diễn biến câu chuyện mà còn góp phần khắc họa tính cách và nội tâm nhân vật."
    },
    {
      "type": "p",
      "text": "Đặc biệt, thế giới nhân vật trong tác phẩm của ông không chỉ xoay quanh những khuôn mẫu trung thần, gian thần hay anh hùng quen thuộc. Các mối quan hệ gia đình, tình yêu, tình bạn, tình mẫu tử và những lựa chọn đầy giằng co trong đời sống cũng được đưa lên sân khấu."
    },
    {
      "type": "p",
      "text": "Chính sự mở rộng ấy giúp tuồng không chỉ là nơi tái hiện những câu chuyện trung quân, tiết nghĩa, mà còn trở thành không gian để con người đối diện với tình cảm, bổn phận, danh dự và những nghịch cảnh của cuộc đời."
    },
    {
      "type": "img",
      "src": "/dat-vo-binh-dinh/san-khau-hat-tuong-dinh-my-phuoc.webp",
      "width": 1280,
      "height": 928,
      "alt": "Nghệ sĩ hát tuồng trên sân khấu đình",
      "caption": "Một đêm hát tuồng trong lễ Kỳ Yên ở đình Mỹ Phước, Long Xuyên, 2014. Ảnh: [Bùi Thụy Đào Nguyên](https://commons.wikimedia.org/wiki/File:H%C3%A1t_tu%E1%BB%93ng_2014.jpg), Wikimedia Commons, [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) (đã thu nhỏ)."
    },
    {
      "type": "h3",
      "text": "2.2. Xây dựng Học bộ đình – Gìn giữ nghệ thuật bằng con đường đào tạo"
    },
    {
      "type": "p",
      "text": "Một di sản quan trọng khác của Đào Tấn là hoạt động tổ chức và đào tạo nghệ thuật tuồng."
    },
    {
      "type": "p",
      "text": "Ông từng sáng lập và chủ trì hoạt động các Học bộ đình tại thành Vinh, tỉnh Nghệ An, và quê hương Vinh Thạnh. Đây là những cơ sở gắn với việc luyện tập, truyền dạy và biểu diễn tuồng, góp phần hình thành môi trường đào tạo nghệ thuật có tổ chức."
    },
    {
      "type": "p",
      "text": "Trong Học bộ đình, việc học nghề không đơn thuần là ghi nhớ lời ca hay bắt chước động tác. Người học phải rèn luyện giọng hát, cách phát âm, nhịp điệu, hình thể, vũ đạo, kỹ thuật biểu cảm và khả năng hóa thân vào nhân vật."
    },
    {
      "type": "p",
      "text": "Tuồng là nghệ thuật có hệ thống quy ước biểu diễn riêng. Một ánh mắt, một bước chân, một động tác phất tay hay cách đưa binh khí đều có thể mang ý nghĩa sân khấu nhất định. Bởi vậy, để trở thành nghệ sĩ tuồng, người học cần sự kiên trì, kỷ luật và quá trình rèn luyện lâu dài."
    },
    {
      "type": "p",
      "text": "Đào Tấn hiểu rằng một tác phẩm hay có thể làm nên danh tiếng cho người sáng tác, nhưng chỉ có truyền dạy và đào tạo mới giúp nghệ thuật tiếp tục tồn tại qua nhiều thế hệ."
    },
    {
      "type": "p",
      "text": "Từ góc nhìn ấy, Học bộ đình không chỉ là nơi luyện nghề, mà còn là một phần trong nỗ lực xây dựng nền tảng cho sự kế tục của nghệ thuật tuồng."
    },
    {
      "type": "h3",
      "text": "2.3. Đóng góp vào tư duy và lý luận sân khấu"
    },
    {
      "type": "p",
      "text": "Đào Tấn không chỉ sáng tác và tổ chức biểu diễn. Ông còn được ghi nhận là người quan tâm đến việc đúc kết kinh nghiệm nghề nghiệp và suy ngẫm về nghệ thuật sân khấu."
    },
    {
      "type": "p",
      "text": "Tên tuổi ông thường gắn với tập Hý trường tùy bút, một tài liệu được nhắc đến trong các công trình nghiên cứu về lý luận tuồng. Tuy nhiên, vấn đề văn bản và tác quyền của tài liệu này từng được giới nghiên cứu đặt ra, vì vậy cần thận trọng khi khẳng định toàn bộ nội dung hiện lưu truyền đều là trước tác trực tiếp của Đào Tấn."
    },
    {
      "type": "p",
      "text": "Dù nhìn từ góc độ nào, những đóng góp của ông trong hoạt động sáng tác, chỉnh lý, tổ chức biểu diễn và đào tạo cũng cho thấy một tư duy nghệ thuật vượt ra ngoài phạm vi của người viết kịch bản thông thường."
    },
    {
      "type": "p",
      "text": "Ông quan tâm đến cả tác phẩm lẫn người biểu diễn, cả nội dung câu chuyện lẫn phương thức đưa câu chuyện ấy đến với công chúng."
    },
    {
      "type": "p",
      "text": "Đây chính là một trong những lý do khiến di sản Đào Tấn có ý nghĩa lâu dài đối với lịch sử sân khấu tuồng Việt Nam."
    },
    {
      "type": "h2",
      "text": "3. Nghệ thuật tuồng Bình Định và mối liên hệ với truyền thống võ học"
    },
    {
      "type": "p",
      "text": "Nhắc đến Bình Định, nhiều người nghĩ ngay đến vùng đất võ với những võ đường, bài quyền và truyền thống thượng võ được gìn giữ qua nhiều thế hệ. Nhưng bên cạnh võ học, vùng đất này còn có đời sống sân khấu truyền thống phong phú, trong đó hát bội – tuồng giữ một vị trí đặc biệt."
    },
    {
      "type": "p",
      "text": "Tuồng là loại hình nghệ thuật tổng hợp. Trên sân khấu, người nghệ sĩ phải phối hợp lời ca, giọng hát, động tác hình thể, vũ đạo, âm nhạc và biểu cảm để kể nên câu chuyện."
    },
    {
      "type": "p",
      "text": "Trong nghệ thuật biểu diễn tuồng, những động tác múa binh khí, giao đấu, tiến thoái, xuất trận hay thể hiện khí phách nhân vật đòi hỏi sự chuẩn xác và khả năng kiểm soát cơ thể rất cao."
    },
    {
      "type": "p",
      "text": "Vì vậy, khi thưởng thức tuồng Bình Định, khán giả có thể cảm nhận được sự gần gũi giữa tinh thần sân khấu và truyền thống võ học của vùng đất này. Cả hai đều đề cao sự khổ luyện, tính kỷ luật, sự chuẩn xác trong động tác và bản lĩnh của người thực hành."
    },
    {
      "type": "p",
      "text": "Tuy nhiên, không nên đồng nhất vũ đạo tuồng với võ cổ truyền. Vũ đạo sân khấu có hệ thống quy ước và mục đích biểu đạt riêng. Động tác võ thuật khi đưa lên sân khấu còn được cách điệu để thể hiện tính cách, tâm thế và diễn biến của nhân vật."
    },
    {
      "type": "img",
      "src": "/dat-vo-binh-dinh/vai-dien-tuong-dich-thanh.webp",
      "width": 966,
      "height": 571,
      "alt": "Diễn viên tuồng trong vai Địch Thanh đang ra bộ",
      "caption": "Một vai diễn Địch Thanh trên sân khấu tuồng, 2018. Ảnh: [Tô Lan Phương](https://commons.wikimedia.org/wiki/File:Ho%C3%A0ng_H%E1%BA%A3i_-_%C4%90%E1%BB%8Bch_Thanh.jpg), Wikimedia Commons, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) (đã thu nhỏ)."
    },
    {
      "type": "p",
      "text": "Có thể nói, sự hiện diện song song của võ học và nghệ thuật tuồng đã góp phần tạo nên diện mạo văn hóa đặc sắc cho Bình Định xưa. Một bên rèn luyện thân thể và bản lĩnh, một bên nuôi dưỡng khả năng biểu đạt và cảm thụ nghệ thuật. Cả hai cùng phản ánh tinh thần trọng nghĩa, trọng danh dự và sự kiên trì trong đời sống văn hóa của người dân nơi đây."
    },
    {
      "type": "p",
      "text": "Bạn có thể tìm hiểu thêm về [nghệ thuật Bài chòi Bình Định](/dat-vo-binh-dinh/nghe-thuat-bai-choi-binh-dinh) và [những võ đường nổi tiếng ở Bình Định](/dat-vo-binh-dinh/nhung-vo-duong-noi-tieng-o-binh-dinh) để thấy rõ hơn sự phong phú của di sản văn hóa vùng đất này."
    },
    {
      "type": "h2",
      "text": "4. Di sản Đào Tấn – Từ quê hương Vinh Thạnh đến sân khấu tuồng Việt Nam"
    },
    {
      "type": "p",
      "text": "Đào Tấn qua đời năm 1907, nhưng những giá trị ông để lại không khép lại cùng cuộc đời của một nhà soạn tuồng. Di sản ấy tiếp tục được lưu giữ trong các tác phẩm, tư liệu nghiên cứu, hoạt động biểu diễn và những không gian tưởng niệm gắn với tên tuổi ông."
    },
    {
      "type": "h3",
      "text": "Đền thờ và khu lăng mộ Đào Tấn"
    },
    {
      "type": "p",
      "text": "Tại quê hương Vinh Thạnh có [đền thờ Đào Tấn](https://baodaklak.vn/van-hoa-du-lich-van-hoc-nghe-thuat/202506/tham-den-tho-danh-nhan-van-hoa-dao-tan-9270a95/). Khu lăng mộ của ông nằm ở núi Huỳnh Mai, thuộc xã Phước Nghĩa trước đây, nay cũng là xã Tuy Phước, và được [xếp hạng di tích quốc gia năm 1998](https://tuyphuoc.gialai.gov.vn/du-lich/mo-dao-tan.html). Đó là những địa chỉ văn hóa có ý nghĩa đối với người dân địa phương và những người quan tâm đến lịch sử nghệ thuật tuồng."
    },
    {
      "type": "img",
      "src": "/dat-vo-binh-dinh/mo-dao-tan-nui-huynh-mai.webp",
      "width": 1280,
      "height": 960,
      "alt": "Khu mộ Đào Tấn bên sườn núi",
      "caption": "Khu mộ Đào Tấn trên núi Huỳnh Mai. Ảnh: [Nguyễn Đông Sơn](https://commons.wikimedia.org/wiki/File:M%E1%BB%99_%C4%90%C3%A0o_T%E1%BA%A5n_%E1%BB%9F_Tuy_Ph%C6%B0%E1%BB%9Bc,_B%C3%ACnh_%C4%90%E1%BB%8Bnh.JPG), Wikimedia Commons, [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) (đã thu nhỏ)."
    },
    {
      "type": "p",
      "text": "Đây không chỉ là nơi tưởng niệm một danh nhân mà còn là điểm nhắc nhớ về truyền thống văn hóa của vùng đất Tuy Phước. Qua những tư liệu, hiện vật và hoạt động tưởng niệm, công chúng có thêm cơ hội tìm hiểu cuộc đời, sự nghiệp cũng như những đóng góp của ông đối với nghệ thuật dân tộc."
    },
    {
      "type": "p",
      "text": "Đối với những người yêu tuồng, việc tìm về quê hương Đào Tấn cũng là một cách để hiểu sâu hơn về cội nguồn của một dòng nghệ thuật từng có ảnh hưởng lớn trong đời sống văn hóa Việt Nam."
    },
    {
      "type": "h3",
      "text": "Đoàn Tuồng Đào Tấn và hoạt động bảo tồn nghệ thuật"
    },
    {
      "type": "p",
      "text": "Di sản của Đào Tấn không chỉ nằm trong sách vở hay những công trình tưởng niệm. Giá trị ấy còn được tiếp nối thông qua hoạt động của các nghệ sĩ và đơn vị biểu diễn tuồng."
    },
    {
      "type": "p",
      "text": "Ngày nay, Đoàn Tuồng Đào Tấn thuộc Nhà hát Nghệ thuật truyền thống tỉnh Gia Lai tiếp tục tham gia bảo tồn, biểu diễn và phát huy nghệ thuật tuồng. Bên cạnh các chương trình phục vụ công chúng, việc phục dựng, khai thác những kịch bản truyền thống và truyền dạy nghề cho thế hệ kế tiếp có ý nghĩa quan trọng trong nỗ lực gìn giữ di sản."
    },
    {
      "type": "p",
      "text": "Dẫu vậy, bảo tồn một loại hình nghệ thuật truyền thống không chỉ là giữ lại những vở diễn cũ. Điều quan trọng hơn là duy trì được đội ngũ nghệ nhân, môi trường thực hành, khả năng truyền nghề và sự quan tâm của công chúng, đặc biệt là thế hệ trẻ."
    },
    {
      "type": "p",
      "text": "Đó cũng là thách thức chung đối với nhiều loại hình nghệ thuật truyền thống trong đời sống hiện đại."
    },
    {
      "type": "h2",
      "text": "5. Đào Tấn – Giá trị của một đời người dành cho nghệ thuật dân tộc"
    },
    {
      "type": "p",
      "text": "Nhìn lại cuộc đời Đào Tấn, có thể thấy ông đã đi qua nhiều vị trí khác nhau: một người học trò trên đất Bình Định, một vị quan trong triều Nguyễn, một nhà thơ, một nhà soạn tuồng và một người tổ chức hoạt động sân khấu."
    },
    {
      "type": "p",
      "text": "Nhưng nếu phải tìm ra điều làm nên dấu ấn bền vững nhất của ông, có lẽ đó chính là sự tận tâm đối với nghệ thuật tuồng."
    },
    {
      "type": "p",
      "text": "Ông không chỉ để lại những kịch bản có giá trị, mà còn góp phần xây dựng môi trường để tác phẩm được biểu diễn, người nghệ sĩ được đào tạo và nghề truyền thống có cơ hội tiếp tục lưu truyền."
    },
    {
      "type": "p",
      "text": "Một vở tuồng có thể được viết ra trong một đời người. Nhưng để nghệ thuật ấy tồn tại qua nhiều thế hệ, cần có người truyền dạy, người thực hành và một cộng đồng biết trân trọng những giá trị mình đang sở hữu."
    },
    {
      "type": "p",
      "text": "Đào Tấn đã dành phần quan trọng của cuộc đời để vun đắp cho những điều ấy."
    },
    {
      "type": "p",
      "text": "Ngày nay, khi nhắc đến Đào Tấn, chúng ta không chỉ nhắc đến một danh nhân của vùng đất Bình Định xưa, mà còn nhắc đến một người đã góp phần làm giàu thêm di sản sân khấu dân tộc."
    },
    {
      "type": "p",
      "text": "Và có lẽ, cách tưởng nhớ ý nghĩa nhất đối với ông không chỉ là gìn giữ tên tuổi trong những trang sử, mà còn là để tiếng trống tuồng, lời ca và những tích diễn cổ tiếp tục có mặt trong đời sống hôm nay."
    },
    {
      "type": "p",
      "text": "Bởi một di sản chỉ thực sự sống khi vẫn còn người hiểu, người yêu và người tiếp tục trao truyền nó cho thế hệ sau."
    },
    {
      "type": "h2",
      "text": "Nguồn tham khảo"
    },
    {
      "type": "li",
      "text": "[Những cống hiến to lớn của danh nhân văn hóa Đào Tấn với nghệ thuật tuồng Việt Nam](https://gialai.dcs.vn/hoat-dong-tuyen-truyen/-/view-content/365564/k-niem-180-nam-ngay-sinh-danh-nhan-van-hoa-dao-tan-03-4-1845-03-4-2025-nhung-cong-hien-to-lon-cua-danh-nhan-van-hoa-dao-tan-voi-nghe-thuat-tuong-viet-nam), Đảng bộ tỉnh Gia Lai."
    },
    {
      "type": "li",
      "text": "[Đào Tấn: Ông vua của nghệ thuật tuồng](https://vienamnhac.vn/bai-viet/nhac-co/%C4%91ao-tan-ong-vua-cua-nghe-thuat-tuong), Viện Âm nhạc Việt Nam."
    },
    {
      "type": "li",
      "text": "[Thân thế và sự nghiệp Đào Tấn](https://nhahatntttbinhdinh.com.vn/vi/nghe-thuat-tuong/than-the-va-su-nghiep-dao-tan.html), Nhà hát Nghệ thuật truyền thống."
    },
    {
      "type": "li",
      "text": "[Ông quan viết tuồng](https://tuoitre.vn/ong-quan-viet-tuong-727529.htm), Tuổi Trẻ."
    },
    {
      "type": "li",
      "text": "[Đào Tấn, ông quan kịch tác gia: Mở trường dạy hát bội](https://plo.vn/dao-tan-ong-quan-kich-tac-gia-ky-3-mo-truong-day-hat-boi-post329772.html), Pháp Luật TP.HCM."
    },
    {
      "type": "li",
      "text": "[Thăm đền thờ danh nhân văn hóa Đào Tấn](https://baodaklak.vn/van-hoa-du-lich-van-hoc-nghe-thuat/202506/tham-den-tho-danh-nhan-van-hoa-dao-tan-9270a95/), Báo Đắk Lắk."
    },
    {
      "type": "li",
      "text": "[Mộ Đào Tấn](https://tuyphuoc.gialai.gov.vn/du-lich/mo-dao-tan.html), Trang thông tin xã Tuy Phước."
    }
  ],
  "notes": [
    "Người viết: Nguyễn Tuấn Kiệt, Ayoya Shop.",
    "Địa danh hành chính trong bài ghi theo thời điểm tháng 11/2026."
  ],
  "places": [
    {
      "name": "Đền thờ Đào Tấn",
      "url": "https://www.google.com/maps/search/?api=1&query=%C4%90%E1%BB%81n%20th%E1%BB%9D%20%C4%90%C3%A0o%20T%E1%BA%A5n%2C%20Tuy%20Ph%C6%B0%E1%BB%9Bc"
    },
    {
      "name": "Mộ Đào Tấn",
      "url": "https://www.google.com/maps/search/?api=1&query=M%E1%BB%99%20%C4%90%C3%A0o%20T%E1%BA%A5n%2C%20Tuy%20Ph%C6%B0%E1%BB%9Bc"
    }
  ]
},
{
  "slug": "thanh-hoang-de-dau-tich-kinh-do-tay-son",
  "topic": "lich-su",
  "title": "Thành Hoàng Đế – Dấu tích kinh đô Tây Sơn trên đất Bình Định xưa",
  "seoTitle": "Thành Hoàng Đế – Dấu tích kinh đô Tây Sơn trên đất Bình Định xưa",
  "description": "Khám phá Thành Hoàng Đế – kinh đô của Nguyễn Nhạc trên nền thành Đồ Bàn xưa, nơi lưu giữ dấu tích Champa, Tây Sơn và lịch sử An Nhơn.",
  "excerpt": "Từ kinh đô Vijaya của Champa đến kinh đô Tây Sơn: một vùng đất, nhiều lớp lịch sử.",
  "published": "2026-11-30",
  "lead": "Có những vùng đất mà mỗi lớp đất đá đều lưu giữ dấu vết của một thời đại. Có những công trình dù đã trải qua hàng trăm năm biến động, vẫn đủ sức gợi lên hình dung về một quá khứ từng rất huy hoàng.",
  "hero": {
    "src": "/dat-vo-binh-dinh/chinh-dien-trong-thanh-hoang-de.webp",
    "width": 1280,
    "height": 960,
    "alt": "Khuôn viên khu chính điện trong di tích Thành Hoàng Đế",
    "caption": "Khu chính điện trong di tích Thành Hoàng Đế. Ảnh: [Nguyễn Đông Sơn](https://commons.wikimedia.org/wiki/File:Ch%C3%ADnh_%C4%91i%E1%BB%87n_trong_th%C3%A0nh_Ho%C3%A0ng_%C4%91%E1%BA%BF.JPG), Wikimedia Commons, [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) (đã thu nhỏ)."
  },
  "blocks": [
    {
      "type": "p",
      "text": "Thành Hoàng Đế ở An Nhơn, thuộc vùng đất Bình Định xưa, là một nơi như thế."
    },
    {
      "type": "p",
      "text": "Nơi đây từng là trung tâm quyền lực của vương quốc Champa với tên gọi Vijaya, được biết đến trong sử liệu Việt Nam qua tên thành Đồ Bàn. Đến cuối thế kỷ XVIII, trên nền tòa thành cổ ấy, phong trào Tây Sơn đã xây dựng một kinh đô mới dưới thời Thái Đức Hoàng đế Nguyễn Nhạc."
    },
    {
      "type": "p",
      "text": "Từ một kinh thành của vương quốc Champa đến trung tâm chính trị của vương triều Tây Sơn, rồi trở thành chiến địa trong cuộc tranh chấp quyền lực cuối thế kỷ XVIII – đầu thế kỷ XIX, Thành Hoàng Đế đã chứng kiến nhiều bước ngoặt quan trọng của lịch sử miền Trung."
    },
    {
      "type": "p",
      "text": "Ngày nay, những đoạn tường thành, nền móng kiến trúc, hồ bán nguyệt, tháp Chăm và các công trình tưởng niệm còn lại không chỉ là dấu tích của một tòa thành xưa. Chúng còn kể câu chuyện về sự tiếp nối, biến đổi và giao thoa của nhiều nền văn hóa trên cùng một vùng đất."
    },
    {
      "type": "h2",
      "text": "1. Từ kinh đô Vijaya của Champa đến thành Đồ Bàn"
    },
    {
      "type": "p",
      "text": "Trước khi mang tên Thành Hoàng Đế, vùng đất này từng là trung tâm của vương quốc Champa với tên gọi Vijaya, thường được sử liệu Việt Nam gọi là thành Đồ Bàn hoặc Chà Bàn."
    },
    {
      "type": "p",
      "text": "Trong nhiều thế kỷ, Vijaya giữ vai trò quan trọng trong đời sống chính trị, quân sự và văn hóa của Champa. Đây không chỉ là nơi đặt trung tâm quyền lực của một vương quốc cổ, mà còn nằm trong không gian giao thương và giao lưu văn hóa rộng lớn của khu vực miền Trung."
    },
    {
      "type": "p",
      "text": "Tuy nhiên, lịch sử của thành Đồ Bàn không phải là một dòng chảy bình lặng. Kinh thành từng trải qua nhiều cuộc chiến tranh, những lần bị tàn phá và quá trình xây dựng, tu sửa qua các thời kỳ. Bởi vậy, khi nghiên cứu di tích ngày nay, các nhà khảo cổ phải dựa vào thư tịch, dấu tích kiến trúc và hiện vật để từng bước nhận diện những lớp lịch sử khác nhau."
    },
    {
      "type": "p",
      "text": "Năm 1471, trong cuộc tiến công của vua Lê Thánh Tông, trung tâm Vijaya bị đánh chiếm. Sự kiện này đánh dấu bước ngoặt lớn trong lịch sử Champa và vùng đất Đồ Bàn."
    },
    {
      "type": "p",
      "text": "Sau biến cố ấy, vai trò kinh đô của Vijaya chấm dứt. Tuy nhiên, vùng đất này vẫn tiếp tục có ý nghĩa trong lịch sử các chính quyền kế tiếp. Những dấu tích thành quách cũ không hoàn toàn biến mất mà trở thành nền tảng cho các công trình và hoạt động chính trị, quân sự về sau."
    },
    {
      "type": "p",
      "text": "Chính sự tiếp nối ấy đã tạo nên giá trị đặc biệt của Thành Hoàng Đế: đây không phải một tòa thành được dựng lên trên một vùng đất chưa từng có lịch sử, mà là một không gian quyền lực đã trải qua nhiều thế kỷ biến đổi."
    },
    {
      "type": "h2",
      "text": "2. Nguyễn Nhạc xây dựng Thành Hoàng Đế – Kinh đô của vương triều Tây Sơn"
    },
    {
      "type": "p",
      "text": "Năm 1776, Nguyễn Nhạc cho tu sửa, xây dựng và mở rộng thành Đồ Bàn, biến nơi đây thành căn cứ đầu não của lực lượng Tây Sơn."
    },
    {
      "type": "p",
      "text": "Việc lựa chọn nền thành cổ không phải là một quyết định đơn thuần về địa thế. Một trung tâm chính trị và quân sự cần có vị trí thuận lợi để kiểm soát vùng đất, tổ chức lực lượng, điều hành công việc và bảo vệ chính quyền. Thành Đồ Bàn với nền móng thành quách sẵn có cùng vị trí chiến lược đã trở thành địa điểm thích hợp cho mục đích ấy."
    },
    {
      "type": "p",
      "text": "Năm 1778, sau khi xưng đế với niên hiệu Thái Đức, Nguyễn Nhạc đặt tên tòa thành là Thành Hoàng Đế."
    },
    {
      "type": "p",
      "text": "Từ đây, nơi này trở thành trung tâm quyền lực của chính quyền Trung ương Hoàng đế Thái Đức – Nguyễn Nhạc. Thành không chỉ là nơi phòng thủ quân sự mà còn là không gian tổ chức triều chính, bố trí cung điện, cơ quan làm việc và các công trình phục vụ hoạt động của triều đình."
    },
    {
      "type": "p",
      "text": "Việc đổi tên từ Đồ Bàn thành Hoàng Đế mang ý nghĩa vượt ra ngoài một sự thay đổi địa danh. Nó phản ánh bước chuyển của phong trào Tây Sơn từ một cuộc khởi nghĩa phát triển thành một chính quyền quân chủ có thiết chế và trung tâm quyền lực riêng."
    },
    {
      "type": "p",
      "text": "Đối với vùng đất Bình Định xưa, Thành Hoàng Đế là dấu mốc đặc biệt. Một vùng đất vốn gắn với kinh đô Champa trong lịch sử lại trở thành nơi đặt kinh đô của một vương triều Việt Nam vào cuối thế kỷ XVIII."
    },
    {
      "type": "p",
      "text": "Hai thời đại, hai nền văn hóa và hai chính thể khác nhau đã nối tiếp nhau trên cùng một không gian lịch sử."
    },
    {
      "type": "h2",
      "text": "3. Kiến trúc Thành Hoàng Đế – Quy mô của một kinh đô xưa"
    },
    {
      "type": "p",
      "text": "Một trong những giá trị nổi bật của di tích Thành Hoàng Đế là hệ thống thành lũy có quy mô lớn, được tổ chức thành ba vòng thành lồng vào nhau: Thành Ngoại, Thành Nội và Tử Cấm Thành."
    },
    {
      "type": "p",
      "text": "Qua nghiên cứu thư tịch và khảo sát khảo cổ, các nhà nghiên cứu đã từng bước nhận diện cấu trúc tổng thể của tòa thành. Tuy nhiên, cần lưu ý rằng thành Hoàng Đế được xây dựng trên nền một trung tâm thành cổ Champa, sau đó tiếp tục được tu sửa và biến đổi qua các thời kỳ. Vì vậy, không phải mọi dấu tích hiện còn đều có thể quy hoàn toàn cho thời Tây Sơn."
    },
    {
      "type": "h3",
      "text": "3.1. Thành Ngoại – Vòng phòng thủ bao quanh kinh đô"
    },
    {
      "type": "p",
      "text": "Thành Ngoại là vòng thành lớn nhất, có chu vi được [các tài liệu giới thiệu di tích ghi nhận](https://baogialai.com.vn/thanh-hoang-de-di-tich-lich-su-co-kien-truc-dac-biet-post198361.html) khoảng 7.400–7.740 m."
    },
    {
      "type": "p",
      "text": "Tường thành chủ yếu được đắp bằng đất, có kết cấu rộng và chắc chắn. Một số đoạn dấu tích còn lại cho thấy quy mô đáng kể của hệ thống phòng thủ xưa."
    },
    {
      "type": "p",
      "text": "Với phạm vi bao quanh rộng lớn, Thành Ngoại tạo nên lớp bảo vệ bên ngoài cho toàn bộ khu thành. Đây cũng là vòng thành phản ánh rõ quy mô không gian của một trung tâm chính trị và quân sự quan trọng trong thời kỳ Tây Sơn."
    },
    {
      "type": "p",
      "text": "Ngày nay, nhiều đoạn thành đã bị bào mòn, biến đổi hoặc nằm xen trong khu dân cư và đất canh tác. Tuy vậy, những dấu tích còn lại vẫn giúp người nghiên cứu hình dung phần nào diện mạo của tòa thành từng tồn tại ở đây."
    },
    {
      "type": "h3",
      "text": "3.2. Thành Nội – Không gian trung tâm của triều đình"
    },
    {
      "type": "p",
      "text": "Nằm bên trong Thành Ngoại là Thành Nội, còn được gọi là Hoàng Thành."
    },
    {
      "type": "p",
      "text": "Theo các tài liệu giới thiệu di tích, Thành Nội có mặt bằng hình chữ nhật, chiều dài khoảng 430 m, chiều rộng khoảng 370 m, chu vi khoảng 1.600 m."
    },
    {
      "type": "p",
      "text": "Đây là khu vực có ý nghĩa quan trọng trong cấu trúc kinh thành, gắn với các hoạt động hành chính, quân sự và sinh hoạt của bộ máy chính quyền."
    },
    {
      "type": "p",
      "text": "Việc tổ chức các lớp thành từ ngoài vào trong thể hiện tư duy phân chia không gian phòng thủ và không gian quyền lực. Càng tiến vào bên trong, phạm vi càng được kiểm soát chặt chẽ hơn, hướng đến khu vực trung tâm của triều đình."
    },
    {
      "type": "h3",
      "text": "3.3. Tử Cấm Thành – Không gian sâu nhất của kinh đô"
    },
    {
      "type": "p",
      "text": "Tử Cấm Thành, còn được gọi là Thành Con trong một số tài liệu địa phương, là vòng thành nằm sâu bên trong hệ thống thành lũy."
    },
    {
      "type": "p",
      "text": "Theo số liệu thường được công bố, khu vực này có mặt bằng hình chữ nhật, dài khoảng 174 m và rộng khoảng 126 m, chu vi khoảng 600 m."
    },
    {
      "type": "p",
      "text": "Đây là nơi tập trung những công trình quan trọng gắn với sinh hoạt và hoạt động của hoàng gia, trong đó có dấu tích điện Bát Giác, các công trình cung điện và hệ thống hồ nước trang trí."
    },
    {
      "type": "p",
      "text": "Những phát hiện khảo cổ tại khu vực này đã góp phần làm sáng tỏ thêm cấu trúc của kinh đô Tây Sơn. Các nền móng kiến trúc, dấu tích hồ nước và hiện vật tìm thấy cho thấy không gian bên trong thành từng được tổ chức với nhiều chức năng khác nhau."
    },
    {
      "type": "p",
      "text": "Ba vòng thành không chỉ phản ánh quy mô xây dựng mà còn gợi lên hình dung về một trung tâm quyền lực được tổ chức theo nhiều lớp không gian, từ phòng thủ bên ngoài đến khu vực triều chính bên trong."
    },
    {
      "type": "h2",
      "text": "4. Những dấu tích còn lại – Khi lịch sử hiện diện giữa đời sống hôm nay"
    },
    {
      "type": "p",
      "text": "Trải qua chiến tranh, sự thay đổi của các chính quyền và tác động của thời gian, nhiều công trình của Thành Hoàng Đế đã không còn nguyên vẹn. Tuy nhiên, những dấu tích còn lại vẫn có giá trị lớn đối với việc nghiên cứu lịch sử và khảo cổ học."
    },
    {
      "type": "h3",
      "text": "Tường thành và dấu tích kiến trúc đá ong"
    },
    {
      "type": "p",
      "text": "Một số đoạn tường thành, nền móng và dấu tích kiến trúc vẫn còn hiện diện trong khu di tích."
    },
    {
      "type": "p",
      "text": "Đá ong là vật liệu dễ nhận ra ở một số công trình, tạo nên màu sắc trầm mặc và vẻ cổ kính cho không gian di tích. Những đoạn tường còn lại, dù không còn giữ được toàn bộ hình dáng ban đầu, vẫn giúp người tham quan hình dung về kết cấu của một kinh thành từng có quy mô lớn."
    },
    {
      "type": "p",
      "text": "Điều đáng chú ý là các dấu tích này không chỉ mang giá trị thẩm mỹ. Chúng còn là tư liệu vật chất để các nhà nghiên cứu tìm hiểu kỹ thuật xây dựng, quá trình tu sửa và sự biến đổi của thành quách qua nhiều thời đại."
    },
    {
      "type": "img",
      "src": "/dat-vo-binh-dinh/tuong-da-ong-tu-cam-thanh.webp",
      "width": 1280,
      "height": 960,
      "alt": "Đoạn tường đá ong của Tử Cấm Thành",
      "caption": "Tường đá ong của Tử Cấm Thành. Ảnh: [Nguyễn Đông Sơn](https://commons.wikimedia.org/wiki/File:T%C6%B0%E1%BB%9Dng_t%E1%BB%AD_c%E1%BA%A5m_th%C3%A0nh,_th%C3%A0nh_Ho%C3%A0ng_%C4%90%E1%BA%BF.JPG), Wikimedia Commons, [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) (đã thu nhỏ)."
    },
    {
      "type": "h3",
      "text": "Hồ bán nguyệt – Dấu tích của không gian kiến trúc cung đình"
    },
    {
      "type": "p",
      "text": "Trong khu vực Tử Cấm Thành, các cuộc khai quật khảo cổ đã phát hiện dấu tích những hồ nước có hình bán nguyệt cùng các hạng mục kiến trúc liên quan."
    },
    {
      "type": "p",
      "text": "Những hồ nước này góp phần cho thấy không gian bên trong thành không chỉ được tổ chức phục vụ mục đích phòng thủ hay hành chính, mà còn có những khu vực mang tính cảnh quan và trang trí."
    },
    {
      "type": "p",
      "text": "Khi nhìn vào dấu tích hồ bán nguyệt, người xem có thể hình dung một phần diện mạo của khu vực cung điện xưa, nơi kiến trúc, mặt nước và cảnh quan được kết hợp trong cùng một tổng thể."
    },
    {
      "type": "img",
      "src": "/dat-vo-binh-dinh/ho-ban-nguyet-thanh-hoang-de.webp",
      "width": 1280,
      "height": 960,
      "alt": "Dấu tích hồ bán nguyệt được khai quật trong thành",
      "caption": "Hồ bán nguyệt trong Thành Hoàng Đế. Ảnh: [Nguyễn Đông Sơn](https://commons.wikimedia.org/wiki/File:H%E1%BB%93_B%C3%A1n_nguy%E1%BB%87t_trong_th%C3%A0nh_Ho%C3%A0ng_%C4%90%E1%BA%BF.JPG), Wikimedia Commons, [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) (đã thu nhỏ)."
    },
    {
      "type": "h3",
      "text": "Tháp Cánh Tiên – Dấu ấn kiến trúc Champa giữa lòng thành cổ"
    },
    {
      "type": "p",
      "text": "Một trong những công trình nổi bật nhất trong không gian di tích là Tháp Cánh Tiên."
    },
    {
      "type": "p",
      "text": "Đây là ngôi tháp Champa có niên đại khoảng thế kỷ XII, nằm trên gò cao trong khu vực thành Đồ Bàn xưa. Với kiến trúc gạch đặc trưng, dáng tháp vươn cao và những chi tiết trang trí bằng đá sa thạch, Tháp Cánh Tiên là một đại diện tiêu biểu cho nghệ thuật kiến trúc Champa tại vùng Bình Định."
    },
    {
      "type": "p",
      "text": "Tên gọi Cánh Tiên bắt nguồn từ hình dáng những chi tiết đá nhô ra ở các góc tầng mái, gợi liên tưởng đến đôi cánh đang vươn lên."
    },
    {
      "type": "p",
      "text": "Điều làm nên giá trị đặc biệt của ngôi tháp không chỉ nằm ở vẻ đẹp kiến trúc, mà còn ở vị trí của nó trong tổng thể di tích. Tháp là dấu tích Champa còn hiện diện giữa không gian từng được Tây Sơn sử dụng làm kinh đô."
    },
    {
      "type": "img",
      "src": "/dat-vo-binh-dinh/thap-canh-tien-tren-go-cao.webp",
      "width": 1280,
      "height": 1280,
      "alt": "Tháp Cánh Tiên trên gò cao",
      "caption": "Tháp Cánh Tiên trên gò cao. Ảnh: [Ms Sarah Welch](https://commons.wikimedia.org/wiki/File:0040423_Thap_Canh_Tien_Cham_Hindu_temple,_Binh_Dinh_Vietnam_002.jpg), Wikimedia Commons, [CC0](https://creativecommons.org/publicdomain/zero/1.0/) (đã cắt và thu nhỏ)."
    },
    {
      "type": "p",
      "text": "Nếu những đoạn thành, nền móng và hồ nước gợi nhắc về thời đại Tây Sơn, thì Tháp Cánh Tiên lại đưa người xem trở về một lớp lịch sử xa hơn, khi Vijaya còn là trung tâm của vương quốc Champa."
    },
    {
      "type": "p",
      "text": "Hai lớp di sản ấy cùng tồn tại trên một vùng đất, tạo nên chiều sâu hiếm có cho không gian lịch sử nơi đây."
    },
    {
      "type": "h3",
      "text": "Tượng đá Champa và các hiện vật khảo cổ"
    },
    {
      "type": "p",
      "text": "Bên cạnh kiến trúc thành quách, khu di tích còn lưu giữ những hiện vật điêu khắc có giá trị, trong đó có các tượng thú bằng đá mang phong cách nghệ thuật Champa."
    },
    {
      "type": "p",
      "text": "Những tác phẩm điêu khắc này phản ánh trình độ tạo hình, kỹ thuật chế tác đá và quan niệm nghệ thuật của cư dân Champa xưa."
    },
    {
      "type": "img",
      "src": "/dat-vo-binh-dinh/su-tu-da-champa-thanh-do-ban.webp",
      "width": 1280,
      "height": 960,
      "alt": "Tượng sư tử đá Champa trong khu di tích",
      "caption": "Sư tử đá Champa ở thành Đồ Bàn. Ảnh: [Nguyễn Đông Sơn](https://commons.wikimedia.org/wiki/File:S%C6%B0_t%E1%BB%AD_%C4%91%C3%A1_c%E1%BB%A7a_Ch%C4%83m_Pa_t%E1%BA%A1i_%C4%90%E1%BB%93_B%C3%A0n_%C4%91ang_c%C3%B2n.JPG), Wikimedia Commons, [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) (đã thu nhỏ)."
    },
    {
      "type": "p",
      "text": "Qua các cuộc khai quật, nhiều dấu tích nền móng, vật liệu xây dựng, đồ gốm và hiện vật khác cũng được phát hiện. Mỗi hiện vật là một mảnh ghép giúp các nhà nghiên cứu hiểu rõ hơn về đời sống vật chất, kiến trúc và hoạt động của cư dân trong những giai đoạn lịch sử khác nhau."
    },
    {
      "type": "p",
      "text": "Đây cũng là lý do Thành Hoàng Đế không chỉ có giá trị đối với người yêu lịch sử Tây Sơn, mà còn là địa chỉ quan trọng đối với những ai quan tâm đến khảo cổ học và văn hóa Champa."
    },
    {
      "type": "h3",
      "text": "Lầu Bát Giác và khu lăng thờ Võ Tánh – Ngô Tùng Châu"
    },
    {
      "type": "p",
      "text": "Một lớp lịch sử khác hiện diện trong khu vực Tử Cấm Thành là khu lăng thờ Võ Tánh và Ngô Tùng Châu, hai nhân vật gắn với cuộc chiến thành Bình Định vào những năm 1800–1801."
    },
    {
      "type": "p",
      "text": "Sau khi Nguyễn Ánh chiếm Thành Hoàng Đế năm 1799, tòa thành được đổi tên thành thành Bình Định. Quân Tây Sơn sau đó bao vây thành trong một cuộc giao tranh kéo dài."
    },
    {
      "type": "p",
      "text": "Năm 1801, khi tình thế thất bại không thể tránh khỏi, Võ Tánh tự vẫn trong thành, còn Ngô Tùng Châu cũng tuẫn tiết. Sau này, nhà Nguyễn xây dựng công trình tưởng niệm hai người tại khu vực thành cũ."
    },
    {
      "type": "img",
      "src": "/dat-vo-binh-dinh/lang-vo-tanh-thanh-hoang-de.webp",
      "width": 1280,
      "height": 960,
      "alt": "Lăng Võ Tánh trong di tích Thành Hoàng Đế",
      "caption": "Lăng Võ Tánh trong di tích. Ảnh: [Nguyễn Đông Sơn](https://commons.wikimedia.org/wiki/File:L%C4%83ng_V%C3%B5_T%C3%A1nh_trong_di_t%C3%ADch_th%C3%A0nh_Ho%C3%A0ng_%C4%90%E1%BA%BF.JPG), Wikimedia Commons, [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) (đã thu nhỏ)."
    },
    {
      "type": "p",
      "text": "Khu lăng thờ và lầu Bát Giác vì thế mang dấu ấn của một giai đoạn lịch sử khác, không nên nhầm lẫn với toàn bộ kiến trúc cung điện thời Tây Sơn."
    },
    {
      "type": "p",
      "text": "Đứng trước những công trình này, người tham quan có thể nhận ra một điều đặc biệt: cùng một không gian từng chứng kiến sự hình thành của một vương triều, rồi lại trở thành nơi ghi dấu một trận chiến quyết liệt ở chặng cuối của cuộc chiến Tây Sơn – Nguyễn Ánh."
    },
    {
      "type": "h2",
      "text": "5. Thành Hoàng Đế và những biến động cuối thế kỷ XVIII – đầu thế kỷ XIX"
    },
    {
      "type": "p",
      "text": "Nếu giai đoạn Nguyễn Nhạc xây dựng Thành Hoàng Đế là thời kỳ tòa thành trở thành trung tâm quyền lực của chính quyền Tây Sơn, thì những năm cuối thế kỷ XVIII và đầu thế kỷ XIX lại là thời kỳ nơi đây chứng kiến nhiều biến động dữ dội."
    },
    {
      "type": "p",
      "text": "Năm 1799, quân Nguyễn Ánh chiếm được thành và đổi tên thành thành Bình Định."
    },
    {
      "type": "p",
      "text": "Năm 1800, quân Tây Sơn tổ chức vây thành nhằm giành lại vị trí chiến lược này. Cuộc giao tranh kéo dài đến năm 1801, khi Võ Tánh và Ngô Tùng Châu lần lượt qua đời trong thành."
    },
    {
      "type": "p",
      "text": "Năm 1802, sau khi cục diện chiến tranh thay đổi, quân Tây Sơn rút khỏi thành. Từ đó, tòa thành dần mất vai trò trung tâm quyền lực như trước."
    },
    {
      "type": "p",
      "text": "Dưới triều Nguyễn, vật liệu từ thành cũ được tận dụng cho các công trình mới, một phần kiến trúc bị phá bỏ hoặc biến đổi. Những công trình tưởng niệm Võ Tánh và Ngô Tùng Châu cũng được xây dựng trên nền không gian từng gắn với triều đình Tây Sơn."
    },
    {
      "type": "p",
      "text": "Chính quá trình ấy khiến Thành Hoàng Đế ngày nay mang diện mạo của nhiều lớp lịch sử chồng xếp lên nhau."
    },
    {
      "type": "p",
      "text": "Khi đến đây, chúng ta không chỉ nhìn thấy một kinh đô đã mất, mà còn nhìn thấy dấu tích của những cuộc chuyển giao quyền lực, những biến động chính trị và cách mỗi triều đại để lại dấu ấn riêng trên cùng một vùng đất."
    },
    {
      "type": "h2",
      "text": "6. Kinh nghiệm tham quan di tích Thành Hoàng Đế"
    },
    {
      "type": "p",
      "text": "Ngày nay, Thành Hoàng Đế là một trong những địa chỉ lịch sử đáng chú ý khi khám phá vùng đất An Nhơn và di sản Bình Định xưa."
    },
    {
      "type": "p",
      "text": "Di tích được [xếp hạng cấp quốc gia](https://thanhnien.vn/den-gia-lai-ngam-thap-canh-tien-tham-thanh-hoang-de-185250921151522817.htm) ngày 24/12/1982, có giá trị quan trọng về lịch sử, kiến trúc và khảo cổ học."
    },
    {
      "type": "h3",
      "text": "Vị trí và cách kết hợp tham quan"
    },
    {
      "type": "p",
      "text": "Khu di tích Thành Hoàng Đế nằm trên địa bàn phường An Nhơn, tỉnh Gia Lai, thuộc khu vực An Nhơn của Bình Định trước đây."
    },
    {
      "type": "p",
      "text": "Từ Quy Nhơn, du khách có thể di chuyển theo hướng Tây Bắc đến An Nhơn để tham quan khu di tích. Trước chuyến đi, nên kiểm tra bản đồ và thông tin địa phương để lựa chọn tuyến đường phù hợp."
    },
    {
      "type": "p",
      "text": "Nếu có thời gian, bạn có thể kết hợp tham quan một số địa điểm văn hóa, lịch sử lân cận như:"
    },
    {
      "type": "li",
      "text": "Tháp Cánh Tiên: Công trình kiến trúc Champa tiêu biểu nằm trong không gian thành Đồ Bàn xưa."
    },
    {
      "type": "li",
      "text": "Chùa Thập Tháp: Ngôi cổ tự nổi tiếng của vùng An Nhơn, có giá trị về lịch sử Phật giáo và kiến trúc."
    },
    {
      "type": "li",
      "text": "Bảo tàng Quang Trung: Địa chỉ quan trọng để tìm hiểu sâu hơn về phong trào khởi nghĩa Tây Sơn và các nhân vật lịch sử gắn với vùng đất Bình Định."
    },
    {
      "type": "h3",
      "text": "Một vài lưu ý khi tham quan"
    },
    {
      "type": "li",
      "text": "Nên dành thời gian tìm hiểu lịch sử trước khi đến để có thể nhận diện các lớp di tích Champa, Tây Sơn và Nguyễn."
    },
    {
      "type": "li",
      "text": "Nên đi vào buổi sáng hoặc chiều mát, mang theo nước uống và vật dụng chống nắng."
    },
    {
      "type": "li",
      "text": "Không tự ý trèo lên tường thành, nền móng hoặc các công trình cổ."
    },
    {
      "type": "li",
      "text": "Không di chuyển, lấy đi gạch đá, hiện vật hay các mảnh vật liệu nằm trong khu di tích."
    },
    {
      "type": "li",
      "text": "Nên kiểm tra giờ mở cửa và tình trạng tham quan với đơn vị quản lý trước chuyến đi, bởi hoạt động bảo tồn, tu bổ có thể ảnh hưởng đến phạm vi được tiếp cận."
    },
    {
      "type": "h2",
      "text": "7. Thành Hoàng Đế – Một vùng đất, nhiều lớp lịch sử"
    },
    {
      "type": "p",
      "text": "Có lẽ điều đáng suy ngẫm nhất khi tìm hiểu Thành Hoàng Đế không chỉ là quy mô của một tòa thành hay những trận chiến từng diễn ra nơi đây."
    },
    {
      "type": "p",
      "text": "Đó là câu chuyện về sự tiếp nối của lịch sử."
    },
    {
      "type": "p",
      "text": "Trên cùng một vùng đất, người Champa từng xây dựng Vijaya, một trung tâm quyền lực quan trọng của vương quốc mình. Nhiều thế kỷ sau, Nguyễn Nhạc chọn nền thành cổ ấy để xây dựng kinh đô của vương triều Tây Sơn. Rồi khi cuộc chiến tranh giữa Tây Sơn và Nguyễn Ánh đi đến hồi kết, tòa thành lại trở thành dấu tích của một thời đại đã qua."
    },
    {
      "type": "p",
      "text": "Mỗi lớp kiến trúc còn lại đều mang trong mình một câu chuyện. Tháp Cánh Tiên nhắc nhớ về nghệ thuật Champa. Tường thành và dấu tích cung điện gợi lại kinh đô Tây Sơn. Khu lăng thờ Võ Tánh – Ngô Tùng Châu ghi dấu một giai đoạn khác trong lịch sử."
    },
    {
      "type": "p",
      "text": "Không có lớp lịch sử nào có thể thay thế hoàn toàn lớp lịch sử trước đó. Chúng cùng tồn tại, bổ sung cho nhau và làm nên giá trị của di tích hôm nay."
    },
    {
      "type": "p",
      "text": "Bảo tồn Thành Hoàng Đế vì thế không đơn thuần là giữ lại những đoạn tường cũ hay phục dựng một vài công trình đã mất. Điều quan trọng hơn là gìn giữ được ký ức về các nền văn hóa, những con người và những biến động đã tạo nên diện mạo của vùng đất này."
    },
    {
      "type": "p",
      "text": "Đối với người Bình Định, Thành Hoàng Đế là một phần ký ức lịch sử của quê hương. Với những người yêu lịch sử, đây là một địa chỉ giúp hiểu sâu hơn về Champa, phong trào Tây Sơn và tiến trình hình thành vùng đất miền Trung."
    },
    {
      "type": "p",
      "text": "Và với mỗi người có dịp đặt chân đến đây, tòa thành cổ như nhắc ta rằng: một vùng đất không chỉ được tạo nên bởi những gì đang hiện hữu, mà còn bởi những lớp ký ức mà thời gian đã để lại."
    },
    {
      "type": "p",
      "text": "Đọc thêm: [Vương triều Tây Sơn](/dat-vo-binh-dinh/vuong-trieu-tay-son-tu-dat-vo-binh-dinh), [Những võ đường nổi tiếng ở Bình Định](/dat-vo-binh-dinh/nhung-vo-duong-noi-tieng-o-binh-dinh), [Di sản văn hóa Bình Định](/dat-vo-binh-dinh/di-san-van-hoa-binh-dinh)."
    },
    {
      "type": "h2",
      "text": "Nguồn tham khảo"
    },
    {
      "type": "li",
      "text": "[Thành cổ nơi lưu dấu của 3 vương triều](https://dantri.com.vn/du-lich/thanh-co-noi-luu-dau-cua-3-vuong-trieu-20261128010652643.htm), Dân trí, 2026."
    },
    {
      "type": "li",
      "text": "[Đến Gia Lai ngắm tháp Cánh Tiên, thăm thành Hoàng Đế](https://thanhnien.vn/den-gia-lai-ngam-thap-canh-tien-tham-thanh-hoang-de-185250921151522817.htm), Thanh Niên, 2025."
    },
    {
      "type": "li",
      "text": "[Thành Hoàng Đế, di tích lịch sử có kiến trúc đặc biệt](https://baogialai.com.vn/thanh-hoang-de-di-tich-lich-su-co-kien-truc-dac-biet-post198361.html), Báo Gia Lai, 2021."
    },
    {
      "type": "li",
      "text": "[Thành Hoàng đế, dấu tích một vương triều](https://nhandan.vn/thanh-hoang-de-dau-tich-mot-vuong-trieu-post420704.html), Báo Nhân Dân."
    }
  ],
  "notes": [
    "Người viết: Nguyễn Tuấn Kiệt, Ayoya Shop.",
    "Địa danh hành chính trong bài ghi theo thời điểm tháng 11/2026."
  ],
  "places": [
    {
      "name": "Thành Hoàng Đế",
      "url": "https://www.google.com/maps/search/?api=1&query=Th%C3%A0nh%20Ho%C3%A0ng%20%C4%90%E1%BA%BF%2C%20An%20Nh%C6%A1n"
    },
    {
      "name": "Tháp Cánh Tiên",
      "url": "https://www.google.com/maps/search/?api=1&query=Th%C3%A1p%20C%C3%A1nh%20Ti%C3%AAn%2C%20An%20Nh%C6%A1n"
    },
    {
      "name": "Chùa Thập Tháp",
      "url": "https://www.google.com/maps/search/?api=1&query=Ch%C3%B9a%20Th%E1%BA%ADp%20Th%C3%A1p%20Di%20%C4%90%C3%A0%2C%20An%20Nh%C6%A1n"
    },
    {
      "name": "Bảo tàng Quang Trung",
      "url": "https://www.google.com/maps/search/?api=1&query=B%E1%BA%A3o%20t%C3%A0ng%20Quang%20Trung%2C%20T%C3%A2y%20S%C6%A1n%2C%20Gia%20Lai"
    }
  ]
},
{
  "slug": "banh-it-la-gai-binh-dinh",
  "topic": "danh-thang-am-thuc",
  "title": "Bánh ít lá gai Bình Định – Món quà quê gói trọn hương vị xứ Nẫu",
  "seoTitle": "Bánh ít lá gai Bình Định – Đặc sản quê hương đậm tình xứ Nẫu",
  "description": "Khám phá bánh ít lá gai Bình Định: vỏ nếp lá gai dẻo thơm, nhân đậu xanh dừa, câu ca dao quê hương, cách làm, thưởng thức và bảo quản.",
  "excerpt": "Chiếc bánh nhỏ hình tháp, câu ca dao quê nhà, cách làm, chọn mua và bảo quản.",
  "published": "2026-11-30",
  "hero": {
    "src": "/dat-vo-binh-dinh/banh-it-la-gai-goi-hinh-thap.webp",
    "width": 1280,
    "height": 1024,
    "alt": "Bánh ít lá gai gói lá chuối hình tháp và một chiếc đã bóc vỏ"
  },
  "blocks": [
    {
      "type": "quote",
      "text": "“Muốn ăn bánh ít lá gai,\nLấy chồng Bình Định sợ dài đường đi.”"
    },
    {
      "type": "p",
      "text": "Chỉ bằng hai câu ca dao mộc mạc, người xưa đã đưa chiếc bánh ít lá gai vượt khỏi gian bếp quê nhà để trở thành một hình ảnh thân thuộc trong ký ức văn hóa Bình Định."
    },
    {
      "type": "p",
      "text": "Không cầu kỳ, không phô trương, bánh ít lá gai chỉ là chiếc bánh nhỏ gói trong lá chuối, có dáng chóp nhọn như một ngọn tháp thu nhỏ. Thế nhưng, ẩn bên trong lớp lá giản dị ấy là sự hòa quyện của nếp dẻo, lá gai thơm, vị ngọt của đường, cái bùi của đậu xanh, chút béo của dừa và đôi khi là vị cay ấm của gừng."
    },
    {
      "type": "p",
      "text": "Với người con xa quê, bánh ít lá gai gợi nhớ căn bếp của mẹ, những ngày giỗ chạp, cưới hỏi và những lần cả nhà quây quần bên mâm bánh. Với du khách, đây là món quà mang về sau chuyến đi qua vùng đất võ, một hương vị có thể giúp người ta nhớ lâu hơn về quê hương xứ Nẫu."
    },
    {
      "type": "p",
      "text": "Bởi vậy, nói đến đặc sản Bình Định, bên cạnh bánh tráng, nem chợ Huyện hay rượu Bàu Đá, bánh ít lá gai luôn có một vị trí riêng trong lòng người thưởng thức."
    },
    {
      "type": "h2",
      "text": "1. Bánh ít lá gai Bình Định – Chiếc bánh nhỏ mang hồn quê xứ Nẫu"
    },
    {
      "type": "p",
      "text": "Bánh ít lá gai là một loại bánh truyền thống phổ biến ở miền Trung, trong đó bánh ít lá gai Bình Định đã trở thành một đặc sản gắn bó sâu sắc với đời sống văn hóa địa phương."
    },
    {
      "type": "p",
      "text": "Điều thú vị là chiếc bánh này không cần một hình thức cầu kỳ để tạo ấn tượng. Lớp lá chuối xanh ôm lấy phần bánh đen bóng, dáng bánh nhỏ gọn, phần chóp nhọn được tạo hình bằng đôi tay khéo léo của người thợ. Khi bóc lớp lá bên ngoài, chiếc bánh hiện ra mềm dẻo, thơm nhẹ mùi lá gai và nếp mới."
    },
    {
      "type": "p",
      "text": "[Câu ca dao](https://vnexpress.net/thuong-tham-banh-it-la-gai-2952924.html) “Muốn ăn bánh ít lá gai, lấy chồng Bình Định sợ dài đường đi” cũng góp phần làm nên danh tiếng của món bánh. Câu hát mang sắc thái dí dỏm, vừa nhắc đến một món ngon, vừa gợi ra hình ảnh vùng đất Bình Định xa xôi trong câu chuyện tình cảm đôi lứa."
    },
    {
      "type": "p",
      "text": "Trong dân gian có nhiều dị bản của câu ca dao này, nhưng dù được hát theo cách nào, bánh ít lá gai vẫn là hình ảnh gắn liền với quê hương và con người xứ Nẫu."
    },
    {
      "type": "p",
      "text": "Không chỉ xuất hiện trong những bữa ăn thường ngày, bánh còn có mặt trong nhiều dịp quan trọng của gia đình. Từ lễ cưới hỏi, ngày giỗ, ngày Tết đến những lần thăm hỏi họ hàng, chiếc bánh nhỏ thường được chuẩn bị như một món quà thể hiện sự chu đáo và tình cảm của người trao."
    },
    {
      "type": "p",
      "text": "Có lẽ vì thế mà bánh ít lá gai không đơn thuần là một món ăn. Nó còn là một phần của nếp sống, nơi hương vị và tình cảm gia đình được gìn giữ qua nhiều thế hệ."
    },
    {
      "type": "h2",
      "text": "2. Điều gì làm nên hương vị đặc trưng của bánh ít lá gai Bình Định?"
    },
    {
      "type": "p",
      "text": "Sức hấp dẫn của bánh ít lá gai đến từ sự kết hợp hài hòa giữa những nguyên liệu quen thuộc. Không có thành phần nào quá xa lạ, nhưng mỗi thứ đều giữ một vai trò riêng để tạo nên hương vị đặc trưng."
    },
    {
      "type": "h3",
      "text": "Lá gai – Nguyên liệu tạo nên màu sắc và hương thơm riêng"
    },
    {
      "type": "p",
      "text": "Lá gai là thành phần quan trọng tạo nên dấu ấn của bánh."
    },
    {
      "type": "p",
      "text": "Lá thường được chọn loại bánh tẻ, không quá già, sau đó rửa sạch, bỏ cuống và phần gân cứng. Tiếp đến, lá được luộc chín, để ráo rồi giã hoặc xay thật nhuyễn."
    },
    {
      "type": "p",
      "text": "Khi kết hợp với bột nếp, lá gai tạo nên màu đen sẫm đặc trưng cho lớp vỏ bánh. Màu sắc ấy không chỉ làm chiếc bánh khác biệt về hình thức mà còn đi cùng hương thơm thảo mộc nhẹ nhàng, rất riêng."
    },
    {
      "type": "p",
      "text": "Một chiếc bánh ít ngon cần có phần lá gai được xử lý kỹ. Nếu lá còn xơ hoặc chưa được nghiền nhuyễn, vỏ bánh có thể không đạt được độ mịn cần thiết."
    },
    {
      "type": "img",
      "src": "/dat-vo-binh-dinh/la-cay-gai-lam-banh.webp",
      "width": 1280,
      "height": 857,
      "alt": "Lá gai mặt trên xanh, mặt dưới trắng bạc",
      "caption": "Lá gai, mặt dưới màu trắng bạc. Ảnh: [Shih-Shiuan Kao](https://commons.wikimedia.org/wiki/File:Boehmeria_nivea_leaves.jpg), Wikimedia Commons, [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/) (đã thu nhỏ)."
    },
    {
      "type": "h3",
      "text": "Nếp – Bí quyết tạo nên độ dẻo mềm"
    },
    {
      "type": "p",
      "text": "Nếu lá gai tạo nên màu sắc và hương thơm thì nếp quyết định phần lớn kết cấu của chiếc bánh."
    },
    {
      "type": "p",
      "text": "Người làm bánh thường chọn loại nếp mới, hạt đều, thơm và có độ dẻo tốt. Nếp được vo sạch, ngâm nước rồi xay thành bột và ép ráo, hoặc sử dụng bột nếp tươi tùy phương pháp chế biến của từng cơ sở."
    },
    {
      "type": "p",
      "text": "Bột nếp sau khi trộn với lá gai và đường cần được nhào, quết kỹ để các nguyên liệu hòa quyện. Công đoạn này đòi hỏi kinh nghiệm bởi độ dẻo của bột ảnh hưởng trực tiếp đến chất lượng vỏ bánh."
    },
    {
      "type": "p",
      "text": "Vỏ bánh đạt yêu cầu thường mềm, mịn, có độ đàn hồi vừa phải, không quá khô cũng không nhão. Khi thưởng thức, bánh dẻo nhưng không tạo cảm giác bết dính khó chịu."
    },
    {
      "type": "h3",
      "text": "Nhân đậu xanh và dừa – Sự hòa quyện của vị bùi, béo, ngọt"
    },
    {
      "type": "p",
      "text": "Phần nhân là nơi tạo nên sự phong phú trong hương vị của bánh ít lá gai Bình Định."
    },
    {
      "type": "p",
      "text": "Nhân đậu xanh dừa là một trong những loại nhân quen thuộc. Đậu xanh được ngâm, đãi sạch vỏ rồi hấp hoặc nấu chín, sau đó nghiền nhuyễn và sên cùng đường. Dừa nạo được thêm vào để tạo vị béo, giúp phần nhân thơm và có độ mềm vừa phải."
    },
    {
      "type": "p",
      "text": "Nhân dừa lại mang một sắc thái khác. Dừa nạo được sên với đường cho đến khi dẻo quánh, có thể thêm một chút gừng thái sợi để tạo vị cay ấm nhẹ nhàng. Khi ăn, vị ngọt của dừa hòa cùng hương gừng khiến phần nhân trở nên đậm đà hơn."
    },
    {
      "type": "p",
      "text": "Tùy từng gia đình và cơ sở sản xuất, nhân bánh còn có thể được biến tấu theo cách riêng. Chính sự khác biệt nhỏ ấy góp phần tạo nên nét phong phú của món bánh truyền thống."
    },
    {
      "type": "h3",
      "text": "Lá chuối và dầu phụng – Những chi tiết làm nên chiếc bánh hoàn chỉnh"
    },
    {
      "type": "p",
      "text": "Sau khi tạo hình, bánh thường được gói bằng lá chuối đã làm mềm. Lớp lá này vừa giúp định hình chiếc bánh, vừa góp phần tạo nên hương thơm tự nhiên trong quá trình hấp."
    },
    {
      "type": "p",
      "text": "Ở một số cách làm truyền thống, người thợ còn thoa một lớp dầu phụng mỏng lên bề mặt bánh để hạn chế dính lá và tạo độ bóng đẹp. Tuy nhiên, cách sử dụng dầu có thể khác nhau tùy công thức của từng nơi."
    },
    {
      "type": "p",
      "text": "Chính những chi tiết tưởng chừng nhỏ bé ấy lại cho thấy sự tỉ mỉ của người làm bánh. Từ việc chọn nguyên liệu đến cách gói, mỗi công đoạn đều góp phần tạo nên một chiếc bánh đẹp mắt và tròn vị."
    },
    {
      "type": "h2",
      "text": "3. Quy trình làm bánh ít lá gai – Sự khéo léo trong từng công đoạn"
    },
    {
      "type": "p",
      "text": "Đằng sau chiếc bánh nhỏ là nhiều công đoạn thủ công đòi hỏi sự kiên nhẫn và kinh nghiệm. Người làm bánh không chỉ cần nguyên liệu tốt mà còn phải hiểu được độ dẻo của bột, độ sánh của nhân và thời gian hấp phù hợp."
    },
    {
      "type": "h3",
      "text": "Bước 1: Sơ chế và nghiền nhuyễn lá gai"
    },
    {
      "type": "p",
      "text": "Lá gai được chọn lọc, rửa sạch, bỏ cuống và phần gân cứng. Sau đó, lá được luộc chín, để ráo nước rồi giã hoặc xay thật nhuyễn."
    },
    {
      "type": "p",
      "text": "Đây là công đoạn quan trọng để phần lá hòa quyện tốt với bột nếp, giúp vỏ bánh có màu sắc đồng đều và kết cấu mịn."
    },
    {
      "type": "h3",
      "text": "Bước 2: Chuẩn bị bột nếp và quết bột"
    },
    {
      "type": "p",
      "text": "Nếp được vo sạch, ngâm đủ thời gian rồi xay thành bột, ép bớt nước. Bột nếp được trộn cùng lá gai và đường, sau đó nhào hoặc quết kỹ cho đến khi tạo thành khối bột dẻo, mịn và đồng nhất."
    },
    {
      "type": "p",
      "text": "Độ dẻo của bột cần được điều chỉnh phù hợp. Nếu bột quá khô, bánh dễ cứng; nếu quá nhão, bánh khó tạo hình và có thể mất dáng sau khi hấp."
    },
    {
      "type": "h3",
      "text": "Bước 3: Làm nhân bánh"
    },
    {
      "type": "p",
      "text": "Đậu xanh được hấp chín, nghiền nhuyễn rồi sên cùng đường và dừa. Với nhân dừa, người thợ sên dừa nạo cùng đường cho đến khi hỗn hợp đạt độ dẻo cần thiết."
    },
    {
      "type": "p",
      "text": "Tùy khẩu vị, một chút gừng có thể được thêm vào để tạo hương thơm và vị cay nhẹ."
    },
    {
      "type": "p",
      "text": "Nhân sau khi hoàn thành được để nguội bớt, chia thành từng phần nhỏ rồi vo tròn."
    },
    {
      "type": "h3",
      "text": "Bước 4: Bắt nhân và gói bánh"
    },
    {
      "type": "p",
      "text": "Bột được chia thành những phần vừa ăn, cán hoặc ép dẹp, đặt nhân vào giữa rồi khéo léo bọc kín."
    },
    {
      "type": "p",
      "text": "Người thợ tiếp tục vo tròn, chỉnh dáng và gói bánh bằng lá chuối đã được làm mềm. Hình dáng chóp nhọn quen thuộc được tạo ra từ sự khéo léo của đôi tay, sao cho chiếc bánh có hình thức cân đối và phần lá ôm sát thân bánh."
    },
    {
      "type": "img",
      "src": "/dat-vo-binh-dinh/tay-goi-banh-it-la-chuoi.webp",
      "width": 1280,
      "height": 720,
      "alt": "Đôi tay gói bánh ít bằng lá chuối trên bàn gỗ"
    },
    {
      "type": "h3",
      "text": "Bước 5: Hấp bánh chín"
    },
    {
      "type": "p",
      "text": "Bánh được xếp vào xửng và hấp cách thủy cho đến khi phần bột chín đều."
    },
    {
      "type": "p",
      "text": "Thời gian hấp phụ thuộc vào kích thước bánh, lượng bánh trong xửng và cách chế biến của từng cơ sở. Người thợ thường dựa vào kinh nghiệm để nhận biết thời điểm bánh đạt độ chín và độ dẻo mong muốn."
    },
    {
      "type": "p",
      "text": "Khi hoàn thành, bánh có màu đen bóng, lá chuối chuyển sang màu sẫm hơn và tỏa ra mùi thơm dịu của nếp cùng lá gai."
    },
    {
      "type": "img",
      "src": "/dat-vo-binh-dinh/xung-banh-it-hap-bep-cui.webp",
      "width": 1280,
      "height": 720,
      "alt": "Xửng bánh ít đang hấp trên bếp củi"
    },
    {
      "type": "p",
      "text": "Nhìn lại toàn bộ quy trình, có thể thấy làm bánh ít lá gai không chỉ là việc kết hợp vài nguyên liệu quen thuộc. Đó là sự kết hợp giữa kinh nghiệm, sự khéo léo và một cách làm đã được gìn giữ qua nhiều thế hệ."
    },
    {
      "type": "h2",
      "text": "4. Bánh ít lá gai trong đời sống và văn hóa người Bình Định"
    },
    {
      "type": "p",
      "text": "Có những món ăn được nhớ đến vì hương vị. Cũng có những món ăn trở nên đặc biệt bởi chúng gắn với những dịp quan trọng trong đời sống con người. Bánh ít lá gai Bình Định thuộc về cả hai điều ấy."
    },
    {
      "type": "p",
      "text": "Trong nhiều gia đình, bánh ít lá gai là món bánh quen thuộc mỗi khi có đám giỗ, cưới hỏi, lễ Tết hoặc những dịp sum họp. Người làm bánh có thể chuẩn bị từ sớm, chia nhau từng công đoạn: người sơ chế lá gai, người làm nhân, người quết bột, người gói bánh và người trông xửng hấp."
    },
    {
      "type": "p",
      "text": "Những công việc ấy không chỉ tạo nên một mẻ bánh, mà còn tạo nên không khí quây quần của gia đình và xóm làng."
    },
    {
      "type": "p",
      "text": "Đặc biệt, trong những dịp cưới hỏi, bánh ít còn mang ý nghĩa của sự trao gửi và kết nối giữa hai gia đình. Món bánh được chuẩn bị chu đáo, gói ghém cẩn thận như một lời chúc cho cuộc sống mới đủ đầy và êm ấm."
    },
    {
      "type": "p",
      "text": "Không cần những nguyên liệu đắt tiền, chiếc bánh vẫn có thể trở thành món quà trân trọng. Bởi giá trị của nó không chỉ nằm ở thứ được trao đi, mà còn ở công sức và tình cảm của người làm ra."
    },
    {
      "type": "p",
      "text": "Ngày nay, khi đời sống thay đổi, bánh ít lá gai đã vượt khỏi phạm vi những bữa cỗ gia đình để trở thành một đặc sản được nhiều du khách tìm mua khi đến Bình Định. Tuy vậy, trong ký ức của nhiều người dân địa phương, chiếc bánh vẫn giữ nguyên hình ảnh thân thuộc của một món quà quê."
    },
    {
      "type": "h2",
      "text": "5. Thưởng thức bánh ít lá gai Bình Định sao cho trọn vị?"
    },
    {
      "type": "p",
      "text": "Bánh ít lá gai ngon nhất khi được thưởng thức ở độ mềm dẻo vừa phải, khi hương thơm của nếp và lá gai vẫn còn rõ nét."
    },
    {
      "type": "p",
      "text": "Trước tiên, hãy nhẹ nhàng bóc từng lớp lá chuối bên ngoài. Lớp vỏ bánh đen bóng hiện ra, mềm và có độ đàn hồi. Khi cắn một miếng nhỏ, bạn sẽ cảm nhận được vị dẻo của nếp, hương thơm đặc trưng của lá gai và vị ngọt hòa quyện với phần nhân bên trong."
    },
    {
      "type": "p",
      "text": "Nếu là nhân đậu xanh dừa, vị bùi của đậu và độ béo của dừa tạo nên cảm giác đầy đặn. Nếu là nhân dừa gừng, vị ngọt của dừa xen chút cay ấm của gừng mang đến một trải nghiệm khác biệt."
    },
    {
      "type": "p",
      "text": "Một tách trà nóng dùng cùng bánh cũng là cách thưởng thức được nhiều người yêu thích. Vị trà hơi chát giúp cân bằng vị ngọt, khiến hương vị của chiếc bánh trở nên hài hòa hơn."
    },
    {
      "type": "p",
      "text": "Không cần ăn vội. Hãy thưởng thức từng miếng nhỏ để cảm nhận sự hòa quyện của những nguyên liệu giản dị đã làm nên một đặc sản lâu đời."
    },
    {
      "type": "h2",
      "text": "6. Cách chọn mua bánh ít lá gai Bình Định làm quà"
    },
    {
      "type": "p",
      "text": "Nếu có dịp đến Bình Định, đặc biệt sau chuyến tham quan Kỳ Co – Eo Gió, bạn có thể chọn bánh ít lá gai làm quà cho người thân, bạn bè."
    },
    {
      "type": "p",
      "text": "Đây là món quà nhỏ gọn, mang đậm dấu ấn địa phương. Tuy nhiên, vì bánh được làm từ nếp, đường, đậu xanh và dừa, việc chọn mua và vận chuyển cần được chú ý để giữ được chất lượng."
    },
    {
      "type": "h3",
      "text": "Ưu tiên bánh mới làm"
    },
    {
      "type": "p",
      "text": "Nên chọn bánh có ngày sản xuất rõ ràng, được làm trong thời gian gần nhất và có thông tin về hạn sử dụng."
    },
    {
      "type": "p",
      "text": "Bánh mới thường giữ được độ mềm dẻo tốt, mùi thơm tự nhiên của lá gai và nếp. Nếu mua tại cơ sở làm bánh trực tiếp, bạn có thể hỏi thời điểm hấp bánh và cách bảo quản phù hợp."
    },
    {
      "type": "h3",
      "text": "Quan sát hình thức và mùi bánh"
    },
    {
      "type": "p",
      "text": "Một chiếc bánh đạt chất lượng thường có hình dáng tương đối cân đối, lớp lá gói còn nguyên vẹn, không có dấu hiệu ẩm mốc hay nhớt bất thường."
    },
    {
      "type": "p",
      "text": "Khi bóc bánh, phần vỏ nên có kết cấu dẻo mịn, màu sắc tương đối đồng đều và mùi thơm đặc trưng. Không nên sử dụng bánh có mùi chua lạ, mùi lên men bất thường hoặc xuất hiện dấu hiệu nấm mốc."
    },
    {
      "type": "h3",
      "text": "Chọn loại nhân phù hợp"
    },
    {
      "type": "p",
      "text": "Nếu mua bánh cho gia đình hoặc làm quà, nên hỏi rõ loại nhân bên trong. Nhân đậu xanh dừa thường có vị bùi béo, trong khi nhân dừa có vị ngọt và hương dừa rõ hơn."
    },
    {
      "type": "p",
      "text": "Nếu người nhận không thích ăn quá ngọt, bạn có thể hỏi cơ sở sản xuất về mức độ ngọt của từng loại bánh trước khi chọn mua."
    },
    {
      "type": "h3",
      "text": "Hỏi rõ thời hạn sử dụng và cách vận chuyển"
    },
    {
      "type": "p",
      "text": "Đây là điều đặc biệt quan trọng khi mua bánh mang đi xa."
    },
    {
      "type": "p",
      "text": "Không nên mặc định bánh ít lá gai nào cũng để được số ngày như nhau. Thời gian sử dụng thực tế phụ thuộc vào nguyên liệu, độ ẩm của bánh, cách chế biến, bao gói và điều kiện bảo quản."
    },
    {
      "type": "p",
      "text": "Hãy ưu tiên sản phẩm có ngày sản xuất, hạn sử dụng và hướng dẫn bảo quản rõ ràng. Nếu phải di chuyển nhiều giờ, nên hỏi người bán cách đóng gói và vận chuyển phù hợp."
    },
    {
      "type": "h2",
      "text": "7. Cách bảo quản bánh ít lá gai để giữ hương vị và chất lượng"
    },
    {
      "type": "p",
      "text": "Bánh ít lá gai có thành phần chủ yếu từ nếp, lá gai, đường, đậu xanh và dừa. Đây là loại bánh có độ ẩm nhất định, vì vậy chất lượng có thể thay đổi theo thời gian và điều kiện bảo quản."
    },
    {
      "type": "p",
      "text": "Để giữ bánh ngon và an toàn khi sử dụng, bạn nên lưu ý:"
    },
    {
      "type": "h3",
      "text": "Khi bảo quản ở nhiệt độ thường:"
    },
    {
      "type": "li",
      "text": "Để bánh tại nơi sạch sẽ, khô ráo, thoáng mát và tránh ánh nắng trực tiếp."
    },
    {
      "type": "li",
      "text": "Không đặt bánh gần nguồn nhiệt hoặc nơi có độ ẩm cao."
    },
    {
      "type": "li",
      "text": "Chỉ sử dụng trong thời hạn được cơ sở sản xuất công bố."
    },
    {
      "type": "li",
      "text": "Nếu thời tiết nóng ẩm, nên ưu tiên sử dụng sớm và không để bánh quá lâu bên ngoài."
    },
    {
      "type": "h3",
      "text": "Khi bảo quản trong ngăn mát tủ lạnh:"
    },
    {
      "type": "li",
      "text": "Cho bánh vào hộp sạch có nắp kín hoặc túi đựng thực phẩm phù hợp."
    },
    {
      "type": "li",
      "text": "Bảo quản riêng với thực phẩm sống và những thực phẩm có mùi mạnh."
    },
    {
      "type": "li",
      "text": "Thực hiện theo hướng dẫn của nhà sản xuất về thời gian sử dụng."
    },
    {
      "type": "p",
      "text": "Bánh có thể trở nên cứng hơn khi để lạnh do đặc tính của tinh bột nếp."
    },
    {
      "type": "h3",
      "text": "Khi muốn ăn lại:"
    },
    {
      "type": "p",
      "text": "Bạn có thể hấp cách thủy bánh trong thời gian vừa đủ để bánh nóng và mềm trở lại. Tuy nhiên, việc hấp lại không thể làm cho bánh đã hư hỏng hoặc bị nhiễm nấm mốc trở nên an toàn."
    },
    {
      "type": "p",
      "text": "Nếu bánh có mùi chua lạ, bề mặt nhớt, xuất hiện đốm mốc hoặc có dấu hiệu biến chất, hãy bỏ đi, không nên cố tận dụng bằng cách hấp nóng."
    },
    {
      "type": "p",
      "text": "Một lưu ý quan trọng: hạn sử dụng của từng loại bánh không giống nhau. Vì vậy, hướng dẫn trên chỉ mang tính tham khảo; thông tin trên bao bì hoặc xác nhận của cơ sở sản xuất vẫn là căn cứ cần ưu tiên."
    },
    {
      "type": "h2",
      "text": "8. Bánh ít lá gai – Món quà nhỏ mang theo tình quê Bình Định"
    },
    {
      "type": "p",
      "text": "Một vùng đất có thể được nhớ đến bởi núi non, biển cả, những di tích lịch sử hay những con người tài hoa. Nhưng đôi khi, điều lưu lại lâu nhất trong ký ức lại là một món ăn rất đỗi bình dị."
    },
    {
      "type": "p",
      "text": "Với Bình Định, bánh ít lá gai là một món quà như thế."
    },
    {
      "type": "p",
      "text": "Chiếc bánh nhỏ, gói trong lớp lá chuối mộc mạc, mang theo vị dẻo thơm của nếp, hương lá gai, vị bùi của đậu xanh và chút béo ngọt của dừa. Đằng sau hương vị ấy là bàn tay khéo léo của người làm bánh, là những nếp sinh hoạt gia đình và là cách người dân quê nhà gìn giữ những điều thân thuộc qua nhiều thế hệ."
    },
    {
      "type": "p",
      "text": "Ngày nay, dù có nhiều loại bánh hiện đại xuất hiện, bánh ít lá gai vẫn giữ được chỗ đứng riêng trong đời sống ẩm thực Bình Định. Bởi chiếc bánh không chỉ ngon ở nguyên liệu, mà còn có giá trị từ câu chuyện văn hóa và tình cảm mà nó mang theo."
    },
    {
      "type": "p",
      "text": "Nếu có dịp về thăm vùng đất này, hãy thử một lần thưởng thức bánh ít lá gai, nhấp thêm chén trà nóng và lắng nghe những câu chuyện về quê hương xứ Nẫu."
    },
    {
      "type": "p",
      "text": "Biết đâu, sau chuyến đi, điều bạn nhớ nhất không chỉ là cảnh đẹp hay những con đường đã qua, mà còn là hương vị mộc mạc của một chiếc bánh nhỏ – món quà quê đã đi vào ca dao và ở lại trong lòng người."
    },
    {
      "type": "p",
      "text": "Đọc thêm: [Danh thắng và món ngon Bình Định](/dat-vo-binh-dinh/danh-thang-dac-san-binh-dinh), [Kỳ Co – Eo Gió](/dat-vo-binh-dinh/ky-co-eo-gio-quy-nhon)."
    },
    {
      "type": "h2",
      "text": "Nguồn tham khảo"
    },
    {
      "type": "li",
      "text": "[Thương thầm bánh ít lá gai](https://vnexpress.net/thuong-tham-banh-it-la-gai-2952924.html), VnExpress."
    },
    {
      "type": "li",
      "text": "[Bánh ít lá gai Bình Định](https://baocaobang.vn/banh-it-la-gai-binh-dinh-3176422.html), Báo Cao Bằng."
    }
  ],
  "notes": [
    "Người viết: Nguyễn Tuấn Kiệt, Ayoya Shop.",
    "Công thức và hạn dùng khác nhau tùy gia đình và cơ sở làm bánh."
  ]
},
{
  "slug": "trong-tran-tay-son",
  "topic": "dat-vo",
  "title": "Trống trận Tây Sơn – Bản hùng ca vang vọng từ miền đất võ",
  "seoTitle": "Trống trận Tây Sơn – Bản hùng ca của đất võ Bình Định",
  "description": "Khám phá Trống trận Tây Sơn, nghệ thuật nhạc võ gắn với hào khí Quang Trung: dàn 12 trống, ba hồi diễn tấu và nơi thưởng thức.",
  "excerpt": "Dàn 12 trống, ba hồi xuất quân, xung trận, khải hoàn và người giữ tiếng trống ở đất võ.",
  "published": "2026-11-30",
  "lead": "Có những vùng đất được nhớ đến bởi cảnh sắc thiên nhiên. Có những vùng đất được nhắc tên bởi những trang sử hào hùng. Còn Bình Định xưa, vùng đất được mệnh danh là miền đất võ, có một âm thanh mà chỉ cần cất lên cũng đủ gợi nhớ đến khí phách của một thời dựng nghiệp: tiếng trống trận Tây Sơn.",
  "hero": {
    "src": "/dat-vo-binh-dinh/trong-tran-tay-son-12-trong.webp",
    "width": 1280,
    "height": 721,
    "alt": "Minh họa tiết mục trống trận Tây Sơn với dàn 12 trống"
  },
  "blocks": [
    {
      "type": "p",
      "text": "Giữa không gian trầm mặc của Bảo tàng Quang Trung, tiếng trống vang lên từng hồi, lúc khoan thai, lúc dồn dập, khi mạnh mẽ như thúc quân ra trận, khi rộn ràng như khúc khải hoàn. Đứng trước dàn trống, người xem không chỉ thưởng thức một tiết mục nghệ thuật mà còn cảm nhận được phần nào tinh thần thượng võ, lòng tự hào và ký ức lịch sử của vùng đất từng sinh ra phong trào Tây Sơn."
    },
    {
      "type": "img",
      "src": "/dat-vo-binh-dinh/trong-tran-trung-bay-bao-tang-quang-trung.webp",
      "width": 1280,
      "height": 960,
      "alt": "Chiếc trống trận trưng bày trong bảo tàng",
      "caption": "Trống trận Tây Sơn trưng bày tại Bảo tàng Quang Trung. Ảnh: [Bùi Thụy Đào Nguyên](https://commons.wikimedia.org/wiki/File:Tr%E1%BB%91ng_tr%E1%BA%ADn_th%E1%BB%9Di_T%C3%A2y_S%C6%A1n.jpg), Wikimedia Commons, [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) (đã cắt và thu nhỏ)."
    },
    {
      "type": "p",
      "text": "Trống trận Tây Sơn, còn được biết đến với tên gọi trống trận Quang Trung hay bài 12 trống, là một hình thức diễn tấu đặc sắc thuộc nghệ thuật nhạc võ Tây Sơn. Giá trị của nó không chỉ nằm ở âm thanh mạnh mẽ, kỹ thuật biểu diễn điêu luyện mà còn ở hành trình lưu truyền, bồi đắp qua nhiều thế hệ nghệ nhân."
    },
    {
      "type": "h2",
      "text": "1. Trống trận Tây Sơn bắt nguồn từ đâu?"
    },
    {
      "type": "p",
      "text": "Muốn hiểu ý nghĩa của trống trận Tây Sơn, trước hết cần trở về với vùng đất đã sản sinh ra phong trào khởi nghĩa Tây Sơn vào nửa cuối thế kỷ XVIII."
    },
    {
      "type": "p",
      "text": "Từ vùng đất Tây Sơn, ba anh em Nguyễn Nhạc, Nguyễn Huệ và Nguyễn Lữ đã lãnh đạo một phong trào khởi nghĩa làm thay đổi cục diện lịch sử dân tộc. Trong đó, Hoàng đế Quang Trung – Nguyễn Huệ trở thành một trong những vị anh hùng tiêu biểu nhất, gắn liền với chiến thắng Ngọc Hồi – Đống Đa mùa xuân năm Kỷ Dậu 1789."
    },
    {
      "type": "p",
      "text": "Trong ký ức của người dân địa phương, tiếng trống Tây Sơn từ lâu đã gắn với hình ảnh nghĩa quân, khí thế xuất quân và tinh thần chiến đấu kiên cường. Bởi vậy, khi tiếng trống trận vang lên ngày nay, người nghe dễ liên tưởng đến bước chân hành quân, khí thế xung trận và niềm vui chiến thắng của đoàn quân áo vải năm xưa."
    },
    {
      "type": "p",
      "text": "Tuy nhiên, cần phân biệt giữa truyền thuyết, ký ức dân gian và những tư liệu có thể xác nhận về lịch sử hình thành bài diễn tấu hiện nay. Chưa có căn cứ cho thấy toàn bộ dàn nhạc 12 trống cùng cách trình diễn đang được thưởng thức tại bảo tàng đã được sử dụng nguyên vẹn trong các trận đánh thời Quang Trung."
    },
    {
      "type": "p",
      "text": "[Theo tư liệu được Báo Nhân Dân giới thiệu](https://nhandan.vn/ban-hung-ca-trong-tran-quang-trung-post252496.html), bài nhạc lễ cổ truyền “Tam luân cửu chuyển” từng được sử dụng trong các kỳ tế lễ tưởng niệm nhà Tây Sơn tại đình làng Kiên Mỹ. Qua nhiều giai đoạn, số lượng trống trong dàn nhạc được bổ sung từ một chiếc lên ba, sáu, chín rồi mười hai chiếc. Bài diễn tấu dần bước ra khỏi không gian thờ tự để đến với công chúng trong các dịp lễ hội, hội hè, với tên gọi “Đả thập nhị cổ”."
    },
    {
      "type": "p",
      "text": "Đặc biệt, các nghệ nhân và nhạc sĩ ở những thế hệ sau tiếp tục ký âm, chỉnh lý và phát triển bài nhạc. Vì thế, Trống trận Tây Sơn ngày nay không chỉ là sự tiếp nối một truyền thống cũ mà còn là kết quả của quá trình gìn giữ và sáng tạo nghệ thuật qua thời gian."
    },
    {
      "type": "p",
      "text": "Chính hành trình ấy làm nên giá trị đáng quý của tiếng trống: một di sản sống, được trao truyền và bồi đắp bởi những con người luôn trân trọng ký ức quê hương."
    },
    {
      "type": "h2",
      "text": "2. Dàn 12 trống – Điểm độc đáo của nghệ thuật nhạc võ Tây Sơn"
    },
    {
      "type": "p",
      "text": "Điểm gây ấn tượng đầu tiên với du khách khi xem biểu diễn Trống trận Tây Sơn là dàn trống gồm 12 chiếc có kích thước lớn nhỏ khác nhau, được bố trí thành một đội hình biểu diễn."
    },
    {
      "type": "p",
      "text": "Mỗi chiếc trống mang một âm sắc và cao độ riêng. Khi được phối hợp nhịp nhàng, chúng tạo nên những lớp âm thanh phong phú: có tiếng trầm sâu, uy lực; có tiếng vang sáng, dồn dập; có tiếng nhấn mạnh như thúc giục bước chân người ra trận."
    },
    {
      "type": "p",
      "text": "Con số 12 là đặc điểm nổi bật của hình thức diễn tấu hiện nay. [Theo nghệ nhân Nguyễn Thị Thuận](https://tuoitre.vn/nld/van-hoa-van-nghe/giu-hon-trong-tran-111009.htm), con số này ứng với thập nhị chi (12 con giáp) hay 12 tháng trong năm; đó là cách giải thích của người trong nghề, chưa phải sử liệu về thời Tây Sơn. Điều làm nên sự đặc sắc của dàn trống trước hết nằm ở cấu trúc âm thanh và khả năng phối hợp giữa các nhịp trống."
    },
    {
      "type": "p",
      "text": "Một bài diễn tấu 12 trống đòi hỏi người nghệ nhân phải có khả năng cảm nhịp, điều khiển lực đánh và ghi nhớ trình tự tiết tấu rất tốt. Hai tay liên tục chuyển động giữa các mặt trống, lúc đánh mạnh, lúc nhấn nhẹ, lúc dồn dập, lúc ngắt nhịp để tạo nên những đoạn nhạc có cao trào và chiều sâu."
    },
    {
      "type": "p",
      "text": "Không chỉ dùng sức mạnh của cánh tay, người biểu diễn còn vận dụng sự linh hoạt của thân người, tư thế đứng, cách chuyển trọng tâm và nhịp di chuyển. Những động tác ấy tạo nên sự kết hợp giữa kỹ thuật âm nhạc và tinh thần võ thuật, khiến màn diễn tấu trở thành một hình thức nghệ thuật trình diễn đặc biệt của đất võ."
    },
    {
      "type": "h3",
      "text": "Khi tiếng trống hòa cùng kèn, chiêng và chập chõa"
    },
    {
      "type": "p",
      "text": "Trống không phải là nhạc cụ duy nhất tạo nên âm hưởng của nhạc võ Tây Sơn. Trong màn trình diễn, tiếng trống thường được phối hợp với các nhạc cụ phụ họa như kèn, chiêng và chập chõa."
    },
    {
      "type": "p",
      "text": "Nếu tiếng trống tạo nên nhịp điệu mạnh mẽ, thôi thúc thì tiếng kèn góp thêm sắc thái ngân vang, tiếng chiêng và chập chõa làm cho không gian âm thanh trở nên dày, rộng và giàu sức biểu cảm."
    },
    {
      "type": "p",
      "text": "Tất cả hòa quyện thành một bản hòa tấu có tiết tấu biến đổi liên tục. Có lúc âm thanh dồn lên như sóng, có lúc lắng xuống để chuẩn bị cho một cao trào mới. Người xem có thể cảm nhận được không khí của một cuộc hành quân, một trận đánh và niềm hân hoan khi chiến thắng trở về."
    },
    {
      "type": "h2",
      "text": "3. Ba hồi trống – Từ xuất quân đến khải hoàn"
    },
    {
      "type": "p",
      "text": "Trong chương trình biểu diễn tại Bảo tàng Quang Trung, Trống trận Quang Trung được giới thiệu với [ba hồi chính](https://danviet.vn/doc-dao-tieng-trong-tran-tay-son-mien-dat-vo-7777635033-d399775.html): xuất quân, xung trận hãm thành và ca khúc khải hoàn."
    },
    {
      "type": "p",
      "text": "Đây là cách cấu trúc giúp người xem hình dung diễn biến của một cuộc ra quân, đồng thời cảm nhận sự thay đổi về tiết tấu, cường độ và cảm xúc trong từng phần biểu diễn."
    },
    {
      "type": "h3",
      "text": "Hồi thứ nhất – Xuất quân"
    },
    {
      "type": "p",
      "text": "Tiếng trống mở đầu thường có nhịp điệu khoan thai, trang nghiêm rồi dần trở nên mạnh mẽ hơn. Âm thanh ấy gợi lên hình ảnh nghĩa quân tập hợp, chỉnh đốn đội ngũ, chuẩn bị binh khí trước giờ lên đường."
    },
    {
      "type": "p",
      "text": "Từng nhịp trống như lời hiệu triệu, khơi dậy tinh thần đoàn kết và quyết tâm. Không khí ban đầu có phần trầm lắng, nhưng bên trong đã ẩn chứa sức mạnh đang được tích tụ."
    },
    {
      "type": "h3",
      "text": "Hồi thứ hai – Xung trận, hãm thành"
    },
    {
      "type": "p",
      "text": "Đây là phần cao trào của màn trình diễn."
    },
    {
      "type": "p",
      "text": "Nhịp trống trở nên dồn dập, mạnh mẽ và liên tiếp. Người nghệ nhân di chuyển linh hoạt giữa các mặt trống, kết hợp những cú đánh có lực với những nhịp chuyển nhanh, tạo nên cảm giác gấp gáp và quyết liệt."
    },
    {
      "type": "p",
      "text": "Âm thanh lúc này gợi liên tưởng đến khí thế tiến công, tiếng quân reo và sự quyết tâm của đoàn quân trên chiến trường. Người xem dễ bị cuốn theo nhịp điệu, như đang chứng kiến một cuộc giao tranh được tái hiện bằng ngôn ngữ âm nhạc."
    },
    {
      "type": "h3",
      "text": "Hồi thứ ba – Khải hoàn"
    },
    {
      "type": "p",
      "text": "Sau những nhịp trống căng thẳng và dồn dập, tiết tấu chuyển sang sắc thái rộn ràng, phấn chấn hơn."
    },
    {
      "type": "p",
      "text": "Đây là phần kết thúc mang âm hưởng chiến thắng, gợi hình ảnh đoàn quân trở về trong niềm vui của nhân dân. Tiếng trống không còn chỉ là lời thúc giục ra trận mà trở thành âm thanh của niềm tự hào, của sự đoàn tụ và niềm tin vào ngày mai."
    },
    {
      "type": "p",
      "text": "Ba hồi trống, với ba sắc thái khác nhau, tạo thành một câu chuyện bằng âm thanh: có khởi đầu, có cao trào và có kết thúc. Đó cũng là lý do khiến màn trình diễn Trống trận Tây Sơn không đơn thuần là một tiết mục đánh trống mà mang dáng dấp của một bản anh hùng ca."
    },
    {
      "type": "p",
      "text": "Lưu ý: Tùy phiên bản và hình thức biểu diễn, bài nhạc 12 trống còn có thể được chia thành nhiều khúc thức nhỏ hơn. Ba hồi xuất quân – xung trận – khải hoàn là cách giới thiệu phổ biến tại Bảo tàng Quang Trung."
    },
    {
      "type": "h2",
      "text": "4. Người nghệ nhân – Linh hồn của tiếng trống trận"
    },
    {
      "type": "p",
      "text": "Đằng sau những nhịp trống mạnh mẽ là công sức luyện tập và sự tận tâm của các nghệ nhân."
    },
    {
      "type": "p",
      "text": "Đánh một chiếc trống đã cần sự chính xác về nhịp điệu và lực tay. Với dàn 12 trống, người biểu diễn phải ghi nhớ trình tự diễn tấu, điều khiển đôi tay liên tục chuyển đổi giữa các vị trí, đồng thời phối hợp với các nhạc cụ phụ họa."
    },
    {
      "type": "p",
      "text": "Đặc biệt, màn biểu diễn đòi hỏi sự kết hợp giữa kỹ thuật âm nhạc và những chuyển động mang tinh thần võ thuật. Tư thế, bước chân, cách xoay người và điều khiển dùi trống đều góp phần tạo nên vẻ mạnh mẽ, dứt khoát của nhạc võ Tây Sơn."
    },
    {
      "type": "p",
      "text": "Một hình ảnh từng để lại dấu ấn sâu sắc trong lòng công chúng là nghệ nhân Nguyễn Thị Thuận, người có nhiều năm gắn bó với bài diễn tấu 12 trống tại Bảo tàng Quang Trung. [Theo tư liệu Báo Nhân Dân](https://nhandan.vn/ban-hung-ca-trong-tran-quang-trung-post252496.html), bà được cha truyền nghề từ khi còn nhỏ và đã góp phần gìn giữ, lan tỏa bài nhạc trống đặc sắc này."
    },
    {
      "type": "p",
      "text": "Câu chuyện của bà cũng cho thấy một điều đáng trân trọng: di sản không chỉ được gìn giữ bằng những hiện vật nằm trong bảo tàng, mà còn được truyền tiếp qua đôi tay, trí nhớ và sự kiên trì của những con người bình dị."
    },
    {
      "type": "p",
      "text": "Hình ảnh người phụ nữ biểu diễn trống trận cũng gợi nhắc đến truyền thống thượng võ của phụ nữ Bình Định, nơi những câu chuyện về nữ tướng Bùi Thị Xuân và các nữ tướng Tây Sơn vẫn được người dân nhắc nhớ với niềm tự hào."
    },
    {
      "type": "p",
      "text": "Tiếng trống vì thế không chỉ vang lên từ mặt trống. Nó còn vang lên từ lòng yêu nghề, từ ý thức gìn giữ truyền thống và từ trách nhiệm trao truyền di sản cho thế hệ sau."
    },
    {
      "type": "h2",
      "text": "5. Thưởng thức Trống trận Tây Sơn ở đâu?"
    },
    {
      "type": "p",
      "text": "Nếu có dịp đến vùng đất Bình Định xưa, nay thuộc tỉnh Gia Lai, du khách có thể tìm hiểu và thưởng thức nghệ thuật nhạc võ Tây Sơn tại một số không gian văn hóa – lịch sử tiêu biểu."
    },
    {
      "type": "h3",
      "text": "Bảo tàng Quang Trung – Nơi lưu giữ ký ức về phong trào Tây Sơn"
    },
    {
      "type": "p",
      "text": "Địa chỉ: Bảo tàng Quang Trung, xã Tây Sơn, tỉnh Gia Lai."
    },
    {
      "type": "p",
      "text": "Đây là điểm đến tiêu biểu dành cho những ai muốn tìm hiểu về cuộc khởi nghĩa Tây Sơn, thân thế và sự nghiệp của ba anh em Nguyễn Nhạc, Nguyễn Huệ, Nguyễn Lữ, cũng như những dấu ấn lịch sử gắn với Hoàng đế Quang Trung."
    },
    {
      "type": "p",
      "text": "Bên cạnh hệ thống hiện vật, tư liệu và không gian tưởng niệm, Bảo tàng Quang Trung còn giới thiệu các tiết mục nhạc võ Tây Sơn và biểu diễn võ cổ truyền. Trong đó, Trống trận Quang Trung là một trong những tiết mục tạo ấn tượng mạnh với khách tham quan."
    },
    {
      "type": "img",
      "src": "/dat-vo-binh-dinh/tuong-quang-trung-truoc-bao-tang.webp",
      "width": 1000,
      "height": 751,
      "alt": "Tượng Quang Trung trước Bảo tàng Quang Trung",
      "caption": "Tượng Hoàng đế Quang Trung trước Bảo tàng Quang Trung. Ảnh: [Tonbi ko](https://commons.wikimedia.org/wiki/File:Quang_Trung_museum.JPG), Wikimedia Commons, [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) (đã thu nhỏ)."
    },
    {
      "type": "p",
      "text": "Nếu muốn xem biểu diễn, du khách nên liên hệ bảo tàng trước chuyến đi để hỏi lịch diễn, thời gian phục vụ và điều kiện tổ chức tại thời điểm đến thăm. Không nên mặc định ngày nào cũng có suất biểu diễn cố định nếu chưa được xác nhận."
    },
    {
      "type": "h3",
      "text": "Lễ kỷ niệm Chiến thắng Ngọc Hồi – Đống Đa"
    },
    {
      "type": "p",
      "text": "Hằng năm, vào dịp đầu xuân, khu vực Tây Sơn tổ chức các hoạt động kỷ niệm phong trào khởi nghĩa Tây Sơn và chiến thắng Ngọc Hồi – Đống Đa."
    },
    {
      "type": "p",
      "text": "Đây là dịp để người dân và du khách tưởng nhớ công lao của Hoàng đế Quang Trung – Nguyễn Huệ cùng nghĩa quân Tây Sơn, đồng thời tham gia nhiều hoạt động văn hóa, nghệ thuật và thể thao truyền thống."
    },
    {
      "type": "p",
      "text": "Trong chương trình lễ hội có thể có các tiết mục biểu diễn nghệ thuật truyền thống, võ thuật cổ truyền và những hoạt động tái hiện hào khí Tây Sơn. Nội dung cụ thể được ban tổ chức công bố theo từng năm."
    },
    {
      "type": "p",
      "text": "Đến đây vào dịp lễ hội, du khách không chỉ được hòa mình vào không khí mùa xuân mà còn có cơ hội cảm nhận sâu sắc hơn mối liên hệ giữa lịch sử, văn hóa và đời sống tinh thần của người dân địa phương."
    },
    {
      "type": "h2",
      "text": "6. Trống trận Tây Sơn – Khi di sản trở thành ký ức sống"
    },
    {
      "type": "p",
      "text": "Có lẽ điều đáng quý nhất của Trống trận Tây Sơn không chỉ nằm ở âm thanh mạnh mẽ hay kỹ thuật biểu diễn độc đáo, mà còn ở khả năng kết nối quá khứ với hiện tại."
    },
    {
      "type": "p",
      "text": "Một bài nhạc lễ từng được sử dụng trong không gian tưởng niệm đã trải qua nhiều thế hệ bồi đắp để trở thành một tiết mục nghệ thuật được công chúng đón nhận. Những chiếc trống ngày nay không chỉ tạo nên âm thanh cho sân khấu mà còn mang theo ký ức về một vùng đất, một phong trào lịch sử và những con người đã dành tâm huyết để gìn giữ truyền thống."
    },
    {
      "type": "p",
      "text": "Trong nhịp sống hiện đại, khi nhiều giá trị văn hóa đứng trước nguy cơ bị lãng quên, việc bảo tồn những loại hình nghệ thuật như nhạc võ Tây Sơn càng trở nên có ý nghĩa. Bởi một di sản chỉ thực sự sống khi vẫn có người thực hành, có người học hỏi, có người thưởng thức và có thế hệ tiếp nối."
    },
    {
      "type": "p",
      "text": "Với người Bình Định, tiếng trống trận là một phần ký ức của quê hương. Với du khách, đó là một trải nghiệm văn hóa đáng nhớ. Còn với những người trẻ hôm nay, mỗi hồi trống có thể là một lời nhắc nhở về lịch sử, về lòng tự hào dân tộc và về trách nhiệm gìn giữ những giá trị mà cha ông để lại."
    },
    {
      "type": "p",
      "text": "Tiếng trống có thể dứt sau màn biểu diễn, nhưng âm hưởng của nó vẫn còn đọng lại. Đó là âm hưởng của một thời dựng nghiệp, của tinh thần thượng võ và của một vùng đất luôn trân trọng lịch sử quê hương mình."
    },
    {
      "type": "p",
      "text": "Trống trận Tây Sơn – không chỉ là tiếng trống của chiến trận, mà còn là tiếng vọng của ký ức và bản sắc đất võ."
    },
    {
      "type": "p",
      "text": "Đọc thêm: [Vương triều Tây Sơn](/dat-vo-binh-dinh/vuong-trieu-tay-son-tu-dat-vo-binh-dinh), [Những võ đường nổi tiếng ở Bình Định](/dat-vo-binh-dinh/nhung-vo-duong-noi-tieng-o-binh-dinh)."
    },
    {
      "type": "h2",
      "text": "Nguồn tham khảo"
    },
    {
      "type": "li",
      "text": "[Bản hùng ca Trống trận Quang Trung](https://nhandan.vn/ban-hung-ca-trong-tran-quang-trung-post252496.html), Báo Nhân Dân."
    },
    {
      "type": "li",
      "text": "[Giữ hồn trống trận](https://tuoitre.vn/nld/van-hoa-van-nghe/giu-hon-trong-tran-111009.htm), Người Lao Động."
    },
    {
      "type": "li",
      "text": "[Độc đáo tiếng trống trận Tây Sơn miền đất võ](https://danviet.vn/doc-dao-tieng-trong-tran-tay-son-mien-dat-vo-7777635033-d399775.html), Dân Việt."
    },
    {
      "type": "li",
      "text": "[Tiếng trống trận Tây Sơn tại Bảo tàng Quang Trung](https://tayson.gialai.gov.vn/du-lich/diem-den-du-lich/tieng-trong-tran-tay-son-hon-thieng-dat-vo-tai-bao-tang-quang-trung.html), Trang thông tin xã Tây Sơn."
    }
  ],
  "notes": [
    "Người viết: Nguyễn Tuấn Kiệt, Ayoya Shop.",
    "Lịch biểu diễn thay đổi theo thời điểm, bạn nên hỏi bảo tàng trước khi đi."
  ],
  "places": [
    {
      "name": "Bảo tàng Quang Trung",
      "url": "https://www.google.com/maps/search/?api=1&query=B%E1%BA%A3o%20t%C3%A0ng%20Quang%20Trung%2C%20T%C3%A2y%20S%C6%A1n%2C%20Gia%20Lai"
    }
  ]
}
];

export const storiesOf = (topic: TopicId) => STORIES.filter(story => story.topic === topic);
export const activeTopics = () => TOPICS.filter(topic => storiesOf(topic.id).length > 0);

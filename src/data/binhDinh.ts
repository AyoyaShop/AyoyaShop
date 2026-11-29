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

// Newest first; the first one is featured on the section page.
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
}
];

export const storiesOf = (topic: TopicId) => STORIES.filter(story => story.topic === topic);
export const activeTopics = () => TOPICS.filter(topic => storiesOf(topic.id).length > 0);

// Articles under /bai-viet, each approved by the shop before it goes up.
// Text blocks may hold links written [label](address); addresses starting with "/" stay on the site.
export interface ArticlePhoto {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string; // photo credit; may hold links like the text blocks
}

export type ArticleBlock =
  | { type: 'h2' | 'h3' | 'p' | 'li' | 'quote'; text: string }
  | ({ type: 'img' } & ArticlePhoto)
  | { type: 'table'; rows: string[][] }; // the first row is the header

export interface Article {
  slug: string;
  title: string;
  seoTitle: string;
  description: string;
  published: string; // YYYY-MM-DD
  productIds: string[]; // product pages that link to this article
  lead?: string; // shown above the photo, for a question that should be answered at once
  hero: ArticlePhoto;
  blocks: ArticleBlock[];
  notes: string[];
}

export const ARTICLES: Article[] = [
  {
    "slug": "lau-ban-tho-than-tai-bang-nuoc-gi",
    "title": "Lau bàn thờ Thần Tài bằng nước gì? Cách lau từng món",
    "seoTitle": "Lau bàn thờ Thần Tài bằng nước gì? Cách lau từng món",
    "description": "Lau bàn thờ Thần Tài bằng nước gì? Cách chọn nước ấm, rượu gừng, nước thơm theo từng chất liệu, thứ tự lau và an toàn điện trước ngày vía 15/02/2027.",
    "published": "2027-01-02",
    "productIds": [
      "nuoc-lau-ban-tho"
    ],
    "lead": "Lau bàn thờ Thần Tài bằng nước gì? Nước sạch ấm là đủ cho phần lớn đồ thờ. Nhiều nhà còn dùng nước thơm, rượu trắng hoặc nước gừng. Chọn loại nào nên tùy chất liệu từng món.",
    "hero": {
      "src": "/articles/lau-ban-tho-than-tai-bang-nuoc-gi/lau-ban-tho-than-tai.webp",
      "alt": "Bàn thờ Thần Tài Ông Địa đặt sát đất đã dọn gọn, khăn lau và chén nước để bên cạnh",
      "width": 1280,
      "height": 720
    },
    "blocks": [
      {
        "type": "p",
        "text": "Không có một loại nước bắt buộc cho mọi nhà. Điều đáng để ý hơn là khăn sạch dùng riêng, khăn không quá ướt, và món nào sợ ẩm thì lau khô ngay."
      },
      {
        "type": "h2",
        "text": "Nên lau bằng nước gì?"
      },
      {
        "type": "p",
        "text": "Nước sạch ấm là lựa chọn an toàn nhất khi bạn chưa rõ lớp sơn của tượng. Nếu nhà quen dùng nước thơm thì có vài cách hay gặp."
      },
      {
        "type": "p",
        "text": "Trên [báo Thanh Niên](https://thanhnien.vn/cach-chuan-bi-mam-cung-va-bai-khan-ngay-via-than-tai-185250206204125859.htm), TS Dương Hoàng Lộc nói các gia đình có thể lau tượng ông Thần Tài, Thổ Địa bằng nước sạch pha cánh hoa tươi, rượu trắng hoặc nước gừng, dùng khăn sạch để tẩy bụi."
      },
      {
        "type": "table",
        "rows": [
          [
            "Loại nước",
            "Hợp với",
            "Lưu ý"
          ],
          [
            "Nước sạch ấm",
            "Hầu hết đồ thờ",
            "Lau lại bằng khăn khô"
          ],
          [
            "Nước pha cánh hoa tươi",
            "Đồ sứ, gốm tráng men",
            "Lọc bỏ xác hoa để không bám vào kẽ tượng"
          ],
          [
            "Nước gừng, rượu gừng",
            "Đồ sứ tráng men, kính",
            "Rượu có thể làm bạc sơn, thử góc khuất trước"
          ],
          [
            "Rượu trắng",
            "Đồ sứ tráng men, kính",
            "Để xa nhang, nến và đèn dầu đang cháy"
          ],
          [
            "Nước lau bàn thờ pha sẵn",
            "Đồ thờ, mặt bàn",
            "Làm theo tỷ lệ ghi trên chai"
          ]
        ]
      },
      {
        "type": "p",
        "text": "Nhà ngại nấu nước thơm có thể dùng [Nước Lau Bàn Thờ Cửu Vị Hương](/san-pham/nuoc-lau-ban-tho) của Ayoya. Chai 500ml giá 87.000đ, gồm nước tinh khiết và tinh chất 9 loại thảo mộc: mùi già, quế, đại hồi, đinh hương, gừng, hương nhu, bạc hà, sả, vỏ bưởi. Không cồn, không chất tẩy công nghiệp. Dùng nguyên chất hoặc pha 1 phần với 3 phần nước ấm."
      },
      {
        "type": "h2",
        "text": "Lau từng món theo chất liệu thế nào?"
      },
      {
        "type": "p",
        "text": "Đồ càng nhiều sơn, nhũ, giấy thì càng lau khô tay. Đồ men bóng thì thoải mái hơn."
      },
      {
        "type": "li",
        "text": "Tượng sứ tráng men: khăn thấm nước, lau nhẹ từ đầu xuống chân, rồi lau khô."
      },
      {
        "type": "li",
        "text": "Tượng sơn màu, dát nhũ vàng: phủi bụi bằng cọ mềm trước, sau đó lau bằng khăn hơi ẩm. Không ngâm, không chà."
      },
      {
        "type": "li",
        "text": "Khung thờ bằng gỗ: khăn vắt thật ráo, lau theo thớ gỗ, lau khô ngay."
      },
      {
        "type": "li",
        "text": "Đồ đồng: lau khô hoặc hơi ẩm, không dùng miếng nhám."
      },
      {
        "type": "li",
        "text": "Chén, đĩa, lọ hoa: rửa bằng nước sạch trong chậu riêng, úp ráo rồi mới đặt lại."
      },
      {
        "type": "li",
        "text": "Đồ giấy như thỏi vàng giấy, câu đối: chỉ phủi bụi bằng cọ khô."
      },
      {
        "type": "img",
        "src": "/articles/lau-ban-tho-than-tai-bang-nuoc-gi/lau-tuong-bang-khan-mem.webp",
        "alt": "Tay cầm khăn mềm lau nhẹ tượng Ông Địa bằng sứ tráng men",
        "width": 1280,
        "height": 720
      },
      {
        "type": "h2",
        "text": "Lau theo thứ tự nào?"
      },
      {
        "type": "p",
        "text": "Lau từ trên xuống dưới, từ trong ra ngoài, nền nhà để sau cùng. Làm vậy bụi không rơi lại vào chỗ đã sạch."
      },
      {
        "type": "li",
        "text": "Đợi nhang tắt hẳn, rút điện đèn thờ."
      },
      {
        "type": "li",
        "text": "Chuẩn bị khay sạch, hai khăn mềm dùng riêng và một cọ nhỏ."
      },
      {
        "type": "li",
        "text": "Nhấc chén nước, lọ hoa, đĩa trái cây ra khay."
      },
      {
        "type": "li",
        "text": "Lau tượng và khung thờ. Bát hương nhiều nhà giữ nguyên chỗ: một tay giữ, một tay lau quanh."
      },
      {
        "type": "li",
        "text": "Lau mặt sàn dưới bàn thờ, rồi đợi khô hẳn mới đặt đồ lại và cắm điện."
      },
      {
        "type": "p",
        "text": "Nhà có lệ khấn xin trước khi dọn hay chọn người dọn thì cứ theo lệ nhà. Cần tỉa chân nhang, xem [cách tỉa chân nhang từng bước](/bai-viet/tia-chan-nhang-cuoi-nam)."
      },
      {
        "type": "img",
        "src": "/articles/lau-ban-tho-than-tai-bang-nuoc-gi/khay-do-tho-va-khan-lau.webp",
        "alt": "Khay đặt tạm chén nước, lọ hoa, khăn mềm và cọ nhỏ trên nền gạch",
        "width": 1280,
        "height": 720
      },
      {
        "type": "h2",
        "text": "Bàn thờ đặt sát đất cần giữ an toàn gì?"
      },
      {
        "type": "p",
        "text": "Ở Nam bộ, Thần Tài thường được thờ chung với Ông Địa, [đặt dưới đất và nhìn ra cửa chính](https://thanhnien.vn/ngay-via-than-tai-ong-than-tai-la-ai-mua-vang-ngay-nay-co-hen-ca-nam-post1427903.html). Vị trí thấp nên dễ dính nước lau nhà, đồ đạc và chân người qua lại."
      },
      {
        "type": "li",
        "text": "Rút điện trước khi lau, tay khô mới cắm lại."
      },
      {
        "type": "li",
        "text": "Xem dây đèn có nứt, hở hay bị đồ đè lên không."
      },
      {
        "type": "li",
        "text": "Để bát hương xa vật dễ cháy, không ra khỏi nhà khi nhang chưa tắt."
      },
      {
        "type": "p",
        "text": "[Công an TP. Hà Nội cũng khuyến cáo](https://laodong.vn/ldt/tin-tuc/canh-bao-nguy-co-chay-no-tu-viec-tho-cung-dot-vang-ma-trong-nha-dan-1547394.ldo): thiết bị điện trên bàn thờ phải an toàn, có chỗ đóng ngắt; không thắp hương vòng qua đêm."
      },
      {
        "type": "h2",
        "text": "Nên lau khi nào, trước vía Thần Tài ra sao?"
      },
      {
        "type": "p",
        "text": "Lau khi thấy bụi là được, không cần theo lịch cố định. Năm 2027, vía Thần Tài (mùng 10 tháng Giêng) rơi vào thứ Hai 15/02. Nhiều nhà lau dọn trước ngày đó, để sáng vía chỉ còn bày lễ."
      },
      {
        "type": "p",
        "text": "Nhà bán hàng nghỉ Tết có thể chia làm hai lần: lau kỹ cuối năm, trước giao thừa 05/02; đến ngày mùng 8, mùng 9 chỉ lau bụi và thay hoa, thay nước."
      },
      {
        "type": "img",
        "src": "/articles/lau-ban-tho-than-tai-bang-nuoc-gi/thay-hoa-thay-nuoc.webp",
        "alt": "Thay bình hoa cúc tươi trên bàn thờ Thần Tài có ba chén nước nhỏ",
        "width": 1280,
        "height": 720
      },
      {
        "type": "p",
        "text": "Bàn thờ gia tiên thì cách làm khác một chút, bạn xem bài [lau dọn bàn thờ ngày Tết](/bai-viet/lau-don-ban-tho-ngay-tet). Còn ngày ông Táo nên làm gì trước, xem [cúng ông Táo trước hay dọn bàn thờ trước](/bai-viet/cung-ong-tao-truoc-hay-don-ban-tho-truoc)."
      },
      {
        "type": "p",
        "text": "Giá là giá trên web lúc viết bài, có thể thay đổi."
      }
    ],
    "notes": [
      "Người viết: Nguyễn Tuấn Kiệt, Ayoya Shop. Điện thoại/Zalo: 0933.458.485.",
      "Phần phong tục mang tính tham khảo; mỗi vùng, mỗi nhà có nếp riêng."
    ]
  },
  {
    "slug": "cung-ong-tao-truoc-hay-don-ban-tho-truoc",
    "title": "Cúng ông Công ông Táo trước hay dọn bàn thờ trước?",
    "seoTitle": "Cúng ông Táo trước hay dọn bàn thờ trước?",
    "description": "Cúng ông Công ông Táo trước hay dọn bàn thờ trước? Bảng chia việc nên làm trước lễ, việc để sau và lịch gợi ý cho ngày 23 tháng Chạp 30/01/2027.",
    "published": "2026-12-31",
    "productIds": [
      "nuoc-lau-ban-tho",
      "nhang-tram-cao-cap"
    ],
    "lead": "Cúng ông Công ông Táo trước hay dọn bàn thờ trước? Nhiều nhà dọn gọn trước, cúng tiễn xong mới bao sái và tỉa chân nhang. Dưới đây là bảng chia việc và lịch gợi ý cho 23 tháng Chạp năm nay.",
    "hero": {
      "src": "/articles/cung-ong-tao-truoc-hay-don-ban-tho-truoc/cung-ong-tao-truoc-hay-don-ban-tho.webp",
      "alt": "Bàn thờ gia tiên đã dọn gọn, có đĩa trái cây, khăn lau để bên cạnh",
      "width": 1280,
      "height": 720
    },
    "blocks": [
      {
        "type": "p",
        "text": "Thứ tự này là nếp quen của nhiều nhà, không phải luật. Ở đâu, nhà nào có lệ khác thì cứ theo lệ nhà mình. Phần dưới nói vì sao người ta hay làm vậy và cách chia việc cho đỡ cập rập."
      },
      {
        "type": "h2",
        "text": "Vì sao nhiều nhà cúng trước, bao sái sau?"
      },
      {
        "type": "p",
        "text": "Theo quan niệm dân gian, bàn thờ và bát hương là nơi các vị thần ngự. Ông Công ông Táo đã về trời thì lúc đó dọn kỹ, xê dịch đồ thờ cũng yên tâm hơn."
      },
      {
        "type": "p",
        "text": "Trên [VietNamNet](https://vietnamnet.vn/bao-sai-ban-tho-nam-2026-truoc-hay-sau-le-cung-ong-cong-ong-tao-2486692.html), nhà nghiên cứu văn hóa Phạm Đình Hải khuyên tách hai việc. Trước lễ, dọn dẹp và bày biện cho gọn. Sau lễ mới bao sái, tỉa chân nhang."
      },
      {
        "type": "p",
        "text": "Cũng có nhà lau dọn xong mới cúng, để mâm lễ đặt lên chỗ sạch. [Báo Nông nghiệp và Môi trường](https://nongnghiepmoitruong.vn/don-ban-tho-nen-lam-truoc-hay-sau-khi-cung-ong-cong-ong-tao-d417884.html) ghi nhận cả hai cách, tùy quan niệm và sắp xếp của mỗi gia đình. Điều nên nhớ là làm xong trước bữa cúng tất niên."
      },
      {
        "type": "h2",
        "text": "Việc nào làm trước lễ, việc nào để sau?"
      },
      {
        "type": "p",
        "text": "Cách dễ nhất là chia theo một câu hỏi: việc này có đụng tới bát hương không. Không đụng thì làm trước được. Có đụng thì nhiều nhà để sau lễ."
      },
      {
        "type": "table",
        "rows": [
          [
            "Việc",
            "Trước lễ tiễn",
            "Sau lễ tiễn"
          ],
          [
            "Quét trần, lau cửa, dọn lối quanh bàn thờ",
            "Nên làm",
            ""
          ],
          [
            "Bỏ hoa héo, trái cây cũ, thay nước",
            "Nên làm",
            ""
          ],
          [
            "Lau mặt bàn chỗ đặt mâm lễ, không xê dịch bát hương",
            "Được",
            ""
          ],
          [
            "Kiểm tra đèn điện, dây cắm trên bàn thờ",
            "Nên làm",
            ""
          ],
          [
            "Hạ đồ thờ xuống lau từng món",
            "",
            "Nên để sau"
          ],
          [
            "Tỉa chân nhang, bớt tro",
            "",
            "Nên để sau"
          ],
          [
            "Bày lại bàn thờ đón Tết",
            "",
            "Làm sau cùng"
          ]
        ]
      },
      {
        "type": "img",
        "src": "/articles/cung-ong-tao-truoc-hay-don-ban-tho-truoc/don-gon-truoc-le.webp",
        "alt": "Tay lau mặt bàn thờ bằng khăn mềm, bát hương vẫn để nguyên chỗ",
        "width": 1280,
        "height": 720
      },
      {
        "type": "h2",
        "text": "Năm 2027, 23 tháng Chạp là ngày nào?"
      },
      {
        "type": "p",
        "text": "Ngày 23 tháng Chạp rơi vào thứ Bảy, 30/01/2027. Giao thừa là đêm thứ Sáu, 05/02/2027. Từ sau lễ tiễn tới giao thừa bạn còn gần một tuần, không cần làm hết trong một buổi."
      },
      {
        "type": "p",
        "text": "Theo tục, nhiều nhà tiễn ông Táo trước trưa ngày 23. Nhà đi làm có thể chia việc như sau:"
      },
      {
        "type": "li",
        "text": "Tối thứ Năm, thứ Sáu (28 và 29/01): quét dọn quanh bàn thờ, giặt khăn, xem lại đèn và dây điện."
      },
      {
        "type": "li",
        "text": "Sáng thứ Bảy 30/01: thay nước, bày lễ, cúng tiễn."
      },
      {
        "type": "li",
        "text": "Chiều thứ Bảy hoặc Chủ nhật: đợi nhang tắt hẳn, rồi lau kỹ và tỉa chân nhang."
      },
      {
        "type": "li",
        "text": "Những ngày còn lại: bày lại đồ thờ, chuẩn bị hoa quả cho tất niên."
      },
      {
        "type": "img",
        "src": "/articles/cung-ong-tao-truoc-hay-don-ban-tho-truoc/mam-le-tien-ong-tao.webp",
        "alt": "Mâm lễ gồm xôi, gà luộc và trái cây bày trên bàn trước bàn thờ",
        "width": 1280,
        "height": 720
      },
      {
        "type": "h2",
        "text": "Lỡ dọn kỹ trước khi cúng thì có sao không?"
      },
      {
        "type": "p",
        "text": "Không cần làm lại. Thứ tự này là phong tục, chưa có gì cho thấy làm khác đi sẽ gây ra chuyện gì. Nếu thấy chưa yên lòng, bạn làm theo cách người lớn trong nhà vẫn làm, chẳng hạn thắp một nén nhang thưa lại."
      },
      {
        "type": "p",
        "text": "Chiều ngược lại cũng vậy. Bận quá, chưa kịp lau trước lễ, bạn chỉ cần dọn một khoảng sạch để đặt mâm. Phần còn lại để sau."
      },
      {
        "type": "h2",
        "text": "Sau lễ, lau và tỉa theo thứ tự nào?"
      },
      {
        "type": "p",
        "text": "Đợi nhang tắt hẳn và tro nguội. Lau từ trên cao xuống thấp. Khi tỉa chân nhang, một tay giữ bát hương, tay kia rút từng ít một, rồi quét tro rơi và lau lại lần cuối."
      },
      {
        "type": "p",
        "text": "Phần này Ayoya đã viết riêng: [cách lau dọn bàn thờ ngày Tết](/bai-viet/lau-don-ban-tho-ngay-tet) theo từng chất liệu, và [cách tỉa chân nhang từng bước](/bai-viet/tia-chan-nhang-cuoi-nam), kèm chuyện để lại mấy chân."
      },
      {
        "type": "p",
        "text": "Để lau, nước ấm sạch và khăn mềm là đủ cho nhiều món. Nhà thích mùi thảo mộc có thể dùng [Nước Lau Bàn Thờ Cửu Vị Hương](/san-pham/nuoc-lau-ban-tho), chai 500ml giá 87.000đ. Đồ sơn son thếp vàng hay đồ đồng thì thử ở góc khuất trước."
      },
      {
        "type": "h2",
        "text": "Ngày 23 cần giữ an toàn những gì?"
      },
      {
        "type": "p",
        "text": "Ngày này vừa nấu mâm lễ, vừa thắp nhang, vừa hóa vàng, nên cần để ý lửa. [Công an TP. Hà Nội](https://lsvn.vn/cong-an-ha-noi-khuyen-cao-dam-bao-an-toan-pccc-khi-thap-huong-tho-cung-tai-moi-gia-dinh-a151555.html) khuyên:"
      },
      {
        "type": "li",
        "text": "Để bát hương cách xa vật dễ cháy trên bàn thờ."
      },
      {
        "type": "li",
        "text": "Không ra khỏi nhà khi hương chưa tắt, không thắp hương vòng qua đêm."
      },
      {
        "type": "li",
        "text": "Đốt vàng mã phải có người trông, đúng nơi quy định, xa vật dễ cháy, không đốt quá nhiều."
      },
      {
        "type": "p",
        "text": "Nhiều nhà còn thả cá chép sau lễ. Bạn thả nhẹ tay sát mặt nước và mang túi ni lông về, đừng bỏ lại bên bờ."
      },
      {
        "type": "img",
        "src": "/articles/cung-ong-tao-truoc-hay-don-ban-tho-truoc/ca-chep-cho-tha.webp",
        "alt": "Ba con cá chép đỏ trong chậu nước sạch trước khi mang đi thả",
        "width": 1280,
        "height": 720
      },
      {
        "type": "h2",
        "text": "Chuẩn bị gì từ bây giờ?"
      },
      {
        "type": "p",
        "text": "Còn khoảng một tháng, bạn đủ thời gian xem lại khăn lau, chổi nhỏ, khay đặt đồ và lượng nhang còn trong nhà. Đang phân vân mùi nhang cho ngày Tết thì đọc bài [nên thắp nhang trầm hay nhang quế](/bai-viet/chon-nhang-ban-tho). Nhà hợp mùi trầm có thể xem [Nhang Trầm Hương Cao Cấp](/san-pham/nhang-tram-cao-cap), hộp 50 cây giá 95.000đ."
      },
      {
        "type": "p",
        "text": "Giá là giá trên web lúc viết bài, có thể thay đổi."
      }
    ],
    "notes": [
      "Người viết: Nguyễn Tuấn Kiệt, Ayoya Shop. Điện thoại/Zalo: 0933.458.485.",
      "Phần phong tục mang tính tham khảo; mỗi vùng, mỗi nhà có nếp riêng."
    ]
  },
  {
    "slug": "xong-nha-thao-duoc-gia-bao-nhieu",
    "title": "Xông nhà bằng thảo dược giá bao nhiêu? Giá gói, phí giao và cách dùng cho đỡ phí",
    "seoTitle": "Xông nhà bằng thảo dược giá bao nhiêu?",
    "description": "Giá gói thảo dược xông nhà Ayoya loại 1, 3, 5 gói, trong gói có gì, phí giao theo khu vực và một liệu trình hết bao nhiêu tiền.",
    "published": "2026-12-29",
    "productIds": [
      "thao-moc-xong-nha",
      "tram-huong-xong-nha"
    ],
    "lead": "Xông nhà bằng thảo dược giá bao nhiêu? Gói Như Ý - Cát Tường của Ayoya giá 70.000đ một gói 250g, có sẵn khay, than và nụ trầm.",
    "hero": {
      "src": "/articles/cach-xong-nha-cuoi-nam/goi-thao-duoc-xong-nha-nhu-y-cat-tuong.webp",
      "alt": "Gói thảo dược xông nhà Như Ý – Cát Tường của Ayoya Shop",
      "width": 1280,
      "height": 720
    },
    "blocks": [
      {
        "type": "p",
        "text": "Gói [Thảo Dược Xông Nhà Như Ý - Cát Tường](/san-pham/thao-moc-xong-nha) của Ayoya giá 70.000đ một gói 250g. Mua 3 gói giá 204.000đ, mua 5 gói giá 325.000đ. Giá chưa gồm phí giao, là giá trên website ngày 29/12/2026."
      },
      {
        "type": "h2",
        "text": "1. Vì sao không nên chỉ so giá theo cân nặng?"
      },
      {
        "type": "p",
        "text": "Nhiều người hỏi giá bằng cách lấy số gam chia ra rồi so với bột xông hoặc túi lá vài vị. Cách so đó bỏ qua thứ nằm trong gói. Hai gói nặng bằng nhau có thể khác hẳn về số vị và nguyên liệu."
      },
      {
        "type": "p",
        "text": "Giá một gói Như Ý - Cát Tường gồm bốn phần. Thứ nhất là hơn 38 vị thảo mộc: quế chi, đại hồi, thảo quả, sả, vỏ bưởi, hương nhu, ngải cứu, kinh giới, thương truật và nhiều vị khác, phối để mùi quyện vào nhau."
      },
      {
        "type": "p",
        "text": "Thứ hai là trầm hương, vị đắt nhất trong gói, giúp mùi đằm hơn. Thứ ba là công sơ chế: thảo dược được làm sạch bụi, chia cỡ đều, phơi sấy để không ẩm mốc, không tẩm hóa chất tạo mùi hay chất dẫn cháy."
      },
      {
        "type": "p",
        "text": "Thứ tư là công trộn và đóng gói bằng tay. Cân từng vị, trộn từng gói để gói nào cũng đủ, không gói toàn cành, gói toàn vụn."
      },
      {
        "type": "h2",
        "text": "2. Giá gói 1, 3 và 5 là bao nhiêu?"
      },
      {
        "type": "table",
        "rows": [
          [
            "Số gói",
            "Giá",
            "Mỗi gói"
          ],
          [
            "1 gói",
            "70.000đ",
            "70.000đ"
          ],
          [
            "3 gói",
            "204.000đ",
            "68.000đ"
          ],
          [
            "5 gói",
            "325.000đ",
            "65.000đ"
          ]
        ]
      },
      {
        "type": "img",
        "src": "/articles/mot-goi-xong-nha-dung-may-lan/goi-le-va-combo-thao-duoc-xong-nha.webp",
        "alt": "Các lựa chọn gói lẻ và combo thảo dược xông nhà của Ayoya Shop",
        "width": 1280,
        "height": 720
      },
      {
        "type": "p",
        "text": "Mỗi gói có thảo dược, 1 khay nhôm, 2 viên than, nụ trầm hương và 1 Phong Long Phù. Mỗi đơn có thêm 1 tờ hướng dẫn, 1 menu và 1 thẻ rùa phong thủy, dù bạn mua mấy gói."
      },
      {
        "type": "h2",
        "text": "3. Một căn nhà cần mấy gói?"
      },
      {
        "type": "p",
        "text": "Chung cư, nhà phố 1 đến 2 tầng, cửa hàng vừa và nhỏ thường dùng 1 gói cho một lần xông đủ các phòng và khu thờ."
      },
      {
        "type": "p",
        "text": "Nhà 3 đến 4 tầng, nhà có sân rộng hoặc kho thường dùng 2 gói, chia 2 khay than để khói đều và không nguội giữa chừng."
      },
      {
        "type": "p",
        "text": "Nhiều khách mua bộ 3 hoặc 5 gói để sẵn trong nhà, dùng vào Rằm, mùng Một, mùng 2 và 16 âm lịch, khi dọn nhà mới, khai trương hoặc những hôm trời nồm ẩm."
      },
      {
        "type": "h2",
        "text": "4. Một gói xông được bao lâu?"
      },
      {
        "type": "p",
        "text": "Xông trên than, một gói thường cho khói khoảng 25 đến 35 phút, tùy cách rải và gió trong nhà. Đừng đổ cả gói lên than một lần: khói sẽ đặc và hết sau khoảng 15 đến 20 phút."
      },
      {
        "type": "p",
        "text": "Cách shop hay dặn là chia gói làm 2 đến 3 lần. Rắc lớp đầu lên than hồng rồi bưng đi khắp nhà. Khi khói dịu thì rắc tiếp lớp sau. Các bước đầy đủ có trong bài [cách xông nhà cuối năm](/bai-viet/cach-xong-nha-cuoi-nam)."
      },
      {
        "type": "h2",
        "text": "5. Phí giao hết bao nhiêu?"
      },
      {
        "type": "table",
        "rows": [
          [
            "Khu vực",
            "1 gói",
            "3 gói",
            "5 gói"
          ],
          [
            "TP.HCM, Bình Dương",
            "18.000đ",
            "20.000đ",
            "25.000đ"
          ],
          [
            "Tỉnh khác ở miền Nam",
            "22.000đ",
            "24.000đ",
            "29.000đ"
          ],
          [
            "Miền Trung, Tây Nguyên, miền Bắc",
            "22.000đ",
            "27.000đ",
            "35.000đ"
          ]
        ]
      },
      {
        "type": "p",
        "text": "Phí thật khi giao có thể chênh khoảng 1.000đ đến 10.000đ. Nếu chênh, shop gọi báo trước khi gửi."
      },
      {
        "type": "p",
        "text": "Một kiện nhỏ vẫn chịu một mức phí tối thiểu. Ở TP.HCM, 1 gói chịu 18.000đ phí giao, còn 3 gói là 20.000đ. Nếu chắc sẽ dùng nhiều lần, mua bộ 3 gói lợi hơn."
      },
      {
        "type": "h2",
        "text": "6. Một liệu trình hết bao nhiêu tiền?"
      },
      {
        "type": "p",
        "text": "Mỗi lần xông dùng ít nhất 1 gói. Shop khuyên dùng liệu trình 4 gói cho nhà dùng 1 gói mỗi lần, cách nhau 3 đến 4 ngày. Mua 1 gói và 1 bộ 3 gói thì tiền hàng là 274.000đ. Mua bộ 5 gói là 325.000đ, dư 1 gói cho lần sau."
      },
      {
        "type": "p",
        "text": "Nếu bạn mới dùng lần đầu, mua 1 gói thử trước để xem mùi có hợp không. Xem thêm [một gói dùng được mấy lần](/bai-viet/mot-goi-xong-nha-dung-may-lan)."
      },
      {
        "type": "h2",
        "text": "7. Chọn gói thảo dược hay gói trầm hương?"
      },
      {
        "type": "p",
        "text": "Gói thảo dược giá 70.000đ, hơn 38 vị, hợp người thích mùi thảo mộc. [Gói Trầm Hương Xông Nhà Như Ý - Cát Tường](/san-pham/tram-huong-xong-nha) giá 125.000đ, lấy trầm hương làm chính."
      },
      {
        "type": "h2",
        "text": "8. Chuyện lúc làm gói xông"
      },
      {
        "type": "p",
        "text": "Điều tôi nhớ nhất khi làm nghề không phải đơn hàng lớn, mà là những lần ngồi cân chia 38 vị. Chỉ cần mở bao quế chi, đại hồi hay chạm tay vào trầm vụn là cả góc xưởng thơm ấm lên."
      },
      {
        "type": "img",
        "src": "/articles/cach-xong-nha-cuoi-nam/thao-duoc-xong-nha-tren-met-tre.webp",
        "alt": "Thảo dược xông nhà trải trên mẹt tre",
        "width": 1280,
        "height": 853
      },
      {
        "type": "p",
        "text": "Có một anh khách ở xa đặt vài gói về xông căn nhà vừa sửa. Sau đó anh nhắn rằng mùi khói gợi nhớ bếp củi và tiệm thuốc Bắc ngày xưa. Nghe vậy, công nhặt từng cọng rác, cân từng vị thấy đáng."
      },
      {
        "type": "h2",
        "text": "9. Cần cẩn thận gì khi xông?"
      },
      {
        "type": "p",
        "text": "Khay nhôm nóng lên nhanh, bạn lót đĩa sứ hoặc viên gạch bên dưới. Mở cửa cho thoáng và tránh hít khói đậm đặc lâu. Để xa trẻ em và đồ dễ cháy."
      },
      {
        "type": "p",
        "text": "Ở chung cư sợ báo cháy thì dùng cách đun nước: cho 1 gói vào nồi với 2 đến 3 lít nước, đun sôi 5 đến 7 phút rồi mang đi xông."
      },
      {
        "type": "img",
        "src": "/articles/cach-xong-nha-cuoi-nam/xong-nha-chung-cu.webp",
        "alt": "Phòng khách căn hộ mở cửa thông thoáng trước khi xông nhà",
        "width": 1280,
        "height": 720
      },
      {
        "type": "h2",
        "text": "10. Mua ở đâu, trả tiền thế nào?"
      },
      {
        "type": "p",
        "text": "Bạn mua tại website này, Shopee hoặc TikTok Shop. Giá trên sàn có thể khác khi sàn chạy khuyến mãi."
      },
      {
        "type": "p",
        "text": "Bạn được đồng kiểm khi nhận hàng. Nếu chọn trả khi nhận, bạn kiểm xong rồi trả tiền mặt cho người giao. Shop cũng nhận chuyển khoản. Từ 31/01/2027 shop nghỉ gửi hàng ăn Tết, bạn nên đặt sớm."
      }
    ],
    "notes": [
      "Người viết: Nguyễn Tuấn Kiệt, Ayoya Shop. Điện thoại/Zalo: 0933.458.485.",
      "Nội dung mang tính tham khảo theo kinh nghiệm dân gian, không thay thế tư vấn y tế chuyên môn."
    ]
  },
  {
    "slug": "dau-xoa-bop-hay-ruou-xoa-bop",
    "title": "Dầu xoa bóp hay rượu xoa bóp? Cách chọn và giá",
    "seoTitle": "Dầu xoa bóp hay rượu xoa bóp? Cách chọn và giá",
    "description": "Dầu xoa bóp và rượu xoa bóp khác gì, chọn theo điều gì, giá chai Bình Định của Ayoya, phí giao, cách xoa và ai không nên dùng.",
    "published": "2026-12-27",
    "productIds": [
      "dau-vo"
    ],
    "lead": "Nên mua dầu xoa bóp hay rượu xoa bóp? Tên gọi không nói hết được chai bên trong. Cần trơn tay để xoa lâu thì chọn dầu massage. Muốn cảm giác ấm trên da thì xem chai dược liệu ngâm rượu.",
    "hero": {
      "src": "/articles/dau-xoa-bop-binh-dinh-tang-cha-me/dau-xoa-bop-vo-thuat-binh-dinh-100ml.webp",
      "alt": "Chai dầu xoa bóp võ thuật cổ truyền Bình Định đặt trên bàn gỗ",
      "width": 1280,
      "height": 720
    },
    "blocks": [
      {
        "type": "p",
        "text": "Chai của Ayoya thuộc loại thứ hai. Tên là [Dầu Xoa Bóp Võ Thuật Cổ Truyền Bình Định](/san-pham/dau-vo), dược liệu ngâm trong rượu, giá 79.000đ chai 100ml. Dưới đây là những câu khách hay hỏi trước khi mua."
      },
      {
        "type": "h2",
        "text": "1. Dầu xoa bóp và rượu xoa bóp khác nhau chỗ nào?"
      },
      {
        "type": "p",
        "text": "Khác ở phần nền. Ngoài hàng, chữ \"dầu\" được dùng cho nhiều thứ: dầu nóng, dầu gió, dầu massage để xoa trơn tay. Chữ \"rượu\" thường chỉ dược liệu ngâm rượu."
      },
      {
        "type": "p",
        "text": "Cũng có chai gọi là dầu nhưng nền là rượu, như chai của shop. Bạn gọi là rượu xoa bóp cũng đúng chai này."
      },
      {
        "type": "h2",
        "text": "2. Chọn chai xoa bóp theo điều gì?"
      },
      {
        "type": "p",
        "text": "Xem mình dùng để làm gì trước, rồi xem bốn điều trên chai hoặc trên trang bán:"
      },
      {
        "type": "li",
        "text": "Ai không được dùng, chỗ nào không được bôi. Chỗ bán không ghi thì hỏi cho rõ."
      },
      {
        "type": "li",
        "text": "Nơi làm và số điện thoại để gọi khi cần."
      },
      {
        "type": "li",
        "text": "Hạn dùng. Quá hạn thì bỏ, đừng tiếc."
      },
      {
        "type": "li",
        "text": "Dung tích. So giá thì tính ra cùng 100ml mới biết chai nào rẻ hơn."
      },
      {
        "type": "p",
        "text": "Từng dị ứng với dầu nóng hay cao xoa thì hỏi shop trước khi mua. Da nhạy cảm nên thử một ít ở mặt trong cánh tay."
      },
      {
        "type": "h2",
        "text": "3. Chai dầu xoa bóp Bình Định của Ayoya từ đâu ra?"
      },
      {
        "type": "img",
        "src": "/articles/dau-xoa-bop-binh-dinh-tang-cha-me/duoc-lieu-ngam-dau-xoa-bop.webp",
        "alt": "Một số dược liệu dùng ngâm dầu xoa bóp",
        "width": 1280,
        "height": 720
      },
      {
        "type": "p",
        "text": "Bài thuốc này được dùng ở võ đường Hồng Khanh của gia đình chúng tôi tại Bình Định từ năm 1983, sau những buổi tập nặng. Dược liệu ngâm 30 đến 45 ngày rồi mới đóng chai, làm tại Hoài Nhơn."
      },
      {
        "type": "p",
        "text": "Chai để được 36 tháng kể từ ngày sản xuất. Cất nơi khô ráo, dưới 30°C, xa tầm tay trẻ em."
      },
      {
        "type": "h2",
        "text": "4. Xoa lên có nóng không?"
      },
      {
        "type": "p",
        "text": "Ấm nhẹ lan dần, hơi the mát. Mỗi người cảm nhận một khác. Thấy rát thì ngưng, rửa lại bằng nước sạch."
      },
      {
        "type": "h2",
        "text": "5. Giá dầu xoa bóp Bình Định bao nhiêu?"
      },
      {
        "type": "table",
        "rows": [
          [
            "Loại",
            "Giá",
            "Tính ra 100ml"
          ],
          [
            "1 chai 100ml",
            "79.000đ",
            "79.000đ"
          ],
          [
            "2 chai 100ml",
            "153.000đ",
            "76.500đ"
          ],
          [
            "Chai 500ml",
            "370.000đ",
            "74.000đ"
          ]
        ]
      },
      {
        "type": "p",
        "text": "Đây là giá trên website ngày 27/12/2026, chưa gồm phí giao. Phí giao cho mỗi loại trên: TP.HCM và Bình Dương 18.000đ, các nơi khác 22.000đ. Phí thật có thể chênh khoảng 1.000đ đến 10.000đ. Nếu chênh, shop gọi báo khi tạo đơn giao."
      },
      {
        "type": "p",
        "text": "Mới dùng lần đầu thì lấy chai 100ml cho biết có hợp da không. Chai 500ml hợp nhà dùng thường xuyên."
      },
      {
        "type": "h2",
        "text": "6. Cách xoa bóp tại nhà thế nào?"
      },
      {
        "type": "p",
        "text": "Nên tắm trước, lau khô, nghỉ 10 đến 15 phút rồi hãy xoa. Lỡ xoa rồi thì chờ 1 đến 2 tiếng mới tắm."
      },
      {
        "type": "li",
        "text": "Lắc đều chai, đổ một ít dầu ra tay."
      },
      {
        "type": "li",
        "text": "Thoa lên vùng da sạch, khô và lành lặn."
      },
      {
        "type": "li",
        "text": "Xoa vòng tròn nhẹ tay 5 đến 10 phút, ngày 2 đến 3 lần."
      },
      {
        "type": "li",
        "text": "Xong rửa tay bằng xà phòng, đừng dụi mắt."
      },
      {
        "type": "img",
        "src": "/articles/dau-xoa-bop-binh-dinh-tang-cha-me/con-xoa-bop-vai-cho-cha-me.webp",
        "alt": "Con nhẹ nhàng xoa vai cho cha mẹ",
        "width": 1280,
        "height": 720
      },
      {
        "type": "p",
        "text": "Xoa lưng cho người thân thì để họ nằm sấp thoải mái. Xoa phần cơ hai bên, không ấn lên xương sống, không bẻ hay vặn lưng. Họ kêu đau thì dừng."
      },
      {
        "type": "h2",
        "text": "7. Pha với dầu dừa, dầu massage được không?"
      },
      {
        "type": "p",
        "text": "Được. Lấy 1 phần dầu xoa bóp với 1 đến 2 phần dầu dừa hoặc dầu massage. Pha ra chén nhỏ, dùng đến đâu pha đến đó, đừng đổ dầu khác vào chai."
      },
      {
        "type": "p",
        "text": "Bạn làm nghề massage thì hỏi khách về những trường hợp ở mục 8 trước khi xoa."
      },
      {
        "type": "h2",
        "text": "8. Ai không nên dùng dầu xoa bóp?"
      },
      {
        "type": "li",
        "text": "Phụ nữ mang thai."
      },
      {
        "type": "li",
        "text": "Trẻ dưới 30 tháng tuổi."
      },
      {
        "type": "li",
        "text": "Người có tiền sử động kinh hoặc co giật."
      },
      {
        "type": "li",
        "text": "Người mẫn cảm với dầu nóng, cao xoa hay dầu xoa bóp."
      },
      {
        "type": "p",
        "text": "Dầu chỉ xoa ngoài da. Không bôi lên vết thương hở, da trầy, mắt, miệng, niêm mạc. Ngứa, rát, nổi mẩn thì ngưng dùng và rửa bằng nước sạch."
      },
      {
        "type": "p",
        "text": "Vừa bong gân, đang sưng bầm thì không xoa bóp, không bôi dầu lên chỗ đó. Đau nhiều hoặc sưng to thì đi khám."
      },
      {
        "type": "p",
        "text": "Chai dầu không phải là thuốc. Bạn đau kéo dài, tê tay chân, khớp sưng, đang bị thoát vị hay thoái hóa thì hỏi bác sĩ trước. Người loãng xương nặng, có bệnh mạch máu hoặc đang uống thuốc chống đông cũng vậy."
      },
      {
        "type": "h2",
        "text": "9. Rượu xoa bóp uống được không?"
      },
      {
        "type": "p",
        "text": "Chai của shop không uống được, dù nền là rượu. Nhà có người hay uống rượu ngâm thì cất riêng, đừng để chung chỗ với rượu uống. Lỡ uống phải thì đến cơ sở y tế ngay, mang theo chai và gọi shop số 0933.458.485 để bác sĩ hỏi thêm."
      },
      {
        "type": "h2",
        "text": "10. Mua dầu xoa bóp võ cổ truyền Bình Định ở đâu?"
      },
      {
        "type": "p",
        "text": "Bạn đặt ngay trên [trang dầu xoa bóp](/san-pham/dau-vo), hoặc mua ở Shopee, TikTok Shop của Ayoya. Đơn đặt trên website được đồng kiểm khi nhận, trả tiền lúc nhận hàng cũng được. Hàng lỗi, vỡ hay giao sai thì xem [chính sách đổi trả](/chinh-sach/chinh-sach-doi-tra)."
      },
      {
        "type": "p",
        "text": "Đơn website gửi TP.HCM, Bình Dương dự kiến 1 đến 2 ngày làm việc, các tỉnh miền Nam khác 2 đến 4 ngày. Miền Trung, Tây Nguyên, miền Bắc 3 đến 7 ngày, gửi ra Hải Phòng cũng vậy. Chủ nhật và ngày lễ không tính."
      },
      {
        "type": "p",
        "text": "Tết này shop nghỉ gửi hàng từ 31/01/2027, làm lại ngày 12/02. Ở xa nên đặt trước 28/01, càng sớm càng tốt."
      },
      {
        "type": "p",
        "text": "Xem thêm [cách dùng cho người tập thể thao](/bai-viet/dau-xoa-bop-vo-thuat-binh-dinh-cho-nguoi-tap-the-thao) và [món quà cho cha mẹ](/bai-viet/dau-xoa-bop-binh-dinh-tang-cha-me)."
      }
    ],
    "notes": [
      "Người viết: Nguyễn Tuấn Kiệt, Ayoya Shop. Điện thoại/Zalo: 0933.458.485.",
      "Nội dung mang tính tham khảo, không thay thế tư vấn y tế chuyên môn."
    ]
  },
  {
    "slug": "ngam-chan-bao-lau-thi-tot",
    "title": "Ngâm chân bao lâu thì tốt? Nước bao nhiêu độ và pha thế nào cho vừa",
    "seoTitle": "Ngâm chân bao lâu thì tốt? Nước mấy độ là vừa",
    "description": "Ngâm chân bao lâu thì tốt: thường 15–20 phút với nước 38–42°C. Cách pha nước cho vừa, ngâm lúc nào và những người không nên ngâm.",
    "published": "2026-12-26",
    "productIds": [
      "ngam-chan-moc-an"
    ],
    "lead": "Ngâm chân bao lâu thì tốt? Với người khỏe mạnh, 15–20 phút trong nước ấm 38–42°C là vừa. Ngâm lâu hơn không có nghĩa là hơn, da dễ bị khô.",
    "hero": {
      "src": "/articles/ngam-chan-bao-lau-thi-tot/ngam-chan-nuoc-am-buoi-toi.webp",
      "alt": "Hai bàn chân người lớn ngâm trong chậu nước ấm",
      "width": 1280,
      "height": 720
    },
    "blocks": [
      {
        "type": "p",
        "text": "Trời lạnh, đi đứng cả ngày về, nhiều người thích đặt chân vào chậu nước ấm. Đây là một cách thư giãn đơn giản, không thay cho việc đi khám. Trước khi ngâm, bạn xem mục 5 để chắc mình ngâm được."
      },
      {
        "type": "h2",
        "text": "1. Ngâm chân bao lâu thì tốt?"
      },
      {
        "type": "p",
        "text": "Khoảng 15–20 phút là đủ. Đây cũng là thời gian ghi trong cách dùng túi ngâm của Ayoya."
      },
      {
        "type": "p",
        "text": "Các trang hướng dẫn không đưa cùng một con số. [Hello Bacsi](https://hellobacsi.com/tam-ly-tam-than/quan-ly-cang-thang/ngam-chan-nuoc-nong/) khuyên 5–15 phút để tránh khô da. [Điện Máy Xanh](https://www.dienmayxanh.com/kinh-nghiem-hay/huong-dan-ngam-chan-dung-cach-de-khoe-hon-moi-ngay-1304522) cho rằng có thể tới 30 phút nhưng không nên lâu hơn. Da bạn vốn khô thì chọn mức ngắn, chừng 10–15 phút."
      },
      {
        "type": "h2",
        "text": "2. Nước ngâm chân bao nhiêu độ là vừa?"
      },
      {
        "type": "p",
        "text": "Nên để nước khoảng 38–42°C, tức là ấm dễ chịu, không nóng rát. Có nhiệt kế đo nước thì đo cho chắc. Không có thì nhúng khuỷu tay thử trước, vì bàn chân không phải lúc nào cũng cảm nhận đúng."
      },
      {
        "type": "p",
        "text": "Đang ngâm mà thấy rát, da đỏ lên nhiều, chóng mặt hay mệt thì nhấc chân ra ngay. Đừng cố chịu nóng cho đủ phút."
      },
      {
        "type": "img",
        "src": "/articles/ngam-chan-bao-lau-thi-tot/do-nhiet-do-nuoc-ngam-chan.webp",
        "alt": "Đo nhiệt độ chậu nước ngâm chân bằng nhiệt kế",
        "width": 1280,
        "height": 720
      },
      {
        "type": "h2",
        "text": "3. Pha thêm bao nhiêu nước nguội?"
      },
      {
        "type": "p",
        "text": "Lượng nước nguội phụ thuộc vào nước vòi nhà bạn mát hay ấm. Bảng dưới là ước tính theo phép pha nước, giả sử nước trong chậu còn khoảng 85°C sau khi ủ 5 phút và cần về khoảng 40°C."
      },
      {
        "type": "table",
        "rows": [
          [
            "Nước trong chậu sau khi ủ",
            "Nước vòi 20°C (trời lạnh)",
            "Nước vòi 28°C (trời nóng)"
          ],
          [
            "1 lít",
            "khoảng 2 lít",
            "gần 4 lít"
          ],
          [
            "1,5 lít",
            "khoảng 3,5 lít",
            "khoảng 5,5 lít"
          ]
        ]
      },
      {
        "type": "p",
        "text": "Chậu và không khí cũng làm nước nguội bớt, nên thực tế có thể cần ít hơn. Bạn rót nước nguội từ từ, khuấy đều rồi đo lại, đừng đổ một lần theo bảng. Chưa đo xong thì chưa cho chân vào."
      },
      {
        "type": "h2",
        "text": "4. Cách ngâm chân thảo dược tại nhà"
      },
      {
        "type": "li",
        "text": "Đặt 1 túi lọc vào chậu, thêm 1–2 lít nước sôi, đợi khoảng 5 phút. Để chậu ở chỗ không ai vấp phải."
      },
      {
        "type": "li",
        "text": "Pha nước nguội cho còn 38–42°C. Nước nên ngập qua mắt cá."
      },
      {
        "type": "li",
        "text": "Ngâm 15–20 phút, xoa nhẹ lòng bàn chân và các ngón."
      },
      {
        "type": "li",
        "text": "Lau khô, nhất là các kẽ ngón. Không cần rửa lại bằng nước."
      },
      {
        "type": "img",
        "src": "/articles/ngam-chan-bao-lau-thi-tot/lau-kho-chan-sau-khi-ngam.webp",
        "alt": "Lau khô các ngón chân bằng khăn mềm sau khi ngâm",
        "width": 1280,
        "height": 720
      },
      {
        "type": "p",
        "text": "Mỗi túi lọc dùng một lần. Không cần đổ thêm nước sôi vào chậu khi chân đang ở trong đó. Nước nguội dần là lúc nên lau chân."
      },
      {
        "type": "p",
        "text": "Không có túi thảo dược thì ngâm nước ấm sạch cũng được. Nhiều nhà thêm vài lát gừng hoặc nhúm muối theo thói quen, mức nhiệt và thời gian vẫn giữ như trên."
      },
      {
        "type": "img",
        "src": "/articles/qua-tet-bieu-cha-me/bich-thao-duoc-ngam-chan-moc-an.webp",
        "alt": "Bịch thảo dược ngâm chân Mộc An 10 túi lọc",
        "width": 1280,
        "height": 720
      },
      {
        "type": "p",
        "text": "[Thảo Dược Ngâm Chân Mộc An](/san-pham/ngam-chan-moc-an) là túi lọc gồm gừng già, quế chi, ngải cứu, lá lốt và các thảo mộc khác. Giá 8.000đ một túi 35g, 10 túi 75.000đ, 30 túi 200.000đ. Giá là giá trên web lúc viết bài, có thể thay đổi."
      },
      {
        "type": "h2",
        "text": "5. Ai không nên ngâm chân?"
      },
      {
        "type": "p",
        "text": "Không dùng túi ngâm chân Mộc An cho các trường hợp sau:"
      },
      {
        "type": "li",
        "text": "Phụ nữ mang thai."
      },
      {
        "type": "li",
        "text": "Người mắc tiểu đường."
      },
      {
        "type": "li",
        "text": "Người bị giãn tĩnh mạch."
      },
      {
        "type": "li",
        "text": "Người có vết thương hở ở chân."
      },
      {
        "type": "li",
        "text": "Ngay sau khi ăn no."
      },
      {
        "type": "p",
        "text": "Người tiểu đường không nên ngâm chân, kể cả bằng nước không. [Viện Đái tháo đường và Bệnh thận Hoa Kỳ (NIDDK)](https://www.niddk.nih.gov/health-information/diabetes/overview/preventing-problems/foot-problems) khuyên họ rửa chân bằng nước ấm nhưng đừng ngâm, vì da sẽ quá khô. Trang của [y tế công Anh tại hạt Kent](https://www.kentcht.nhs.uk/leaflet/diabetes-footcare-advice/) còn nhắc thử nước bằng khuỷu tay, vì chân có thể không cảm nhận rõ nóng lạnh (hai trang đều bằng tiếng Anh)."
      },
      {
        "type": "p",
        "text": "Người có bệnh tim, huyết áp, hay chóng mặt thì hỏi người có chuyên môn trước và tránh nước quá nóng. Vừa uống rượu bia cũng không nên ngâm. Người lớn tuổi hoặc người giảm cảm giác nóng lạnh cần có người đo nước giúp."
      },
      {
        "type": "h2",
        "text": "6. Ngâm lúc nào, mỗi ngày có được không?"
      },
      {
        "type": "p",
        "text": "Buổi tối, lúc đã xong việc, là giờ nhiều người chọn. Đừng ngâm ngay sau bữa ăn no; chờ khoảng một tiếng cho bụng nhẹ rồi ngâm."
      },
      {
        "type": "p",
        "text": "Người không thuộc nhóm ở mục 5 có thể ngâm mỗi ngày. Nếu da bắt đầu khô, bong hay ngứa thì ngâm thưa lại, hoặc ngưng vài hôm. Chân sưng, da nóng đỏ, đau hoặc tê kéo dài thì đi khám, đừng chỉ ngâm ở nhà."
      },
      {
        "type": "p",
        "text": "Định mua làm quà cho cha mẹ, bạn đọc thêm bài [Quà Tết biếu cha mẹ](/bai-viet/qua-tet-bieu-cha-me) hoặc xem [các bộ quà Tết](/bo-qua-tet). Nhớ hỏi thăm sức khỏe của cha mẹ trước khi chọn."
      }
    ],
    "notes": [
      "Người viết: Nguyễn Tuấn Kiệt, Ayoya Shop. Điện thoại/Zalo: 0933.458.485.",
      "Nội dung chỉ để tham khảo, không thay cho việc khám và tư vấn y tế."
    ]
  },
  {
    "slug": "tia-chan-nhang-cuoi-nam",
    "title": "Tỉa chân nhang cuối năm: khi nào làm, để lại mấy chân, xong thì làm gì?",
    "seoTitle": "Tỉa chân nhang khi nào? Cách làm và việc cần tránh",
    "description": "Tỉa chân nhang khi nào, để lại mấy chân, lỡ xê dịch bát hương có sao không, chân nhang rút ra xử lý thế nào. Hướng dẫn từng bước, kèm lưu ý phòng cháy.",
    "published": "2026-12-25",
    "productIds": [
      "nuoc-lau-ban-tho",
      "nhang-tram-cao-cap"
    ],
    "lead": "Tỉa chân nhang là rút bớt chân nhang cũ cho bát hương gọn lại. Nhiều nhà làm từ sau lễ tiễn ông Công ông Táo 23 tháng Chạp đến trước giao thừa. Bát hương đầy sớm thì không cần chờ tới Tết.",
    "hero": {
      "src": "/articles/tia-chan-nhang-cuoi-nam/tia-chan-nhang-giu-bat-huong.webp",
      "alt": "Một tay giữ bát hương, một tay rút từng chân nhang cũ",
      "width": 1280,
      "height": 720
    },
    "blocks": [
      {
        "type": "p",
        "text": "Trong bài này, phần nào là phong tục thì ghi rõ là phong tục, vì mỗi vùng, mỗi nhà làm một khác. Phần an toàn thì nhà nào cũng nên theo."
      },
      {
        "type": "h2",
        "text": "1. Tỉa chân nhang khi nào?"
      },
      {
        "type": "p",
        "text": "Thời điểm quen thuộc nhất là sau khi cúng ông Công ông Táo, làm cùng lúc với lau dọn bàn thờ. Đây là nếp quen, không phải ngày bắt buộc. Còn phân vân thứ tự, xem bài [cúng ông Táo trước hay dọn bàn thờ trước](/bai-viet/cung-ong-tao-truoc-hay-don-ban-tho-truoc)."
      },
      {
        "type": "p",
        "text": "Năm nay, 23 tháng Chạp rơi vào thứ Bảy 30/01/2027. Tháng Chạp chỉ có 29 ngày, không có ngày 30, nên giao thừa là đêm thứ Sáu 05/02/2027. Bạn có gần một tuần để làm, đừng dồn tới chiều cuối."
      },
      {
        "type": "p",
        "text": "Ngoài dịp Tết, nên tỉa khi thấy một trong các dấu hiệu sau:"
      },
      {
        "type": "li",
        "text": "Chân nhang dày kín, cắm cây mới phải ấn mạnh hoặc cây bị nghiêng."
      },
      {
        "type": "li",
        "text": "Tàn nóng rơi trúng đám chân nhang khô bên dưới."
      },
      {
        "type": "li",
        "text": "Chân nhang xòe ra ngoài miệng bát, gần hoa, rèm hoặc giấy."
      },
      {
        "type": "h2",
        "text": "2. Để lại mấy chân nhang?"
      },
      {
        "type": "p",
        "text": "Theo tục phổ biến, người ta để lại số lẻ, thường là 3, 5 hoặc 7 chân. Không có một con số chung cho mọi nhà. Nhà bạn xưa nay để mấy chân thì cứ theo vậy."
      },
      {
        "type": "p",
        "text": "Nhà mới lập bàn thờ, chưa có nếp riêng, có thể hỏi người lớn trong họ. Chọn những chân thẳng, còn chắc để giữ lại."
      },
      {
        "type": "h2",
        "text": "3. Cần chuẩn bị gì?"
      },
      {
        "type": "img",
        "src": "/articles/tia-chan-nhang-cuoi-nam/do-dung-tia-chan-nhang.webp",
        "alt": "Khay, khăn mềm, chổi nhỏ và thau nước ấm để tỉa chân nhang",
        "width": 1280,
        "height": 720
      },
      {
        "type": "li",
        "text": "Một khay hoặc tờ giấy sạch để đặt chân nhang vừa rút."
      },
      {
        "type": "li",
        "text": "Một thìa nhỏ để múc bớt tro nếu bát quá đầy."
      },
      {
        "type": "li",
        "text": "Một chổi mềm và hai khăn sạch: một khăn ẩm, một khăn khô, dùng riêng cho bàn thờ."
      },
      {
        "type": "li",
        "text": "Nước ấm sạch hoặc [nước lau bàn thờ](/san-pham/nuoc-lau-ban-tho)."
      },
      {
        "type": "h2",
        "text": "4. Cách tỉa chân nhang từng bước"
      },
      {
        "type": "h3",
        "text": "Bước 1: Đợi nhang tắt hẳn"
      },
      {
        "type": "p",
        "text": "Đừng tỉa khi còn cây đang cháy. Nhiều nhà thắp một nén nhang xin phép tổ tiên trước khi làm. Nếu nhà bạn có lệ này, đợi nén nhang cháy hết và tro nguội rồi mới bắt đầu."
      },
      {
        "type": "h3",
        "text": "Bước 2: Dọn quanh bát hương trước"
      },
      {
        "type": "p",
        "text": "Hạ bình hoa, chén nước, đĩa quả xuống để có chỗ đặt tay. Tắt đèn điện trên bàn thờ trước khi dùng khăn ẩm."
      },
      {
        "type": "h3",
        "text": "Bước 3: Một tay giữ bát, một tay rút"
      },
      {
        "type": "p",
        "text": "Giữ nhẹ thành bát hương, rút từng chân hoặc vài chân một, bắt đầu từ vòng ngoài. Không nhổ cả nắm: tro dễ tung lên và bát dễ xoay."
      },
      {
        "type": "h3",
        "text": "Bước 4: Bớt tro nếu cần"
      },
      {
        "type": "p",
        "text": "Tro cao sát miệng bát thì dùng thìa múc bớt, chừa lại một khoảng để tàn không rơi ra ngoài. Không đổ hết tro, cũng không thổi."
      },
      {
        "type": "h3",
        "text": "Bước 5: Lau sạch và thắp lại"
      },
      {
        "type": "p",
        "text": "Quét tro rơi bằng chổi mềm, lau bằng khăn ẩm vắt kỹ rồi lau khô. Bày đồ về chỗ cũ. Khi mặt bàn thờ đã khô, bạn có thể thắp nhang báo đã xong. Cách lau từng loại đồ gỗ, đồng, sứ có trong bài [Lau dọn bàn thờ ngày Tết](/bai-viet/lau-don-ban-tho-ngay-tet)."
      },
      {
        "type": "h2",
        "text": "5. Lỡ xê dịch bát hương có sao không?"
      },
      {
        "type": "p",
        "text": "Theo quan niệm dân gian, bát hương nên ở yên một chỗ, nên nhiều người lo khi lỡ tay làm xoay. Đây là niềm tin, không phải điều có thể kiểm chứng. Lỡ xê dịch, bạn đặt lại ngay ngắn như cũ. Nhà có lệ thắp nhang thưa với tổ tiên thì làm theo lệ nhà mình."
      },
      {
        "type": "p",
        "text": "Về an toàn, có một điều cần xem kỹ hơn: bát đã đặt lại có vững không, có kênh hay nứt không. Bát hương nứt hoặc lung lay thì chưa nên thắp."
      },
      {
        "type": "p",
        "text": "Mẹo nhỏ: chụp một tấm ảnh bàn thờ trước khi dọn. Lúc bày lại, bạn nhìn ảnh là biết món nào nằm đâu."
      },
      {
        "type": "h2",
        "text": "6. Chân nhang rút ra thì làm gì?"
      },
      {
        "type": "img",
        "src": "/articles/tia-chan-nhang-cuoi-nam/tro-nhang-nguoi-bon-goc-cay.webp",
        "alt": "Rải một ít tro nhang đã nguội quanh gốc cây trong chậu",
        "width": 1280,
        "height": 720
      },
      {
        "type": "p",
        "text": "Tục phổ biến là không bỏ chung với rác bẩn mà đốt thành tro, rồi rải xuống sông suối hoặc gốc cây. Giữa hai cách, Ayoya nghiêng về gốc cây: không thêm gì xuống dòng nước, nhà ở phố cũng làm được."
      },
      {
        "type": "li",
        "text": "Đốt từng ít một trong thau hoặc lò kim loại, đặt ngoài trời, xa đồ dễ cháy. Có người trông tới khi lửa tắt."
      },
      {
        "type": "li",
        "text": "Để tro nguội hẳn, hoặc rưới nước, rồi mới gom."
      },
      {
        "type": "li",
        "text": "Chỉ rải một lớp mỏng quanh gốc, không dồn cả thau vào một chậu nhỏ."
      },
      {
        "type": "li",
        "text": "Ở chung cư, không đốt ngoài ban công hay hành lang. Bạn gói riêng chân nhang trong giấy sạch, mang về nơi có sân để hóa, hoặc hỏi ban quản lý chỗ hóa vàng."
      },
      {
        "type": "h2",
        "text": "7. Bát hương đầy và chuyện phòng cháy"
      },
      {
        "type": "p",
        "text": "Chân nhang là những que tre khô. Để dày kín, chúng thành chỗ bắt lửa khi tàn đỏ rơi xuống. Vì vậy đừng để bát hương đầy chỉ vì nghĩ đầy là nhiều lộc."
      },
      {
        "type": "p",
        "text": "[Công an TP. Hà Nội](https://lsvn.vn/cong-an-ha-noi-khuyen-cao-dam-bao-an-toan-pccc-khi-thap-huong-tho-cung-tai-moi-gia-dinh-a151555.html) khuyên để bát hương cách xa vật dễ cháy trên bàn thờ, không thắp hương vòng qua đêm và không ra khỏi nhà khi hương chưa tắt. Mấy ngày Tết thắp nhang nhiều hơn, càng nên giữ ba điều này."
      },
      {
        "type": "h2",
        "text": "8. Tỉa xong, chọn nhang cho những ngày Tết"
      },
      {
        "type": "p",
        "text": "Bát hương gọn rồi thì thắp vừa đủ, mở cửa cho thoáng. Nhà thích mùi trầm dịu có thể xem [Nhang Trầm Hương Cao Cấp](/san-pham/nhang-tram-cao-cap), hộp 50 cây giá 95.000đ. Muốn so với nhang quế, đọc bài [Nên thắp nhang trầm hay nhang quế?](/bai-viet/chon-nhang-ban-tho)"
      },
      {
        "type": "p",
        "text": "Để lau bàn thờ, [Nước Lau Bàn Thờ Cửu Vị Hương](/san-pham/nuoc-lau-ban-tho) chai 500ml giá 87.000đ, dùng nguyên chất hoặc pha một phần với ba phần nước ấm. Giá là giá trên web lúc viết bài, có thể thay đổi."
      },
      {
        "type": "p",
        "text": "Tham khảo về phong tục: VTC News, bài [ngày tỉa chân hương cuối năm](https://vtcnews.vn/tia-chan-huong-cuoi-nam-vao-ngay-nao-ar917321.html) và bài [xử lý chân hương đã rút](https://vtcnews.vn/chan-huong-sau-khi-rut-nen-xu-ly-ra-sao-ar924087.html)."
      }
    ],
    "notes": [
      "Người viết: Nguyễn Tuấn Kiệt, Ayoya Shop. Điện thoại/Zalo: 0933.458.485.",
      "Phần phong tục mang tính tham khảo; mỗi vùng, mỗi nhà có nếp riêng."
    ]
  },
  {
    "slug": "cach-phan-biet-nhang-sach-tu-nhien",
    "title": "Cách phân biệt nhang sạch tự nhiên và nhang tẩm hóa chất: 5 dấu hiệu cần biết",
    "seoTitle": "Nhang sạch hay nhang hóa chất? 5 dấu hiệu nên xem",
    "description": "Tìm hiểu cách phân biệt nhang sạch qua màu sắc, tăm tre, mùi hương và tàn nhang. Giải đáp nhang cuốn tàn có độc không và cách chọn nhang an toàn.",
    "published": "2026-11-30",
    "productIds": [
      "nhang-tram-cao-cap",
      "nhang-que",
      "nhang-bo-que"
    ],
    "lead": "Nhang thắp mỗi ngày trên bàn thờ làm từ gì? Nhìn thế nào để chọn được loại dùng nguyên liệu tự nhiên? Nhang cuốn tàn có độc không?",
    "hero": {
      "src": "/articles/cach-phan-biet-nhang-sach-tu-nhien/nhang-tram-va-nhang-que-an-moc-huong.webp",
      "alt": "Phân biệt nhang trầm hương và nhang quế tự nhiên qua màu sắc, tăm tre và nguyên liệu",
      "width": 1280,
      "height": 720
    },
    "blocks": [
      {
        "type": "p",
        "text": "Cần nói trước: nhìn màu, ngửi mùi hay xem tàn chỉ giúp đánh giá sơ bộ, không đủ để khẳng định một cây nhang có hóa chất hay không. Muốn biết chắc, phải có thông tin thành phần, nơi sản xuất và kết quả kiểm nghiệm."
      },
      {
        "type": "h2",
        "text": "1. Nhang sạch tự nhiên là gì?"
      },
      {
        "type": "p",
        "text": "Nhang tự nhiên thường làm từ bột trầm, bột quế, bột gỗ thơm hoặc lá cây. Muốn bột kết thành cây cần thêm chất kết dính, ví dụ bột vỏ cây bời lời, và tăm tre nếu là nhang cây. Khi chọn, bạn xem:"
      },
      {
        "type": "li",
        "text": "Nguyên liệu tạo hương là gì."
      },
      {
        "type": "li",
        "text": "Chất kết dính là gì."
      },
      {
        "type": "li",
        "text": "Có dùng phẩm màu, hương liệu tổng hợp không."
      },
      {
        "type": "li",
        "text": "Ai sản xuất, sản xuất ở đâu."
      },
      {
        "type": "li",
        "text": "Có kết quả kiểm nghiệm không."
      },
      {
        "type": "p",
        "text": "Chữ \"tự nhiên\" hay \"thảo mộc\" trên bao bì chưa phải là bằng chứng an toàn. Nhang làm từ nguyên liệu tự nhiên khi cháy vẫn sinh khói và bụi mịn."
      },
      {
        "type": "h2",
        "text": "2. Năm dấu hiệu quan sát khi chọn nhang"
      },
      {
        "type": "h3",
        "text": "Dấu hiệu 1: Màu thân nhang"
      },
      {
        "type": "li",
        "text": "Nhang trầm thường nâu trầm hoặc nâu vàng, nhang quế nâu đỏ. Màu có thể không đều hoàn toàn do nguyên liệu."
      },
      {
        "type": "li",
        "text": "Màu quá rực, đều bất thường, hoặc dính màu ra tay và bao bì: hãy hỏi người bán về chất tạo màu."
      },
      {
        "type": "li",
        "text": "Màu nâu tự nhiên vẫn chưa chứng minh được cây nhang không có phụ gia."
      },
      {
        "type": "h3",
        "text": "Dấu hiệu 2: Tăm tre và bề mặt cây nhang"
      },
      {
        "type": "li",
        "text": "Tăm để mộc thường vàng nhạt hoặc vàng nâu. Tăm có màu nổi bật thì hỏi xem có dùng phẩm màu không."
      },
      {
        "type": "li",
        "text": "Bột nhang bám đều trên thân tăm."
      },
      {
        "type": "li",
        "text": "Nhang không ẩm, mốc, không có mùi lạ."
      },
      {
        "type": "img",
        "src": "/articles/cach-phan-biet-nhang-sach-tu-nhien/quan-sat-mau-than-nhang-va-tam-tre.webp",
        "alt": "Quan sát màu thân nhang và tăm tre khi chọn nhang",
        "width": 1280,
        "height": 720
      },
      {
        "type": "h3",
        "text": "Dấu hiệu 3: Mùi khi chưa đốt"
      },
      {
        "type": "li",
        "text": "Trầm thơm mùi gỗ ấm, quế thơm cay ấm, nhang lá và thảo mộc thơm mùi lá, vỏ cây."
      },
      {
        "type": "li",
        "text": "Mùi quá nồng, gắt, giống nước hoa: nên thận trọng và hỏi rõ thành phần tạo hương."
      },
      {
        "type": "li",
        "text": "Mùi dịu cũng chưa chắc là không có hương liệu tổng hợp."
      },
      {
        "type": "h3",
        "text": "Dấu hiệu 4: Khói và mùi khi đốt"
      },
      {
        "type": "li",
        "text": "Khói quá dày, mùi gắt, làm cay mắt, khó chịu mũi họng: dừng thắp và mở cửa."
      },
      {
        "type": "li",
        "text": "Xem nhang cháy đều hay hay tắt giữa chừng."
      },
      {
        "type": "p",
        "text": "Lượng khói còn tùy nguyên liệu, độ ẩm, kích thước cây nhang và độ thoáng của phòng. Ít khói không có nghĩa là không phát bụi mịn."
      },
      {
        "type": "h3",
        "text": "Dấu hiệu 5: Tàn nhang"
      },
      {
        "type": "p",
        "text": "Có cây rụng tàn sớm, có cây giữ tàn dài rồi cong lại. Hình dạng tàn phụ thuộc thành phần bột, chất kết dính, độ mịn, độ nén và độ ẩm. Chỉ nhìn tàn thì không kết luận được nhang sạch hay nhang hóa chất."
      },
      {
        "type": "img",
        "src": "/articles/cach-phan-biet-nhang-sach-tu-nhien/nguyen-lieu-lam-nhang-vo-que-tram-huong.webp",
        "alt": "Nguyên liệu làm nhang: vỏ quế, trầm hương, bột bời lời và tăm tre",
        "width": 1280,
        "height": 720
      },
      {
        "type": "h2",
        "text": "3. Nhang cuốn tàn có độc không?"
      },
      {
        "type": "p",
        "text": "Cuốn tàn là hình dạng của phần tro. Độc hay không lại tùy cây nhang chứa gì và khi cháy sinh ra gì. Vì vậy nhang cuốn tàn chưa chắc có hóa chất độc, nhang rụng tàn cũng chưa chắc không có phụ gia."
      },
      {
        "type": "p",
        "text": "Đừng chọn nhang chỉ vì tàn cong đẹp. Nếu không muốn dùng loại có phụ gia tạo cuốn tàn, hãy hỏi thẳng người bán về công thức."
      },
      {
        "type": "h2",
        "text": "4. Khói nhang ảnh hưởng không khí trong nhà thế nào?"
      },
      {
        "type": "p",
        "text": "Mọi loại nhang khi cháy đều sinh khói, gồm các hạt bụi rất nhỏ và khí. Lượng phát ra nhiều hay ít tùy loại nhang và cách đốt."
      },
      {
        "type": "li",
        "text": "[Nghiên cứu tại các nhà ở Hà Nội](https://doi.org/10.1016/j.buildenv.2021.108228) (Building and Environment, 2021) ghi nhận việc đốt nhang làm tăng bụi mịn PM2.5 trong nhà."
      },
      {
        "type": "li",
        "text": "[Nghiên cứu đo khói của nhiều loại nhang](https://doi.org/10.1016/S0048-9697%2802%2900043-8) (Science of the Total Environment, 2002) cho thấy lượng bụi phát ra chênh nhau nhiều giữa các loại."
      },
      {
        "type": "li",
        "text": "[Cơ quan Bảo vệ Môi trường Hoa Kỳ](https://www.epa.gov/indoor-air-quality-iaq/sources-indoor-particulate-matter-pm) khuyên bảo đảm thông gió khi đốt nhang, nến trong nhà."
      },
      {
        "type": "p",
        "text": "Người bị hen suyễn hay bệnh hô hấp, trẻ nhỏ và người cao tuổi nên hạn chế hít khói nhang."
      },
      {
        "type": "h2",
        "text": "5. Chọn và thắp nhang cho bàn thờ, căn hộ chung cư"
      },
      {
        "type": "li",
        "text": "Chọn loại ghi rõ thành phần, nơi sản xuất và có mùi cả nhà thấy dễ chịu."
      },
      {
        "type": "li",
        "text": "Thắp vừa đủ, không thắp nhiều cây cùng lúc."
      },
      {
        "type": "li",
        "text": "Mở cửa hoặc bật quạt hút cho thoáng, không thắp trong phòng đóng kín."
      },
      {
        "type": "li",
        "text": "Đặt bát hương vững, xa rèm, giấy, vải; xa trẻ nhỏ và thú cưng."
      },
      {
        "type": "li",
        "text": "Không để nhang cháy khi không có người trông."
      },
      {
        "type": "li",
        "text": "Trong nhà có người ho, cay mắt hay khó thở thì tắt nhang và thông gió."
      },
      {
        "type": "img",
        "src": "/articles/cach-phan-biet-nhang-sach-tu-nhien/thap-nhang-vua-du-trong-phong-thoang.webp",
        "alt": "Thắp nhang vừa đủ và mở cửa cho phòng thông thoáng",
        "width": 1280,
        "height": 853
      },
      {
        "type": "p",
        "text": "Đang phân vân mùi nào, xem thêm bài [chọn nhang bàn thờ: nhang trầm hay nhang quế](/bai-viet/chon-nhang-ban-tho)."
      },
      {
        "type": "h2",
        "text": "6. Ba loại nhang của Ayoya ghi rõ thành phần"
      },
      {
        "type": "p",
        "text": "Cả ba thuộc thương hiệu An Mộc Hương, sản xuất tại Long An:"
      },
      {
        "type": "li",
        "text": "[Nhang Trầm Hương Cao Cấp](/san-pham/nhang-tram-cao-cap): bột trầm hương tự nhiên, keo bời lời, tăm tre. Hộp 50 cây, dài 30cm, giá 95.000đ."
      },
      {
        "type": "li",
        "text": "[Nhang Quế Cao Cấp](/san-pham/nhang-que): 90% vỏ quế, 10% keo bời lời và tăm tre. Hộp 180 cây, giá 109.000đ."
      },
      {
        "type": "li",
        "text": "[Nhang Vỏ & Lá Quế Dạng Bó](/san-pham/nhang-bo-que): 90% vỏ và lá quế, 10% keo bời lời và tăm tre. Bó 180 cây, giá 67.000đ."
      },
      {
        "type": "p",
        "text": "Nhang không dùng hóa chất giữ màu nên màu có thể nhạt dần theo thời gian. Đó là đặc điểm của sản phẩm, không phải lỗi. Giá có thể thay đổi."
      },
      {
        "type": "h2",
        "text": "7. Câu hỏi thường gặp"
      },
      {
        "type": "h3",
        "text": "Nhang sạch có hoàn toàn không có khói không?"
      },
      {
        "type": "p",
        "text": "Không. Đã đốt là có khói. Ít khói cũng không có nghĩa là không có bụi mịn."
      },
      {
        "type": "h3",
        "text": "Nhang từ nguyên liệu tự nhiên thắp trong phòng kín được không?"
      },
      {
        "type": "p",
        "text": "Không nên. Phòng đóng kín, thiếu thông gió làm khói đọng lại, dù là loại nhang nào."
      },
      {
        "type": "h3",
        "text": "Nhang nhạt màu dần có phải là nhang sạch không?"
      },
      {
        "type": "p",
        "text": "Màu nhạt dần có thể do không dùng chất giữ màu, nhưng riêng dấu hiệu này chưa đủ để biết toàn bộ thành phần."
      },
      {
        "type": "h3",
        "text": "Nhà có trẻ nhỏ nên làm gì?"
      },
      {
        "type": "p",
        "text": "Thắp ít, giữ phòng thoáng, không để trẻ ở gần khói. Trẻ ho hoặc cay mắt khi thắp nhang thì ngừng thắp ở chỗ đó."
      },
      {
        "type": "h2",
        "text": "Tóm lại"
      },
      {
        "type": "p",
        "text": "Đừng kết luận chỉ từ màu, mùi hay tàn nhang. Ưu tiên loại ghi rõ thành phần và nơi sản xuất, thắp vừa đủ và giữ phòng thông thoáng."
      }
    ],
    "notes": [
      "Người viết: Nguyễn Tuấn Kiệt, Ayoya Shop. Điện thoại/Zalo: 0933.458.485. Địa chỉ: 6A/3 Nguyễn Du, Phường Bình Hòa, TP.HCM.",
      "Nội dung mang tính tham khảo, không thay thế kết quả kiểm nghiệm sản phẩm hoặc tư vấn chuyên môn về không khí và sức khỏe."
    ]
  },
  {
    "slug": "cach-xong-hoi-giai-cam-tai-nha",
    "title": "Xông hơi thảo dược tại nhà: Cách làm an toàn và 5 sai lầm cần tránh",
    "seoTitle": "Cách xông hơi giải cảm tại nhà: 5 sai lầm cần tránh",
    "description": "Tìm hiểu cách xông hơi thảo dược tại nhà, thời gian phù hợp, cách tắm sau khi xông và 5 sai lầm cần tránh để bảo vệ sức khỏe.",
    "published": "2026-11-29",
    "productIds": [
      "la-xong-moc-an"
    ],
    "lead": "Trời đổi mùa hay người mỏi mệt, nhiều gia đình Việt lại nấu một nồi lá xông. Việc này quen thuộc, nhưng làm vội dễ bị bỏng, choáng hoặc nhiễm lạnh.",
    "hero": {
      "src": "/articles/cach-xong-hoi-giai-cam-tai-nha/thao-duoc-xong-tam-moc-an-va-la-thom.webp",
      "alt": "Thảo dược xông tắm Mộc An với các loại lá thơm dùng trong phương pháp xông và tắm thảo mộc",
      "width": 1280,
      "height": 720
    },
    "blocks": [
      {
        "type": "p",
        "text": "Xông có chữa được cảm không, xông thế nào, bao giờ mới tắm, ai không nên xông? Bài này trả lời từng câu. Phần cách làm ghi theo tờ hướng dẫn đi kèm gói lá xông và tắm thảo dược Mộc An."
      },
      {
        "type": "h2",
        "text": "1. Xông hơi thảo dược có chữa được cảm không?"
      },
      {
        "type": "p",
        "text": "Không nên xem xông hơi là cách chữa cảm. Hơi ấm và mùi thơm của lá có thể giúp bạn dễ chịu, thư giãn, nước lá dùng để tắm cho sạch thơm. Nhưng chưa có bằng chứng chắc chắn rằng xông giúp hết cảm hay nhanh khỏi hơn."
      },
      {
        "type": "li",
        "text": "[Tổng quan Cochrane](https://www.cochrane.org/evidence/CD001728_heated-humidified-air-common-cold) về hít khí ẩm, nóng khi bị cảm lạnh không thấy lợi ích hay tác hại rõ ràng."
      },
      {
        "type": "li",
        "text": "[Cơ quan y tế Anh (NHS) và Hiệp hội Bỏng Anh](https://www.royaldevon.nhs.uk/news/nhs-and-british-burn-association-issue-public-safety-warning-steam-inhalation-causes-burns/) khuyên không dùng cách hít hơi nước nóng để trị ho, cảm vì nguy cơ bỏng, nhất là ở trẻ em."
      },
      {
        "type": "p",
        "text": "Nếu sốt, ho nhiều, khó thở hoặc bệnh kéo dài, hãy đi khám thay vì xông ở nhà."
      },
      {
        "type": "h2",
        "text": "2. Khi nào không nên xông?"
      },
      {
        "type": "p",
        "text": "Không xông khi:"
      },
      {
        "type": "li",
        "text": "Đang sốt cao."
      },
      {
        "type": "li",
        "text": "Đang say rượu bia."
      },
      {
        "type": "li",
        "text": "Vừa ăn no."
      },
      {
        "type": "li",
        "text": "Đã xông đủ 3 lần trong tuần."
      },
      {
        "type": "p",
        "text": "Nên hỏi bác sĩ trước nếu bạn có bệnh tim, huyết áp, hen hay bệnh hô hấp, đang mang thai, mới sinh, mới ốm dậy, tuổi cao sức yếu, hoặc da đang có vết thương, viêm. Không xông cho trẻ em."
      },
      {
        "type": "h2",
        "text": "3. Cách xông hơi tại nhà theo từng bước"
      },
      {
        "type": "h3",
        "text": "Chuẩn bị"
      },
      {
        "type": "li",
        "text": "Một gói lá xông, nồi có nắp, 5 – 6 lít nước."
      },
      {
        "type": "li",
        "text": "Chăn, khăn khô, quần áo sạch."
      },
      {
        "type": "li",
        "text": "Một ly nước ấm nhỏ, uống trước khi xông."
      },
      {
        "type": "li",
        "text": "Chỗ kín gió, sàn khô. Không để trẻ nhỏ, thú nuôi quanh nồi; nên có người nhà ở gần."
      },
      {
        "type": "h3",
        "text": "Bước 1: Nấu nước lá"
      },
      {
        "type": "p",
        "text": "Cho gói xông vào nồi cùng 5 – 6 lít nước, đậy nắp và nấu sôi."
      },
      {
        "type": "img",
        "src": "/articles/cach-xong-hoi-giai-cam-tai-nha/noi-nuoc-la-xong-day-nap-tren-bep.webp",
        "alt": "Nồi nước lá xông đậy nắp trên bếp vững chắc",
        "width": 1280,
        "height": 720
      },
      {
        "type": "h3",
        "text": "Bước 2: Đặt nồi, trùm chăn, mở hé vung"
      },
      {
        "type": "li",
        "text": "Tắt bếp, bưng nồi cẩn thận đến chỗ xông, đặt trên mặt phẳng vững, trước mặt chỗ ngồi. Không đặt nồi trên đùi, trên giường hay ghế dễ đổ."
      },
      {
        "type": "li",
        "text": "Ngồi cho chắc, giữ khoảng cách để tay chân không chạm vào nồi."
      },
      {
        "type": "li",
        "text": "Trùm chăn kín, tránh gió lùa, rồi từ từ mở hé vung cho hơi nước thoát ra, nóng vừa mức chịu được."
      },
      {
        "type": "li",
        "text": "Nóng quá thì đậy vung lại hoặc mở chăn ra ngay."
      },
      {
        "type": "p",
        "text": "Hơi của nồi nước vừa sôi rất nóng. Đừng mở bung cả vung một lúc và đừng cúi sát mặt vào nồi."
      },
      {
        "type": "h3",
        "text": "Bước 3: Xông 10 – 15 phút"
      },
      {
        "type": "li",
        "text": "Hít thở sâu, đều."
      },
      {
        "type": "li",
        "text": "Xông khoảng 10 – 15 phút tùy cơ địa, không cần cố cho đủ giờ."
      },
      {
        "type": "li",
        "text": "Theo tờ hướng dẫn, nên cởi đồ khi xông để hiệu quả hơn."
      },
      {
        "type": "li",
        "text": "Thấy choáng, mệt lả, tim đập nhanh, buồn nôn hoặc khó thở: dừng ngay, mở chăn, ra chỗ thoáng và gọi người nhà. Không đỡ thì đi khám."
      },
      {
        "type": "h3",
        "text": "Bước 4: Lau khô, uống trà gừng"
      },
      {
        "type": "li",
        "text": "Mở chăn, lau khô người, mặc lại quần áo."
      },
      {
        "type": "li",
        "text": "Uống một ly trà gừng ít đường. Mỗi gói Mộc An có tặng kèm trà gừng."
      },
      {
        "type": "li",
        "text": "Nghỉ ngơi ở nơi không có gió lùa."
      },
      {
        "type": "img",
        "src": "/articles/cach-xong-hoi-giai-cam-tai-nha/nghi-ngoi-uong-tra-gung-sau-khi-xong.webp",
        "alt": "Nghỉ ngơi và uống trà gừng ấm sau khi xông",
        "width": 1280,
        "height": 720
      },
      {
        "type": "h2",
        "text": "4. Xông hơi xong có nên tắm không?"
      },
      {
        "type": "p",
        "text": "Không tắm ngay sau khi vừa xông xong. Cách làm theo tờ hướng dẫn:"
      },
      {
        "type": "li",
        "text": "Đợi 2 tiếng sau khi xông."
      },
      {
        "type": "li",
        "text": "Pha loãng nước xông cho vừa ấm, thử bằng tay trước."
      },
      {
        "type": "li",
        "text": "Tắm nhanh ở nơi kín gió."
      },
      {
        "type": "li",
        "text": "Không cần tắm lại bằng nước khác."
      },
      {
        "type": "img",
        "src": "/articles/cach-xong-hoi-giai-cam-tai-nha/thau-nuoc-thao-moc-tam-sau-khi-xong.webp",
        "alt": "Thau nước thảo mộc pha ấm và khăn sạch để tắm sau khi xông",
        "width": 1280,
        "height": 1024
      },
      {
        "type": "p",
        "text": "Nếu da ngứa, đỏ hoặc rát khi tắm nước lá thì rửa lại bằng nước sạch và ngưng dùng."
      },
      {
        "type": "h2",
        "text": "5. Năm sai lầm cần tránh khi xông hơi"
      },
      {
        "type": "h3",
        "text": "Sai lầm 1: Xông càng lâu càng tốt"
      },
      {
        "type": "p",
        "text": "Ngồi lâu trong chăn làm ra nhiều mồ hôi, dễ choáng và mệt. Giữ trong khoảng 10 – 15 phút, thấy khó chịu thì dừng sớm."
      },
      {
        "type": "h3",
        "text": "Sai lầm 2: Xông xong tắm ngay, ra gió hoặc vào phòng máy lạnh"
      },
      {
        "type": "p",
        "text": "Người đang nóng, đang ra mồ hôi, gặp nước hay gió lạnh dễ bị lạnh người. Lau khô, mặc đồ, nghỉ ngơi rồi 2 tiếng sau mới tắm."
      },
      {
        "type": "h3",
        "text": "Sai lầm 3: Ngày nào cũng xông"
      },
      {
        "type": "p",
        "text": "Không xông liên tục mỗi ngày. Một tuần tối đa 3 lần."
      },
      {
        "type": "h3",
        "text": "Sai lầm 4: Xông khi sốt cao, đang say hoặc vừa ăn no"
      },
      {
        "type": "p",
        "text": "Sốt cao mà xông sẽ khiến người nóng thêm. Đang say thì khó giữ thăng bằng, dễ đụng đổ nồi. Vừa ăn no dễ tức bụng, buồn nôn."
      },
      {
        "type": "h3",
        "text": "Sai lầm 5: Sau sinh xông quá sớm"
      },
      {
        "type": "p",
        "text": "Theo tờ hướng dẫn, sinh thường sau 5 – 7 ngày, sinh mổ sau 10 ngày mới bắt đầu xông, khi xông lấy khăn che vết mổ. Đây là mốc sớm nhất, không phải ai cũng phù hợp: hãy hỏi bác sĩ trước, và chưa xông khi vết mổ chưa khô, người còn yếu hay chóng mặt."
      },
      {
        "type": "h2",
        "text": "6. Lá xông và tắm thảo dược Mộc An"
      },
      {
        "type": "p",
        "text": "Gói Mộc An gồm thảo mộc khô, trong đó có sả, hương nhu, bạc hà, tía tô, kinh giới, gừng, quế chi, ngải cứu, khuynh diệp, trần bì, vỏ bưởi, lá tre, lá ổi, cúc tần, ngũ trảo, bạch chỉ, huyết đằng, hoa cúc và hoa nhài."
      },
      {
        "type": "li",
        "text": "Một gói dùng cho một lần xông và tắm; muốn dùng nhẹ có thể chia 2 – 3 lần."
      },
      {
        "type": "li",
        "text": "Hạn sử dụng 18 tháng. Mở túi rồi dùng trong 3 tháng, để nơi khô ráo, thoáng mát."
      },
      {
        "type": "li",
        "text": "Giá: gói dùng thử 43.000đ, combo 3 gói 125.000đ, 4 gói 160.000đ."
      },
      {
        "type": "li",
        "text": "Mỗi gói tặng kèm trà gừng; mua từ 4 gói được tặng thêm 1 thẻ rùa phong thủy cho đơn hàng."
      },
      {
        "type": "p",
        "text": "[Xem và đặt Thảo Dược Xông và Tắm Cơ Thể Mộc An](/san-pham/la-xong-moc-an). Giá có thể thay đổi."
      },
      {
        "type": "h2",
        "text": "7. Xông cơ thể khác xông nhà thế nào?"
      },
      {
        "type": "p",
        "text": "Lá xông Mộc An dùng để nấu nước xông người và tắm. Xông nhà là đốt thảo dược trên than để tạo khói thơm trong nhà, dùng loại khác: [Thảo Dược Xông Nhà Như Ý - Cát Tường](/san-pham/thao-moc-xong-nha). Không dùng lẫn hai loại. Xem thêm bài [một gói xông nhà dùng mấy lần](/bai-viet/mot-goi-xong-nha-dung-may-lan)."
      },
      {
        "type": "h2",
        "text": "Tóm lại"
      },
      {
        "type": "p",
        "text": "Xông hơi thảo dược là cách thư giãn quen thuộc, không thay cho thuốc hay việc đi khám. Nhớ bốn điều: cẩn thận với nồi nước sôi, xông 10 – 15 phút, đợi 2 tiếng mới tắm, và tối đa 3 lần mỗi tuần."
      }
    ],
    "notes": [
      "Người viết: Nguyễn Tuấn Kiệt, Ayoya Shop. Điện thoại/Zalo: 0933.458.485. Địa chỉ: 6A/3 Nguyễn Du, Phường Bình Hòa, TP.HCM.",
      "Nội dung mang tính tham khảo, không thay thế tư vấn, chẩn đoán hoặc điều trị y tế."
    ]
  },
  {
    "slug": "cach-su-dung-dau-goi-thao-duoc-moc-an",
    "title": "Cách sử dụng dầu gội thảo dược Mộc An dạng túi lọc đúng cách",
    "seoTitle": "Cách sử dụng dầu gội thảo dược Mộc An dạng túi lọc",
    "description": "Hướng dẫn cách sử dụng dầu gội thảo dược Mộc An: định lượng nước, cách đun hoặc hãm túi lọc, cách gội và lưu ý khi sử dụng.",
    "published": "2026-11-28",
    "productIds": [
      "dau-goi-moc-an"
    ],
    "lead": "Muốn gội đầu bằng bồ kết và thảo mộc nhưng ngại mua từng loại, phơi, sơ chế rồi đun? Dầu gội thảo dược Mộc An đóng sẵn 11 loại thảo mộc vào từng túi lọc, nên việc chuẩn bị nước gội gọn hơn nhiều.",
    "hero": {
      "src": "/articles/cach-su-dung-dau-goi-thao-duoc-moc-an/dau-goi-thao-duoc-moc-an-dang-tui-loc.webp",
      "alt": "Dầu gội thảo dược Mộc An dạng túi lọc với 11 thành phần thảo mộc",
      "width": 1280,
      "height": 720
    },
    "blocks": [
      {
        "type": "p",
        "text": "Cần đun hay chỉ hãm? Một túi dùng bao nhiêu nước? Có phải gội lại bằng dầu gội hay dùng dầu xả không? Bài này hướng dẫn từng bước."
      },
      {
        "type": "h2",
        "text": "1. Dầu gội thảo dược Mộc An có những thành phần nào?"
      },
      {
        "type": "p",
        "text": "Sản phẩm dạng túi lọc, gồm 11 loại thảo mộc:"
      },
      {
        "type": "li",
        "text": "Bồ kết tách hạt, nướng: nguyên liệu gội đầu quen thuộc của người Việt."
      },
      {
        "type": "li",
        "text": "Bồ hòn: loại quả có saponin tự nhiên, hay dùng trong công thức làm sạch từ thực vật."
      },
      {
        "type": "li",
        "text": "Lá neem (sầu đâu Ấn Độ), hà thủ ô, núc nác."
      },
      {
        "type": "li",
        "text": "Hương nhu, me rừng (amla), cỏ mần trầu."
      },
      {
        "type": "li",
        "text": "Sả, vỏ bưởi và quế, cho mùi thơm ấm."
      },
      {
        "type": "p",
        "text": "Sản phẩm làm thủ công, không chất bảo quản, không sulfate, không silicon. Xuất xứ Bình Dương, hạn sử dụng 12 tháng kể từ ngày sản xuất."
      },
      {
        "type": "h2",
        "text": "2. Cách dùng với 3 bước"
      },
      {
        "type": "p",
        "text": "Mỗi túi lọc 13g."
      },
      {
        "type": "h3",
        "text": "Bước 1: Đun hoặc hãm túi lọc"
      },
      {
        "type": "li",
        "text": "Đun: cho 1 túi vào khoảng 500ml nước, đun sôi 5 phút, tắt bếp chờ nguội bớt."
      },
      {
        "type": "li",
        "text": "Hãm: đặt 1 túi vào ca chịu nhiệt, đổ khoảng 500ml nước sôi, hãm khoảng 10 phút."
      },
      {
        "type": "li",
        "text": "Nhãn trên túi còn hướng dẫn thêm một quả chanh thái lát khi đun hoặc hãm. Bước này tùy bạn; da đầu nhạy cảm hay đang trầy xước thì không nên thêm."
      },
      {
        "type": "img",
        "src": "/articles/cach-su-dung-dau-goi-thao-duoc-moc-an/ham-tui-loc-dau-goi-voi-nuoc-soi.webp",
        "alt": "Hãm túi lọc thảo dược Mộc An với nước sôi trong ca chịu nhiệt",
        "width": 1280,
        "height": 720
      },
      {
        "type": "h3",
        "text": "Bước 2: Pha nước gội và bóp nhẹ túi lọc"
      },
      {
        "type": "li",
        "text": "Đổ nước thảo mộc ra thau, thêm nước sạch cho còn khoảng 40 – 45°C."
      },
      {
        "type": "li",
        "text": "Bóp nhẹ túi lọc vài lần cho phần nước trong túi hòa ra."
      },
      {
        "type": "li",
        "text": "Thử bằng tay trước khi gội: nước ấm dễ chịu, không nóng rát. Nước quá nóng dễ làm tóc và da đầu khô."
      },
      {
        "type": "img",
        "src": "/articles/cach-su-dung-dau-goi-thao-duoc-moc-an/bop-tui-loc-trong-thau-nuoc-thao-moc.webp",
        "alt": "Bóp nhẹ túi lọc trong thau nước thảo mộc",
        "width": 1280,
        "height": 720
      },
      {
        "type": "h3",
        "text": "Bước 3: Gội và massage da đầu"
      },
      {
        "type": "li",
        "text": "Làm ướt tóc, xối từ từ nước thảo mộc lên tóc và da đầu."
      },
      {
        "type": "li",
        "text": "Massage nhẹ bằng đầu ngón tay, không cào bằng móng."
      },
      {
        "type": "li",
        "text": "Tóc nhiều dầu, dày hoặc dài thì gội lần hai."
      },
      {
        "type": "li",
        "text": "Xả lại thật kỹ bằng nước mát, chừng 1 – 2 phút."
      },
      {
        "type": "img",
        "src": "/articles/cach-su-dung-dau-goi-thao-duoc-moc-an/massage-da-dau-khi-goi-nuoc-thao-moc.webp",
        "alt": "Massage da đầu nhẹ nhàng khi gội bằng nước thảo mộc",
        "width": 1280,
        "height": 1024
      },
      {
        "type": "p",
        "text": "Tránh để nước gội vào mắt vì bồ kết có thể gây cay."
      },
      {
        "type": "h2",
        "text": "3. Có cần dùng thêm dầu gội khác hoặc dầu xả?"
      },
      {
        "type": "p",
        "text": "Dầu gội Mộc An ít bọt vì không dùng chất tạo bọt công nghiệp. Ít bọt không có nghĩa là chưa sạch."
      },
      {
        "type": "li",
        "text": "Tóc và da đầu đã sạch sau lần gội đầu: không cần gội thêm loại khác."
      },
      {
        "type": "li",
        "text": "Tóc nhiều dầu hoặc nhiều cặn bám: gội lại lần hai bằng nước thảo mộc."
      },
      {
        "type": "li",
        "text": "Tóc dài, khô, dễ rối: có thể dùng thêm dầu xả thiên nhiên."
      },
      {
        "type": "h2",
        "text": "4. Khi mới chuyển sang dầu gội thảo dược"
      },
      {
        "type": "p",
        "text": "Người mới chuyển từ dầu gội công nghiệp có thể thấy tóc hơi rít, hơi cứng hoặc gàu hiện nhiều hơn trong 2 – 3 tuần đầu. Bạn gội đều 2 – 3 lần mỗi tuần, thường sẽ đỡ dần. Không phải ai cũng gặp, và không phải khó chịu nào cũng là do tóc đang làm quen."
      },
      {
        "type": "li",
        "text": "Dùng đúng định lượng, xả kỹ để không sót cặn trên tóc."
      },
      {
        "type": "li",
        "text": "Ngứa nhiều, đỏ, rát hoặc nổi mẩn: ngưng dùng, rửa sạch; không đỡ thì đi khám da liễu."
      },
      {
        "type": "li",
        "text": "Dùng đúng cách nhiều lần mà tóc vẫn bết dính: có thể thảo mộc chưa hợp với bạn, nên ngưng và nhắn Zalo cho shop."
      },
      {
        "type": "h2",
        "text": "5. Dầu gội này có giảm rụng tóc, sạch gàu không?"
      },
      {
        "type": "p",
        "text": "Sản phẩm giúp làm sạch da đầu, loại bỏ dầu thừa và cặn bám. Đây không phải thuốc trị rụng tóc và shop không cam kết giảm rụng."
      },
      {
        "type": "p",
        "text": "Rụng tóc có thể do di truyền, nội tiết, thiếu chất, căng thẳng hoặc bệnh da đầu. Gàu và ngứa cũng có thể do viêm da tiết bã hay viêm da tiếp xúc, đổi dầu gội chưa chắc đã hết. Rụng nhiều kéo dài, có chỗ thưa bất thường hoặc da đầu viêm ngứa dai dẳng thì nên khám chuyên khoa da liễu."
      },
      {
        "type": "h2",
        "text": "6. Bảo quản túi lọc thế nào?"
      },
      {
        "type": "li",
        "text": "Để nơi khô ráo, thoáng mát; lấy xong đóng kín bao."
      },
      {
        "type": "li",
        "text": "Tránh chỗ ẩm ướt, gần nước hoặc nóng."
      },
      {
        "type": "li",
        "text": "Túi có dấu ẩm mốc, đổi mùi, đổi màu thì bỏ."
      },
      {
        "type": "li",
        "text": "Xem hạn sử dụng trên bao trước khi dùng."
      },
      {
        "type": "h2",
        "text": "7. Mua ở đâu?"
      },
      {
        "type": "li",
        "text": "Quy cách: bịch 30 túi lọc, mỗi túi 13g."
      },
      {
        "type": "li",
        "text": "Giá: 99.000đ một bịch."
      },
      {
        "type": "p",
        "text": "[Xem và đặt Dầu Gội Thảo Dược Mộc An](/san-pham/dau-goi-moc-an). Giá có thể thay đổi. Bạn được đồng kiểm khi nhận hàng; điều kiện đổi trả xem tại [chính sách đổi trả](/chinh-sach/chinh-sach-doi-tra)."
      },
      {
        "type": "p",
        "text": "Muốn chăm sóc cơ thể bằng thảo mộc, xem thêm [Thảo Dược Xông và Tắm Cơ Thể Mộc An](/san-pham/la-xong-moc-an)."
      }
    ],
    "notes": [
      "Người viết: Nguyễn Tuấn Kiệt, Ayoya Shop. Điện thoại/Zalo: 0933.458.485. Địa chỉ: 6A/3 Nguyễn Du, Phường Bình Hòa, TP.HCM.",
      "Nội dung mang tính tham khảo, không thay thế tư vấn, chẩn đoán hoặc điều trị y tế."
    ]
  },
  {
    "slug": "dau-xoa-bop-vo-thuat-binh-dinh-cho-nguoi-tap-the-thao",
    "title": "Dầu xoa bóp võ thuật cổ truyền Bình Định: cách dùng cho người tập võ và chơi thể thao",
    "seoTitle": "Dầu xoa bóp võ thuật Bình Định cho người tập thể thao",
    "description": "Tìm hiểu dầu xoa bóp võ thuật cổ truyền Bình Định: thành phần, cách dùng, giá bán và lưu ý an toàn cho người tập võ, chơi thể thao.",
    "published": "2026-11-28",
    "productIds": [
      "dau-vo"
    ],
    "lead": "Tập võ, chạy bộ, đá bóng, cầu lông hay tập tạ đều làm nhiều nhóm cơ hoạt động liên tục. Sau buổi tập, vai, lưng, bắp chân hay đùi căng mỏi là chuyện thường gặp.",
    "hero": {
      "src": "/articles/dau-xoa-bop-vo-thuat-binh-dinh-cho-nguoi-tap-the-thao/dau-xoa-bop-vo-thuat-cho-nguoi-tap-the-thao.webp",
      "alt": "Chai dầu xoa bóp võ thuật cổ truyền Bình Định đặt cạnh găng tay tập võ",
      "width": 1280,
      "height": 720
    },
    "blocks": [
      {
        "type": "p",
        "text": "Ngoài nghỉ ngơi và giãn cơ, nhiều người có thói quen xoa bóp vùng cơ mỏi. Bài này nói rõ dùng dầu thế nào, và lúc nào tuyệt đối không nên xoa."
      },
      {
        "type": "h2",
        "text": "1. Xoa bóp sau tập giúp gì, và không thay được gì?"
      },
      {
        "type": "p",
        "text": "Thoa dầu rồi xoa nhẹ cho cảm giác ấm, hơi the mát và dễ chịu ở vùng da được chăm sóc, mỗi người cảm nhận một khác. Chỗ hay được chú ý:"
      },
      {
        "type": "li",
        "text": "Vai và lưng, khi tập võ, nâng tạ, chơi môn dùng tay."
      },
      {
        "type": "li",
        "text": "Bắp chân và đùi, khi chạy, nhảy, đá bóng."
      },
      {
        "type": "li",
        "text": "Cánh tay, cẳng tay, khi đấm, đỡ, đánh cầu."
      },
      {
        "type": "p",
        "text": "Dầu không thay cho khởi động, giãn cơ, nghỉ ngơi, và không phải cách chữa bong gân, rách cơ hay gãy xương."
      },
      {
        "type": "h2",
        "text": "2. Chai dầu có gì đáng chú ý?"
      },
      {
        "type": "p",
        "text": "Bài thuốc xoa bóp này được dùng ở võ đường Hồng Khanh của gia đình chúng tôi tại Bình Định từ năm 1983, sau những buổi luyện tập cường độ cao. Xem [Chuyện nhà võ](/ve-chung-toi). Còn phân vân giữa hai tên gọi thì đọc [dầu xoa bóp hay rượu xoa bóp](/bai-viet/dau-xoa-bop-hay-ruou-xoa-bop)."
      },
      {
        "type": "li",
        "text": "Thành phần: lưu hội (lô hội), đại hoàng, bạch chỉ, nhị trà, huyết kiệt, hồng hoa, tam nại (địa liền), lá bạc hà, đại hồi, gừng khô, tá dược rượu vừa đủ (công thức ghi cho chai 500ml)."
      },
      {
        "type": "li",
        "text": "Sản xuất tại Hoài Nhơn, Bình Định."
      },
      {
        "type": "li",
        "text": "Chai 100ml gọn để mang theo; chai 500ml cho người dùng thường xuyên."
      },
      {
        "type": "li",
        "text": "Hạn sử dụng 36 tháng; bảo quản nơi khô ráo, dưới 30°C, xa tầm tay trẻ em."
      },
      {
        "type": "h2",
        "text": "3. Cách xoa bóp sau khi tập"
      },
      {
        "type": "p",
        "text": "Chỉ xoa trên vùng da lành, cơ căng mỏi bình thường. Chỗ sưng, nóng, đỏ, bầm hay đau nhiều sau va chạm thì không xoa."
      },
      {
        "type": "img",
        "src": "/articles/dau-xoa-bop-vo-thuat-binh-dinh-cho-nguoi-tap-the-thao/xoa-bop-bap-chan-sau-buoi-tap.webp",
        "alt": "Xoa bóp nhẹ bắp chân sau buổi tập",
        "width": 1280,
        "height": 720
      },
      {
        "type": "li",
        "text": "Lau sạch, để da khô."
      },
      {
        "type": "li",
        "text": "Lắc đều chai."
      },
      {
        "type": "li",
        "text": "Đổ một ít ra tay rồi thoa lên vùng cần chăm sóc."
      },
      {
        "type": "li",
        "text": "Xoa vòng tròn nhẹ tay 5 – 10 phút, ngày 2 – 3 lần; không day ấn mạnh, thấy đau thêm thì dừng."
      },
      {
        "type": "li",
        "text": "Rửa tay bằng xà phòng."
      },
      {
        "type": "p",
        "text": "Da ngứa, rát, nổi mẩn thì ngưng dùng và rửa sạch."
      },
      {
        "type": "h2",
        "text": "4. Bị bầm, sưng đau sau va chạm: có xoa dầu không?"
      },
      {
        "type": "p",
        "text": "Không. Vừa bị đá trúng, ngã hay va mạnh thì cơ, khớp có thể đang tổn thương. Trong một hai ngày đầu:"
      },
      {
        "type": "img",
        "src": "/articles/dau-xoa-bop-vo-thuat-binh-dinh-cho-nguoi-tap-the-thao/tui-chuom-lanh-so-cuu-sau-va-cham.webp",
        "alt": "Túi chườm lạnh bọc khăn để sơ cứu sau va chạm",
        "width": 1280,
        "height": 720
      },
      {
        "type": "li",
        "text": "Dừng tập, đừng cố chịu đau tập tiếp."
      },
      {
        "type": "li",
        "text": "Che chở chỗ đau, hạn chế cử động gây đau."
      },
      {
        "type": "li",
        "text": "Chườm lạnh bằng túi đá bọc khăn, mỗi lần khoảng 15 – 20 phút; không áp đá thẳng lên da."
      },
      {
        "type": "li",
        "text": "Băng ép nhẹ và kê cao chỗ đau."
      },
      {
        "type": "li",
        "text": "Không xoa bóp, day ấn và không bôi dầu làm ấm lên chỗ đang sưng bầm."
      },
      {
        "type": "p",
        "text": "Đau dữ dội, sưng to, bầm lan rộng, tay chân biến dạng, tê bì hoặc không đứng, không cầm nắm được thì đi cơ sở y tế ngay. Đọc thêm: [chấn thương dập cơ](https://orthoinfo.aaos.org/en/diseases--conditions/muscle-contusion-bruise/) của Viện Phẫu thuật Chỉnh hình Hoa Kỳ và [chấn thương thể thao](https://www.niams.nih.gov/health-topics/sports-injuries/diagnosis-treatment-and-steps-to-take) của Viện Khớp và Cơ Xương Hoa Kỳ (tiếng Anh)."
      },
      {
        "type": "h2",
        "text": "5. Ai không nên dùng?"
      },
      {
        "type": "li",
        "text": "Phụ nữ mang thai."
      },
      {
        "type": "li",
        "text": "Trẻ dưới 30 tháng tuổi."
      },
      {
        "type": "li",
        "text": "Người có tiền sử động kinh hoặc co giật."
      },
      {
        "type": "p",
        "text": "Chỉ dùng ngoài da, không uống; không thoa lên vết thương hở, da trầy, mắt, miệng, niêm mạc. Da nhạy cảm nên thử một ít ở mặt trong cánh tay trước."
      },
      {
        "type": "h2",
        "text": "6. Mua dầu xoa bóp ở đâu?"
      },
      {
        "type": "li",
        "text": "Chai 100ml: 79.000đ."
      },
      {
        "type": "li",
        "text": "2 chai 100ml: 153.000đ."
      },
      {
        "type": "li",
        "text": "Chai 500ml: 370.000đ."
      },
      {
        "type": "p",
        "text": "[Xem và đặt Dầu Xoa Bóp Võ Thuật Cổ Truyền Bình Định](/san-pham/dau-vo). Giá có thể thay đổi. Bạn được đồng kiểm khi nhận hàng; điều kiện đổi trả xem tại [chính sách đổi trả](/chinh-sach/chinh-sach-doi-tra)."
      },
      {
        "type": "p",
        "text": "Muốn biếu cha mẹ, xem bài [Dầu xoa bóp: món quà nhỏ dành tặng cha mẹ](/bai-viet/dau-xoa-bop-binh-dinh-tang-cha-me)."
      }
    ],
    "notes": [
      "Người viết: Nguyễn Tuấn Kiệt, Ayoya Shop. Điện thoại/Zalo: 0933.458.485. Địa chỉ: 6A/3 Nguyễn Du, Phường Bình Hòa, TP.HCM.",
      "Nội dung không thay thế tư vấn, chẩn đoán hoặc điều trị y tế."
    ]
  },
  {
    "slug": "vi-sao-can-xong-nha",
    "title": "Vì sao cần xông nhà? Ý nghĩa phong thủy và những điều nên biết",
    "seoTitle": "Vì sao cần xông nhà? Ý nghĩa và những điều cần biết",
    "description": "Vì sao nhiều gia đình có thói quen xông nhà? Tìm hiểu ý nghĩa phong thủy, thời điểm phù hợp và lưu ý an toàn khi sử dụng trầm hương.",
    "published": "2026-11-28",
    "productIds": [
      "tram-huong-xong-nha"
    ],
    "lead": "Chuyển về nhà mới, sửa lại nhà hay bước sang năm mới, nhiều gia đình nghĩ đến chuyện xông nhà. Người xem đó là nghi thức cầu bình an, người chỉ muốn nhà ấm cúng và đánh dấu một khởi đầu.",
    "hero": {
      "src": "/articles/vi-sao-can-xong-nha/goi-tram-huong-xong-nha-nhu-y-cat-tuong.webp",
      "alt": "Gói Trầm Hương Xông Nhà Như Ý – Cát Tường của Ayoya Shop",
      "width": 1280,
      "height": 720
    },
    "blocks": [
      {
        "type": "p",
        "text": "Vậy vì sao nhiều nhà xông, nên xông lúc nào, và dùng trầm hương cần để ý gì? Bài này trả lời từng ý và giới thiệu gói Trầm Hương Xông Nhà Như Ý – Cát Tường."
      },
      {
        "type": "h2",
        "text": "1. Vì sao nhiều gia đình có thói quen xông nhà?"
      },
      {
        "type": "p",
        "text": "Xông nhà là tập tục dân gian, không bắt buộc với nhà nào. Người ta thường làm vì ba lẽ."
      },
      {
        "type": "h3",
        "text": "Theo quan niệm phong thủy"
      },
      {
        "type": "p",
        "text": "Nhà lâu ngày đóng kín, thiếu sáng, ít gió được coi là tích khí tù đọng, uế khí. Theo quan niệm này, hương trầm và thảo mộc giúp làm mới không gian, xua điều không may và đón vận tốt."
      },
      {
        "type": "h3",
        "text": "Trong sinh hoạt"
      },
      {
        "type": "p",
        "text": "Xông nhà thường đi cùng việc tổng vệ sinh, mở cửa đón nắng gió, và hương trầm quen thuộc làm không khí trang nghiêm, ấm cúng. Còn nhà có mùi ẩm mốc, mùi sơn hay thức ăn tồn đọng thì cần tìm đúng nguồn mùi mà xử lý và thông gió, khói trầm không thay được việc đó."
      },
      {
        "type": "h3",
        "text": "Về tinh thần"
      },
      {
        "type": "img",
        "src": "/articles/vi-sao-can-xong-nha/don-dep-mo-cua-truoc-khi-xong-nha.webp",
        "alt": "Dọn dẹp và mở cửa đón nắng trước khi xông nhà",
        "width": 1280,
        "height": 720
      },
      {
        "type": "p",
        "text": "Sau một giai đoạn khó khăn, dọn nhà, xếp lại đồ đạc, mở cửa rồi làm một nghi thức hợp niềm tin của gia đình có thể là cái mốc để bắt đầu lại. Giá trị nằm ở lòng thành và sự chăm chút nơi ở, không ở chỗ đốt thật nhiều."
      },
      {
        "type": "h2",
        "text": "2. Khi nào nên xông nhà?"
      },
      {
        "type": "li",
        "text": "Chuyển về nhà mới."
      },
      {
        "type": "li",
        "text": "Khai trương cửa hàng, văn phòng."
      },
      {
        "type": "li",
        "text": "Cuối năm, sau khi tổng vệ sinh."
      },
      {
        "type": "li",
        "text": "Đầu năm mới."
      },
      {
        "type": "li",
        "text": "Sau khi sửa chữa nhà cửa và đã dọn sạch bụi."
      },
      {
        "type": "p",
        "text": "Đây là những dịp nhiều người chọn theo tập tục, không phải quy định. Muốn biết một năm nên xông ra sao cuối năm, xem [Cách xông nhà cuối năm](/bai-viet/cach-xong-nha-cuoi-nam)."
      },
      {
        "type": "h2",
        "text": "3. Gói Trầm Hương Xông Nhà Như Ý – Cát Tường có gì?"
      },
      {
        "type": "img",
        "src": "/articles/vi-sao-can-xong-nha/tram-huong-go-thom-va-thao-moc-xong-nha.webp",
        "alt": "Trầm, gỗ thơm và thảo mộc dùng xông nhà",
        "width": 1280,
        "height": 720
      },
      {
        "type": "p",
        "text": "Mỗi gói có sẵn đồ để xông, khỏi phải mua rời:"
      },
      {
        "type": "li",
        "text": "1 Linh Phù và 1 rùa phong thủy."
      },
      {
        "type": "li",
        "text": "Nụ trầm hương."
      },
      {
        "type": "li",
        "text": "1 cây than 10 viên."
      },
      {
        "type": "li",
        "text": "Khay xông."
      },
      {
        "type": "p",
        "text": "Nguyên liệu gồm ba nhóm: bột thơm (trầm hương, bách xanh, đại hồi, sả, vỏ bưởi, quế...), thảo dược có gai theo dân gian (bạch tật lê, thương nhĩ tử, câu đằng, muối sống) và gỗ thơm (đàn hương, trầm gió, ngọc am...). Hạn sử dụng 12 tháng, giá 125.000đ một gói."
      },
      {
        "type": "p",
        "text": "[Xem Trầm Hương Xông Nhà Như Ý – Cát Tường](/san-pham/tram-huong-xong-nha)"
      },
      {
        "type": "h2",
        "text": "4. Cách xông theo hướng dẫn trên gói"
      },
      {
        "type": "li",
        "text": "Đặt khay chịu nhiệt ở chỗ vững, đốt than cho hồng đều."
      },
      {
        "type": "li",
        "text": "Cho gỗ và thảo dược có gai vào trước, rồi rắc từng ít bột thơm, rắc thêm muối sống. Lớp trước cháy hết mới thêm lớp sau để khỏi ngạt khói."
      },
      {
        "type": "li",
        "text": "Mở cửa cho thoáng, cầm khay đi khắp nhà, chú ý gầm giường, phòng ngủ, nhà vệ sinh, bếp."
      },
      {
        "type": "li",
        "text": "Liệu trình đủ là 4 gói, mỗi lần cách nhau 3 – 4 ngày."
      },
      {
        "type": "p",
        "text": "Than tắt giữa chừng thì xem [cách đốt than và nụ trầm](/bai-viet/dot-than-va-nu-tram-khong-bi-tat)."
      },
      {
        "type": "h2",
        "text": "5. An toàn khi xông nhà"
      },
      {
        "type": "li",
        "text": "Than cháy sinh khí CO không màu, không mùi. Mở hết cửa khi xông, không đốt trong phòng đóng kín, không đốt rồi đi ngủ hay ra khỏi nhà."
      },
      {
        "type": "li",
        "text": "Ai thấy nhức đầu, chóng mặt, buồn nôn, khó thở thì ra ngay chỗ thoáng; không đỡ thì đi khám."
      },
      {
        "type": "li",
        "text": "Người hen suyễn, dị ứng, bệnh hô hấp, phụ nữ mang thai và trẻ nhỏ nên tránh khói ([khuyến cáo về hương liệu của Hội Phổi Hoa Kỳ](https://www.lung.org/clean-air/indoor-air/indoor-air-pollutants/fragrances), tiếng Anh)."
      },
      {
        "type": "li",
        "text": "Để khay xa rèm, giấy, vải, đồ gỗ; không rời mắt khi còn lửa, đợi than nguội hẳn mới đổ."
      },
      {
        "type": "li",
        "text": "Ở căn hộ, chung cư, khói dễ làm hệ thống báo cháy kêu: nên dùng [thảo dược xông nhà](/san-pham/thao-moc-xong-nha) và xông bằng cách đun nước."
      },
      {
        "type": "h2",
        "text": "6. Có phải xông nhà mới được bình an, may mắn?"
      },
      {
        "type": "p",
        "text": "Không. Xông nhà là tập tục mang ý nghĩa văn hóa và tinh thần, ai thấy hợp thì làm. Một ngôi nhà đáng sống trước hết cần sạch, thoáng, an toàn và là nơi cả nhà được nghỉ ngơi, thương yêu nhau."
      },
      {
        "type": "p",
        "text": "Nếu muốn tìm đồ xông, bạn xem [gói trầm hương](/san-pham/tram-huong-xong-nha) và [gói thảo dược](/san-pham/thao-moc-xong-nha); giá và hướng dẫn cập nhật ở từng trang."
      }
    ],
    "notes": [
      "Người viết: Nguyễn Tuấn Kiệt, Ayoya Shop. Điện thoại/Zalo: 0933.458.485. Địa chỉ: 6A/3 Nguyễn Du, Phường Bình Hòa, TP.HCM.",
      "Bài viết không thay thế tư vấn y tế hoặc hướng dẫn phòng cháy chữa cháy."
    ]
  },
  {
    "slug": "dau-xoa-bop-binh-dinh-tang-cha-me",
    "title": "Dầu xoa bóp võ thuật cổ truyền Bình Định: món quà nhỏ dành tặng cha mẹ",
    "seoTitle": "Dầu xoa bóp võ thuật cổ truyền Bình Định: Quà tặng cha mẹ",
    "description": "Tìm hiểu dầu xoa bóp võ thuật cổ truyền Bình Định 100ml: giá bán, cách dùng, lưu ý an toàn và gợi ý món quà thiết thực dành tặng cha mẹ.",
    "published": "2026-11-28",
    "productIds": [
      "dau-vo"
    ],
    "lead": "Có những điều cha mẹ ít khi nói ra: bờ vai mỏi sau ngày làm việc, cái lưng nhức khi vận động nhiều. Con cái thường chỉ nhận ra khi về thăm nhà.",
    "hero": {
      "src": "/articles/dau-xoa-bop-binh-dinh-tang-cha-me/dau-xoa-bop-vo-thuat-binh-dinh-100ml.webp",
      "alt": "Chai dầu xoa bóp võ thuật cổ truyền Bình Định đặt trên bàn gỗ",
      "width": 1280,
      "height": 720
    },
    "blocks": [
      {
        "type": "p",
        "text": "Một chai dầu đặt sẵn trên bàn để cha mẹ dùng khi cần, hay để con có dịp ngồi xuống xoa vai cho cha mẹ, là món quà nhỏ mà gần gũi. Bài này nói về chai dầu xoa bóp võ thuật cổ truyền Bình Định: có gì, dùng thế nào và ai không nên dùng."
      },
      {
        "type": "h2",
        "text": "1. Chuyện của chai dầu"
      },
      {
        "type": "p",
        "text": "Gia đình chúng tôi gắn bó với võ đường Hồng Khanh tại Bình Định từ năm 1983. Sau mỗi buổi luyện tập cường độ cao, người trong lò dùng bài thuốc xoa bóp của gia đình. Chai dầu hôm nay làm theo bài thuốc ấy. Xem thêm ở [Chuyện nhà võ](/ve-chung-toi)."
      },
      {
        "type": "p",
        "text": "Khi xoa, bạn thấy ấm nhẹ lan dần và hơi the mát, không nóng rát. Cảm nhận mỗi người mỗi khác. Dầu không phải thuốc trị đau nhức xương khớp và không thay việc đi khám."
      },
      {
        "type": "h2",
        "text": "2. Chai dầu gồm những gì?"
      },
      {
        "type": "img",
        "src": "/articles/dau-xoa-bop-binh-dinh-tang-cha-me/duoc-lieu-ngam-dau-xoa-bop.webp",
        "alt": "Một số dược liệu dùng ngâm dầu xoa bóp",
        "width": 1280,
        "height": 720
      },
      {
        "type": "li",
        "text": "Thành phần: lưu hội (lô hội), đại hoàng, bạch chỉ, nhị trà, huyết kiệt, hồng hoa, tam nại (địa liền), lá bạc hà, đại hồi, gừng khô, tá dược rượu vừa đủ (công thức ghi cho chai 500ml)."
      },
      {
        "type": "li",
        "text": "Sản xuất tại Hoài Nhơn, Bình Định."
      },
      {
        "type": "li",
        "text": "Hạn sử dụng 36 tháng kể từ ngày sản xuất."
      },
      {
        "type": "li",
        "text": "Bảo quản nơi khô ráo, dưới 30°C, xa tầm tay trẻ em."
      },
      {
        "type": "p",
        "text": "Cha mẹ từng dị ứng với thành phần nào thì đọc kỹ nhãn trước khi mua."
      },
      {
        "type": "h2",
        "text": "3. Ai không nên dùng?"
      },
      {
        "type": "li",
        "text": "Phụ nữ mang thai."
      },
      {
        "type": "li",
        "text": "Trẻ dưới 30 tháng tuổi."
      },
      {
        "type": "li",
        "text": "Người có tiền sử động kinh hoặc co giật."
      },
      {
        "type": "p",
        "text": "Dầu chỉ xoa ngoài da, tuyệt đối không uống; không bôi lên vết thương hở, da trầy xước, mắt, miệng, niêm mạc."
      },
      {
        "type": "p",
        "text": "Cha mẹ loãng xương nặng, có bệnh mạch máu, rối loạn đông máu, đang uống thuốc chống đông hoặc nhiều bệnh nền thì nên hỏi nhân viên y tế trước khi xoa bóp."
      },
      {
        "type": "h2",
        "text": "4. Cách xoa bóp nhẹ nhàng cho cha mẹ"
      },
      {
        "type": "img",
        "src": "/articles/dau-xoa-bop-binh-dinh-tang-cha-me/con-xoa-bop-vai-cho-cha-me.webp",
        "alt": "Con nhẹ nhàng xoa vai cho cha mẹ",
        "width": 1280,
        "height": 720
      },
      {
        "type": "li",
        "text": "Lắc đều chai trước khi dùng."
      },
      {
        "type": "li",
        "text": "Chọn vùng da sạch, khô, lành lặn, ví dụ vai hay lưng."
      },
      {
        "type": "li",
        "text": "Đổ một ít dầu, thoa đều rồi xoa vòng tròn nhẹ tay 5 – 10 phút, ngày 2 – 3 lần."
      },
      {
        "type": "li",
        "text": "Không ấn mạnh vào xương, khớp; không bẻ, vặn cổ hay lưng."
      },
      {
        "type": "li",
        "text": "Cha mẹ thấy đau thêm, rát hay khó chịu thì dừng."
      },
      {
        "type": "li",
        "text": "Xoa xong rửa tay bằng xà phòng."
      },
      {
        "type": "p",
        "text": "Da nhạy cảm nên thử một ít ở mặt trong cánh tay trước. Ngứa, rát, nổi mẩn thì ngưng dùng và rửa sạch."
      },
      {
        "type": "h2",
        "text": "5. Khi nào nên đi khám thay vì xoa dầu?"
      },
      {
        "type": "p",
        "text": "Đau kéo dài hoặc tăng dần, tê bì tay chân, khớp sưng nóng đỏ thì đưa cha mẹ đi khám. Một bên chân tự nhiên sưng, đau, nóng, đỏ thì tuyệt đối không xoa vào đó và cần đi khám sớm, vì có thể là vấn đề mạch máu nghiêm trọng."
      },
      {
        "type": "p",
        "text": "Đừng để việc xoa bóp làm chậm chuyện đi khám. Đọc thêm: [Massage trị liệu: điều cần biết](https://www.nccih.nih.gov/health/massage-therapy-what-you-need-to-know) của Viện Y tế Quốc gia Hoa Kỳ và [lưu ý xoa bóp cho người cao tuổi](https://www.elderly.gov.hk/english/healthy_ageing/personal_care/massage.html) của Dịch vụ Y tế Người cao tuổi Hồng Kông (tiếng Anh)."
      },
      {
        "type": "h2",
        "text": "6. Mua dầu xoa bóp ở đâu?"
      },
      {
        "type": "li",
        "text": "Chai 100ml: 79.000đ."
      },
      {
        "type": "li",
        "text": "2 chai 100ml: 153.000đ."
      },
      {
        "type": "li",
        "text": "Chai 500ml: 370.000đ."
      },
      {
        "type": "p",
        "text": "[Xem Dầu Xoa Bóp Võ Thuật Cổ Truyền Bình Định](/san-pham/dau-vo). Giá có thể thay đổi. Bạn được đồng kiểm khi nhận hàng, trả tiền khi nhận hoặc chuyển khoản; điều kiện đổi trả xem tại [chính sách đổi trả](/chinh-sach/chinh-sach-doi-tra)."
      },
      {
        "type": "p",
        "text": "Muốn biếu thêm món chăm đôi chân, xem bài [Quà Tết biếu cha mẹ](/bai-viet/qua-tet-bieu-cha-me); túi ngâm chân có những người không dùng được, bạn đọc kỹ trước."
      },
      {
        "type": "p",
        "text": "Một buổi tối ngồi bên cha mẹ, hỏi han vài câu rồi xoa nhẹ đôi vai, đôi khi là điều đáng quý nhất."
      }
    ],
    "notes": [
      "Người viết: Nguyễn Tuấn Kiệt, Ayoya Shop. Điện thoại/Zalo: 0933.458.485.",
      "Nội dung không thay thế tư vấn, chẩn đoán hoặc điều trị y tế."
    ]
  },
  {
    "slug": "qua-tet-bieu-cha-me",
    "title": "Quà Tết biếu cha mẹ: món quà chăm sóc thân tình và thiết thực",
    "seoTitle": "Quà Tết biếu cha mẹ: Chọn quà sức khỏe sao cho phù hợp?",
    "description": "Gợi ý quà Tết biếu cha mẹ gồm dầu xoa bóp và túi ngâm chân thảo dược. Xem thành phần, cách dùng và những lưu ý an toàn cho người lớn tuổi.",
    "published": "2026-11-28",
    "productIds": [
      "dau-vo",
      "ngam-chan-moc-an"
    ],
    "lead": "Tết là dịp con cháu bày tỏ lòng biết ơn. Quà ý nghĩa không cần đắt: món cha mẹ dùng được trong sinh hoạt hằng ngày thường được nhớ lâu.",
    "hero": {
      "src": "/articles/qua-tet-bieu-cha-me/bo-qua-tet-bieu-cha-me.webp",
      "alt": "Bộ quà Tết Biếu Cha Mẹ gồm hai chai dầu xoa bóp và bịch thảo dược ngâm chân",
      "width": 1280,
      "height": 720
    },
    "blocks": [
      {
        "type": "p",
        "text": "Nếu muốn biếu theo hướng chăm sóc cơ thể, bạn có thể xem [bộ quà Biếu Cha Mẹ](/bo-qua-tet) gồm 2 chai dầu xoa bóp 100ml và 10 túi thảo dược ngâm chân. Trước khi mua, hãy đọc phần ai không nên dùng ở dưới."
      },
      {
        "type": "h2",
        "text": "1. Bộ quà Biếu Cha Mẹ gồm những gì?"
      },
      {
        "type": "li",
        "text": "2 chai [Dầu Xoa Bóp Võ Thuật Cổ Truyền Bình Định](/san-pham/dau-vo), 100ml một chai, dùng xoa ngoài da."
      },
      {
        "type": "li",
        "text": "10 túi lọc [Thảo Dược Ngâm Chân Mộc An](/san-pham/ngam-chan-moc-an), pha nước ngâm chân."
      },
      {
        "type": "p",
        "text": "Giá bộ 228.000đ, đúng bằng giá mua lẻ. Khách có mã in trên menu hoặc thư cảm ơn của shop thì còn 182.400đ; mỗi số điện thoại dùng mã một lần."
      },
      {
        "type": "img",
        "src": "/articles/qua-tet-bieu-cha-me/bich-thao-duoc-ngam-chan-moc-an.webp",
        "alt": "Bịch thảo dược ngâm chân Mộc An 10 túi lọc",
        "width": 1280,
        "height": 720
      },
      {
        "type": "h2",
        "text": "2. Trước khi biếu: cha mẹ có dùng được không?"
      },
      {
        "type": "p",
        "text": "Đồ dùng trên cơ thể thì hợp người quan trọng hơn món nhiều hay ít. Bạn nên hỏi thăm bệnh nền và tình trạng sức khỏe của cha mẹ trước."
      },
      {
        "type": "h3",
        "text": "Không dùng túi ngâm chân cho"
      },
      {
        "type": "li",
        "text": "Người mắc tiểu đường."
      },
      {
        "type": "li",
        "text": "Người bị giãn tĩnh mạch."
      },
      {
        "type": "li",
        "text": "Người có vết thương hở ở chân."
      },
      {
        "type": "li",
        "text": "Phụ nữ mang thai."
      },
      {
        "type": "li",
        "text": "Người vừa ăn no."
      },
      {
        "type": "p",
        "text": "Người tiểu đường có thể bị giảm cảm giác ở bàn chân nên không biết nước quá nóng hay chân đang trầy. [Viện Đái tháo đường và Bệnh thận Hoa Kỳ (NIDDK)](https://www.niddk.nih.gov/health-information/diabetes/overview/preventing-problems/foot-problems) khuyên họ không ngâm chân. Với người giãn tĩnh mạch, [hướng dẫn của Anh (NICE)](https://www.nice.org.uk/guidance/cg168/ifp/chapter/information-about-varicose-veins) khuyên tránh những thứ làm triệu chứng nặng thêm, trong đó có tắm nước nóng (hai trang đều bằng tiếng Anh). Người có bệnh tuần hoàn nên hỏi nhân viên y tế trước."
      },
      {
        "type": "h3",
        "text": "Không dùng dầu xoa bóp cho"
      },
      {
        "type": "li",
        "text": "Phụ nữ mang thai."
      },
      {
        "type": "li",
        "text": "Trẻ dưới 30 tháng tuổi."
      },
      {
        "type": "li",
        "text": "Người có tiền sử động kinh hoặc co giật."
      },
      {
        "type": "p",
        "text": "Dầu chỉ xoa ngoài da, tuyệt đối không uống; không bôi lên vết thương hở, mắt, miệng, niêm mạc. Da nhạy cảm nên thử một ít ở mặt trong cánh tay."
      },
      {
        "type": "p",
        "text": "Nếu cha mẹ thuộc một trong các nhóm trên, bạn nên chọn món quà khác thay vì cố dùng đủ cả bộ."
      },
      {
        "type": "h2",
        "text": "3. Cách ngâm chân bằng túi thảo dược"
      },
      {
        "type": "p",
        "text": "Chỉ áp dụng cho người không thuộc nhóm nêu trên."
      },
      {
        "type": "img",
        "src": "/articles/qua-tet-bieu-cha-me/chau-nuoc-ngam-chan-thao-duoc.webp",
        "alt": "Chậu nước ngâm chân với túi thảo dược, nhiệt kế và khăn khô",
        "width": 1280,
        "height": 720
      },
      {
        "type": "li",
        "text": "Cho 1 túi lọc vào chậu, thêm 1 – 2 lít nước sôi, đợi khoảng 5 phút."
      },
      {
        "type": "li",
        "text": "Pha thêm nước mát cho còn khoảng 38 – 42°C, đo bằng nhiệt kế. Đừng để người giảm cảm giác nóng lạnh tự ước chừng."
      },
      {
        "type": "li",
        "text": "Ngâm 15 – 20 phút, xoa nhẹ lòng bàn chân. Thấy nóng rát hay khó chịu thì nhấc chân ra."
      },
      {
        "type": "li",
        "text": "Lau khô bằng khăn mềm, nhất là các kẽ ngón; không cần rửa lại."
      },
      {
        "type": "p",
        "text": "Cách pha nước và thời gian ngâm có trong bài [Ngâm chân bao lâu thì tốt?](/bai-viet/ngam-chan-bao-lau-thi-tot)."
      },
      {
        "type": "h2",
        "text": "4. Cách dùng dầu xoa bóp"
      },
      {
        "type": "img",
        "src": "/articles/qua-tet-bieu-cha-me/chai-dau-xoa-bop-vo-thuat-binh-dinh.webp",
        "alt": "Chai dầu xoa bóp võ thuật cổ truyền Bình Định",
        "width": 1280,
        "height": 720
      },
      {
        "type": "li",
        "text": "Lắc đều chai."
      },
      {
        "type": "li",
        "text": "Đổ một ít lên vùng da sạch, khô."
      },
      {
        "type": "li",
        "text": "Xoa nhẹ theo vòng tròn 5 – 10 phút, ngày 2 – 3 lần."
      },
      {
        "type": "li",
        "text": "Xoa xong rửa tay, tránh để dầu dính vào mắt, miệng."
      },
      {
        "type": "p",
        "text": "Khi xoa thường thấy ấm nhẹ, hơi the mát; mỗi người cảm nhận một khác. Da ngứa, rát, nổi mẩn thì ngưng dùng và rửa sạch bằng nước."
      },
      {
        "type": "h2",
        "text": "5. Khi nào nên đi khám?"
      },
      {
        "type": "p",
        "text": "Dầu và túi ngâm không thay thuốc, cũng không thay việc đi khám. Đau nhức kéo dài hoặc tăng dần, tê bì thường xuyên, chân sưng, da nóng đỏ thì nên đưa cha mẹ đến cơ sở y tế. Người tiểu đường thấy chân loét, nứt, phồng rộp, sưng hay đỏ thì đi khám, đừng tự ngâm hay xoa."
      },
      {
        "type": "h2",
        "text": "6. Mua bộ quà Biếu Cha Mẹ ở đâu?"
      },
      {
        "type": "p",
        "text": "Đặt tại trang [Bộ quà Tết](/bo-qua-tet). Bạn được đồng kiểm khi nhận hàng, trả tiền khi nhận hoặc chuyển khoản; điều kiện đổi trả xem tại [chính sách đổi trả](/chinh-sach/chinh-sach-doi-tra)."
      },
      {
        "type": "p",
        "text": "Chọn món hợp sức khỏe và thói quen của cha mẹ, sự chăm sóc bắt đầu từ những điều giản dị mỗi ngày."
      }
    ],
    "notes": [
      "Người viết: Nguyễn Tuấn Kiệt, Ayoya Shop. Điện thoại/Zalo: 0933.458.485.",
      "Nội dung không thay thế tư vấn, chẩn đoán hoặc điều trị y tế."
    ]
  },
  {
    "slug": "lau-don-ban-tho-ngay-tet",
    "title": "Lau dọn bàn thờ ngày Tết: cách bao sái đúng và an toàn",
    "seoTitle": "Lau dọn bàn thờ ngày Tết: Cách bao sái đúng và an toàn",
    "description": "Hướng dẫn lau dọn bàn thờ ngày Tết: thời điểm bao sái, chuẩn bị khăn lau, cách pha nước lau bàn thờ Cửu Vị Hương và lưu ý bảo vệ đồ thờ.",
    "published": "2026-11-28",
    "productIds": [
      "nuoc-lau-ban-tho"
    ],
    "lead": "Cuối năm, nhiều gia đình lau dọn bàn thờ, còn gọi là bao sái, để nơi thờ cúng sạch sẽ, trang nghiêm trước khi đón năm mới.",
    "hero": {
      "src": "/articles/lau-don-ban-tho-ngay-tet/ban-tho-gia-tien-don-tet.webp",
      "alt": "Bàn thờ gia tiên được lau dọn sạch sẽ trước ngày Tết",
      "width": 1280,
      "height": 720
    },
    "blocks": [
      {
        "type": "p",
        "text": "Việc này không chỉ là phủi bụi. Bạn cần để ý thứ tự làm, cách pha nước lau, độ ẩm của khăn và chất liệu từng món đồ để gỗ, đồng, sứ và lớp sơn không bị hỏng."
      },
      {
        "type": "h2",
        "text": "1. Khi nào nên lau dọn bàn thờ ngày Tết?"
      },
      {
        "type": "p",
        "text": "Nhiều nhà bao sái vào những ngày cuối năm, trước giao thừa. Không có một ngày bắt buộc cho mọi nhà: bạn chọn lúc hợp sinh hoạt và nếp nhà mình. Riêng ngày 23 tháng Chạp, xem [việc nào làm trước lễ tiễn ông Táo, việc nào để sau](/bai-viet/cung-ong-tao-truoc-hay-don-ban-tho-truoc). Bàn thờ Thần Tài đặt sát đất thì xem riêng [lau bàn thờ Thần Tài bằng nước gì](/bai-viet/lau-ban-tho-than-tai-bang-nuoc-gi)."
      },
      {
        "type": "li",
        "text": "Cuối năm: bao sái tổng thể, lau đồ thờ và khu vực quanh bàn thờ."
      },
      {
        "type": "li",
        "text": "Trước ngày lễ, ngày giỗ: lau nhẹ cho gọn gàng."
      },
      {
        "type": "li",
        "text": "Ngày thường: lau bụi khi cần, không phải lần nào cũng hạ hết đồ xuống."
      },
      {
        "type": "h2",
        "text": "2. Chuẩn bị trước khi bao sái bàn thờ"
      },
      {
        "type": "img",
        "src": "/articles/lau-don-ban-tho-ngay-tet/chai-nuoc-lau-ban-tho-cuu-vi-huong.webp",
        "alt": "Chai nước lau bàn thờ Cửu Vị Hương 500ml",
        "width": 1280,
        "height": 720
      },
      {
        "type": "li",
        "text": "Một khăn mềm sạch để thấm nước lau và một khăn khô mềm để lau lại; khăn dùng riêng cho bàn thờ."
      },
      {
        "type": "li",
        "text": "Nước sạch hoặc nước lau chuyên dụng có hướng dẫn rõ ràng."
      },
      {
        "type": "li",
        "text": "Một khay hay mặt phẳng sạch để tạm đặt những món được phép di chuyển."
      },
      {
        "type": "p",
        "text": "[Nước Lau Bàn Thờ Cửu Vị Hương](/san-pham/nuoc-lau-ban-tho) chai 500ml gồm nước tinh khiết và tinh chất 9 loại thảo mộc: mùi già, quế, đại hồi, đinh hương, gừng, hương nhu, bạc hà, sả, vỏ bưởi. Không cồn, không chất tẩy công nghiệp. Giá 87.000đ."
      },
      {
        "type": "h2",
        "text": "3. Cách pha nước lau bàn thờ Cửu Vị Hương"
      },
      {
        "type": "p",
        "text": "Dùng nguyên chất, hoặc pha loãng với nước ấm theo tỷ lệ 1:3."
      },
      {
        "type": "li",
        "text": "Nguyên chất: cho một ít ra khăn mềm, thấm đều, đừng để khăn quá ướt."
      },
      {
        "type": "li",
        "text": "Pha 1:3: một phần nước lau với ba phần nước ấm, ví dụ 50ml nước lau với 150ml nước ấm; khuấy nhẹ rồi thấm khăn."
      },
      {
        "type": "p",
        "text": "Tỷ lệ 1:3 là của riêng sản phẩm này, không phải công thức chung cho mọi loại. Không pha thêm giấm, cồn, thuốc tẩy hay chất tẩy rửa khác."
      },
      {
        "type": "h2",
        "text": "4. Năm bước lau dọn bàn thờ ngày Tết"
      },
      {
        "type": "h3",
        "text": "Bước 1: Xin phép theo nếp nhà"
      },
      {
        "type": "p",
        "text": "Nhiều gia đình thắp nhang, khấn xin phép tổ tiên và các vị được thờ trước khi bao sái. Lời khấn và cách làm theo phong tục từng nhà."
      },
      {
        "type": "h3",
        "text": "Bước 2: Sắp xếp, hạ đồ thờ cho phù hợp"
      },
      {
        "type": "p",
        "text": "Xem món nào được di chuyển, hạ nhẹ tay và đặt lên khay sạch. Riêng bát hương, bài vị và những món có ý nghĩa thờ cúng riêng, nếu nhà có lệ không xê dịch thì giữ nguyên chỗ."
      },
      {
        "type": "h3",
        "text": "Bước 3: Lau từ trên xuống dưới"
      },
      {
        "type": "p",
        "text": "Lau chỗ cao trước, rồi đến đồ thờ, mặt bàn và cuối cùng là chân bàn, để bụi không rơi lại vào phần đã sạch. Không chà mạnh, không dùng vật cứng cạo vết bám."
      },
      {
        "type": "h3",
        "text": "Bước 4: Thấm nước lau vào khăn, không đổ lên đồ thờ"
      },
      {
        "type": "img",
        "src": "/articles/lau-don-ban-tho-ngay-tet/lau-ban-tho-bang-khan-mem.webp",
        "alt": "Dùng khăn mềm thấm nước lau để vệ sinh bàn thờ",
        "width": 1280,
        "height": 720
      },
      {
        "type": "p",
        "text": "Cho nước lau vào khăn rồi mới lau. Làm vậy nước không chảy vào khe, mối nối và chỗ khó khô. Đồ gỗ sơn, đồ có lớp phủ và đồ đồng nên thử ở một góc khuất trước; thấy đổi màu hay xỉn thì dừng."
      },
      {
        "type": "h3",
        "text": "Bước 5: Lau khô rồi sắp lại"
      },
      {
        "type": "p",
        "text": "Dùng khăn khô lau hết phần ẩm, đợi đồ khô hẳn mới đặt về chỗ và sắp theo cách bày quen thuộc của gia đình."
      },
      {
        "type": "h2",
        "text": "5. Lưu ý theo từng chất liệu"
      },
      {
        "type": "li",
        "text": "Gỗ và gỗ sơn: khăn không quá ướt, không để nước đọng, không chà mạnh chỗ chạm khắc. Gỗ mộc hoặc lớp sơn đã xuống cấp thì hỏi thợ trước."
      },
      {
        "type": "li",
        "text": "Sơn son thếp vàng: lau rất nhẹ bằng khăn mềm, thử ở chỗ khuất; không dùng bàn chải cứng hay chất tẩy mài mòn."
      },
      {
        "type": "li",
        "text": "Đồ đồng: mỗi món một lớp hoàn thiện khác nhau, đừng mặc định nước lau nào cũng hợp; thử ở góc khuất."
      },
      {
        "type": "li",
        "text": "Đồ sứ, thủy tinh: lau nhẹ, đặt chắc tay để tránh va đập."
      },
      {
        "type": "h2",
        "text": "6. Bảo quản nước lau bàn thờ"
      },
      {
        "type": "li",
        "text": "Đậy kín sau khi dùng, để nơi khô ráo, thoáng mát, tránh nắng và nguồn nhiệt."
      },
      {
        "type": "li",
        "text": "Để xa tầm tay trẻ nhỏ."
      },
      {
        "type": "li",
        "text": "Thấy màu, mùi hay trạng thái khác thường thì không dùng."
      },
      {
        "type": "li",
        "text": "Hạn sử dụng 12 tháng kể từ ngày sản xuất."
      },
      {
        "type": "h2",
        "text": "7. Chuẩn bị bàn thờ đón Tết cùng Ayoya"
      },
      {
        "type": "img",
        "src": "/articles/lau-don-ban-tho-ngay-tet/bo-ban-tho-ngay-xuan.webp",
        "alt": "Bộ Bàn Thờ Ngày Xuân gồm nhang trầm, nụ trầm và nước lau bàn thờ",
        "width": 1280,
        "height": 720
      },
      {
        "type": "p",
        "text": "Bạn có thể mua riêng [chai nước lau bàn thờ](/san-pham/nuoc-lau-ban-tho), hoặc lấy [bộ Bàn Thờ Ngày Xuân](/bo-qua-tet) giá 341.000đ, gồm một hộp nhang trầm, một hộp nụ trầm và một chai nước lau: lau dọn xong là có sẵn hương cho bàn thờ."
      },
      {
        "type": "p",
        "text": "Đọc thêm: [Tỉa chân nhang cuối năm](/bai-viet/tia-chan-nhang-cuoi-nam), [Chọn nhang bàn thờ](/bai-viet/chon-nhang-ban-tho) và [Cách đốt than xông và nụ trầm không bị tắt](/bai-viet/dot-than-va-nu-tram-khong-bi-tat)."
      }
    ],
    "notes": [
      "Người viết: Nguyễn Tuấn Kiệt, Ayoya Shop. Điện thoại/Zalo: 0933.458.485.",
      "Bài viết hướng dẫn vệ sinh tham khảo; đồ thờ quý hoặc đã cũ nên hỏi thợ chuyên môn."
    ]
  },
  {
    "slug": "chon-nhang-ban-tho",
    "title": "Chọn nhang bàn thờ: nên dùng nhang trầm hay nhang quế?",
    "seoTitle": "Nên thắp nhang trầm hay nhang quế? So sánh mùi, giá",
    "description": "So sánh nhang trầm, nhang quế cây và nhang quế bó An Mộc Hương về thành phần, mùi hương, quy cách, giá bán và cách bảo quản.",
    "published": "2026-11-28",
    "productIds": [
      "nhang-tram-cao-cap",
      "nhang-que",
      "nhang-bo-que"
    ],
    "lead": "Chọn nhang bàn thờ là chọn mùi hương cả nhà thấy dễ chịu, rồi đến lượng khói, quy cách và túi tiền. Người thích hương trầm dịu, người quen mùi quế ấm, đậm.",
    "hero": {
      "src": "/articles/chon-nhang-ban-tho/so-sanh-ba-loai-nhang-ban-tho.webp",
      "alt": "Ba loại nhang bàn thờ: nhang trầm hương, nhang quế cây và nhang quế dạng bó",
      "width": 1280,
      "height": 720
    },
    "blocks": [
      {
        "type": "p",
        "text": "Bài này so sánh ba loại nhang thương hiệu An Mộc Hương, sản xuất tại Long An: nhang trầm hương, nhang quế cây và nhang quế dạng bó."
      },
      {
        "type": "h2",
        "text": "1. So sánh nhanh ba loại nhang bàn thờ"
      },
      {
        "type": "table",
        "rows": [
          [
            "Tiêu chí",
            "Trầm hương",
            "Quế cây",
            "Quế bó"
          ],
          [
            "Nguyên liệu",
            "Bột trầm hương",
            "90% vỏ quế",
            "90% vỏ và lá quế"
          ],
          [
            "Mùi",
            "Trầm dịu",
            "Quế ấm",
            "Quế đậm"
          ],
          [
            "Quy cách",
            "50 cây, 30cm",
            "180 cây, 250g",
            "180 cây, 250g"
          ],
          [
            "Giá",
            "95.000đ",
            "109.000đ",
            "67.000đ"
          ],
          [
            "Mỗi cây",
            "khoảng 1.900đ",
            "khoảng 600đ",
            "khoảng 370đ"
          ]
        ]
      },
      {
        "type": "p",
        "text": "Cả ba đều kết dính bằng bời lời và dùng tăm tre. Giá là giá trên web lúc viết bài, có thể thay đổi."
      },
      {
        "type": "h2",
        "text": "2. Nên thắp nhang trầm hay nhang quế?"
      },
      {
        "type": "p",
        "text": "Không có một loại hợp cho mọi nhà. Bạn chọn theo mùi mình thích, thói quen thắp và không gian thờ."
      },
      {
        "type": "h3",
        "text": "Nhang trầm hương: cho người thích mùi trầm dịu"
      },
      {
        "type": "img",
        "src": "/articles/chon-nhang-ban-tho/nhang-tram-huong-an-moc-huong.webp",
        "alt": "Hộp nhang trầm hương An Mộc Hương 50 cây",
        "width": 1280,
        "height": 720
      },
      {
        "type": "p",
        "text": "Làm từ bột trầm hương thiên nhiên, kết dính bằng keo bời lời, tăm tre. Mùi trầm đặc trưng, ít khói theo mô tả sản phẩm, được nhiều nhà thắp bàn thờ Phật, tổ tiên và những dịp trang nghiêm. Hộp 50 cây, dài 30cm, giá 95.000đ."
      },
      {
        "type": "p",
        "text": "[Xem Nhang Trầm Hương Cao Cấp](/san-pham/nhang-tram-cao-cap)"
      },
      {
        "type": "h3",
        "text": "Nhang quế cây: cho người thích mùi quế ấm"
      },
      {
        "type": "img",
        "src": "/articles/chon-nhang-ban-tho/nhang-que-cao-cap-an-moc-huong.webp",
        "alt": "Hộp nhang quế cao cấp An Mộc Hương",
        "width": 1280,
        "height": 720
      },
      {
        "type": "p",
        "text": "Mùi quế ấm, quen thuộc, hợp thắp hằng ngày. Thành phần 90% vỏ quế, 10% keo bời lời và tăm tre. Hộp 180 cây, khối lượng 250g, giá 109.000đ, dễ cất trong hộp."
      },
      {
        "type": "p",
        "text": "[Xem Nhang Quế Cao Cấp](/san-pham/nhang-que)"
      },
      {
        "type": "h3",
        "text": "Nhang quế dạng bó: cho nhà thắp thường xuyên"
      },
      {
        "type": "img",
        "src": "/articles/chon-nhang-ban-tho/bo-nhang-que-an-moc-huong.webp",
        "alt": "Bó nhang quế An Mộc Hương",
        "width": 1280,
        "height": 720
      },
      {
        "type": "p",
        "text": "Vỏ và lá quế nghiền mịn (90%), 10% keo bời lời và tăm tre, mùi quế đậm. Bó 180 cây, khối lượng 250g, giá 67.000đ, thấp nhất trong ba loại."
      },
      {
        "type": "p",
        "text": "[Xem Nhang Vỏ & Lá Quế Dạng Bó](/san-pham/nhang-bo-que)"
      },
      {
        "type": "h2",
        "text": "3. Gia đình nên chọn loại nào?"
      },
      {
        "type": "li",
        "text": "Thích hương trầm dịu: nhang trầm hương."
      },
      {
        "type": "li",
        "text": "Thích mùi quế ấm, muốn có hộp cất gọn: nhang quế cây."
      },
      {
        "type": "li",
        "text": "Thắp nhiều, muốn tiết kiệm: nhang quế dạng bó."
      },
      {
        "type": "p",
        "text": "Chưa quyết được thì chọn mùi mà người trong nhà dễ chịu nhất. Nếu dùng lư thác khói, bạn cần nụ chứ không phải nhang cây: xem [nụ trầm hương](/san-pham/nu-tram-huong) và [nụ quế](/san-pham/nu-que)."
      },
      {
        "type": "h2",
        "text": "4. Bảo quản nhang cho khỏi ẩm, giữ mùi"
      },
      {
        "type": "li",
        "text": "Để nơi khô ráo, tránh gần nhà tắm, bồn rửa, chỗ có hơi nước."
      },
      {
        "type": "li",
        "text": "Lấy xong đóng kín hộp, túi."
      },
      {
        "type": "li",
        "text": "Tránh nắng gắt và nguồn nhiệt."
      },
      {
        "type": "li",
        "text": "Không để lẫn với đồ có mùi mạnh."
      },
      {
        "type": "h3",
        "text": "Vì sao màu nhang nhạt dần?"
      },
      {
        "type": "p",
        "text": "Nhang không dùng chất giữ màu nên màu có thể nhạt theo thời gian. Đừng chỉ nhìn màu: kiểm tra thêm xem nhang có ẩm mốc, mùi lạ, cong gãy hay khó cháy không."
      },
      {
        "type": "h2",
        "text": "5. Lưu ý khi thắp nhang trong nhà và chung cư"
      },
      {
        "type": "p",
        "text": "Ít khói không có nghĩa là không phát thải. Bất cứ thứ gì đang cháy đều sinh khói và hạt bụi mịn, nên không thắp nhang trong phòng đóng kín hay phòng máy lạnh không thông gió."
      },
      {
        "type": "li",
        "text": "Thắp vừa đủ, cắm chân nhang chắc để tàn không rơi vào đồ dễ cháy."
      },
      {
        "type": "li",
        "text": "Đặt bát hương vững, xa rèm, giấy, vải."
      },
      {
        "type": "li",
        "text": "Mở cửa cho thoáng khi đang thắp."
      },
      {
        "type": "li",
        "text": "Không để trẻ nhỏ, thú cưng lại gần; không để nhang cháy mà không có người trông."
      },
      {
        "type": "li",
        "text": "Nhà có trẻ nhỏ, người già hay người nhạy với khói nên thắp ít hơn."
      },
      {
        "type": "p",
        "text": "Tham khảo: [Cơ quan Bảo vệ Môi trường Hoa Kỳ về bụi mịn trong nhà](https://www.epa.gov/indoor-air-quality-iaq/sources-indoor-particulate-matter-pm) và [Bộ Y tế Canada về không khí trong nhà](https://www.canada.ca/en/health-canada/services/healthy-home/guide.html) (tiếng Anh)."
      }
    ],
    "notes": [
      "Người viết: Nguyễn Tuấn Kiệt, Ayoya Shop. Điện thoại/Zalo: 0933.458.485.",
      "Bài viết không thay thế tư vấn y tế chuyên môn."
    ]
  },
  {
    "slug": "dot-than-va-nu-tram-khong-bi-tat",
    "title": "Cách đốt than xông và nụ trầm không bị tắt giữa chừng",
    "seoTitle": "Nụ trầm hay bị tắt? Cách đốt nụ và than xông",
    "description": "Hướng dẫn mồi than xông, đốt nụ trầm thác khói không bị tắt, cách bảo quản chống ẩm và chính sách hỗ trợ đổi trả 7 ngày tại Ayoya Shop.",
    "published": "2026-11-28",
    "productIds": [
      "than-vien-xong-nha",
      "nu-tram-huong",
      "nu-que"
    ],
    "lead": "Than vừa châm đã tắt, nụ trầm cháy nửa chừng rồi ngừng khói: thường là do mồi chưa đủ lửa, lỗ thông khí của lư bị bít, hoặc than, nụ đã hút ẩm.",
    "hero": {
      "src": "/articles/dot-than-va-nu-tram-khong-bi-tat/than-vien-va-nu-tram-canh-lu-thac-khoi.webp",
      "alt": "Than viên xông nhà và nụ trầm hương đặt cạnh lư thác khói",
      "width": 1280,
      "height": 853
    },
    "blocks": [
      {
        "type": "p",
        "text": "Bài này hướng dẫn từng bước cách đốt than xông và nụ trầm, cách cất giữ, và cần làm gì nếu đã làm đúng mà vẫn không cháy."
      },
      {
        "type": "h2",
        "text": "1. Cách đốt than xông cho bén lửa đều"
      },
      {
        "type": "p",
        "text": "Viên than cần đủ nhiệt trước khi dùng. Chỉ nóng một góc thì than dễ tắt ngay khi đặt vào khay hoặc khi bỏ thảo dược lên."
      },
      {
        "type": "h3",
        "text": "Bước 1: Chuẩn bị"
      },
      {
        "type": "li",
        "text": "[Than viên tròn xông nhà](/san-pham/than-vien-xong-nha). Mỗi gói thảo dược xông nhà đã kèm sẵn 1 khay nhôm và 2 viên than."
      },
      {
        "type": "li",
        "text": "Kẹp gắp than, đồ khò."
      },
      {
        "type": "li",
        "text": "Khay chịu nhiệt đặt trên đế chắc chắn, xa rèm, giấy, vải và đồ gỗ."
      },
      {
        "type": "h3",
        "text": "Bước 2: Mồi than"
      },
      {
        "type": "img",
        "src": "/articles/dot-than-va-nu-tram-khong-bi-tat/moi-than-xong-do-hong.webp",
        "alt": "Viên than xông được giữ bằng kẹp và khò cho đỏ hồng",
        "width": 1280,
        "height": 853
      },
      {
        "type": "p",
        "text": "Kẹp viên than, khò đều toàn mặt khoảng 40 – 60 giây đến khi đỏ hồng. Thời gian tùy viên than khô hay ẩm, nên nhìn màu than là chính. Không dùng tay chạm vào than đang cháy hoặc còn nóng."
      },
      {
        "type": "h3",
        "text": "Bước 3: Đợi than cháy ổn định"
      },
      {
        "type": "p",
        "text": "Đặt than vào khay, đợi cháy đều rồi mới làm bước tiếp theo."
      },
      {
        "type": "h3",
        "text": "Bước 4: Bỏ thảo dược từng ít một"
      },
      {
        "type": "p",
        "text": "Rắc từng lượng nhỏ lên mặt than. Phủ kín một lúc làm than thiếu khí, nguội nhanh và tắt."
      },
      {
        "type": "h2",
        "text": "2. Cách đốt nụ trầm trên lư thác khói"
      },
      {
        "type": "p",
        "text": "[Nụ trầm hương cao cấp](/san-pham/nu-tram-huong) gồm 95% bột trầm hương và 5% vỏ cây bời lời để kết dính, không pha hóa chất. Vì vậy bước mồi lửa và luồng khí rất quan trọng. [Nụ quế](/san-pham/nu-que) đốt theo cách tương tự."
      },
      {
        "type": "h3",
        "text": "Bước 1: Xem nụ và lư"
      },
      {
        "type": "li",
        "text": "Nụ không bị mềm, ẩm, méo hay vỡ đầu."
      },
      {
        "type": "li",
        "text": "Lỗ thông khí dưới lư không bị tro cũ hoặc bụi bít."
      },
      {
        "type": "li",
        "text": "Lư đặt trên mặt phẳng vững."
      },
      {
        "type": "h3",
        "text": "Bước 2: Mồi ở đầu nụ"
      },
      {
        "type": "p",
        "text": "Dùng bật lửa đốt đầu nụ cho cháy đỏ hồng một đoạn không quá ngắn, đến khi có khói ngược phát ra. Đừng vội đặt lên lư khi mới châm."
      },
      {
        "type": "h3",
        "text": "Bước 3: Đặt nụ đúng chỗ"
      },
      {
        "type": "img",
        "src": "/articles/dot-than-va-nu-tram-khong-bi-tat/nu-tram-huong-tren-lu-thac-khoi.webp",
        "alt": "Nụ trầm hương đang cháy trên lư thác khói, khói chảy xuống",
        "width": 1280,
        "height": 720
      },
      {
        "type": "p",
        "text": "Đặt nụ vào đúng vị trí trên đỉnh lư thác khói. Khói đi qua lỗ trong nụ và lư rồi chảy xuống, nên cần loại lư dành cho nụ thác khói và các lỗ dẫn không bị tắc."
      },
      {
        "type": "h3",
        "text": "Bước 4: Giữ lỗ thông khí thoáng"
      },
      {
        "type": "p",
        "text": "Đợi lư nguội rồi dọn tro ở lỗ thông khí, đường dẫn khói và chỗ đặt nụ. Không cạy mạnh bằng vật nhọn để khỏi hỏng lư."
      },
      {
        "type": "h2",
        "text": "3. Vì sao than xông và nụ trầm bị tắt giữa chừng?"
      },
      {
        "type": "table",
        "rows": [
          [
            "Nguyên nhân",
            "Thường thấy",
            "Cách xử lý"
          ],
          [
            "Mồi chưa đủ",
            "Đỏ một chỗ rồi tắt",
            "Mồi lại cho đỏ đều"
          ],
          [
            "Bị ẩm",
            "Khó bén lửa, cháy yếu",
            "Kiểm tra chỗ cất, để khô"
          ],
          [
            "Phủ nhiều thảo dược",
            "Than nguội nhanh",
            "Bỏ từng ít một"
          ],
          [
            "Lỗ khí bị tắc",
            "Nụ tắt, khói không chảy xuống",
            "Dọn tro, thông lỗ"
          ],
          [
            "Lư không hợp",
            "Nụ cháy mà không thành thác",
            "Dùng lư cho nụ thác khói"
          ]
        ]
      },
      {
        "type": "p",
        "text": "Không phải lần tắt nào cũng do người đốt. Đã kiểm tra đủ mà vẫn không cháy, bạn nhắn shop."
      },
      {
        "type": "h2",
        "text": "4. Bảo quản than và nụ trầm cho khỏi ẩm"
      },
      {
        "type": "img",
        "src": "/articles/dot-than-va-nu-tram-khong-bi-tat/bao-quan-than-va-nu-tram.webp",
        "alt": "Than xông và nụ trầm cất kín ở chỗ khô ráo",
        "width": 1280,
        "height": 720
      },
      {
        "type": "li",
        "text": "Lấy xong thì đóng kín: cho vào túi zip hoặc hộp kín."
      },
      {
        "type": "li",
        "text": "Để nơi khô, không đặt sát nền nhà, bồn rửa hay nhà tắm."
      },
      {
        "type": "li",
        "text": "Tránh nắng gắt và không để sát bếp."
      },
      {
        "type": "li",
        "text": "Cất riêng viên đã ẩm, đừng trộn với viên còn khô."
      },
      {
        "type": "li",
        "text": "Thấy ẩm, mốc, biến dạng hay mùi lạ thì không dùng."
      },
      {
        "type": "h2",
        "text": "5. An toàn khi đốt than và nụ trầm"
      },
      {
        "type": "h3",
        "text": "Với than xông"
      },
      {
        "type": "li",
        "text": "Than cháy sinh khí CO không màu, không mùi. Khi đốt phải mở hết cửa, không đốt trong phòng đóng kín, không đốt rồi đi ngủ."
      },
      {
        "type": "li",
        "text": "Ai thấy nhức đầu, chóng mặt, buồn nôn thì ra ngay chỗ thoáng; không đỡ thì đi khám."
      },
      {
        "type": "li",
        "text": "Ở căn hộ, chung cư, khói dễ làm hệ thống báo cháy kêu: thảo dược xông nhà nên chuyển sang cách đun nước."
      },
      {
        "type": "li",
        "text": "Dùng kẹp và khay chịu nhiệt, không để than cháy mà không có người trông; đợi nguội hẳn mới đổ."
      },
      {
        "type": "h3",
        "text": "Với nụ trầm"
      },
      {
        "type": "li",
        "text": "Đặt lư vững, xa rèm, giấy, vải; để xa trẻ em và thú cưng."
      },
      {
        "type": "li",
        "text": "Không rời mắt khi nụ đang cháy, không đốt khi đi ngủ hay sắp ra khỏi nhà."
      },
      {
        "type": "li",
        "text": "Giữ phòng thoáng; khó chịu với khói thì tắt và mở cửa."
      },
      {
        "type": "h2",
        "text": "6. Đốt đúng mà vẫn không cháy thì sao?"
      },
      {
        "type": "p",
        "text": "Than hoặc nụ không cháy dù đã đốt đúng hướng dẫn được hỗ trợ đổi trả trong 7 ngày kể từ ngày nhận hàng. Trường hợp này không cần còn nguyên như chưa dùng."
      },
      {
        "type": "li",
        "text": "Nhắn Zalo hoặc gọi 0933.458.485."
      },
      {
        "type": "li",
        "text": "Gửi video mở hộp quay rõ mã vận đơn, cùng ảnh hoặc video lúc nụ, than không cháy."
      },
      {
        "type": "li",
        "text": "Shop xác nhận rồi gửi hàng mới hoặc hoàn tiền."
      },
      {
        "type": "p",
        "text": "Điều kiện đầy đủ xem tại [chính sách đổi trả](/chinh-sach/chinh-sach-doi-tra)."
      },
      {
        "type": "h2",
        "text": "7. Sản phẩm trong bài"
      },
      {
        "type": "li",
        "text": "[Than Viên Tròn Xông Nhà](/san-pham/than-vien-xong-nha): 25.000đ gói 10 viên."
      },
      {
        "type": "li",
        "text": "[Nụ Trầm Hương Cao Cấp](/san-pham/nu-tram-huong): 159.000đ hộp 30 nụ."
      },
      {
        "type": "p",
        "text": "Cách xông nhà từng bước xem tại bài [Cách xông nhà cuối năm bằng thảo dược](/bai-viet/cach-xong-nha-cuoi-nam)."
      }
    ],
    "notes": [
      "Người viết: Nguyễn Tuấn Kiệt, Ayoya Shop. Điện thoại/Zalo: 0933.458.485.",
      "Bài viết hướng dẫn cách dùng và cất giữ sản phẩm, không thay thế tư vấn y tế hoặc hướng dẫn phòng cháy chữa cháy."
    ]
  },
  {
    "slug": "mot-goi-xong-nha-dung-may-lan",
    "title": "Một gói thảo dược xông nhà dùng được mấy lần?",
    "seoTitle": "Một gói thảo dược xông nhà dùng được mấy lần? Giải đáp",
    "description": "Một gói thảo dược xông nhà dùng được mấy lần? Xem cách dùng, bảo quản, giá gói lẻ và combo Như Ý – Cát Tường. Chọn đúng sản phẩm tại Ayoya Shop.",
    "published": "2026-11-28",
    "productIds": [
      "thao-moc-xong-nha"
    ],
    "lead": "Một gói Thảo Dược Xông Nhà Như Ý – Cát Tường dùng cho một lần xông. Bạn dùng trọn gói cho mỗi lần, không chia nhỏ, để đủ định lượng của sản phẩm.",
    "hero": {
      "src": "/articles/mot-goi-xong-nha-dung-may-lan/mot-goi-thao-duoc-xong-nha-250g.webp",
      "alt": "Một gói thảo dược xông nhà Như Ý – Cát Tường 250g",
      "width": 1280,
      "height": 853
    },
    "blocks": [
      {
        "type": "p",
        "text": "Vậy xông nhà mấy lần thì đủ? Nên mua gói lẻ hay combo? Mở túi rồi bảo quản thế nào? Bài này trả lời từng câu, và giúp bạn phân biệt gói xông nhà với gói xông tắm Mộc An để khỏi mua nhầm."
      },
      {
        "type": "h2",
        "text": "1. Một gói thảo dược xông nhà dùng được mấy lần?"
      },
      {
        "type": "p",
        "text": "Câu trả lời là một gói cho một lần xông. Mỗi gói 250g, phối từ 38 vị thảo mộc."
      },
      {
        "type": "li",
        "text": "Mỗi gói có sẵn 1 khay nhôm, 2 viên than, nụ trầm hương và 1 Phong Long Phù."
      },
      {
        "type": "li",
        "text": "Mỗi đơn tặng 1 thẻ rùa phong thủy, kèm 1 tờ hướng dẫn sử dụng và 1 menu, dù mua mấy gói."
      },
      {
        "type": "p",
        "text": "Một gói dùng một lần không có nghĩa là phải xông nhiều ngày liền. Xông bao nhiêu lần là tùy nhu cầu, nếp nhà và sinh hoạt của mỗi gia đình."
      },
      {
        "type": "h2",
        "text": "2. Xông nhà mấy lần thì đủ?"
      },
      {
        "type": "p",
        "text": "Không có số lần bắt buộc cho mọi nhà. Bạn chọn theo nhu cầu."
      },
      {
        "type": "h3",
        "text": "2.1. Xông theo liệu trình 4 gói"
      },
      {
        "type": "p",
        "text": "Shop khuyên dùng đủ liệu trình 4 gói, mỗi lần cách nhau 3 – 4 ngày: tổng cộng 4 gói cho 4 lần xông. Nếu không có nhu cầu xông nhiều lần, bạn không nhất thiết mua đủ 4 gói."
      },
      {
        "type": "h3",
        "text": "2.2. Xông theo dịp"
      },
      {
        "type": "li",
        "text": "Trước Tết: xông sau khi đã dọn dẹp xong."
      },
      {
        "type": "li",
        "text": "Khi về nhà mới: làm theo nếp của gia đình."
      },
      {
        "type": "li",
        "text": "Trước ngày khai trương: dọn sạch và để mặt bằng thơm mùi thảo mộc trước khi đón khách."
      },
      {
        "type": "p",
        "text": "Nếu chỉ làm một lần cho một dịp, một gói là đủ."
      },
      {
        "type": "h2",
        "text": "3. Bảo quản thảo dược xông nhà"
      },
      {
        "type": "h3",
        "text": "3.1. Khi chưa mở túi"
      },
      {
        "type": "li",
        "text": "Để nơi khô ráo, thoáng mát, tránh nắng chiếu trực tiếp."
      },
      {
        "type": "li",
        "text": "Không để gần bếp, nhà tắm hay chỗ ẩm."
      },
      {
        "type": "li",
        "text": "Không để cạnh đồ có mùi mạnh làm lẫn hương."
      },
      {
        "type": "h3",
        "text": "3.2. Khi đã mở túi"
      },
      {
        "type": "li",
        "text": "Gói kín miệng túi, hoặc cho vào túi zip, hộp kín."
      },
      {
        "type": "li",
        "text": "Đặt lại chỗ khô ráo, thoáng mát."
      },
      {
        "type": "li",
        "text": "Không dùng nếu thảo dược ẩm mốc, đổi khác hoặc có mùi lạ."
      },
      {
        "type": "p",
        "text": "Tốt nhất là dùng hết gói ngay khi mở."
      },
      {
        "type": "h3",
        "text": "3.3. Hạn sử dụng"
      },
      {
        "type": "p",
        "text": "Thảo Dược Xông Nhà Như Ý – Cát Tường có hạn sử dụng 12 tháng."
      },
      {
        "type": "h2",
        "text": "4. Nên mua gói lẻ hay combo?"
      },
      {
        "type": "p",
        "text": "Xông một lần thì gói lẻ là đủ. Nếu theo lịch 4 lần hoặc muốn để sẵn cho dịp khác, mua combo rẻ hơn."
      },
      {
        "type": "img",
        "src": "/articles/mot-goi-xong-nha-dung-may-lan/goi-le-va-combo-thao-duoc-xong-nha.webp",
        "alt": "Các lựa chọn gói lẻ và combo thảo dược xông nhà của Ayoya Shop",
        "width": 1280,
        "height": 720
      },
      {
        "type": "table",
        "rows": [
          [
            "Loại",
            "Giá bán",
            "Trung bình mỗi gói",
            "So với mua lẻ"
          ],
          [
            "1 gói dùng thử",
            "70.000đ",
            "70.000đ",
            "–"
          ],
          [
            "Combo 3 gói",
            "204.000đ",
            "68.000đ",
            "Tiết kiệm 6.000đ"
          ],
          [
            "5 gói",
            "325.000đ",
            "65.000đ",
            "Tiết kiệm 25.000đ"
          ]
        ]
      },
      {
        "type": "p",
        "text": "Mỗi gói trong combo đều có đủ khay nhôm, 2 viên than, nụ trầm hương và Phong Long Phù. Thẻ rùa, tờ hướng dẫn và menu thì mỗi đơn một bản."
      },
      {
        "type": "h3",
        "text": "Nên chọn loại nào?"
      },
      {
        "type": "li",
        "text": "1 gói: dùng thử, hoặc chỉ xông một dịp."
      },
      {
        "type": "li",
        "text": "Combo 3 gói: nhà có nhu cầu xông hơn một lần."
      },
      {
        "type": "li",
        "text": "5 gói: đủ cho lịch 4 lần và còn một gói dự phòng."
      },
      {
        "type": "p",
        "text": "Chỉ nên mua số gói bạn dùng hết trong hạn sử dụng. Phí giao hàng tùy địa chỉ và khối lượng kiện, bạn xem tổng tiền ở bước đặt hàng. Giá từng bộ và phí giao theo khu vực có trong bài [xông nhà bằng thảo dược giá bao nhiêu](/bai-viet/xong-nha-thao-duoc-gia-bao-nhieu)."
      },
      {
        "type": "p",
        "text": "[Xem và đặt Thảo Dược Xông Nhà Như Ý – Cát Tường](/san-pham/thao-moc-xong-nha)"
      },
      {
        "type": "h2",
        "text": "5. Phân biệt gói xông nhà và gói xông tắm Mộc An"
      },
      {
        "type": "p",
        "text": "Các gói này đều là thảo mộc khô đóng túi nhưng dùng vào việc khác nhau, nên bạn đọc kỹ tên trước khi đặt."
      },
      {
        "type": "img",
        "src": "/articles/mot-goi-xong-nha-dung-may-lan/phan-biet-goi-xong-nha-va-xong-tam-moc-an.webp",
        "alt": "Gói thảo dược xông nhà Như Ý – Cát Tường và gói xông tắm cơ thể Mộc An",
        "width": 1280,
        "height": 720
      },
      {
        "type": "h3",
        "text": "5.1. Thảo Dược Xông Nhà Như Ý – Cát Tường"
      },
      {
        "type": "p",
        "text": "Dùng để xông không gian nhà cửa. 38 vị thảo mộc, 250g một gói, hạn sử dụng 12 tháng, giá gói lẻ 70.000đ."
      },
      {
        "type": "h3",
        "text": "5.2. Trầm Hương Xông Nhà Như Ý – Cát Tường"
      },
      {
        "type": "p",
        "text": "Cũng để xông nhà, lấy trầm hương làm chủ đạo. Trong gói có sẵn 1 Linh Phù, 1 rùa phong thủy, nụ trầm hương, 1 cây than (10 viên) và khay xông. Giá 125.000đ, hạn sử dụng 12 tháng."
      },
      {
        "type": "p",
        "text": "Gói này xông trên than. Mở hết cửa khi xông; than cháy sinh khí CO nên không đốt trong phòng đóng kín. Ở căn hộ, chung cư dễ làm hệ thống báo cháy kêu, bạn nên dùng gói thảo dược và xông bằng cách đun nước."
      },
      {
        "type": "p",
        "text": "[Xem Trầm Hương Xông Nhà Như Ý – Cát Tường](/san-pham/tram-huong-xong-nha)"
      },
      {
        "type": "h3",
        "text": "5.3. Thảo Dược Xông & Tắm Cơ Thể Mộc An"
      },
      {
        "type": "p",
        "text": "Dùng để xông và tắm cơ thể, không phải để xông nhà. 21 vị thảo mộc, nấu cùng 5 – 6 lít nước. Giá gói lẻ 43.000đ, combo 3 gói 125.000đ, 4 gói 160.000đ."
      },
      {
        "type": "li",
        "text": "Mỗi gói tặng kèm trà gừng. Mua từ 4 gói trở lên được tặng thêm 1 thẻ rùa phong thủy."
      },
      {
        "type": "li",
        "text": "Một gói cho một lần xông và tắm; muốn dùng nhẹ hơn có thể chia 2 – 3 lần."
      },
      {
        "type": "li",
        "text": "Không xông quá 3 lần mỗi tuần, không xông khi vừa ăn no, đang say hoặc sốt cao."
      },
      {
        "type": "li",
        "text": "Phụ nữ mang thai hoặc sau sinh, người có bệnh nền nên hỏi người có chuyên môn trước."
      },
      {
        "type": "li",
        "text": "Hạn sử dụng 18 tháng; mở túi rồi nên dùng trong 3 tháng."
      },
      {
        "type": "p",
        "text": "[Xem Thảo Dược Xông & Tắm Cơ Thể Mộc An](/san-pham/la-xong-moc-an)"
      },
      {
        "type": "h3",
        "text": "5.4. So sánh nhanh"
      },
      {
        "type": "table",
        "rows": [
          [
            "Tiêu chí",
            "Như Ý – Cát Tường",
            "Trầm Hương Như Ý",
            "Mộc An"
          ],
          [
            "Dùng để",
            "Xông nhà",
            "Xông nhà",
            "Xông và tắm"
          ],
          [
            "Cách dùng",
            "Trên than hoặc đun nước",
            "Trên than",
            "Nấu nước"
          ],
          [
            "Giá lẻ",
            "70.000đ",
            "125.000đ",
            "43.000đ"
          ],
          [
            "Hạn dùng",
            "12 tháng",
            "12 tháng",
            "18 tháng"
          ]
        ]
      },
      {
        "type": "h2",
        "text": "6. Câu hỏi thường gặp"
      },
      {
        "type": "h3",
        "text": "Một gói xông nhà dùng được mấy lần?"
      },
      {
        "type": "p",
        "text": "Một gói cho một lần xông, dùng trọn gói."
      },
      {
        "type": "h3",
        "text": "Một liệu trình cần bao nhiêu gói?"
      },
      {
        "type": "p",
        "text": "4 gói, mỗi lần cách nhau 3 – 4 ngày. Đây là lịch shop khuyên dùng, không bắt buộc."
      },
      {
        "type": "h3",
        "text": "Mở túi rồi có để dành được không?"
      },
      {
        "type": "p",
        "text": "Được nếu gói kín và để nơi khô ráo, nhưng nên dùng sớm. Thảo dược ẩm mốc hay có mùi lạ thì bỏ."
      },
      {
        "type": "h3",
        "text": "Mua 5 gói có lợi không?"
      },
      {
        "type": "p",
        "text": "Trung bình còn 65.000đ một gói, rẻ hơn mua lẻ 70.000đ. Chỉ cần một lần thì mua gói lẻ."
      },
      {
        "type": "h3",
        "text": "Gói xông nhà dùng để xông tắm được không?"
      },
      {
        "type": "p",
        "text": "Không. Muốn xông và tắm cơ thể, bạn chọn gói Mộc An."
      },
      {
        "type": "h2",
        "text": "7. Kết luận"
      },
      {
        "type": "p",
        "text": "Một gói thảo dược xông nhà dùng cho một lần xông. Cần một dịp thì mua gói lẻ; theo lịch nhiều lần thì combo 3 gói hoặc 5 gói tiết kiệm hơn. Nhớ chọn đúng gói: xông nhà và xông tắm là hai sản phẩm khác nhau."
      },
      {
        "type": "p",
        "text": "Cách xông từng bước, giờ nên xông và bài khấn xem tại bài [Cách xông nhà cuối năm bằng thảo dược](/bai-viet/cach-xong-nha-cuoi-nam)."
      }
    ],
    "notes": [
      "Người viết: Nguyễn Tuấn Kiệt, Ayoya Shop. Điện thoại/Zalo: 0933.458.485. Địa chỉ: 6A/3 Nguyễn Du, Phường Bình Hòa, TP.HCM. Email: ayoyashop@gmail.com.",
      "Bài viết không thay thế tư vấn y tế chuyên môn."
    ]
  },
  {
    "slug": "cach-xong-nha-cuoi-nam",
    "title": "Cách xông nhà cuối năm bằng thảo dược: hướng dẫn từng bước đón Tết",
    "seoTitle": "Cách xông nhà cuối năm đón Tết: 2 cách, từng bước",
    "description": "Cách xông nhà cuối năm bằng thảo dược: chuẩn bị, xông trên than hoặc đun nước, giờ nên xông, bài khấn và lưu ý an toàn. Xem hướng dẫn tại Ayoya Shop.",
    "published": "2026-11-28",
    "productIds": [
      "thao-moc-xong-nha"
    ],
    "hero": {
      "src": "/articles/cach-xong-nha-cuoi-nam/goi-thao-duoc-xong-nha-nhu-y-cat-tuong.webp",
      "alt": "Gói thảo dược xông nhà Như Ý – Cát Tường của Ayoya Shop",
      "width": 1280,
      "height": 720
    },
    "blocks": [
      {
        "type": "p",
        "text": "Xông nhà là phong tục lâu đời của người Việt. Cuối năm, sau khi dọn dẹp, nhiều gia đình xông nhà bằng thảo dược để đón Tết. Theo quan niệm phong thủy dân gian, đây là cách thanh tẩy uế khí, xua điều không may và cầu một năm mới bình an, hanh thông."
      },
      {
        "type": "p",
        "text": "Vậy cách xông nhà cuối năm thế nào cho đúng? Cần chuẩn bị gì, nên xông lúc nào, khấn ra sao và phải cẩn thận điều gì? Ayoya Shop hướng dẫn bạn từng bước dưới đây."
      },
      {
        "type": "h2",
        "text": "1. Xông nhà cuối năm có ý nghĩa gì?"
      },
      {
        "type": "p",
        "text": "Với nhiều gia đình, xông nhà là lúc gác lại chuyện cũ và đón khởi đầu mới. Ngoài dịp cuối năm và Tết, người ta còn xông khi về nhà mới, khai trương văn phòng, cửa hàng, hoặc sau khi đi dự tang lễ về."
      },
      {
        "type": "p",
        "text": "Về sinh hoạt, đây cũng là dịp cả nhà dọn dẹp, mở cửa cho thoáng và để hương thảo mộc lan trong từng phòng."
      },
      {
        "type": "h2",
        "text": "2. Xông nhà cuối năm cần chuẩn bị những gì?"
      },
      {
        "type": "h3",
        "text": "2.1. Thảo dược xông nhà"
      },
      {
        "type": "p",
        "text": "[Thảo Dược Xông Nhà Như Ý – Cát Tường](/san-pham/thao-moc-xong-nha) gồm 38 vị thuốc nam và thuốc bắc, khối lượng 250g một gói. Mỗi gói có sẵn 1 khay nhôm, 2 viên than, nụ trầm hương và 1 Phong Long Phù. Mỗi đơn tặng 1 thẻ rùa vàng phong thủy, kèm 1 tờ hướng dẫn sử dụng và 1 menu, dù mua mấy gói."
      },
      {
        "type": "img",
        "src": "/articles/cach-xong-nha-cuoi-nam/thao-duoc-xong-nha-tren-met-tre.webp",
        "alt": "Thảo dược xông nhà trải trên mẹt tre",
        "width": 1280,
        "height": 853
      },
      {
        "type": "li",
        "text": "Thành phần tiêu biểu: bột trầm hương, bách xanh, sả, vỏ bưởi, quế, đại hồi, thảo quả, kim ngân, bạch chỉ, hương nhu, ngải cứu, kinh giới, quế chi, cùng nhóm thảo mộc có gai theo phong thủy dân gian và các loại gỗ, lá thơm khác."
      },
      {
        "type": "li",
        "text": "Nguồn gốc: trầm hương thu hái tại Tiên Phước, Quảng Nam."
      },
      {
        "type": "li",
        "text": "Liều lượng: một gói cho một lần xông."
      },
      {
        "type": "li",
        "text": "Hạn sử dụng 12 tháng; bảo quản nơi khô ráo, thoáng mát."
      },
      {
        "type": "h3",
        "text": "2.2. Dụng cụ"
      },
      {
        "type": "li",
        "text": "Xông trên than: mỗi gói đã có 1 khay nhôm và 2 viên than; chuẩn bị thêm đế lót chịu nhiệt, kẹp gắp than và quạt tay."
      },
      {
        "type": "li",
        "text": "Xông bằng nước: một nồi có nắp, 2 – 3 lít nước sạch, bếp đun, lót tay cách nhiệt."
      },
      {
        "type": "h3",
        "text": "2.3. Dọn nhà trước khi xông"
      },
      {
        "type": "li",
        "text": "Quét dọn, lau các bề mặt, gom rác."
      },
      {
        "type": "li",
        "text": "Mở tất cả cửa chính và cửa sổ. Theo quan niệm dân gian, mở cửa để đón vượng khí; về an toàn, mở cửa để thoáng và tránh ngạt khói."
      },
      {
        "type": "li",
        "text": "Bật hết đèn trong nhà để tăng dương khí, theo lệ xông nhà."
      },
      {
        "type": "li",
        "text": "Cất rèm, giấy và đồ dễ cháy ra xa chỗ đặt lò; đưa trẻ nhỏ, vật nuôi sang chỗ khác."
      },
      {
        "type": "h2",
        "text": "3. Hướng dẫn cách xông nhà cuối năm bằng thảo dược"
      },
      {
        "type": "p",
        "text": "Xông trên than là cách chính. Cách đun nước thường dùng cho căn hộ, chung cư, để khói không làm hệ thống báo cháy kêu."
      },
      {
        "type": "h3",
        "text": "Cách 1 (ưu tiên): xông thảo dược trên than hồng"
      },
      {
        "type": "li",
        "text": "Đốt than cho đỏ hồng đều. Với than viên, khò đều mặt than khoảng 40 – 60 giây."
      },
      {
        "type": "li",
        "text": "Đặt than vào lò, rồi đặt thảo dược lên trên cho cháy tự nhiên. Bỏ từng ít một để than không tắt."
      },
      {
        "type": "li",
        "text": "Cho Phong Long Phù kèm trong gói vào đốt cùng thuốc xông."
      },
      {
        "type": "li",
        "text": "Mang khay than đi khắp nhà theo thứ tự từ trong ra ngoài."
      },
      {
        "type": "li",
        "text": "Có thể dùng quạt tay hoặc quạt gió đẩy khói đến góc khuất, chỗ ẩm thấp. Quạt nhẹ để tàn than không bay."
      },
      {
        "type": "h3",
        "text": "Cách 2: đun nước thảo dược, dành cho căn hộ, chung cư"
      },
      {
        "type": "img",
        "src": "/articles/cach-xong-nha-cuoi-nam/xong-nha-bang-nuoc-thao-duoc.webp",
        "alt": "Nồi nước thảo dược đun để xông nhà",
        "width": 1280,
        "height": 720
      },
      {
        "type": "li",
        "text": "Lấy nụ trầm hương (đã để sẵn trong gói xông) và Phong Long Phù ra đốt riêng, không cho vào nồi."
      },
      {
        "type": "li",
        "text": "Cho một gói thảo dược vào nồi, đổ 2 – 3 lít nước, đậy nắp và đun sôi."
      },
      {
        "type": "li",
        "text": "Sau khi nước sôi 5 – 7 phút, mang nồi đi quanh nhà, xông từ trong ra ngoài, từ trên xuống dưới."
      },
      {
        "type": "li",
        "text": "Nồi rất nóng: dùng lót tay dày, đi chậm, dọn lối đi trước và không để trẻ nhỏ đứng gần."
      },
      {
        "type": "h3",
        "text": "Xông xong làm gì"
      },
      {
        "type": "li",
        "text": "Theo lệ, lấy muối ném mạnh trước nhà, cửa hàng hoặc văn phòng."
      },
      {
        "type": "li",
        "text": "Đợi than và tro nguội hẳn, rồi bỏ tro thuốc xông ra bên ngoài nhà."
      },
      {
        "type": "h2",
        "text": "4. Xông nhà cuối năm vào ngày nào, giờ nào?"
      },
      {
        "type": "p",
        "text": "Nhiều gia đình xông sau khi đã dọn dẹp, trong những ngày cuối tháng Chạp, thường từ sau ngày 23 đến trước giao thừa."
      },
      {
        "type": "p",
        "text": "Giờ nên xông là sáng sớm hoặc chiều tối. Theo lệ xưa, nên chọn giờ hoàng đạo của ngày xông."
      },
      {
        "type": "h3",
        "text": "Bài khấn khi xông nhà"
      },
      {
        "type": "p",
        "text": "Cho Phong Long Phù vào lò than đốt cùng thuốc xông, di chuyển khắp nhà rồi khấn:"
      },
      {
        "type": "quote",
        "text": "“Ba hồn bảy vía, ba hồn chín vía quanh đây, vía lành thì giữ, vía dữ mời đi. Tống khứ hung khí, uế khí, yêu khí, tà khí, cởi dị phong long, tiêu sản, ma cũ, ma mới, người quá khứ, khô cốt cấp cấp tẩu tán…”"
      },
      {
        "type": "h2",
        "text": "5. Xông nhà ở chung cư cần lưu ý gì?"
      },
      {
        "type": "img",
        "src": "/articles/cach-xong-nha-cuoi-nam/xong-nha-chung-cu.webp",
        "alt": "Phòng khách căn hộ mở cửa thông thoáng trước khi xông nhà",
        "width": 1280,
        "height": 720
      },
      {
        "type": "li",
        "text": "Dùng cách đun nước, để khói không làm hệ thống báo cháy kêu."
      },
      {
        "type": "li",
        "text": "Xem quy định phòng cháy của ban quản lý trước khi làm."
      },
      {
        "type": "li",
        "text": "Không che đầu báo khói, không tắt thiết bị báo cháy."
      },
      {
        "type": "li",
        "text": "Mở cửa ban công và cửa sổ trong lúc xông và một lúc sau đó."
      },
      {
        "type": "h2",
        "text": "6. Lưu ý an toàn khi xông nhà bằng thảo dược"
      },
      {
        "type": "h3",
        "text": "6.1. Khi đốt than"
      },
      {
        "type": "li",
        "text": "Than cháy sinh khí CO không màu, không mùi, có thể gây ngộ độc. Không đốt than trong phòng đóng kín."
      },
      {
        "type": "li",
        "text": "Không để lò than cháy khi không có người trông, không đốt rồi đi ngủ."
      },
      {
        "type": "li",
        "text": "Ai thấy nhức đầu, chóng mặt, buồn nôn thì ra ngay chỗ thoáng; không đỡ thì đi khám."
      },
      {
        "type": "li",
        "text": "Không dùng tay trần chạm vào than đang cháy hoặc vừa tắt."
      },
      {
        "type": "h3",
        "text": "6.2. Ai nên tránh khói và hơi thảo dược"
      },
      {
        "type": "li",
        "text": "Người bị hen suyễn hoặc bệnh hô hấp."
      },
      {
        "type": "li",
        "text": "Người dị ứng, nhạy với mùi hương ([khuyến cáo của Hội Phổi Hoa Kỳ về hương liệu](https://www.lung.org/clean-air/indoor-air/indoor-air-pollutants/fragrances), tiếng Anh)."
      },
      {
        "type": "li",
        "text": "Phụ nữ mang thai, trẻ nhỏ và người cao tuổi."
      },
      {
        "type": "h3",
        "text": "6.3. Dùng đúng cách"
      },
      {
        "type": "li",
        "text": "Chỉ dùng để xông không gian; không uống, ngâm hay đắp lên da."
      },
      {
        "type": "li",
        "text": "Không hít trực tiếp khói hoặc hơi đậm đặc."
      },
      {
        "type": "li",
        "text": "Chỉ dùng một gói cho mỗi lần xông."
      },
      {
        "type": "h2",
        "text": "7. Chọn gói thảo dược xông nhà nào để đón Tết?"
      },
      {
        "type": "h3",
        "text": "7.1. Gói Thảo Dược Xông Nhà Như Ý – Cát Tường"
      },
      {
        "type": "p",
        "text": "Giá 70.000đ một gói, 204.000đ combo 3 gói, 325.000đ 5 gói. Mỗi gói 250g, có sẵn 1 khay nhôm, 2 viên than, nụ trầm hương và 1 Phong Long Phù. Mỗi đơn tặng thêm 1 thẻ rùa phong thủy. Xem thêm [giá gói và phí giao](/bai-viet/xong-nha-thao-duoc-gia-bao-nhieu)."
      },
      {
        "type": "p",
        "text": "[Xem gói thảo dược xông nhà Như Ý – Cát Tường](/san-pham/thao-moc-xong-nha)"
      },
      {
        "type": "h3",
        "text": "7.2. Trọn bộ Xông Nhà Đón Tết"
      },
      {
        "type": "img",
        "src": "/articles/cach-xong-nha-cuoi-nam/tron-bo-xong-nha-don-tet.webp",
        "alt": "Trọn bộ Xông Nhà Đón Tết của Ayoya Shop",
        "width": 1280,
        "height": 853
      },
      {
        "type": "p",
        "text": "Bộ giá 182.000đ, gồm 1 gói thảo dược xông nhà, 10 viên than và 1 chai nước lau bàn thờ."
      },
      {
        "type": "p",
        "text": "[Xem trọn bộ Xông Nhà Đón Tết](/bo-qua-tet)"
      },
      {
        "type": "p",
        "text": "Khi nhận hàng, bạn nên đồng kiểm tình trạng và số lượng cùng nhân viên giao hàng trước khi trả tiền. Điều kiện đổi trả trong 7 ngày xem tại [chính sách đổi trả](/chinh-sach/chinh-sach-doi-tra)."
      },
      {
        "type": "h2",
        "text": "8. Câu hỏi thường gặp về cách xông nhà cuối năm"
      },
      {
        "type": "h3",
        "text": "Xông nhà cuối năm có nhất thiết phải dùng than không?"
      },
      {
        "type": "p",
        "text": "Xông trên than là cách chính. Nếu ở căn hộ, chung cư, bạn đun thảo dược với nước theo cách 2."
      },
      {
        "type": "h3",
        "text": "Một gói đun với bao nhiêu nước?"
      },
      {
        "type": "p",
        "text": "Một gói đun với 2 – 3 lít nước. Sau khi sôi 5 – 7 phút thì bắt đầu mang nồi đi xông."
      },
      {
        "type": "h3",
        "text": "Một lần xông dùng mấy gói?"
      },
      {
        "type": "p",
        "text": "Một gói cho một lần xông."
      },
      {
        "type": "h3",
        "text": "Có nên xông nhà vào ngày 30 Tết không?"
      },
      {
        "type": "p",
        "text": "Được, nếu hợp với nếp nhà và lịch sinh hoạt. Không bắt buộc phải đúng ngày này."
      },
      {
        "type": "h3",
        "text": "Người bị hen suyễn có nên ở trong phòng khi xông nhà không?"
      },
      {
        "type": "p",
        "text": "Không nên, kể cả khi xông bằng cách đun nước."
      },
      {
        "type": "h2",
        "text": "9. Kết luận"
      },
      {
        "type": "p",
        "text": "Xông nhà cuối năm không cần cầu kỳ: dọn nhà sạch, mở cửa, chọn cách phù hợp và giữ an toàn. Theo cách nghĩ của người xưa, xông nhà chỉ là điều kiện “cần”, góp phần làm nhẹ những điều không may; điều kiện “đủ” nằm ở cách mình sống và tạo phước, không phải cứ xông là gặp ngay điều lành."
      },
      {
        "type": "p",
        "text": "Nếu đang chuẩn bị đón Tết, bạn có thể xem các [sản phẩm thảo mộc của Ayoya Shop](/thao-moc). Chúc gia đình bạn đón năm mới sạch sẽ, ấm áp và an yên."
      }
    ],
    "notes": [
      "Người viết: Nguyễn Tuấn Kiệt, Ayoya Shop. Điện thoại/Zalo: 0933.458.485. Địa chỉ: 6A/3 Nguyễn Du, Phường Bình Hòa, TP.HCM. Email: ayoyashop@gmail.com.",
      "Bài viết không thay thế tư vấn y tế hoặc hướng dẫn phòng cháy chữa cháy."
    ]
  }
];

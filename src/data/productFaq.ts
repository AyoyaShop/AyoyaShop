// Short answer shown at the top of a product page, and whether to show its price table. Approved by the shop.
export const PRODUCT_SUMMARY: Record<string, string> = {
  'dau-vo':
    'Dầu Xoa Bóp Võ Thuật Cổ Truyền Bình Định là dầu xoa ngoài da ngâm cốt rượu, nhiều người cũng gọi là rượu xoa bóp. Chai 100ml giá 79.000đ, 2 chai 153.000đ, chai 500ml 370.000đ. Công thức từ võ đường Hồng Khanh, Bình Định, từ năm 1983; sản xuất tại Hoài Nhơn. Không uống; không dùng cho phụ nữ mang thai, trẻ dưới 30 tháng, người có tiền sử động kinh hoặc co giật. Giao TP.HCM và Bình Dương 1 – 2 ngày làm việc, miền Nam 2 – 4 ngày, miền Trung, Tây Nguyên, miền Bắc 3 – 7 ngày.',
  'thao-moc-xong-nha':
    'Thảo Dược Xông Nhà Như Ý - Cát Tường là gói hơn 38 vị thảo mộc dùng để xông không gian nhà ở, cửa hàng. Giá 70.000đ một gói 250g, có sẵn khay nhôm, 2 viên than, nụ trầm hương và 1 Phong Long Phù. Xông được trên than hoặc đun nước. Đun nước thì sau khi sôi 5 – 7 phút là mang đi xông. AYOYA ở 6A/3 Nguyễn Du, Phường Bình Hòa, TP.HCM, giao hàng nhiều tỉnh thành: TP.HCM và Bình Dương 1 – 2 ngày làm việc, miền Nam 2 – 4 ngày, miền Trung, Tây Nguyên, miền Bắc 3 – 7 ngày.'
};

// Price tables whose unit is not "one pack": column titles, and how many units each option holds.
export const PRICE_TABLE_UNITS: Record<string, { option: string; per: string; counts: Record<string, number> }> = {
  'dau-vo': {
    option: 'Loại',
    per: 'Tính ra mỗi 100ml',
    counts: { 'Chai 100ml': 1, '2 Chai 100ml': 2, 'Chai 500ml': 5 }
  }
};

// Answers to what buyers actually ask, approved by the shop. Do not add health or luck claims.
export const PRODUCT_FAQ: Record<string, { question: string; answer: string }[]> = {
  'dau-vo': [
    {
      question: 'Dầu xoa bóp có nóng không?',
      answer:
        'Dầu không nóng rát như các loại dầu nóng công nghiệp. Khi xoa bạn sẽ thấy ấm nhẹ lan dần, hơi the mát. Độ ấm đến từ lá bạc hà, đại hồi, gừng khô ngâm cùng các thảo dược khác; lá bạc hà còn cho cảm giác the mát. Cảm nhận mỗi người mỗi khác, tùy cơ địa và vùng da. Shop không dùng chất tạo nóng nhân tạo. Bạn xoa kỹ 5 – 10 phút, ngày 2 – 3 lần tại chỗ nhức mỏi để thảo mộc ngâm trong rượu thấm dần.'
    },
    {
      question: 'Ai không nên dùng dầu?',
      answer:
        'Phụ nữ mang thai, trẻ dưới 30 tháng tuổi và người có tiền sử động kinh hoặc co giật. Dầu chỉ xoa ngoài da, tuyệt đối không uống. Da nhạy cảm nên thử một ít ở mặt trong cánh tay trước.'
    },
    {
      question: 'Đây là dầu hay rượu xoa bóp?',
      answer: 'Sản phẩm tên là dầu xoa bóp, dược liệu ngâm trong rượu. Gọi là rượu xoa bóp cũng là chai này.'
    },
    {
      question: 'Dầu xoa bóp này có uống được không?',
      answer: 'Không. Tuyệt đối không uống, chỉ xoa ngoài da.'
    },
    {
      question: 'Tôi bị thoát vị, thoái hóa, tràn dịch khớp thì dùng dầu được không?',
      answer: 'Shop không khuyên thay bác sĩ được. Đây không phải thuốc. Bạn hỏi bác sĩ trước khi xoa lên vùng đang điều trị.'
    },
    {
      question: 'Mới bong gân, đang sưng thì có xoa dầu được không?',
      answer: 'Không xoa bóp, không bôi dầu lên chỗ đang sưng bầm. Nên đi khám.'
    },
    {
      question: 'Dùng dầu xoa bóp thế nào?',
      answer: 'Lắc đều, thoa lên da sạch và khô, xoa tròn nhẹ 5 – 10 phút, ngày 2 – 3 lần. Xong rửa tay.'
    },
    {
      question: 'Pha với dầu dừa hoặc dầu massage được không?',
      answer: 'Được. Bạn pha ra chén nhỏ, dùng đến đâu pha đến đó: 1 phần dầu xoa bóp với 1 đến 2 phần dầu dừa hoặc dầu massage. Đừng đổ dầu khác vào cả chai.'
    },
    {
      question: 'Xoa dầu bao lâu thì tắm được?',
      answer: 'Tốt nhất là tắm trước, lau khô, nghỉ 10 đến 15 phút rồi mới xoa. Nếu đã xoa thì chờ 1 đến 2 tiếng hãy tắm.'
    },
    {
      question: 'Dược liệu ngâm bao lâu rồi mới đóng chai?',
      answer: 'Dược liệu được ngâm 30 đến 45 ngày rồi mới đóng chai.'
    },
    {
      question: 'Dầu xoa bóp để được bao lâu?',
      answer: 'Hạn 36 tháng từ ngày sản xuất. Để nơi khô ráo, dưới 30°C. Quá hạn thì không dùng.'
    }
  ],
  'dau-goi-moc-an': [
    {
      question: 'Mới dùng thấy tóc rít, cứng hoặc lên gàu có bình thường không?',
      answer:
        'Dầu gội Mộc An là túi lọc thảo mộc không sulfate, không silicon. Khi chuyển từ dầu gội công nghiệp sang, trong 2 – 3 tuần đầu da đầu và tóc cần thời gian làm quen: chân tóc có thể hơi rít, tóc hơi cứng hoặc gàu hiện nhiều hơn. Bạn cứ gội đều 2 – 3 lần mỗi tuần, thường sau 2 – 3 tuần sẽ đỡ dần. Nếu dùng đúng cách nhiều lần mà tóc vẫn bết, dính thì có thể thảo mộc chưa hợp cơ địa của bạn; bạn nên ngưng dùng và nhắn Zalo để được tư vấn.'
    },
    {
      question: 'Làm sao cho tóc mượt hơn?',
      answer:
        'Hãm túi lọc với nước sôi như pha trà rồi lấy nước gội. Tóc dày hoặc dài thì gội 2 lần và xả thật kỹ 1 – 2 phút. Có thể dùng thêm dầu xả thiên nhiên.'
    },
    {
      question: 'Dầu gội này có giảm rụng tóc không?',
      answer:
        'Dầu gội Mộc An không phải thuốc trị rụng tóc và Shop không cam kết giảm rụng. Sản phẩm giúp làm sạch da đầu, loại bỏ dầu thừa và cặn bám, tạo nền để chân tóc khỏe hơn. Nếu rụng nhiều và kéo dài, bạn nên đi khám để tìm nguyên nhân.'
    }
  ],
  'than-vien-xong-nha': [
    {
      question: 'Than hay bị tắt thì đốt thế nào?',
      answer:
        'Dùng đồ khò, khò đều toàn mặt than khoảng 40 – 60 giây đến khi đỏ hồng rồi mới dùng. Đặt thảo dược hoặc nhũ hương từng chút nhỏ, đừng đặt nhiều một lúc vì than sẽ nguội và tắt. Bảo quản than nơi khô ráo, tránh ẩm. Đã làm đúng mà than vẫn không cháy, bạn nhắn Zalo để được đổi theo chính sách đổi trả.'
    }
  ],
  'nu-tram-huong': [
    {
      question: 'Nụ trầm hay tắt giữa chừng thì làm sao?',
      answer:
        'Nụ làm từ 95% bột trầm hương và 5% vỏ cây bời lời, không có phụ gia trợ cháy. Bạn châm đầu nụ đủ lâu cho cháy đỏ hồng, đến khi thấy khói đổ ngược xuống rồi mới đặt vào lư. Lỗ thông khí bên dưới lư phải thoáng, không bị tro cũ bít lại, vì thiếu không khí là nụ dễ tắt. Đã làm đúng mà vẫn không cháy, bạn nhắn Zalo để được đổi theo chính sách đổi trả.'
    }
  ],
  'thao-moc-xong-nha': [
    {
      question: 'Một gói xông nhà dùng được mấy lần?',
      answer:
        'Mỗi lần xông dùng 1 gói. Shop khuyên dùng đủ liệu trình 4 gói, mỗi lần cách nhau 3 – 4 ngày. Mở túi rồi thì bảo quản nơi khô ráo, thoáng mát.'
    },
    {
      question: 'Xông lúc nào?',
      answer: 'Nên xông sáng sớm hoặc chiều tối, mở cửa thông thoáng.'
    },
    {
      question: 'Chung cư sợ khói báo cháy thì sao?',
      answer:
        'Dùng cách đun nước: cho 1 gói vào nồi với 2 – 3 lít nước, đậy nắp đun sôi, sau 5 – 7 phút mang nồi xông quanh nhà, từ trong ra ngoài. Nụ trầm hương và Phong Long Phù đốt riêng.'
    },
    {
      question: 'Xông trên than thì làm thế nào?',
      answer: 'Đốt than cho đỏ hồng, đặt thảo dược và Phong Long Phù lên trên, mang đi khắp nhà từ trong ra ngoài.'
    },
    {
      question: 'Than không cháy thì sao?',
      answer:
        'Than không cháy dù đã đốt đúng hướng dẫn được đổi trả trong 7 ngày kể từ khi nhận hàng. Bạn gọi hoặc nhắn Zalo 0933.458.485, gửi video mở hàng.'
    },
    {
      question: 'Giao bao lâu?',
      answer:
        'TP.HCM và Bình Dương 1 – 2 ngày làm việc, tỉnh khác ở miền Nam 2 – 4 ngày, miền Trung, Tây Nguyên, miền Bắc 3 – 7 ngày. Không tính Chủ nhật, lễ, Tết.'
    }
  ],
  'la-xong-moc-an': [
    {
      question: 'Một gói xông và tắm dùng được mấy lần?',
      answer: 'Một gói dùng cho một lần xông và tắm. Muốn dùng nhẹ, bạn có thể chia làm 2 – 3 lần.'
    }
  ]
};

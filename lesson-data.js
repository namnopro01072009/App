/**
 * @typedef {'normal' | 'review' | 'hard'} LessonMode
 */

// @ts-nocheck
const LESSONS_DATA = {
  1: {
    normal: {
      1: {
        title: "Khái niệm",
        questionCountMin: 10,
        questionCountMax: 15,
        theory: [
          {
            heading: "Khái niệm HTML là gì?",
            text: "HTML (HyperText Markup Language) là ngôn ngữ đánh dấu siêu văn bản, dùng để xây dựng cấu trúc và nội dung cho trang web."
          },
          {
            heading: "Thẻ (Tag) và phần tử (Element)",
            text: "HTML dùng các thẻ đặt trong dấu < >. Nhiều thẻ có cặp thẻ mở và thẻ đóng (ví dụ <p>...</p>), tạo thành một phần tử HTML hoàn chỉnh."
          },
          {
            heading: "Thuộc tính (Attribute) của thẻ",
            text: "Thuộc tính cung cấp thông tin bổ sung cho thẻ, thường viết trong thẻ mở dạng tên=\"giá trị\" (ví dụ: href trong thẻ liên kết)."
          },
          {
            heading: "Vai trò của HTML so với CSS và JavaScript",
            text: "HTML tạo khung sườn và nội dung; CSS định dạng màu sắc, phông chữ, bố cục; JavaScript xử lý tương tác trên trang."
          },
          {
            heading: "Cấu trúc tổng quát một tài liệu HTML",
            text: "Trang HTML chuẩn bắt đầu bằng <!DOCTYPE html>, bao bọc bởi <html>, gồm <head> (thông tin cấu hình, tiêu đề) và <body> (nội dung hiển thị)."
          }
        ],
        questions: [
          {
            topic: "concept",
            type: "mcq",
            question: "Cụm từ đầy đủ của viết tắt HTML là gì?",
            options: [
              "HyperText Markup Language",
              "HighText Machine Language",
              "Hyperlink Text Mode Language",
              "Home Tool Markup Language"
            ],
            answerIndex: 0,
            explain: "HTML là viết tắt của HyperText Markup Language (ngôn ngữ đánh dấu siêu văn bản)."
          },
          {
            topic: "concept",
            type: "mcq",
            question: "Khái niệm nào mô tả đúng nhất bản chất của HTML?",
            options: [
              "Ngôn ngữ đánh dấu cấu trúc và nội dung trang web",
              "Ngôn ngữ lập trình cơ sở dữ liệu phía máy chủ",
              "Công cụ biên dịch mã máy cho hệ điều hành"
            ],
            answerIndex: 0,
            explain: "HTML là ngôn ngữ đánh dấu dùng để tổ chức cấu trúc và nội dung trên web."
          },
          {
            topic: "concept",
            type: "mcq",
            question: "Phát biểu nào sau đây KHÔNG đúng về HTML?",
            options: [
              "HTML là ngôn ngữ đánh dấu siêu văn bản",
              "HTML giúp trình duyệt nhận biết các thành phần nội dung",
              "HTML tự động thay thế hoàn toàn CSS trong mọi giao diện"
            ],
            answerIndex: 2,
            explain: "HTML không thay thế CSS; phần trình bày giao diện thường do CSS đảm nhận."
          },
          {
            topic: "concept",
            type: "mcq",
            question: "Chữ 'HyperText' trong HTML gợi ý tới đặc điểm nào?",
            options: [
              "Khả năng liên kết giữa các tài liệu/nội dung với nhau",
              "Khả năng nén video độ phân giải cao",
              "Khả năng mã hóa mật khẩu người dùng"
            ],
            answerIndex: 0,
            explain: "HyperText gắn liền với siêu liên kết nối các trang và nội dung web."
          },
          {
            topic: "tags",
            type: "mcq",
            question: "Trong cú pháp HTML, các thẻ thường được đặt trong cặp dấu nào?",
            options: ["Dấu ngoặc nhọn < >", "Dấu ngoặc vuông [ ]", "Dấu ngoặc nhọn { }"],
            answerIndex: 0,
            explain: "Thẻ HTML nằm trong cặp dấu < >, ví dụ <p> và </p>."
          },
          {
            topic: "tags",
            type: "mcq",
            question: "Cặp thẻ mở và thẻ đóng hợp lệ cho đoạn văn là cặp nào?",
            options: ["<p> và </p>", "<p> và <p>", "/p> và <p>"],
            answerIndex: 0,
            explain: "Thẻ mở là <p>, thẻ đóng có dấu gạch chéo / là </p>."
          },
          {
            topic: "tags",
            type: "mcq",
            question: "Thẻ mở + nội dung bên trong + thẻ đóng tạo thành khái niệm nào?",
            options: ["Phần tử HTML (Element)", "Biến môi trường", "Địa chỉ IP"],
            answerIndex: 0,
            explain: "Thẻ mở + nội dung + thẻ đóng tạo thành một phần tử (element) HTML."
          },
          {
            topic: "tags",
            type: "mcq",
            question: "Dấu hiệu nào thường phân biệt thẻ đóng với thẻ mở trong HTML?",
            options: [
              "Có dấu gạch chéo / trước tên thẻ (ví dụ </p>)",
              "Luôn viết bằng chữ hoa",
              "Luôn có dấu chấm than !"
            ],
            answerIndex: 0,
            explain: "Thẻ đóng thường bắt đầu bằng </ kèm tên thẻ."
          },
          {
            topic: "attributes",
            type: "mcq",
            question: "Thuộc tính (attribute) trong HTML dùng để làm gì?",
            options: [
              "Bổ sung thông tin hoặc cấu hình cho thẻ",
              "Thay thế hoàn toàn nội dung văn bản",
              "Tự động lưu file lên máy chủ"
            ],
            answerIndex: 0,
            explain: "Thuộc tính cung cấp thêm thông tin cho thẻ, đặt ngay ở thẻ mở."
          },
          {
            topic: "attributes",
            type: "mcq",
            question: "Thuộc tính của thẻ HTML thường được viết ở vị trí nào?",
            options: [
              "Bên trong thẻ mở",
              "Chỉ ở thẻ đóng có dấu /",
              "Bên ngoài thẻ <html>"
            ],
            answerIndex: 0,
            explain: "Thuộc tính được khai báo trong thẻ mở theo dạng tên=\"giá trị\"."
          },
          {
            topic: "attributes",
            type: "mcq",
            question: "Cách viết thuộc tính nào phổ biến trong HTML?",
            options: [
              "Dạng tên=\"giá trị\" ngay trong thẻ mở",
              "Dạng tên: giá trị ở cuối trang",
              "Dạng dấu sao * trước mỗi từ"
            ],
            answerIndex: 0,
            explain: "Thuộc tính thường viết dạng tên=\"giá trị\" bên trong thẻ mở."
          },
          {
            topic: "roles",
            type: "mcq",
            question: "Nếu ví trang web như một ngôi nhà, HTML tương ứng với phần nào?",
            options: [
              "Khung xương và các phòng/khu vực chức năng",
              "Lớp sơn màu và cách bài trí nội thất",
              "Hệ thống công tắc bật tắt tự động"
            ],
            answerIndex: 0,
            explain: "HTML tạo khung cấu trúc; màu sắc/bố cục là CSS; tương tác là JavaScript."
          },
          {
            topic: "roles",
            type: "mcq",
            question: "Việc đổi màu chữ, cỡ chữ và căn lề chủ yếu thuộc về công nghệ nào?",
            options: ["CSS", "HTML", "HTTP"],
            answerIndex: 0,
            explain: "CSS chịu trách nhiệm định dạng giao diện và thẩm mỹ cho trang web."
          },
          {
            topic: "roles",
            type: "mcq",
            question: "Khi muốn trang web phản hồi khi người dùng bấm nút hoặc tương tác động, ta dùng gì?",
            options: ["JavaScript", "Chỉ dùng mỗi HTML", "Chỉ dùng mỗi dấu comment"],
            answerIndex: 0,
            explain: "JavaScript thường dùng để xử lý tương tác và hành vi trên trang web."
          },
          {
            topic: "structure",
            type: "mcq",
            question: "Vùng nào của tài liệu HTML chứa nội dung hiển thị chính trên màn hình trang web?",
            options: ["<body>", "<head>", "<!DOCTYPE html>"],
            answerIndex: 0,
            explain: "Nội dung hiển thị cho người dùng nằm trong thẻ <body>."
          },
          {
            topic: "structure",
            type: "mcq",
            question: "Vùng <head> trong tài liệu HTML thường dùng để làm gì?",
            options: [
              "Chứa thông tin cấu hình, bảng mã và tiêu đề trang",
              "Chứa toàn bộ đoạn văn hiển thị chính",
              "Chứa nút bấm làm bài tập của người học"
            ],
            answerIndex: 0,
            explain: "<head> chứa thông tin mô tả/cấu hình của trang như <meta charset=\"UTF-8\"> và <title>."
          },
          {
            topic: "structure",
            type: "mcq",
            question: "Khai báo <!DOCTYPE html> đặt ở đầu tài liệu có ý nghĩa gì?",
            options: [
              "Cho trình duyệt biết đây là tài liệu HTML chuẩn",
              "Tạo một nút bấm màu xanh trên trang",
              "Xóa toàn bộ định dạng của trang"
            ],
            answerIndex: 0,
            explain: "<!DOCTYPE html> đứng ở đầu file giúp trình duyệt nhận diện chuẩn tài liệu HTML."
          },
          {
            topic: "structure",
            type: "mcq",
            question: "Nhận định nào sau đây ĐÚNG về cấu trúc một trang HTML?",
            options: [
              "Thường có <head> chứa thông tin trang và <body> chứa nội dung hiển thị",
              "Chỉ có duy nhất một thẻ không cần phân chia vùng",
              "Nội dung hiển thị luôn nằm ngoài thẻ <html>"
            ],
            answerIndex: 0,
            explain: "Trang HTML thường tổ chức với vùng <head> cho cấu hình và <body> cho nội dung hiển thị."
          }
        ]
      },
      2: {
        title: "Trình duyệt và cách hoạt động",
        questionCountMin: 10,
        questionCountMax: 15,
        theory: [
          {
            heading: "Trình duyệt web đọc HTML như thế nào?",
            text: "Trình duyệt tải file HTML, phân tích các thẻ từ trên xuống dưới và dựng thành cây cấu trúc để hiển thị lên màn hình."
          },
          {
            heading: "Tài nguyên liên kết kèm theo trang HTML",
            text: "Khi gặp đường dẫn tới ảnh, file CSS hoặc file JavaScript, trình duyệt tiếp tục gửi yêu cầu tải thêm các tài nguyên này."
          },
          {
            heading: "Xử lý khi gặp thẻ sai hoặc thiếu thẻ đóng",
            text: "Trình duyệt thường cố gắng tự suy đoán và sửa lỗi cấu trúc cơ bản để vẫn hiển thị trang, thay vì sập hoàn toàn."
          }
        ],
        questions: [
          {
            topic: "browser_render",
            type: "mcq",
            question: "Bước đầu tiên trình duyệt thực hiện khi mở một trang HTML là gì?",
            options: [
              "Đọc và phân tích nội dung mã HTML",
              "Xóa toàn bộ file trên máy người dùng",
              "Biên dịch HTML thành ứng dụng di động"
            ],
            answerIndex: 0,
            explain: "Trình duyệt đọc và phân tích các thẻ HTML để dựng nội dung trang."
          },
          {
            topic: "browser_render",
            type: "mcq",
            question: "Trình duyệt thường đọc và xử lý các thẻ HTML theo thứ tự nào?",
            options: [
              "Từ trên xuống dưới theo luồng tài liệu",
              "Từ dòng cuối cùng lên dòng đầu tiên",
              "Ngẫu nhiên từng từ một"
            ],
            answerIndex: 0,
            explain: "Trình duyệt phân tích tài liệu HTML theo thứ tự từ trên xuống dưới."
          },
          {
            topic: "resources",
            type: "mcq",
            question: "Khi tài liệu HTML có tham chiếu tới file CSS hoặc hình ảnh, trình duyệt sẽ làm gì?",
            options: [
              "Tải thêm các tài nguyên liên kết đó để hiển thị đầy đủ",
              "Bỏ qua toàn bộ phần còn lại của trang",
              "Tự đổi tên file HTML thành file ảnh"
            ],
            answerIndex: 0,
            explain: "Trình duyệt sẽ tải các tài nguyên như ảnh, CSS, JS mà HTML trỏ tới."
          },
          {
            topic: "resources",
            type: "mcq",
            question: "Điều gì dễ xảy ra nếu đường dẫn tới file JS hoặc ảnh viết sai tên hoặc sai thư mục?",
            options: [
              "Tài nguyên đó không tải được trên trang",
              "Trình duyệt tự tạo file mới đúng tên",
              "Tốc độ mạng tăng gấp đôi"
            ],
            answerIndex: 0,
            explain: "Sai tên file hoặc sai đường dẫn khiến trình duyệt không tìm thấy tài nguyên."
          },
          {
            topic: "error_tolerance",
            type: "mcq",
            question: "Khi gặp một lỗi nhỏ như thiếu thẻ đóng ở một đoạn văn, trình duyệt thường xử lý ra sao?",
            options: [
              "Cố gắng tự điều chỉnh cấu trúc để vẫn hiển thị trang",
              "Tắt ngay lập tức toàn bộ cửa sổ trình duyệt",
              "Khóa bàn phím của người dùng"
            ],
            answerIndex: 0,
            explain: "Trình duyệt có cơ chế suy đoán cấu trúc để hiển thị trang dù có một số lỗi nhỏ."
          },
          {
            topic: "error_tolerance",
            type: "mcq",
            question: "Vì sao không nên dựa vào việc trình duyệt tự sửa lỗi thay vì viết code chuẩn?",
            options: [
              "Mỗi trình duyệt hoặc trường hợp có thể hiển thị lệch nhau khó kiểm soát",
              "Trình duyệt cấm hiển thị mọi trang có lỗi nhỏ",
              "Code chuẩn làm giảm dung lượng ổ cứng của người học"
            ],
            answerIndex: 0,
            explain: "Viết đúng cấu trúc giúp hiển thị nhất quán và dễ bảo trì hơn."
          },
          {
            topic: "browser_render",
            type: "mcq",
            question: "Nhiệm vụ chính của trình duyệt đối với người dùng khi xem trang web là gì?",
            options: [
              "Diễn giải mã HTML/CSS/JS thành giao diện trực quan dễ đọc",
              "Lưu trữ toàn bộ dữ liệu của mọi website trên thế giới",
              "Thay thế máy chủ lưu trữ website"
            ],
            answerIndex: 0,
            explain: "Trình duyệt giúp chuyển mã web thành giao diện để người dùng xem và thao tác."
          },
          {
            topic: "resources",
            type: "mcq",
            question: "Nếu cập nhật nội dung file nhưng trình duyệt vẫn hiện bản cũ, nguyên nhân thường gặp là gì?",
            options: [
              "Trình duyệt đang dùng bản lưu tạm (cache) hoặc chưa tải lại trang",
              "File HTML bị mất đuôi .html",
              "Màn hình bị tắt chức năng hiển thị chữ"
            ],
            answerIndex: 0,
            explain: "Cache trình duyệt có thể giữ bản cũ cho tới khi tải lại hoặc làm mới dữ liệu."
          },
          {
            topic: "error_tolerance",
            type: "mcq",
            question: "Phát biểu nào sau đây ĐÚNG về cách trình duyệt làm việc với HTML?",
            options: [
              "Trình duyệt phân tích các thẻ HTML để dựng cấu trúc hiển thị",
              "Trình duyệt chỉ đọc được văn bản không có thẻ",
              "HTML tự chạy mà không cần môi trường đọc như trình duyệt"
            ],
            answerIndex: 0,
            explain: "Trình duyệt đọc các thẻ HTML để tạo cấu trúc hiển thị cho người dùng."
          },
          {
            topic: "browser_render",
            type: "mcq",
            question: "Khi sửa code và bấm tải lại trang trên trình duyệt, điều gì diễn ra?",
            options: [
              "Trình duyệt đọc lại nội dung mới và cập nhật giao diện",
              "Trình duyệt xóa toàn bộ code vừa sửa",
              "Trình duyệt chuyển sang chế độ ngoại tuyến vĩnh viễn"
            ],
            answerIndex: 0,
            explain: "Tải lại trang giúp trình duyệt đọc lại mã nguồn và dựng lại giao diện."
          }
        ]
      }
    }
  }
};

function getLessonContent(nodeId = 1, mode = "normal", lessonIndex = 1) {
  const nodeData = LESSONS_DATA[nodeId];
  if (!nodeData) return null;

  const modeData = nodeData[mode];
  if (!modeData) return null;

  return modeData[lessonIndex] || null;
}

if (typeof window !== "undefined") {
  window.LESSONS_DATA = LESSONS_DATA;
  window.getLessonContent = getLessonContent;
}

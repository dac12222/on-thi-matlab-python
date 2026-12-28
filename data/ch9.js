window.QUIZ_CHAPTERS = window.QUIZ_CHAPTERS || [];
window.QUIZ_CHAPTERS.push({
  id: 9,
  title: "Chương 9: Ứng dụng Python (Pandas, Web, AI/ML)",
  shortTitle: "Chương 9",
  topic: "Python Ứng dụng",
  questions: [
    // DẠNG 9_1
    {
      id: "9_1_1", section: "Dạng 9_1",
      question: "Thư viện nào thường được sử dụng để xử lý dữ liệu trong Python ?",
      options: ["NumPy", "Matplotlib", "TensorFlow", "Flask"],
      answer: 0,
      explanation: "Trong 4 lựa chọn, NumPy là thư viện cốt lõi cho xử lý dữ liệu số và mảng đa chiều."
    },
    {
      id: "9_1_2", section: "Dạng 9_1",
      question: "Định dạng phổ biến nào được sử dụng để lưu trữ dữ liệu bảng ?",
      options: [".txt", ".csv", ".exe", ".png"],
      answer: 1,
      explanation: ".csv (Comma-Separated Values) là định dạng phổ biến nhất để lưu trữ dữ liệu dạng bảng."
    },
    {
      id: "9_1_3", section: "Dạng 9_1",
      question: "Câu lệnh nào dùng để đọc dữ liệu từ tệp CSV trong Python ?",
      options: ["open('file.csv')", "pd.read_csv('file.csv')", "csv.load('file.csv')", "np.read('file.csv')"],
      answer: 1,
      explanation: "Trong Pandas, pd.read_csv('file.csv') đọc trực tiếp tệp CSV thành một DataFrame."
    },
    {
      id: "9_1_4", section: "Dạng 9_1",
      question: "Thư viện nào phổ biến để xây dựng trang web với Python ?",
      options: ["Django", "OpenCV", "Scikit-learn", "Pandas"],
      answer: 0,
      explanation: "Django là web framework mạnh mẽ và phổ biến bậc nhất của Python."
    },
    {
      id: "9_1_5", section: "Dạng 9_1",
      question: "Flask là gì ?",
      options: ["Một framework web", "Một thư viện xử lý ảnh", "Một công cụ phân tích dữ liệu", "Một hệ điều hành"],
      answer: 0,
      explanation: "Flask là một micro web framework gọn nhẹ viết bằng Python."
    },
    {
      id: "9_1_6", section: "Dạng 9_1",
      question: "Thư viện nào trong Python hỗ trợ vẽ biểu đồ ?",
      options: ["NumPy", "Pandas", "Matplotlib", "Flask"],
      answer: 2,
      explanation: "Matplotlib là thư viện chuẩn dùng để vẽ các loại biểu đồ trong Python."
    },
    {
      id: "9_1_7", section: "Dạng 9_1",
      question: "Machine Learning là gì ?",
      options: [
        "Một loại ngôn ngữ lập trình",
        "Một phương pháp học dữ liệu bằng máy tính",
        "Một phần mềm chỉnh sửa ảnh",
        "Một hệ điều hành"
      ],
      answer: 1,
      explanation: "Machine Learning (Học máy) là phương pháp cho phép máy tính tự học các quy luật từ dữ liệu mà không cần lập trình tường minh từng luật."
    },
    {
      id: "9_1_8", section: "Dạng 9_1",
      question: "Để xây dựng mô hình Machine Learning, thư viện nào thường được sử dụng ?",
      options: ["TensorFlow", "BeautifulSoup", "Selenium", "OpenCV"],
      answer: 0,
      explanation: "TensorFlow (của Google) là thư viện phổ biến để xây dựng và huấn luyện các mô hình Machine Learning / Deep Learning."
    },
    {
      id: "9_1_9", section: "Dạng 9_1",
      question: "API là viết tắt của cụm từ nào ?",
      options: [
        "Advanced Processing Interface",
        "Application Programming Interface",
        "Automated Python Integration",
        "Artificial Processing Intelligence"
      ],
      answer: 1,
      explanation: "API là viết tắt của Application Programming Interface (Giao diện lập trình ứng dụng)."
    },
    {
      id: "9_1_10", section: "Dạng 9_1",
      question: "Python có thể được sử dụng để xây dựng các ứng dụng trí tuệ nhân tạo không ?",
      options: ["Có", "Không", "Chỉ trên Windows", "Chỉ trên Linux"],
      answer: 0,
      explanation: "Python là ngôn ngữ hàng đầu hiện nay cho Trí tuệ nhân tạo (AI) và Học máy (ML)."
    },
    // DẠNG 9_2
    {
      id: "9_2_1", section: "Dạng 9_2",
      question: "Lệnh nào dùng để hiển thị 5 dòng đầu tiên của DataFrame trong Pandas?",
      options: ["df.top(5)", "df.head(5)", "df.show(5)", "df.first(5)"],
      answer: 1,
      explanation: "Phương thức df.head(5) (hoặc df.head()) trả về 5 dòng đầu tiên của DataFrame."
    },
    {
      id: "9_2_2", section: "Dạng 9_2",
      question: "Trong Flask, hàm render_template() dùng để làm gì ?",
      options: ["Kết nối cơ sở dữ liệu", "Xử lý dữ liệu", "Render HTML từ template", "Tạo API"],
      answer: 2,
      explanation: "render_template() kết xuất tệp HTML mẫu (Jinja2 template) kèm dữ liệu động để trả về cho trình duyệt."
    },
    {
      id: "9_2_3", section: "Dạng 9_2",
      question: "Biểu đồ nào thường được dùng để hiển thị phân bố dữ liệu ?",
      options: ["Biểu đồ đường", "Biểu đồ histogram", "Biểu đồ tròn", "Biểu đồ cột"],
      answer: 1,
      explanation: "Biểu đồ histogram cho thấy hình dạng phân bố và tần suất của tập dữ liệu."
    },
    {
      id: "9_2_4", section: "Dạng 9_2",
      question: "requests.get(url) trong Python có tác dụng gì ?",
      options: ["Gửi yêu cầu HTTP GET đến URL", "Mở tệp từ URL", "Lưu dữ liệu vào URL", "Tạo một API mới"],
      answer: 0,
      explanation: "Thư viện requests dùng requests.get(url) để gửi một HTTP GET request đến địa chỉ URL."
    },
    {
      id: "9_2_5", section: "Dạng 9_2",
      question: "Trong mô hình kiến trúc của Django (MVT), thành phần Template đóng vai trò gì ?",
      options: [
        "Xử lý logic và truy vấn dữ liệu từ cơ sở dữ liệu.",
        "Chịu trách nhiệm hiển thị giao diện người dùng và định dạng dữ liệu để trình bày.",
        "Điều hướng các yêu cầu (request) từ người dùng đến đúng hàm xử lý.",
        "Quản lý cấu trúc các bảng trong cơ sở dữ liệu."
      ],
      answer: 1,
      explanation: "Trong kiến trúc MVT (Model - View - Template) của Django: Model quản lý CSDL, View xử lý logic, còn Template hiển thị giao diện."
    },
    {
      id: "9_2_6", section: "Dạng 9_2",
      question: "Trong Machine Learning, \"train-test split\" có nghĩa là gì ?",
      options: [
        "Chia tập dữ liệu thành tập huấn luyện và kiểm tra",
        "Xoá dữ liệu không cần thiết",
        "Chia dữ liệu thành các nhóm nhỏ",
        "Kiểm tra lỗi trong dữ liệu"
      ],
      answer: 0,
      explanation: "train-test split tách dữ liệu gốc thành tập huấn luyện (train) để học mô hình và tập kiểm tra (test) để đánh giá khách quan."
    },
    {
      id: "9_2_7", section: "Dạng 9_2",
      question: "Để xử lý ảnh trong Python, thư viện nào thường được dùng ?",
      options: ["OpenCV", "Pandas", "Flask", "Requests"],
      answer: 0,
      explanation: "OpenCV (Open Source Computer Vision Library) là thư viện hàng đầu cho xử lý ảnh và thị giác máy tính."
    },
    {
      id: "9_2_8", section: "Dạng 9_2",
      question: "Trong Flask, để tạo một đường dẫn (route) liên kết một hàm xử lý với URL /home, cú pháp nào sau đây là chính xác ?",
      options: ["@app.url(\"/home\")", "@app.route(\"/home\")", "app.link(\"/home\")", "@flask.path(\"/home\")"],
      answer: 1,
      explanation: "Decorator @app.route(\"/home\") gắn hàm view tương ứng với đường dẫn /home trong Flask."
    },
    {
      id: "9_2_9", section: "Dạng 9_2",
      question: "Neural Network là gì ?",
      options: [
        "Mô hình toán học mô phỏng cách hoạt động của não bộ",
        "Một thư viện Python",
        "Một thuật toán sắp xếp dữ liệu",
        "Một kiểu dữ liệu"
      ],
      answer: 0,
      explanation: "Mạng nơ-ron nhân tạo (Neural Network) là mô hình tính toán lấy cảm hứng từ mạng lưới nơ-ron sinh học trong não bộ."
    },
    {
      id: "9_2_10", section: "Dạng 9_2",
      question: "Pandas dùng để làm gì ?",
      options: ["Xử lý dữ liệu", "Vẽ đồ thị", "Huấn luyện mô hình AI", "Thiết kế giao diện"],
      answer: 0,
      explanation: "Pandas là thư viện chuyên dụng cho thao tác, làm sạch và phân tích dữ liệu dạng bảng."
    },
    // DẠNG 9_3
    {
      id: "9_3_1", section: "Dạng 9_3",
      question: "Trong Pandas, kết quả của đoạn mã sau là gì ?",
      code: "import pandas as pd\ndata = {'A': [1, 2, 2], 'B': [4, 5, 6]}\ndf = pd.DataFrame(data)\ndf = df.drop_duplicates(subset=['A'], keep='last')\nprint(df.iloc[0]['B'])",
      options: ["4", "5", "6", "2"],
      answer: 0,
      explanation: "drop_duplicates giữ lại dòng đầu (A=1, B=4) và dòng cuối của nhóm A=2 (A=2, B=6). Dòng vị trí 0 (df.iloc[0]) vẫn có B = 4."
    },
    {
      id: "9_3_2", section: "Dạng 9_3",
      question: "Trong Flask, đoạn mã sau thực hiện chức năng gì ?",
      code: "@app.route('/user/<name>')\ndef show_user(name):\n    return f'User: {name}'",
      options: [
        "Chỉ truy cập được nếu URL là /user/name.",
        "Định nghĩa một dynamic route (đường dẫn động) nhận giá trị từ URL làm tham số cho hàm.",
        "Tạo một thư mục mới tên là name.",
        "Lỗi vì không thể dùng dấu ngoặc nhọn < > trong route."
      ],
      answer: 1,
      explanation: "Cú pháp <name> trong @app.route tạo tham số động trên URL và truyền giá trị đó vào biến name của hàm show_user."
    },
    {
      id: "9_3_3", section: "Dạng 9_3",
      question: "Cho đoạn mã xử lý dữ liệu với Pandas sau. Kết quả in ra là:",
      code: "import pandas as pd\ndf = pd.DataFrame({'Score': [10, 20, 30, 40]})\nresult = df[df['Score'] > 25].mean()\nprint(float(result))",
      options: ["25.0", "35.0", "30.0", "40.0"],
      answer: 1,
      explanation: "Các giá trị Score > 25 gồm 30 và 40 → trung bình cộng = (30 + 40)/2 = 35.0."
    },
    {
      id: "9_3_4", section: "Dạng 9_3",
      question: "Trong Scikit-learn, mục đích của đoạn mã sau là gì ?",
      code: "from sklearn.preprocessing import StandardScaler\nscaler = StandardScaler()\nX_scaled = scaler.fit_transform(X)",
      options: [
        "Chia dữ liệu thành tập Train và Test.",
        "Loại bỏ các giá trị bị thiếu (NaN).",
        "Chuẩn hóa dữ liệu về dạng có trung bình bằng 0 và độ lệch chuẩn bằng 1.",
        "Mã hóa các biến phân loại thành số."
      ],
      answer: 2,
      explanation: "StandardScaler chuẩn hóa Z-score: z = (x - μ) / σ, đưa mỗi đặc trưng về trung bình 0 và độ lệch chuẩn 1."
    },
    {
      id: "9_3_5", section: "Dạng 9_3",
      question: "Kết quả của đoạn mã sau là gì ?",
      code: "import pandas as pd\ndf = pd.DataFrame({\n    'Group': ['A', 'A', 'B', 'B'],\n    'Value': [10, 20, 5, 15]\n})\nresult = df.groupby('Group').transform(lambda x: x - x.mean())\nprint(result.iloc[0]['Value'])",
      options: ["10.0", "-5.0", "15.0", "0.0"],
      answer: 1,
      explanation: "Nhóm 'A' có giá trị [10, 20] nên trung bình nhóm = 15.0. Phần tử đầu tiên sau biến đổi là 10 - 15.0 = -5.0."
    },
    {
      id: "9_3_6", section: "Dạng 9_3",
      question: "Khi gửi một yêu cầu với thư viện requests, đoạn mã nào dùng để kiểm tra yêu cầu thành công (mã trạng thái 200) ?",
      code: "import requests\nresponse = requests.get('https://api.example.com')",
      options: [
        "if response.status_code == 200:",
        "if response == 'success':",
        "if response.text == 'OK':",
        "if response.check():"
      ],
      answer: 0,
      explanation: "Thuộc tính response.status_code chứa mã trạng thái HTTP (200 nghĩa là OK/thành công)."
    },
    {
      id: "9_3_7", section: "Dạng 9_3",
      question: "Cho đoạn mã Flask sau, khi người dùng truy cập URL /search?q=python, kết quả trả về là gì?",
      code: "from flask import Flask, request\napp = Flask(__name__)\n\n@app.route('/search')\ndef search():\n    query = request.args.get('q', 'default')\n    page = request.args.get('p', '1')\n    return f'Searching {query} at page {page}'",
      options: [
        "Searching default at page 1",
        "Searching python at page python",
        "Searching python at page 1",
        "Lỗi vì thiếu tham số 'p' trong URL"
      ],
      answer: 2,
      explanation: "Tham số q có giá trị 'python'; tham số p không có trên URL nên nhận giá trị mặc định '1' → 'Searching python at page 1'."
    },
    {
      id: "9_3_8", section: "Dạng 9_3",
      question: "Cho đoạn mã Scikit-learn sau, đây là thuật toán gì ?",
      code: "from sklearn.cluster import KMeans\nmodel = KMeans(n_clusters=3)\nmodel.fit(data)",
      options: [
        "Hồi quy tuyến tính (Linear Regression).",
        "Phân loại (Classification).",
        "Phân cụm dữ liệu không giám sát (Unsupervised Clustering).",
        "Xử lý ngôn ngữ tự nhiên (NLP)."
      ],
      answer: 2,
      explanation: "KMeans là thuật toán học không giám sát dùng để phân cụm dữ liệu thành k cụm (ở đây n_clusters=3)."
    },
    {
      id: "9_3_9", section: "Dạng 9_3",
      question: "Cho hai DataFrame df1 và df2 như sau. Kết quả in ra là:",
      code: "import pandas as pd\ndf1 = pd.DataFrame({'ID': [1, 2], 'Name': ['An', 'Bình']})\ndf2 = pd.DataFrame({'ID': [2, 3], 'Age': [20, 25]})\nresult = pd.merge(df1, df2, on='ID', how='inner')\nprint(len(result))",
      options: ["1", "2", "3", "4"],
      answer: 0,
      explanation: "Phép nối trong (inner join) theo cột ID chỉ giữ lại bản ghi trùng khớp ở cả 2 bảng là ID = 2 → kết quả có 1 dòng."
    },
    {
      id: "9_3_10", section: "Dạng 9_3",
      question: "Đoạn mã Pandas sau in ra giá trị nào ?",
      code: "import pandas as pd\ns = pd.Series([10, None, 30])\nprint(s.fillna(0)[1])",
      options: ["0.0", "None", "10.0", "20.0"],
      answer: 0,
      explanation: "Do chứa None (NaN), Series s có kiểu float64; fillna(0) thay vị trí chỉ số 1 thành 0.0."
    }
  ]
});

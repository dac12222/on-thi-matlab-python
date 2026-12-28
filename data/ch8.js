window.QUIZ_CHAPTERS = window.QUIZ_CHAPTERS || [];
window.QUIZ_CHAPTERS.push({
  id: 8,
  title: "Chương 8: Cấu trúc điều khiển, Hàm, NumPy & Pandas",
  shortTitle: "Chương 8",
  topic: "Python & NumPy",
  questions: [
    // DẠNG 8_1
    {
      id: "8_1_1", section: "Dạng 8_1",
      question: "Trong Python, cú pháp nào dùng để viết câu lệnh if ?",
      options: ["if condition:", "if (condition) then", "if condition then:", "if: condition"],
      answer: 0,
      explanation: "Cú pháp chuẩn của lệnh điều kiện trong Python là if condition:."
    },
    {
      id: "8_1_2", section: "Dạng 8_1",
      question: "Để kiểm tra hai giá trị a và b có bằng nhau không, ta dùng toán tử nào ?",
      options: ["=", "==", "===", "!="],
      answer: 1,
      explanation: "Toán tử == dùng để so sánh bằng trong Python."
    },
    {
      id: "8_1_3", section: "Dạng 8_1",
      question: "Trong Python, vòng lặp nào được dùng khi biết trước số lần lặp ?",
      options: ["while", "for", "do-while", "loop"],
      answer: 1,
      explanation: "Vòng lặp for thường dùng khi biết trước số lần lặp hoặc duyệt qua một tập phần tử xác định."
    },
    {
      id: "8_1_4", section: "Dạng 8_1",
      question: "Lệnh nào kết thúc vòng lặp sớm khi điều kiện thỏa mãn ?",
      options: ["stop", "exit", "break", "continue"],
      answer: 2,
      explanation: "Lệnh break thoát ngay khỏi vòng lặp hiện tại."
    },
    {
      id: "8_1_5", section: "Dạng 8_1",
      question: "Lệnh nào sau đây được dùng để định nghĩa một hàm (function) trong Python?",
      options: ["function", "def", "func", "define"],
      answer: 1,
      explanation: "Từ khóa def dùng để định nghĩa hàm trong Python."
    },
    {
      id: "8_1_6", section: "Dạng 8_1",
      question: "Kiểu dữ liệu nào sau đây trong Python là kiểu không đổi (Immutable)?",
      options: ["List (Danh sách)", "Dictionary (Từ điển)", "Set (Tập hợp)", "Tuple (Bộ dữ liệu)"],
      answer: 3,
      explanation: "Tuple là kiểu dữ liệu bất biến (immutable), không thể thêm/sửa/xóa phần tử sau khi tạo."
    },
    {
      id: "8_1_7", section: "Dạng 8_1",
      question: "Để vẽ đồ thị trong Python, ta thường dùng thư viện nào ?",
      options: ["matplotlib", "numpy", "pandas", "scipy"],
      answer: 0,
      explanation: "Matplotlib là thư viện phổ biến nhất để vẽ biểu đồ và trực quan hóa dữ liệu trong Python."
    },
    {
      id: "8_1_8", section: "Dạng 8_1",
      question: "Phương thức nào được dùng để thêm một phần tử vào cuối danh sách (List) trong Python?",
      options: ["add()", "insert()", "append()", "push()"],
      answer: 2,
      explanation: "list.append(x) thêm phần tử x vào cuối danh sách."
    },
    {
      id: "8_1_9", section: "Dạng 8_1",
      question: "Một ma trận có thể được tạo bằng thư viện nào?",
      options: ["matplotlib", "numpy", "csv", "os"],
      answer: 1,
      explanation: "NumPy cung cấp mảng đa chiều (ndarray) và các phép toán ma trận mạnh mẽ."
    },
    {
      id: "8_1_10", section: "Dạng 8_1",
      question: "Câu lệnh nào tạo một ma trận 3x3 toàn số 0?",
      options: ["np.zeros((3,3))", "np.zeros[3,3]", "np.zeros{3,3}", "np.zeros.3,3"],
      answer: 0,
      explanation: "np.zeros((3, 3)) nhận tham số shape là một tuple (3, 3) để tạo mảng 3×3 toàn số 0."
    },
    {
      id: "8_1_11", section: "Dạng 8_1",
      question: "Trong câu lệnh if...elif...else, nếu điều kiện của if đã Đúng, chương trình sẽ làm gì ?",
      options: [
        "Tiếp tục kiểm tra các điều kiện elif còn lại.",
        "Thực thi khối lệnh của if và sau đó thực thi khối lệnh else.",
        "Báo lỗi cú pháp.",
        "Thực thi khối lệnh của if và thoát khỏi toàn bộ cấu trúc if...elif...else"
      ],
      answer: 3,
      explanation: "Ngay khi nhánh if đúng, Python thực thi khối lệnh của nó và bỏ qua toàn bộ các nhánh elif/else còn lại."
    },
    {
      id: "8_1_12", section: "Dạng 8_1",
      question: "Hàm nào sau đây được dùng để yêu cầu người dùng nhập dữ liệu từ bàn phím trong Python?",
      options: ["input()", "get()", "read()", "scan()"],
      answer: 0,
      explanation: "Hàm input() cho phép nhập dữ liệu từ bàn phím."
    },
    {
      id: "8_1_13", section: "Dạng 8_1",
      question: "Để tạo một vòng lặp vô hạn (chạy mãi mãi) trong Python, cú pháp while nào sau đây là đúng ?",
      options: ["while 1:", "while True:", "while condition is None:", "while loop:"],
      answer: 1,
      explanation: "while True: là cú pháp tiêu chuẩn, tường minh nhất trong Python để tạo vòng lặp vô hạn (mặc dù while 1: cũng chạy được)."
    },
    {
      id: "8_1_14", section: "Dạng 8_1",
      question: "Trong Python, kết quả của phép toán 10 // 3 là bao nhiêu?",
      options: ["3.333", "3", "1", "4"],
      answer: 1,
      explanation: "Phép chia lấy phần nguyên 10 // 3 = 3."
    },
    {
      id: "8_1_15", section: "Dạng 8_1",
      question: "Trong xử lý dữ liệu với Pandas, đối tượng cơ bản nhất được sử dụng để lưu trữ dữ liệu dạng bảng 2 chiều (hàng và cột) là gì ?",
      options: ["Series", "DataFrame", "Table", "List of Lists"],
      answer: 1,
      explanation: "DataFrame là cấu trúc dữ liệu dạng bảng 2 chiều có nhãn hàng và cột trong Pandas."
    },
    // DẠNG 8_2
    {
      id: "8_2_1", section: "Dạng 8_2",
      question: "Để kiểm tra một số có lớn hơn hoặc bằng 10 hay không, ta viết:",
      options: ["if x > 10:", "if x => 10:", "if x >> 10:", "if x >= 10:"],
      answer: 3,
      explanation: "Toán tử lớn hơn hoặc bằng trong Python là >=."
    },
    {
      id: "8_2_2", section: "Dạng 8_2",
      question: "Câu lệnh if-else có thể viết gọn thành dạng nào ?",
      options: ["if-elif-else", "if (x) else y", "x if condition else y", "if x then y else z"],
      answer: 2,
      explanation: "Biểu thức điều kiện 3 ngôi (ternary expression) trong Python có dạng: x if condition else y."
    },
    {
      id: "8_2_3", section: "Dạng 8_2",
      question: "Để lặp qua từng phần tử trong danh sách my_list, ta viết:",
      options: ["for i in range(my_list):", "for i in my_list:", "for i = my_list:", "for i in len(my_list):"],
      answer: 1,
      explanation: "for i in my_list: duyệt trực tiếp qua từng phần tử của danh sách."
    },
    {
      id: "8_2_4", section: "Dạng 8_2",
      question: "Biểu đồ nào thích hợp để biểu diễn dữ liệu dạng phân phối ?",
      options: ["Biểu đồ cột", "Biểu đồ đường", "Biểu đồ tròn", "Biểu đồ histogram"],
      answer: 3,
      explanation: "Histogram (biểu đồ tần suất) được dùng chuyên biệt để thể hiện sự phân phối của dữ liệu liên tục."
    },
    {
      id: "8_2_5", section: "Dạng 8_2",
      question: "Câu lệnh plt.plot(x, y) dùng để làm gì ?",
      options: ["Vẽ đồ thị điểm", "Vẽ biểu đồ cột", "Vẽ đường thẳng qua các điểm (x, y)", "Vẽ đồ thị hình tròn"],
      answer: 2,
      explanation: "Mặc định plt.plot(x, y) nối các điểm dữ liệu (x, y) bằng các đoạn thẳng tạo thành biểu đồ đường."
    },
    {
      id: "8_2_6", section: "Dạng 8_2",
      question: "Sự khác biệt cơ bản giữa hàm np.arange(10) và np.linspace(0, 9, 10) trong NumPy là gì?",
      options: [
        "np.arange tạo số nguyên, np.linspace chỉ tạo số thực.",
        "np.arange nhận giá trị cuối là 10 (không lấy), np.linspace nhận giá trị cuối là 9 (có lấy).",
        "Hai hàm này hoàn toàn giống hệt nhau về mọi tham số.",
        "np.linspace dùng để tạo mảng số ngẫu nhiên."
      ],
      answer: 1,
      explanation: "np.arange(10) chạy từ 0 đến 9 (không lấy cận trên 10), còn np.linspace(0, 9, 10) mặc định bao gồm cả điểm cuối 9."
    },
    {
      id: "8_2_7", section: "Dạng 8_2",
      question: "Trong vòng lặp for, từ khóa nào giúp kết thúc vòng lặp ?",
      options: ["stop", "exit", "break", "continue"],
      answer: 2,
      explanation: "Từ khóa break dừng và thoát khỏi vòng lặp ngay lập tức."
    },
    {
      id: "8_2_8", section: "Dạng 8_2",
      question: "Biểu đồ nào thích hợp để hiển thị tần suất dữ liệu ?",
      options: ["scatter plot", "bar chart", "histogram", "line chart"],
      answer: 2,
      explanation: "Histogram biểu diễn tần suất xuất hiện của các giá trị dữ liệu theo từng khoảng (bins)."
    },
    {
      id: "8_2_9", section: "Dạng 8_2",
      question: "Để tạo một ma trận kích thước 3x3 chứa các số thực ngẫu nhiên trong khoảng từ 0 đến 1, câu lệnh nào sau đây là chính xác nhất?",
      options: [
        "np.random.rand(3,3)",
        "np.random.randint(0, 1, (3,3))",
        "np.random.randn(3,3)",
        "np.random.uniform(0, 10, (3,3))"
      ],
      answer: 0,
      explanation: "np.random.rand(3, 3) sinh mảng 3×3 các số thực phân phối đều trong [0, 1). (randn là phân phối chuẩn có thể âm)."
    },
    {
      id: "8_2_10", section: "Dạng 8_2",
      question: "Cho hai ma trận NumPy A và B có cùng kích thước. Phép toán A * B và A.dot(B) khác nhau như thế nào?",
      options: [
        "Cả hai đều thực hiện nhân ma trận theo quy tắc đại số tuyến tính.",
        "A * B là nhân từng phần tử tương ứng (element-wise), còn A.dot(B) là nhân ma trận.",
        "A * B là phép cộng ma trận, A.dot(B) là phép nhân ma trận.",
        "Python sẽ báo lỗi vì không được dùng dấu * cho ma trận."
      ],
      answer: 1,
      explanation: "Với numpy ndarray, A * B là nhân tương ứng từng phần tử, còn A.dot(B) (hoặc A @ B) là nhân ma trận đại số tuyến tính."
    },
    {
      id: "8_2_11", section: "Dạng 8_2",
      question: "Giá trị nào được trả về khi hàm range(5) được sử dụng trong một vòng lặp for ?",
      options: ["1, 2, 3, 4, 5", "0, 1, 2, 3, 4", "5", "0, 1, 2, 3, 4, 5"],
      answer: 1,
      explanation: "range(5) sinh dãy số từ 0 đến 4 (5 phần tử)."
    },
    {
      id: "8_2_12", section: "Dạng 8_2",
      question: "Trong Python, sự khác biệt giữa toán tử ** và hàm pow(x, y, z) là gì?",
      options: [
        "Không có sự khác biệt, cả hai đều chỉ dùng để tính lũy thừa.",
        "** dùng cho số nguyên, pow() dùng cho số thực.",
        "pow(x, y, z) cho phép tính lũy thừa kèm phép lấy dư (x**y) % z một cách hiệu quả hơn.",
        "Toán tử ** có tốc độ xử lý chậm hơn hàm pow()."
      ],
      answer: 2,
      explanation: "pow(x, y, z) dùng thuật toán lũy thừa mô-đun nhanh tính (x**y) % z mà không tạo ra số trung gian khổng lồ."
    },
    {
      id: "8_2_13", section: "Dạng 8_2",
      question: "Trong xử lý dữ liệu với Pandas, cột dữ liệu nào tương đương với một mảng 1 chiều có nhãn (labeled array) ?",
      options: ["DataFrame", "Series", "Index", "Scalar"],
      answer: 1,
      explanation: "Series là cấu trúc mảng 1 chiều có gắn nhãn chỉ số (index) trong Pandas."
    },
    {
      id: "8_2_14", section: "Dạng 8_2",
      question: "Trong một vòng lặp lồng nhau (vòng lặp trong một vòng lặp khác), lệnh continue sẽ có tác dụng như thế nào?",
      options: [
        "Kết thúc toàn bộ các vòng lặp hiện có.",
        "Bỏ qua các lệnh còn lại của vòng lặp trong cùng và chuyển sang lần lặp kế tiếp của chính vòng lặp đó.",
        "Bỏ qua các lệnh còn lại và thoát ra vòng lặp bên ngoài.",
        "Chỉ có tác dụng nếu vòng lặp đó là vòng lặp while."
      ],
      answer: 1,
      explanation: "continue chỉ tác động lên vòng lặp trong cùng trực tiếp chứa nó, nhảy tới vòng lặp kế tiếp."
    },
    {
      id: "8_2_15", section: "Dạng 8_2",
      question: "Kết quả của đoạn mã sau là gì?",
      code: "x = 10\nwhile x > 5:\n    x -= 3\n    print(x)",
      options: ["7, 4, 1", "7, 4", "7, 4, 1, -2", "4"],
      answer: 1,
      explanation: "Lần 1: x=10>5 → x=7, in 7. Lần 2: x=7>5 → x=4, in 4. Lần 3: x=4>5 sai → dừng. Kết quả: 7, 4."
    },
    {
      id: "8_2_16", section: "Dạng 8_2",
      question: "Trong Python, nếu bạn cần một khối lệnh rỗng (ví dụ: bên trong một hàm chưa viết xong), từ khóa nào nên được sử dụng để tránh lỗi cú pháp ?",
      options: ["empty", "none", "pass", "break"],
      answer: 2,
      explanation: "Câu lệnh pass là câu lệnh rỗng (no-op) giữ chỗ để tránh lỗi IndentationError/SyntaxError."
    },
    {
      id: "8_2_17", section: "Dạng 8_2",
      question: "Trong Pandas, cấu trúc dữ liệu chính (giống như một bảng tính hoặc bảng cơ sở dữ liệu) được sử dụng để lưu trữ dữ liệu là gì ?",
      options: ["Series", "DataFrame", "Panel", "Dictionary"],
      answer: 1,
      explanation: "DataFrame là bảng dữ liệu 2 chiều chính trong Pandas."
    },
    {
      id: "8_2_18", section: "Dạng 8_2",
      question: "Cho đoạn mã: result = [x**2 for x in range(6) if x % 2 != 0]. Kết quả của result là:",
      options: ["[1, 9, 25]", "[0, 4, 16]", "[1, 3, 5]", "[1, 4, 9, 16, 25]"],
      answer: 0,
      explanation: "Các số lẻ trong range(6) là 1, 3, 5; bình phương lên được [1, 9, 25]."
    },
    // DẠNG 8_3
    {
      id: "8_3_1", section: "Dạng 8_3",
      question: "Kết quả của đoạn mã sau là gì ?",
      code: "def update_data(ls):\n    ls = ls + [100]\n    return ls\n\nmy_list = [1, 2, 3]\nupdate_data(my_list)\nprint(len(my_list))",
      options: ["4", "3", "1", "Lỗi chương trình"],
      answer: 1,
      explanation: "ls = ls + [100] tạo list mới cục bộ trong hàm và giá trị trả về không được gán lại cho my_list, nên my_list vẫn giữ nguyên 3 phần tử."
    },
    {
      id: "8_3_2", section: "Dạng 8_3",
      question: "Cho mảng NumPy sau: arr = np.array([[1, 2, 3], [4, 5, 6], [7, 8, 9]]). Lệnh print(arr[:2, 1:]) sẽ in ra kết quả nào ?",
      options: ["[[2, 3], [5, 6]]", "[[4, 5], [7, 8]]", "[[1, 2], [4, 5]]", "[[5, 6], [8, 9]]"],
      answer: 0,
      explanation: ":2 lấy hàng 0 và 1; 1: lấy cột 1 và 2 → [[2, 3], [5, 6]]."
    },
    {
      id: "8_3_3", section: "Dạng 8_3",
      question: "Kết quả của đoạn mã sau là gì ?",
      code: "try:\n    x = int(\"20.5\")\nexcept ValueError:\n    x = 0\nfinally:\n    x += 5\nprint(x)",
      options: ["20", "25", "5", "0"],
      answer: 2,
      explanation: "int(\"20.5\") gây ra ValueError → chạy vào except gán x = 0 → khối finally luôn chạy làm x += 5 → in ra 5."
    },
    {
      id: "8_3_4", section: "Dạng 8_3",
      question: "Kết quả của đoạn mã sau là gì ?",
      code: "a = [1, 2, 3]\nb = a[:]\nb[0] = 100\nprint(a[0])",
      options: ["1", "100", "None", "Lỗi thực thi"],
      answer: 0,
      explanation: "a[:] tạo ra một bản sao (copy) mới của list a, nên thay đổi b[0] không ảnh hưởng đến a[0] → kết quả vẫn là 1."
    },
    {
      id: "8_3_5", section: "Dạng 8_3",
      question: "Đoạn mã sau in ra kết quả gì ?",
      code: "nums = [1, 2, 3, 4]\nres = [x if x % 2 == 0 else x * 10 for x in nums]\nprint(res)",
      options: ["[10, 2, 30, 4]", "[1, 20, 3, 40]", "[2, 4]", "[10, 20, 30, 40]"],
      answer: 0,
      explanation: "Số chẵn giữ nguyên (2, 4), số lẻ nhân 10 (1→10, 3→30) → [10, 2, 30, 4]."
    },
    {
      id: "8_3_6", section: "Dạng 8_3",
      question: "Trong NumPy, kết quả của lệnh np.ones((2,3)) + np.arange(3) là gì ?",
      options: [
        "Lỗi do khác kích thước (shape mismatch).",
        "Một ma trận 2x3 mà mỗi hàng đều là [1, 2, 3].",
        "Một ma trận 2x3 toàn số 2.",
        "Một mảng 1 chiều có 6 phần tử."
      ],
      answer: 1,
      explanation: "Nhờ cơ chế Broadcasting trong NumPy, mảng [0, 1, 2] được cộng vào từng hàng [1, 1, 1] tạo ma trận 2×3 có mỗi hàng là [1., 2., 3.]."
    },
    {
      id: "8_3_7", section: "Dạng 8_3",
      question: "Kết quả của đoạn mã sau là gì ?",
      code: "d = {\"a\": 1, \"b\": 2}\nd.update({\"b\": 3, \"c\": 4})\nprint(len(d))",
      options: ["2", "3", "4", "5"],
      answer: 1,
      explanation: "update() cập nhật giá trị khóa \"b\" thành 3 và thêm khóa mới \"c\": 4 → d có 3 khóa ('a', 'b', 'c') → len(d) = 3."
    },
    {
      id: "8_3_8", section: "Dạng 8_3",
      question: "Cho đoạn mã sau, giá trị của y là gì ?",
      code: "x = [1, 2, 3]\ny = [i**2 for i in x if i > 1]",
      options: ["[1, 4, 9]", "[4, 9]", "[1, 2, 3]", "[2, 3]"],
      answer: 1,
      explanation: "Các phần tử i > 1 là 2 và 3; bình phương lên được [4, 9]."
    },
    {
      id: "8_3_9", section: "Dạng 8_3",
      question: "Kết quả của đoạn mã sau là gì ?",
      code: "def func(n):\n    if n == 0:\n        return 1\n    return n * func(n-1)\n\nprint(func(3))",
      options: ["3", "6", "1", "0"],
      answer: 1,
      explanation: "Hàm đệ quy tính giai thừa n!: func(3) = 3 × 2 × 1 × 1 = 6."
    },
    {
      id: "8_3_10", section: "Dạng 8_3",
      question: "Đoạn mã sau in ra giá trị nào ?",
      code: "s = \"Python Programming\"\nprint(s[7:10].upper())",
      options: ["PYT", "PYTHON", "PRO", "GRAM"],
      answer: 2,
      explanation: "Chỉ số 7, 8, 9 trong \"Python Programming\" là \"Pro\", sau .upper() thành \"PRO\"."
    }
  ]
});

window.QUIZ_CHAPTERS = window.QUIZ_CHAPTERS || [];
window.QUIZ_CHAPTERS.push({
  id: 7,
  title: "Chương 7: Cơ bản về Ngôn ngữ Python",
  shortTitle: "Chương 7",
  topic: "Python cơ bản",
  questions: [
    // DẠNG 7_1
    {
      id: "7_1_1", section: "Dạng 7_1",
      question: "Python là ngôn ngữ lập trình thuộc loại nào ?",
      options: ["Biên dịch", "Thông dịch", "Hợp ngữ", "Máy"],
      answer: 1,
      explanation: "Python là ngôn ngữ lập trình thông dịch (interpreted language), thực thi mã thông qua trình thông dịch."
    },
    {
      id: "7_1_2", section: "Dạng 7_1",
      question: "Để cài đặt Python trên Windows, ta thường tải từ trang web nào ?",
      options: ["www.python.org", "www.github.com", "www.microsoft.com", "www.python.com"],
      answer: 0,
      explanation: "Trang chủ chính thức để tải bộ cài đặt Python là www.python.org."
    },
    {
      id: "7_1_3", section: "Dạng 7_1",
      question: "Trong Python, dấu nào dùng để gán giá trị cho biến ?",
      options: [":", "==", "=", "->"],
      answer: 2,
      explanation: "Dấu = là toán tử gán, còn == là toán tử so sánh bằng."
    },
    {
      id: "7_1_4", section: "Dạng 7_1",
      question: "Biến trong Python có thể thay đổi kiểu dữ liệu không ?",
      options: ["Có", "Không", "Chỉ trong hàm", "Chỉ trong lớp"],
      answer: 0,
      explanation: "Python sử dụng kiểu dữ liệu động (dynamic typing), một biến có thể gán lại giá trị thuộc kiểu dữ liệu khác."
    },
    {
      id: "7_1_5", section: "Dạng 7_1",
      question: "Kết quả của biểu thức 3 + 4 * 2 trong Python là bao nhiêu ?",
      options: ["14", "11", "10", "8"],
      answer: 1,
      explanation: "Phép nhân (*) có độ ưu tiên cao hơn phép cộng (+): 3 + (4 * 2) = 3 + 8 = 11."
    },
    {
      id: "7_1_6", section: "Dạng 7_1",
      question: "Python có phải là ngôn ngữ lập trình đa nền tảng không ?",
      options: ["Có", "Không", "Chỉ trên Windows", "Chỉ trên Linux"],
      answer: 0,
      explanation: "Python chạy được trên nhiều hệ điều hành như Windows, Linux, macOS..."
    },
    {
      id: "7_1_7", section: "Dạng 7_1",
      question: "Câu lệnh nào dùng để in nội dung ra màn hình trong Python ?",
      options: ["echo()", "display()", "print()", "write()"],
      answer: 2,
      explanation: "Hàm print() dùng để xuất nội dung ra màn hình console."
    },
    {
      id: "7_1_8", section: "Dạng 7_1",
      question: "Để khai báo biến trong Python, ta cần dùng từ khóa nào ?",
      options: ["var", "int", "let", "Không cần từ khóa"],
      answer: 3,
      explanation: "Trong Python chỉ cần gán trực tiếp (vd: x = 10), không cần từ khóa khai báo kiểu hay var/let."
    },
    {
      id: "7_1_9", section: "Dạng 7_1",
      question: "Từ khóa nào để khai báo hằng số trong Python ?",
      options: ["const", "final", "Không có từ khóa", "static"],
      answer: 2,
      explanation: "Python không có từ khóa khai báo hằng số (quy ước đặt tên chữ IN HOA như PI = 3.14)."
    },
    {
      id: "7_1_10", section: "Dạng 7_1",
      question: "Kiểu dữ liệu nào dùng để lưu trữ số thực trong Python ?",
      options: ["int", "float", "double", "decimal"],
      answer: 1,
      explanation: "Kiểu dữ liệu cơ bản lưu số thực dấu phẩy động trong Python là float."
    },
    {
      id: "7_1_11", section: "Dạng 7_1",
      question: "Python sử dụng cơ chế nào để xác định phạm vi của một khối lệnh (block of code) như bên trong một hàm hoặc vòng lặp ?",
      options: [
        "Dấu ngoặc nhọn {}",
        "Dấu hai chấm (:) và khoảng trắng (Indentation)",
        "Dấu ngoặc đơn ()",
        "Từ khóa 'BEGIN' và 'END'"
      ],
      answer: 1,
      explanation: "Python dùng dấu hai chấm (:) kết thúc dòng tiêu đề và thụt lề (Indentation) để xác định khối lệnh."
    },
    {
      id: "7_1_12", section: "Dạng 7_1",
      question: "Dấu hiệu nào được sử dụng để bắt đầu một dòng chú thích (comment) đơn trong Python ?",
      options: ["//", "/*", "#", "--"],
      answer: 2,
      explanation: "Ký tự # được dùng để bắt đầu ghi chú một dòng trong Python."
    },
    {
      id: "7_1_13", section: "Dạng 7_1",
      question: "Phần mở rộng (extension) tiêu chuẩn và phổ biến nhất cho một tệp mã nguồn Python là gì ?",
      options: [".txt", ".exe", ".py", ".pyn"],
      answer: 2,
      explanation: "Tệp mã nguồn Python có phần mở rộng chuẩn là .py."
    },
    {
      id: "7_1_14", section: "Dạng 7_1",
      question: "Kết quả của biểu thức 10 / 2 trong Python 3 là bao nhiêu ?",
      options: ["5", "5.0", "4", "12"],
      answer: 1,
      explanation: "Trong Python 3, toán tử chia / luôn trả về số thực (float), nên 10 / 2 = 5.0."
    },
    {
      id: "7_1_15", section: "Dạng 7_1",
      question: "Để sử dụng các hàm có sẵn nhưng không được nạp mặc định (ví dụ: hàm sqrt() từ thư viện math), bạn cần dùng câu lệnh nào ?",
      options: ["def", "class", "include", "import"],
      answer: 3,
      explanation: "Từ khóa import (vd: import math) dùng để nạp các mô-đun/thư viện trong Python."
    },
    // DẠNG 7_2
    {
      id: "7_2_1", section: "Dạng 7_2",
      question: "Kết quả của 5 // 2 trong Python là gì ?",
      options: ["2.5", "3", "2", "2.0"],
      answer: 2,
      explanation: "Toán tử // là phép chia lấy phần nguyên (floor division): 5 // 2 = 2."
    },
    {
      id: "7_2_2", section: "Dạng 7_2",
      question: "Python có phân biệt chữ hoa và chữ thường không ?",
      options: ["Có", "Không", "Chỉ trong biến", "Chỉ trong hàm"],
      answer: 0,
      explanation: "Python là ngôn ngữ phân biệt chữ hoa chữ thường (case-sensitive), ví dụ Age và age là 2 biến khác nhau."
    },
    {
      id: "7_2_3", section: "Dạng 7_2",
      question: "Cách khai báo danh sách (list) trong Python ?",
      options: ["{1, 2, 3}", "[1, 2, 3]", "(1, 2, 3)", "list(1, 2, 3)"],
      answer: 1,
      explanation: "List được bao bởi dấu ngoặc vuông [...], còn (...) là tuple và {...} là set."
    },
    {
      id: "7_2_4", section: "Dạng 7_2",
      question: "Kết quả của len(\"Python\") là bao nhiêu ?",
      options: ["5", "6", "7", "8"],
      answer: 1,
      explanation: "Chuỗi \"Python\" có 6 ký tự (P-y-t-h-o-n)."
    },
    {
      id: "7_2_5", section: "Dạng 7_2",
      question: "Phép toán ** trong Python có ý nghĩa gì ?",
      options: ["Nhân", "Lũy thừa", "Chia lấy dư", "Chia nguyên"],
      answer: 1,
      explanation: "Toán tử ** tính lũy thừa (ví dụ 2**3 = 8)."
    },
    {
      id: "7_2_6", section: "Dạng 7_2",
      question: "Trong Python, None có nghĩa là gì ?",
      options: ["Giá trị rỗng", "Giá trị 0", "Giá trị lỗi", "Giá trị vô cực"],
      answer: 0,
      explanation: "None biểu thị không có giá trị (giá trị rỗng / null) thuộc kiểu NoneType."
    },
    {
      id: "7_2_7", section: "Dạng 7_2",
      question: "Để nhập dữ liệu từ bàn phím, ta dùng hàm nào?",
      options: ["input()", "get()", "read()", "scanf()"],
      answer: 0,
      explanation: "Hàm input() đọc chuỗi dữ liệu người dùng nhập từ bàn phím."
    },
    {
      id: "7_2_8", section: "Dạng 7_2",
      question: "Câu lệnh nào khai báo tuple đúng ?",
      options: ["(1, 2, 3)", "[1, 2, 3]", "{1, 2, 3}", "tuple[1, 2, 3]"],
      answer: 0,
      explanation: "Tuple được khai báo bằng cặp ngoặc tròn (1, 2, 3)."
    },
    {
      id: "7_2_9", section: "Dạng 7_2",
      question: "Trong Python, làm sao để chuyển kiểu int thành float ?",
      options: ["float(int_value)", "toFloat(int_value)", "convert(float, int_value)", "int.toFloat()"],
      answer: 0,
      explanation: "Dùng hàm ép kiểu float(int_value) để chuyển số nguyên sang số thực."
    },
    {
      id: "7_2_10", section: "Dạng 7_2",
      question: "Để kiểm tra kiểu dữ liệu của biến x, ta dùng hàm nào ?",
      options: ["type(x)", "checkType(x)", "getType(x)", "isType(x)"],
      answer: 0,
      explanation: "Hàm type(x) trả về kiểu dữ liệu của đối tượng x."
    },
    {
      id: "7_2_11", section: "Dạng 7_2",
      question: "Trong các kiểu dữ liệu cơ bản sau, kiểu dữ liệu nào là có thể thay đổi (mutable) ?",
      options: ["List (Danh sách)", "Tuple", "String (Chuỗi ký tự)", "Integer (Số nguyên)"],
      answer: 0,
      explanation: "List có thể thay đổi phần tử trực tiếp (mutable), còn Tuple, String, Integer là bất biến (immutable)."
    },
    {
      id: "7_2_12", section: "Dạng 7_2",
      question: "Python có hỗ trợ kiểu dữ liệu char không ?",
      options: ["Có", "Không", "Chỉ khi dùng thư viện", "Chỉ trong Python 2"],
      answer: 1,
      explanation: "Python không có kiểu char riêng; một ký tự đơn vẫn là chuỗi (str) có độ dài bằng 1."
    },
    {
      id: "7_2_13", section: "Dạng 7_2",
      question: "Trong Python, biểu thức \"HELLO\"[1:4] sẽ cho kết quả là chuỗi nào ?",
      options: ["HELL", "ELLO", "LLO", "ELL"],
      answer: 3,
      explanation: "Chỉ số chuỗi bắt đầu từ 0: [1:4] lấy các chỉ số 1 ('E'), 2 ('L'), 3 ('L') → \"ELL\"."
    },
    {
      id: "7_2_14", section: "Dạng 7_2",
      question: "Từ khóa nào bắt buộc phải sử dụng để bắt đầu định nghĩa một hàm (function) mới trong Python ?",
      options: ["function", "def", "func", "define"],
      answer: 1,
      explanation: "Từ khóa def (define) được dùng để định nghĩa hàm trong Python."
    },
    {
      id: "7_2_15", section: "Dạng 7_2",
      question: "Cách tạo một dictionary trong Python ?",
      options: ["{}", "dict()", "{\"key\": \"value\"}", "Cả B và C đều đúng"],
      answer: 3,
      explanation: "Có thể tạo dictionary bằng dict() hoặc {\"key\": \"value\"} (và cả {} cho dict rỗng). Đáp án D bao quát cả B và C."
    },
    // DẠNG 7_3
    {
      id: "7_3_1", section: "Dạng 7_3",
      question: "Đoạn code sau sẽ in ra tổng cộng bao nhiêu lần ?",
      code: "for i in range(3):\n    print(i)",
      options: ["2 lần", "3 lần", "4 lần", "5 lần"],
      answer: 1,
      explanation: "range(3) sinh ra 3 giá trị: 0, 1, 2 → vòng lặp in ra 3 lần."
    },
    {
      id: "7_3_2", section: "Dạng 7_3",
      question: "Kết quả của đoạn mã sau là gì ?",
      code: "x = 5\ny = 10\nif x > 5:\n    print(\"A\")\nelif x < 10 and y == 10:\n    print(\"B\")\nelse:\n    print(\"C\")",
      options: ["A", "B", "C", "(Không in ra gì)"],
      answer: 1,
      explanation: "x > 5 (5 > 5) sai; kiểm tra elif: 5 < 10 và 10 == 10 đều đúng → in ra B."
    },
    {
      id: "7_3_3", section: "Dạng 7_3",
      question: "Kết quả của đoạn mã sau là gì ?",
      code: "a = [1, 2, 3]\nb = a\nb.append(4)\nprint(len(a))",
      options: ["3", "4", "5", "Lỗi cú pháp (Syntax Error)"],
      answer: 1,
      explanation: "b = a gán tham chiếu cùng một đối tượng list trong bộ nhớ. Khi b.append(4), a cũng thành [1, 2, 3, 4] nên len(a) = 4."
    },
    {
      id: "7_3_4", section: "Dạng 7_3",
      question: "Đoạn mã sau in ra kết quả gì ?",
      code: "def func(a, b=[]):\n    b.append(a)\n    return b\n\nlist1 = func(10)\nlist2 = func(20, [])\nlist3 = func(30)\nprint(list3)",
      options: ["[30]", "[10, 30]", "[10, 20, 30]", "[20, 30]"],
      answer: 1,
      explanation: "Tham số mặc định b=[] chỉ được khởi tạo 1 lần duy nhất khi định nghĩa hàm. func(10) thêm 10 vào b mặc định; func(20, []) dùng list mới; func(30) lại dùng tiếp b mặc định → [10, 30]."
    },
    {
      id: "7_3_5", section: "Dạng 7_3",
      question: "Kết quả của biểu thức sau là gì ?",
      code: "x = [1, 2]\ny = [1, 2]\nprint(x is y, x == y)",
      options: ["True True", "False False", "False True", "True False"],
      answer: 2,
      explanation: "x và y là hai đối tượng list khác nhau trong bộ nhớ nên (x is y) là False, nhưng có giá trị bằng nhau nên (x == y) là True."
    },
    {
      id: "7_3_6", section: "Dạng 7_3",
      question: "Kết quả của đoạn mã sau là gì ?",
      code: "kv = {'a': 1, 'b': 2}\nprint(kv.get('c', 3))",
      options: ["None", "3", "Lỗi KeyError", "0"],
      answer: 1,
      explanation: "Vì khóa 'c' không tồn tại trong dict kv nên phương thức get('c', 3) trả về giá trị mặc định là 3."
    },
    {
      id: "7_3_7", section: "Dạng 7_3",
      question: "Đoạn mã sau sẽ in ra giá trị nào ?",
      code: "data = [i for i in range(5) if i % 2 == 0]\nprint(data)",
      options: ["[0, 1, 2, 3, 4]", "[1, 3]", "[0, 2, 4]", "[2, 4]"],
      answer: 2,
      explanation: "Trong range(5) = 0, 1, 2, 3, 4, các số chẵn (i % 2 == 0) là [0, 2, 4]."
    },
    {
      id: "7_3_8", section: "Dạng 7_3",
      question: "Kết quả của đoạn mã sau là gì ?",
      code: "x = 10\ny = 20\nx, y = y, x\nprint(x)",
      options: ["10", "20", "30", "None"],
      answer: 1,
      explanation: "x, y = y, x hoán đổi giá trị hai biến, nên x trở thành 20."
    },
    {
      id: "7_3_9", section: "Dạng 7_3",
      question: "Đoạn code sau in ra kết quả gì ?",
      code: "s = {1, 2, 2, 3, 3, 3}\nprint(len(s))",
      options: ["6", "3", "1", "2"],
      answer: 1,
      explanation: "Kiểu tập hợp (set) tự động loại bỏ phần tử trùng lặp → s = {1, 2, 3} có 3 phần tử."
    },
    {
      id: "7_3_10", section: "Dạng 7_3",
      question: "Đoạn mã sau in ra giá trị nào ?",
      code: "x = \"Python\"\nprint(x[1:4])",
      options: ["Pyt", "yth", "ytho", "thon"],
      answer: 1,
      explanation: "Cắt chuỗi từ chỉ số 1 đến trước 4 (chỉ số 1, 2, 3) của \"Python\" thu được \"yth\"."
    },
    // DẠNG 7_4
    {
      id: "7_4_1", section: "Dạng 7_4",
      question: "Kết quả của đoạn mã sau là gì ?",
      code: "x = 256\ny = 256\nprint(x is y)\n\na = 257\nb = 257\nprint(a is b)",
      options: ["True True", "False False", "True False", "False True"],
      answer: 2,
      explanation: "CPython lưu đệm (intern/cache) các số nguyên nhỏ trong khoảng [-5, 256]. Do đó 256 cùng địa chỉ (True), còn 257 ngoài vùng đệm tạo 2 đối tượng riêng (False) khi chạy tương tác."
    },
    {
      id: "7_4_2", section: "Dạng 7_4",
      question: "Kết quả của đoạn mã sau là gì ?",
      code: "def create_multipliers():\n    return [lambda x: i * x for i in range(4)]\n\nmultipliers = create_multipliers()\nprint(multipliers[0](2))",
      options: ["0", "2", "6", "8"],
      answer: 2,
      explanation: "Do cơ chế late binding của closure trong Python, tất cả các hàm lambda đều tham chiếu tới giá trị cuối cùng của i sau khi vòng lặp kết thúc (i = 3). Do đó multipliers[0](2) = 3 * 2 = 6."
    },
    {
      id: "7_4_3", section: "Dạng 7_4",
      question: "Kết quả của biểu thức sau là gì ?",
      code: "print(all([])), print(any([]))",
      options: ["True False", "False True", "True True", "False False"],
      answer: 0,
      explanation: "Với danh sách rỗng [], all([]) trả về True (không có phần tử nào sai), còn any([]) trả về False (không có phần tử nào đúng)."
    },
    {
      id: "7_4_4", section: "Dạng 7_4",
      question: "Đoạn mã sau in ra giá trị nào ?",
      code: "a = (1, 2, [3, 4])\ntry:\n    a[2] += [5, 6]\nexcept TypeError:\n    pass\nprint(a)",
      options: ["(1, 2, [3, 4])", "Lỗi chương trình dừng ngay lập tức", "(1, 2, [3, 4, 5, 6])", "(1, 2, [5, 6])"],
      answer: 2,
      explanation: "Phép += trên list thực hiện sửa đổi tại chỗ (extend) trước thành [3, 4, 5, 6], sau đó mới gán lại vào a[2] gây TypeError (nhưng đã bị except bắt qua). Kết quả a là (1, 2, [3, 4, 5, 6])."
    },
    {
      id: "7_4_5", section: "Dạng 7_4",
      question: "Kết quả của đoạn mã sau là gì ?",
      code: "def func(x):\n    x = x + [1]\n    return x\n\ndata = [1, 2]\nnew_data = func(data)\nprint(data, new_data)",
      options: ["[1, 2, 1] [1, 2, 1]", "[1, 2] [1, 2, 1]", "[1, 2] [1, 2]", "Lỗi thực thi"],
      answer: 1,
      explanation: "Phép x = x + [1] tạo ra một list mới và gán cho biến cục bộ x, không làm thay đổi list gốc data. Do đó data vẫn là [1, 2] và new_data là [1, 2, 1]."
    }
  ]
});

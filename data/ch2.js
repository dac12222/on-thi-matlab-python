window.QUIZ_CHAPTERS = window.QUIZ_CHAPTERS || [];
window.QUIZ_CHAPTERS.push({
  id: 2,
  title: "Chương 2: Toán học biểu tượng (Symbolic) trong MATLAB",
  shortTitle: "Chương 2",
  topic: "MATLAB Symbolic",
  questions: [
    // DẠNG 2_1
    {
      id: "2_1_1", section: "Dạng 2_1",
      question: "Dấu (;) ở cuối mỗi dòng lệnh trong MATLAB có ý nghĩa gì ?",
      options: [
        "Dấu ; ở cuối mỗi hàng lệnh không cho hiển thị kết quả của hàng lệnh đó. Dấu ; đều dùng để ngăn cách các lệnh.",
        "Dấu ; ở cuối mỗi hàng lệnh cho hiển thị kết quả của hàng lệnh đó. Dấu ; đều dùng để ngăn cách các lệnh.",
        "Dấu ; cho hiển thị kết quả lên màn hình.",
        "Dấu ; ở cuối mỗi hàng lệnh không cho hiển thị kết quả của hàng lệnh đó. Dấu ; cho hiển thị kết quả lên màn hình."
      ],
      answer: 0,
      explanation: "Dấu chấm phẩy (;) ở cuối dòng dùng để ẩn kết quả xuất ra màn hình Command Window và ngăn cách các lệnh trên cùng một dòng."
    },
    {
      id: "2_1_2", section: "Dạng 2_1",
      question: "Lệnh solve dùng để:",
      options: [
        "Giải nghiệm của hệ phương trình đại số phi tuyến",
        "Tính ma trận nghịch đảo",
        "Tính đạo hàm",
        "Giải và tìm nghiệm của phương trình đại số"
      ],
      answer: 3,
      explanation: "Lệnh solve trong Symbolic Math Toolbox dùng để giải và tìm nghiệm giải tích của phương trình/hệ phương trình đại số."
    },
    {
      id: "2_1_3", section: "Dạng 2_1",
      question: "Lệnh syms có nhiệm vụ:",
      options: ["Tạo ma trận", "Tạo đối tượng (bao gồm cả biến) symbolic", "Tính tích phân", "Tính đạo hàm"],
      answer: 1,
      explanation: "Lệnh syms dùng để khai báo nhanh một hoặc nhiều biến/đối tượng symbolic."
    },
    {
      id: "2_1_4", section: "Dạng 2_1",
      question: "Lệnh sym có nhiệm vụ:",
      options: ["Tạo ma trận", "Tính tích phân", "Tạo một số, một biến và một đối tượng symbolic", "Tính đạo hàm"],
      answer: 2,
      explanation: "Hàm sym tạo ra một số, một biến hoặc một đối tượng symbolic."
    },
    {
      id: "2_1_5", section: "Dạng 2_1",
      question: "Lệnh limit(F) dùng để:",
      options: [
        "Tìm giới hạn của biểu thức F khi x → a",
        "Tìm giới hạn của biểu thức F với biến độc lập",
        "Tìm giới hạn của biểu thức F khi a = 0",
        "Tìm giới hạn bên phải hoặc bên trái"
      ],
      answer: 2,
      explanation: "limit(F) mặc định tính giới hạn của biểu thức F khi biến độc lập tiến về 0 (a = 0)."
    },
    {
      id: "2_1_6", section: "Dạng 2_1",
      question: "Lệnh limit(F,x,a) dùng để:",
      options: [
        "Tìm giới hạn của biểu thức F khi x → a",
        "Tìm giới hạn của biểu thức F với biến độc lập",
        "Tìm giới hạn của biểu thức F khi a = 0",
        "Tìm giới hạn bên phải hoặc bên trái"
      ],
      answer: 0,
      explanation: "limit(F, x, a) tính giới hạn của biểu thức F khi biến x tiến tới a."
    },
    {
      id: "2_1_7", section: "Dạng 2_1",
      question: "Lệnh limit(F,a) dùng để:",
      options: [
        "Tìm giới hạn của biểu thức F khi x → a",
        "Tìm giới hạn của biểu thức F với biến độc lập",
        "Tìm giới hạn của biểu thức F khi a = 0",
        "Tìm giới hạn bên phải hoặc bên trái"
      ],
      answer: 1,
      explanation: "limit(F, a) tính giới hạn của F với biến độc lập mặc định tiến tới a."
    },
    {
      id: "2_1_8", section: "Dạng 2_1",
      question: "Lệnh limit(F,x,a,'right') dùng để:",
      options: [
        "Tìm giới hạn của biểu thức F khi x → a",
        "Tìm giới hạn của biểu thức F với biến độc lập",
        "Tìm giới hạn của biểu thức F khi a = 0",
        "Tìm giới hạn bên phải của biểu thức F"
      ],
      answer: 3,
      explanation: "Tham số 'right' chỉ định tính giới hạn bên phải (x → a+)."
    },
    {
      id: "2_1_9", section: "Dạng 2_1",
      question: "Lệnh limit(F,x,a,'left') dùng để:",
      options: [
        "Tìm giới hạn của biểu thức F khi x → a",
        "Tìm giới hạn của biểu thức F với biến độc lập",
        "Tìm giới hạn của biểu thức F khi a = 0",
        "Tìm giới hạn bên trái của biểu thức F"
      ],
      answer: 3,
      explanation: "Tham số 'left' chỉ định tính giới hạn bên trái (x → a-)."
    },
    {
      id: "2_1_10", section: "Dạng 2_1",
      question: "Lệnh diff(S) dùng để tính:",
      options: [
        "Đạo hàm biểu thức symbolic S với biến lấy đạo hàm là biến symbolic v",
        "Đạo hàm biểu thức symbolic S với biến của đạo hàm tự do",
        "Đạo hàm cấp n biểu thức S, n là số nguyên dương",
        "Tích phân không xác định của biểu thức symbolic S với biến tự do mặc định. Muốn biết biến mặc định ta dùng lệnh findsym"
      ],
      answer: 1,
      explanation: "diff(S) tính đạo hàm bậc nhất của biểu thức symbolic S theo biến tự do mặc định."
    },
    {
      id: "2_1_11", section: "Dạng 2_1",
      question: "Lệnh diff(S,sym('v')) dùng để tính:",
      options: [
        "Đạo hàm biểu thức symbolic S với biến của đạo hàm tự do",
        "Đạo hàm biểu thức symbolic S với biến lấy đạo hàm là biến symbolic v",
        "Đạo hàm cấp n biểu thức S, n là số nguyên dương",
        "Tích phân không xác định của biểu thức symbolic S với biến tự do mặc định. Muốn biết biến mặc định ta dùng lệnh findsym"
      ],
      answer: 1,
      explanation: "diff(S, sym('v')) tính đạo hàm biểu thức S theo biến symbolic v được chỉ định."
    },
    {
      id: "2_1_12", section: "Dạng 2_1",
      question: "Lệnh diff(S,n) dùng để tính:",
      options: [
        "Đạo hàm biểu thức symbolic S với biến của đạo hàm tự do",
        "Đạo hàm biểu thức symbolic S với biến lấy đạo hàm là biến symbolic v",
        "Đạo hàm cấp n biểu thức S, n là số nguyên dương",
        "Tích phân không xác định của biểu thức symbolic S với biến tự do mặc định. Muốn biết biến mặc định ta dùng lệnh findsym"
      ],
      answer: 2,
      explanation: "diff(S, n) tính đạo hàm cấp n (n nguyên dương) của biểu thức symbolic S."
    },
    {
      id: "2_1_13", section: "Dạng 2_1",
      question: "Lệnh int(S) dùng để tính:",
      options: [
        "Tích phân không xác định của biểu thức symbolic S với biến tự do mặc định. Muốn biết biến mặc định ta dùng lệnh findsym.",
        "Tích phân không xác định của biểu thức symbolic S với biến tích phân v.",
        "Tích phân không xác định của biểu thức symbolic S với biến tự do và cận lấy tích phân từ [a,b].",
        "Tích phân không xác định của biểu thức symbolic S với biến tích phân v và cận lấy tích phân từ [a,b]."
      ],
      answer: 0,
      explanation: "int(S) tính nguyên hàm (tích phân không xác định) của S theo biến tự do mặc định."
    },
    {
      id: "2_1_14", section: "Dạng 2_1",
      question: "Lệnh int(S,v) dùng để tính:",
      options: [
        "Tích phân không xác định của biểu thức symbolic S với biến tự do mặc định. Muốn biết biến mặc định ta dùng lệnh findsym.",
        "Tích phân không xác định của biểu thức symbolic S với biến tích phân v.",
        "Tích phân không xác định của biểu thức symbolic S với biến tự do và cận lấy tích phân từ [a,b].",
        "Tích phân không xác định của biểu thức symbolic S với biến tích phân v và cận lấy tích phân từ [a,b]."
      ],
      answer: 1,
      explanation: "int(S, v) tính tích phân không xác định của S theo biến tích phân v."
    },
    {
      id: "2_1_15", section: "Dạng 2_1",
      question: "Lệnh int(S,a,b) dùng để tính:",
      options: [
        "Tích phân không xác định của biểu thức symbolic S với biến tự do mặc định. Muốn biết biến mặc định ta dùng lệnh findsym.",
        "Tích phân không xác định của biểu thức symbolic S với biến tích phân v.",
        "Tích phân không xác định của biểu thức symbolic S với biến tự do và cận lấy tích phân từ [a,b].",
        "Tích phân không xác định của biểu thức symbolic S với biến tích phân v và cận lấy tích phân từ [a,b]"
      ],
      answer: 2,
      explanation: "int(S, a, b) tính tích phân của S theo biến tự do mặc định trên cận [a, b]."
    },
    // DẠNG 2_2
    {
      id: "2_2_1", section: "Dạng 2_2",
      question: "Lệnh L = laplace(F,w,z) dùng để:",
      options: [
        "Lệnh L = laplace(F,w,z) dùng để biến đổi Laplace của hàm F với biến mặc nhiên độc lập t. Nó cho ta một hàm của s.",
        "Lệnh L = laplace(F,w,z) dùng để L là một hàm của t thay thế biến mặc nhiên s.",
        "Lệnh L = laplace(F,w,z) dùng để L là hàm của z và F là hàm của w, nó thay thế các biến symbolic mặc nhiên s và t tương ứng.",
        "Lệnh L = laplace(F,w,z) dùng để biến đổi Laplace ngược của hàm symbolic L với biến mặc nhiên độc lập s. Nó cho ta một hàm của t."
      ],
      answer: 2,
      explanation: "laplace(F, w, z) thực hiện biến đổi Laplace với F là hàm của w (thay cho t) và kết quả L là hàm của z (thay cho s)."
    },
    {
      id: "2_2_2", section: "Dạng 2_2",
      question: "Biến đổi Laplace ngược của hàm symbolic L với biến mặc nhiên độc lập s. Nó cho ta một hàm của t. Dùng câu lệnh nào ?",
      options: ["F = ilaplace(L)", "F = ilaplace(L,y)", "F = ilaplace(L,y,x)", "F = ilaplace(L,x)"],
      answer: 0,
      explanation: "F = ilaplace(L) biến đổi Laplace ngược mặc định từ biến s sang biến t."
    },
    {
      id: "2_2_3", section: "Dạng 2_2",
      question: "Biến đổi Laplace ngược của hàm symbolic L của F là hàm của y thay thế biến mặc nhiên t. Dùng câu lệnh nào ?",
      options: ["F = ilaplace(L)", "F = ilaplace(L,y)", "F = ilaplace(L,y,x)", "F = ilaplace(L,x)"],
      answer: 1,
      explanation: "F = ilaplace(L, y) trả về kết quả là hàm của biến y thay cho biến mặc định t."
    },
    {
      id: "2_2_4", section: "Dạng 2_2",
      question: "Biến đổi Laplace ngược của hàm symbolic L của F là hàm của x và L là hàm của y, nó thay thế các biến symbolic mặc nhiên t và s. Dùng câu lệnh nào ?",
      options: ["F = ilaplace(L)", "F = ilaplace(L,y)", "F = ilaplace(L,y,x)", "F = ilaplace(L,x)"],
      answer: 2,
      explanation: "F = ilaplace(L, y, x) biến đổi Laplace ngược hàm L(y) thành hàm F(x), thay thế s bằng y và t bằng x."
    },
    {
      id: "2_2_5", section: "Dạng 2_2",
      question: "Tổng của biểu thức symbolic theo biến symbolic k, k được xác định bằng lệnh findsym từ 0→k -1. Dùng câu lệnh nào ?",
      options: ["symsum(S)", "symsum(S,v)", "symsum(S,a,b)", "symsum(S,v,a,b)"],
      answer: 0,
      explanation: "symsum(S) tính tổng biểu thức S theo biến symbolic mặc định k từ 0 đến k - 1."
    },
    {
      id: "2_2_6", section: "Dạng 2_2",
      question: "Tổng của biểu thức symbolic S theo biến symbolic v, v được xác định từ 0 → k - 1. Dùng câu lệnh nào ?",
      options: ["symsum(S)", "symsum(S,v)", "symsum(S,a,b)", "symsum(S,v,a,b)"],
      answer: 1,
      explanation: "symsum(S, v) tính tổng biểu thức S theo biến symbolic v được chỉ định."
    },
    {
      id: "2_2_7", section: "Dạng 2_2",
      question: "Tổng của biểu thức symbolic S theo symbolic v, v được xác định từ v = a đến v = b. Dùng câu lệnh nào ?",
      options: ["symsum(S)", "symsum(S,v)", "symsum(S,a,b)", "symsum(S,v,a,b)"],
      answer: 3,
      explanation: "symsum(S, v, a, b) tính tổng của S theo biến v chạy từ a đến b."
    },
    {
      id: "2_2_8", section: "Dạng 2_2",
      question: "Tích phân không xác định của biểu thức symbolic S với biến tích phân v và cận lấy tích phân từ [a,b]. Dùng câu lệnh nào ?",
      options: ["int(S,v)", "int(S,a,b)", "int(S,v,a,b)", "int(S)"],
      answer: 2,
      explanation: "int(S, v, a, b) tính tích phân của S theo biến v với cận từ a đến b."
    },
    {
      id: "2_2_9", section: "Dạng 2_2",
      question: "Tích phân không xác định của biểu thức symbolic S với biến tự do và cận lấy tích phân từ [a,b]. Dùng câu lệnh nào ?",
      options: ["int(S,v)", "int(S,a,b)", "int(S,v,a,b)", "int(S)"],
      answer: 1,
      explanation: "int(S, a, b) tính tích phân của S theo biến tự do mặc định với cận [a, b]."
    },
    {
      id: "2_2_10", section: "Dạng 2_2",
      question: "Tích phân không xác định của biểu thức symbolic S với biến tích phân v. Dùng câu lệnh nào ?",
      options: ["int(S,v)", "int(S,a,b)", "int(S,v,a,b)", "int(S)"],
      answer: 0,
      explanation: "int(S, v) tính tích phân không xác định của S theo biến tích phân v."
    },
    {
      id: "2_2_11", section: "Dạng 2_2",
      question: "Đạo hàm biểu thức symbolic S với biến của đạo hàm tự do. Dùng câu lệnh nào ?",
      options: ["diff(S)", "diff(S,'v') hay diff(S,sym('v'))", "diff(S,'v')", "diff(S,sym('v'))"],
      answer: 0,
      explanation: "diff(S) tính đạo hàm theo biến tự do mặc định."
    },
    {
      id: "2_2_12", section: "Dạng 2_2",
      question: "Đạo hàm biểu thức symbolic S với biến lấy đạo hàm là biến symbolic v. Dùng câu lệnh nào ?",
      options: ["diff(S)", "diff(S,'v') hay diff(S,sym('v'))", "diff(S,'v')", "diff(S,sym('v'))"],
      answer: 1,
      explanation: "Có thể viết diff(S,'v') hoặc diff(S,sym('v')) để lấy đạo hàm theo biến symbolic v."
    },
    {
      id: "2_2_13", section: "Dạng 2_2",
      question: "Đạo hàm cấp n biểu thức S, n là số nguyên dương. Dùng câu lệnh nào ?",
      options: ["diff(S,n)", "diff(S,'v') hay diff(S,sym('v'))", "diff(S,'v')", "diff(S,sym('v'))"],
      answer: 0,
      explanation: "diff(S, n) tính đạo hàm cấp n của S."
    },
    {
      id: "2_2_14", section: "Dạng 2_2",
      question: "Giải nhiều hệ phương trình, dùng câu lệnh nào ?",
      options: ["solve(f,a)", "solve('f(x)', 'g(x)', 'h(x)',…)", "solve", "dsolve"],
      answer: 1,
      explanation: "Truyền lần lượt các phương trình vào hàm solve('f(x)', 'g(x)', 'h(x)', ...) để giải hệ phương trình."
    },
    {
      id: "2_2_15", section: "Dạng 2_2",
      question: "Giải theo biến được chỉ định là a, dùng câu lệnh nào?",
      options: ["solve(f,a)", "solve('f(x)', 'g(x)', 'h(x)',…)", "solve", "dsolve"],
      answer: 0,
      explanation: "solve(f, a) giải phương trình f theo biến được chỉ định là a."
    },
    // DẠNG 2_3
    {
      id: "2_3_1", section: "Dạng 2_3",
      question: "Trong cửa sổ Command Window của MATLAB thực hiện các lệnh sau. Khi chạy chương trình, kết quả là:",
      code: ">> syms x y\n>> diff(x^4+2*x+4*y, x)",
      options: ["diff(x^4+2*x+4*y, x)", "Lỗi", "4", "4*x^3 + 2"],
      answer: 3,
      explanation: "Đạo hàm theo biến x (coi y là hằng số): d/dx(x⁴ + 2x + 4y) = 4*x^3 + 2."
    },
    {
      id: "2_3_2", section: "Dạng 2_3",
      question: "Trong cửa sổ Command Window của MATLAB thực hiện các lệnh sau. Khi chạy chương trình, kết quả là:",
      code: ">> syms x y\n>> diff(x^5+x^4+x^2+4*x+2*y, x)",
      options: ["x^4+x^2+4", "diff(x^5+x^4+x^2+4*x+2*y, x)", "5*x^4 + 4*x^3 + 2*x + 4", "2"],
      answer: 2,
      explanation: "Đạo hàm theo x: 5*x^4 + 4*x^3 + 2*x + 4."
    },
    {
      id: "2_3_3", section: "Dạng 2_3",
      question: "Trong cửa sổ Command Window của MATLAB thực hiện các lệnh sau. Khi chạy chương trình, kết quả là:",
      code: ">> syms x y\n>> diff(x^4+x^2+4*x+7*y, y)",
      options: ["Lỗi", "7", "diff(x^4+x^2+4*x+7*y, y)", "4*x^3 + 2*x + 4"],
      answer: 1,
      explanation: "Đạo hàm theo y (coi x là hằng số): d/dy(7y) = 7."
    },
    {
      id: "2_3_4", section: "Dạng 2_3",
      question: "Trong cửa sổ Command Window của MATLAB thực hiện các lệnh sau. Khi chạy chương trình, kết quả là:",
      code: ">> syms x\n>> diff(x^4+5*x+6, x, 3)",
      options: ["24*x", "diff(x^4+5*x+6, x, 3)", "Lỗi", "12*x^2"],
      answer: 0,
      explanation: "Đạo hàm cấp 1: 4x³ + 5; cấp 2: 12x²; cấp 3: 24*x."
    },
    {
      id: "2_3_5", section: "Dạng 2_3",
      question: "Trong cửa sổ Command Window của MATLAB thực hiện các lệnh sau. Khi chạy chương trình, kết quả là:",
      code: ">> syms x\n>> diff(x^5+x^3+3*x+1, x, 2)",
      options: ["diff(x^5+x^3+3*x+1, x, 2)", "Lỗi", "20*x^3 + 6*x", "5*x^4 + 3*x^2 + 3"],
      answer: 2,
      explanation: "Đạo hàm cấp 1: 5x⁴ + 3x² + 3; đạo hàm cấp 2: 20*x^3 + 6*x."
    },
    {
      id: "2_3_6", section: "Dạng 2_3",
      question: "Trong cửa sổ Command Window của MATLAB thực hiện các lệnh sau. Khi chạy chương trình, kết quả là:",
      code: ">> syms x y\n>> diff(x^5+4*x^4+y^2+8*y, x, 2)",
      options: ["Lỗi", "20*x^3 + 48*x^2", "diff(x^5+4*x^4+y^2+8*y, x, 2)", "2"],
      answer: 1,
      explanation: "Đạo hàm cấp 1 theo x: 5x⁴ + 16x³; cấp 2 theo x: 20*x^3 + 48*x^2."
    },
    {
      id: "2_3_7", section: "Dạng 2_3",
      question: "Trong cửa sổ Command Window của MATLAB thực hiện các lệnh sau. Khi chạy chương trình, kết quả là:",
      code: ">> syms s t\n>> f = cos(s*t);\n>> diff(f, t)",
      options: ["-s*sin(s*t)", "s*cos(s*t)", "Lỗi", "s^2*cos(s*t)"],
      answer: 0,
      explanation: "Đạo hàm cos(s*t) theo t bằng -s*sin(s*t)."
    },
    {
      id: "2_3_8", section: "Dạng 2_3",
      question: "Trong cửa sổ Command Window của MATLAB thực hiện các lệnh sau. Khi chạy chương trình, kết quả là:",
      code: ">> syms s t\n>> f = cos(s*t);\n>> diff(f, s)",
      options: ["t*cos(s*t)", "Lỗi", "-t*sin(s*t)", "cos(s*t)"],
      answer: 2,
      explanation: "Đạo hàm cos(s*t) theo s bằng -t*sin(s*t)."
    },
    {
      id: "2_3_9", section: "Dạng 2_3",
      question: "Trong cửa sổ Command Window của MATLAB thực hiện các lệnh sau. Khi chạy chương trình, kết quả là:",
      code: ">> syms x\n>> f = cos(3*x);\n>> diff(f)",
      options: ["3*sin(3*x)", "(-3)*sin(3*x)", "cos(3*x)", "Lỗi"],
      answer: 1,
      explanation: "Đạo hàm của cos(3x) theo x bằng -3*sin(3x)."
    },
    {
      id: "2_3_10", section: "Dạng 2_3",
      question: "Trong cửa sổ Command Window của MATLAB thực hiện các lệnh sau. Khi chạy chương trình, kết quả là:",
      code: ">> syms x\n>> g = exp(x)*cos(x);\n>> diff(g)",
      options: ["Lỗi", "exp(x)*cos(x) - exp(x)*sin(x)", "exp(x)*cos(x) + exp(x)*sin(x)", "exp(x)*sin(x) - exp(x)*cos(x)"],
      answer: 1,
      explanation: "(e^x cos x)' = e^x cos x + e^x (-sin x) = exp(x)*cos(x) - exp(x)*sin(x)."
    },
    // DẠNG 2_4
    {
      id: "2_4_1", section: "Dạng 2_4",
      question: "Trong cửa sổ Command Window của MATLAB thực hiện các lệnh sau. Khi chạy chương trình, kết quả là:",
      code: ">> syms s t\n>> f = sin(2*s*t);\n>> diff(f, t, 2)",
      options: ["(-4)*s^2*sin(2*s*t)", "-s*sin(s*t)", "-s^2*cos(s*t)", "s^2*sin(s*t)"],
      answer: 0,
      explanation: "Cấp 1 theo t: 2s·cos(2st). Cấp 2 theo t: -4s²·sin(2st)."
    },
    {
      id: "2_4_2", section: "Dạng 2_4",
      question: "Trong cửa sổ Command Window của MATLAB thực hiện các lệnh sau. Khi chạy chương trình, kết quả là:",
      code: ">> syms s t\n>> f = cos(2*s*t);\n>> diff(f, t, 2)",
      options: ["-s*sin(s*t)", "-s^2*sin(s*t)", "(-4)*s^2*cos(2*s*t)", "s^2*sin(2*s*t)"],
      answer: 2,
      explanation: "Cấp 1 theo t: -2s·sin(2st). Cấp 2 theo t: -4s²·cos(2st)."
    },
    {
      id: "2_4_3", section: "Dạng 2_4",
      question: "Giải phương trình bậc 3 sau: 2a³ + 4a² + 5b + 2c = 0 dùng câu lệnh nào ?",
      options: [
        "solve('2*a^3+4*a^2+5*b+2*c=0')",
        "[A] = solve('2*a^3+4*a^2+5*b+2*c=0', 'b')",
        "[B] = solve('2*a^3+4*a^2+5*b+2*c=0', 'b')",
        "solve('2*a^3+4*a^2+5*b+2*c=0', 'b')"
      ],
      answer: 0,
      explanation: "Đề không chỉ định giải theo ẩn riêng biệt (như 'b') nên dùng cú pháp mặc định solve('2*a^3+4*a^2+5*b+2*c=0')."
    },
    {
      id: "2_4_4", section: "Dạng 2_4",
      question: "Giải phương trình bậc 4 sau: 5x⁴ + x² + 4y² + 3y = 0 dùng câu lệnh nào ?",
      options: [
        "[X] = solve('5*x^4+x^2+4*y^2+3*y=0', 'y')",
        "solve('5*x^4+x^2+4*y^2+3*y=0')",
        "solve('5*x^4+x^2+4*y^2+3*y=0', 'y')",
        "[Y] = solve('5*x^4+x^2+4*y^2+3*y=0', 'x')"
      ],
      answer: 1,
      explanation: "Đề yêu cầu giải phương trình bậc 4 (mặc định theo biến x) → solve('5*x^4+x^2+4*y^2+3*y=0')."
    },
    {
      id: "2_4_5", section: "Dạng 2_4",
      question: "Giải phương trình bậc 4 sau: 5x⁴ + x² + 4y² + 3y = 0 theo ẩn y dùng câu lệnh nào ?",
      options: [
        "solve('5*x^4+x^2+4*y^2+3*y=0','y')",
        "solve('5*x^4+x^2+4*y^2+3*y=0', 'x')",
        "[Y] = solve('5*x^4+x^2+4*y^2+3*y=0', 'x')",
        "[X] = solve('5*x^4+x^2+4*y^2+3*y=0', 'y')"
      ],
      answer: 0,
      explanation: "Giải theo ẩn y được chỉ định bằng đối số thứ hai 'y': solve('5*x^4+x^2+4*y^2+3*y=0','y')."
    },
    {
      id: "2_4_6", section: "Dạng 2_4",
      question: "Giải phương trình sau: 2x³ + 7x² + 8y = 0 theo ẩn y dùng câu lệnh nào ?",
      options: [
        "solve('2*x^3+7*x^2+8*y=0', 'x')",
        "[Y] = solve('2*x^3+7*x^2+8*y=0', 'y')",
        "[X] = solve('2*x^3+7*x^2+8*y=0', 'x')",
        "solve('2*x^3+7*x^2+8*y=0','y')"
      ],
      answer: 3,
      explanation: "Cú pháp chuẩn giải một phương trình theo ẩn y là solve('2*x^3+7*x^2+8*y=0','y') (tương tự câu 2_4_5 và 2_4_14)."
    },
    {
      id: "2_4_7", section: "Dạng 2_4",
      question: "Giải hệ 3 phương trình sau dùng câu lệnh nào ?",
      code: "⎧ 6x + 2y + 5z = 0\n⎨ 2x + y + 8z = 0\n⎩ y + 2z = 0",
      options: [
        "[x y z] = dsolve('6*x+2*y+5*z=0', '2*x+y+8*z=0', 'y+2*z=0')",
        "[x y z] = solve('6*x+2*y+5*z', '2*x+y+8*z', 'y+2*z')",
        "solve('6*x+2*y+5*z', '2*x+y+8*z', 'y+2*z')",
        "[x ; y; z] = solve('6*x+2*y+5*z', '2*x+y+8*z', 'y+2*z')"
      ],
      answer: 1,
      explanation: "Giải hệ phương trình đại số dùng solve (không dùng dsolve), và danh sách biến nhận kết quả ở vế trái viết cách nhau bằng dấu cách hoặc dấu phẩy [x y z] (không dùng dấu chấm phẩy)."
    },
    {
      id: "2_4_8", section: "Dạng 2_4",
      question: "Giải hệ 4 phương trình sau dùng câu lệnh nào?",
      code: "⎧ 3x + 6y + z + f = 0\n⎪ 8x + 3y + 2z + 7f = 0\n⎨ x + 2z = 0\n⎩ 8x + 2y + 9z + 2f = 0",
      options: [
        "[x y z f] = dsolve('3*x+6*y+z+f=0', '8*x+3*y+2*z+7*f=0', 'x+2*z=0', '8*x+2*y+9*z+2*f=0')",
        "solve('3*x+6*y+z+f=0', '8*x+3*y+2*z+7*f=0', 'x+2*z=0', '8*x+2*y+9*z+2*f=0')",
        "[x ; y; z; f] = solve('3*x+6*y+z+f=0', '8*x+3*y+2*z+7*f=0', 'x+2*z=0', '8*x+2*y+9*z+2*f=0')",
        "[x y z f] = solve('3*x+6*y+z+f=0', '8*x+3*y+2*z+7*f=0', 'x+2*z=0', '8*x+2*y+9*z+2*f=0')"
      ],
      answer: 3,
      explanation: "Tương tự câu 2_4_7: dùng [x y z f] = solve(...) để nhận trực tiếp 4 nghiệm x, y, z, f."
    },
    {
      id: "2_4_9", section: "Dạng 2_4",
      question: "Trong cửa sổ Command Window của MATLAB thực hiện các lệnh sau. Khi chạy chương trình, kết quả là:",
      code: ">> syms x\n>> g = exp(x)*sinh(x);\n>> diff(g)",
      options: [
        "exp(x)*cosh(x) + exp(x)*sinh(x)",
        "exp(x)*sinh(x)",
        "exp(x)*tan(x) + exp(x)*(tan(x)^2 + 1)",
        "exp(x)*tan(x)"
      ],
      answer: 0,
      explanation: "Đạo hàm tích (e^x · sinh(x))' = e^x·cosh(x) + e^x·sinh(x)."
    },
    {
      id: "2_4_10", section: "Dạng 2_4",
      question: "Trong cửa sổ Command Window của MATLAB thực hiện các lệnh sau. Khi chạy chương trình, kết quả là:",
      code: ">> syms x\n>> g = exp(x)*cos(x);\n>> int(g)",
      options: ["(exp(x)*(cos(x) + sin(x)))/2", "exp(x)*cos(x)", "exp(x)*sin(x)", "exp(x)+cos(x)"],
      answer: 0,
      explanation: "Nguyên hàm ∫ e^x·cos(x) dx = e^x·(cos(x) + sin(x))/2."
    },
    {
      id: "2_4_11", section: "Dạng 2_4",
      question: "Trong cửa sổ Command Window của MATLAB thực hiện các lệnh sau. Khi chạy chương trình, kết quả là:",
      code: ">> syms x\n>> diff(x^5+x^3+3*x+1, x, 4)",
      options: ["diff(x^5+x^3+3*x+1, x, 4)", "120*x", "Lỗi", "60*x^2 + 6"],
      answer: 1,
      explanation: "Đạo hàm bậc 4 của x⁵ là 5×4×3×2·x = 120*x (các số hạng bậc ≤ 3 đạo hàm bậc 4 đều bằng 0)."
    },
    {
      id: "2_4_12", section: "Dạng 2_4",
      question: "Trong cửa sổ Command Window của MATLAB thực hiện các lệnh sau. Khi chạy chương trình, kết quả là:",
      code: ">> syms x\n>> H = 2*sin(x);\n>> int(H)",
      options: ["-cos(2*x)", "sin(2*x)", "(-2)*cos(x)", "asin(2*x)"],
      answer: 2,
      explanation: "∫ 2·sin(x) dx = -2·cos(x)."
    },
    {
      id: "2_4_13", section: "Dạng 2_4",
      question: "Trong cửa sổ Command Window của MATLAB thực hiện các lệnh sau. Khi chạy chương trình, kết quả là:",
      code: ">> syms x\n>> g = cos(x)+sin(x);\n>> int(g)",
      options: ["log(tan(x/2) + 1) - log(tan(1/2*x) - 1) - sin(x)", "Lỗi", "sin(x) - cos(x)", "cos(x) - sin(x)"],
      answer: 2,
      explanation: "∫ (cos(x) + sin(x)) dx = sin(x) - cos(x)."
    },
    {
      id: "2_4_14", section: "Dạng 2_4",
      question: "Giải phương trình bậc 4 sau: 5x⁴ + x² + 4y² + 3y = 0 theo ẩn x dùng câu lệnh nào ?",
      options: [
        "[X] = solve('5*x^4+x^2+4*y^2+3*y=0', 'y')",
        "solve('5*x^4+x^2+4*y^2+3*y=0')",
        "solve('5*x^4+x^2+4*y^2+3*y=0', 'x')",
        "[Y] = solve('5*x^4+x^2+4*y^2+3*y=0', 'x')"
      ],
      answer: 2,
      explanation: "Chỉ định rõ ẩn x ở đối số thứ hai: solve('5*x^4+x^2+4*y^2+3*y=0', 'x')."
    },
    {
      id: "2_4_15", section: "Dạng 2_4",
      question: "Giải phương trình bậc 3 sau: 2a³ + 4a² + 5b + 2c = 0 theo ẩn b dùng câu lệnh nào ?",
      options: [
        "solve('2*a^3+4*a^2+5*b+2*c=0','a')",
        "[A] = solve('2*a^3+4*a^2+5*b+2*c=0', 'b')",
        "solve('2*a^3+4*a^2+5*b+2*c=0', 'b')",
        "[B] = solve('2*a^3+4*a^2+5*b+2*c=0', 'b')"
      ],
      answer: 2,
      explanation: "Cú pháp chuẩn giải phương trình theo ẩn b là solve('2*a^3+4*a^2+5*b+2*c=0', 'b')."
    }
  ]
});

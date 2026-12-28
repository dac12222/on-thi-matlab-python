window.QUIZ_CHAPTERS = window.QUIZ_CHAPTERS || [];
window.QUIZ_CHAPTERS.push({
  id: 5,
  title: "Chương 5: Tính toán số, Nội suy & Giải tích trong MATLAB",
  shortTitle: "Chương 5",
  topic: "MATLAB Tính toán số",
  questions: [
    // DẠNG 5_1
    {
      id: "5_1_1", section: "Dạng 5_1",
      question: "Có mấy phép tính toán cơ bản về bài toán nội suy Lagrange ?",
      options: ["Có hai phép nội suy", "Có ba phép nội suy", "Có một phép nội suy", "Có bốn phép nội suy"],
      answer: 0,
      explanation: "Theo giáo trình, bài toán nội suy Lagrange gồm hai phép tính cơ bản: tìm đa thức nội suy và tính giá trị xấp xỉ tại điểm cần nội suy."
    },
    {
      id: "5_1_2", section: "Dạng 5_1",
      question: "Lệnh i = length(x) dùng để ?",
      options: [
        "Tính chiều dài của véc tơ (trong đó i biến chiều dài của véc tơ)",
        "Đạo hàm biểu thức symbolic",
        "Đạo hàm cấp n biểu thức i, n là số nguyên dương",
        "Tích phân không xác định của biểu thức"
      ],
      answer: 0,
      explanation: "length(x) trả về số phần tử (chiều dài) của vectơ x và gán vào biến i."
    },
    {
      id: "5_1_3", section: "Dạng 5_1",
      question: "Lệnh Type dùng để ?",
      options: ["Hiển thị nội dung của tập tin", "Tạo ma trận.", "Hiển thị file dữ liệu.", "Tạo hàm symbolic."],
      answer: 0,
      explanation: "Lệnh type filename hiển thị toàn bộ nội dung của tệp tin (M-file hoặc file văn bản) ra cửa sổ Command Window."
    },
    {
      id: "5_1_4", section: "Dạng 5_1",
      question: "Lệnh EXIST dùng để?",
      options: [
        "Kiểm tra biến hay file có tồn tại hay không; cú pháp e = exist('item')",
        "Tạo ma trận với các phần tử ngẫu nhiên",
        "Tính hạng ma trận",
        "Tạo ra hàng của ma trận"
      ],
      answer: 0,
      explanation: "exist('item') kiểm tra sự tồn tại của biến, hàm, tệp tin hoặc thư mục."
    },
    {
      id: "5_1_5", section: "Dạng 5_1",
      question: "Lệnh EVAL dùng để ?",
      options: [
        "Chuyển đổi chuỗi ký tự thành biểu thức; cú pháp kq = eval('string'), trong đó kq: biến chứa kết quả",
        "Giải nghiệm của phương trình đại số phi tuyến",
        "Tính ma trận nghịch đảo",
        "Tính toán nội suy nhiều chiều"
      ],
      answer: 0,
      explanation: "eval('string') thực thi chuỗi ký tự như một biểu thức/câu lệnh MATLAB."
    },
    {
      id: "5_1_6", section: "Dạng 5_1",
      question: "Lệnh PAUSE dùng để ?",
      options: [
        "Dừng chương trình theo ý muốn; cú pháp pause on hoặc pause off",
        "Giải hệ phương trình đại số",
        "Trả về phần tử chuỗi kí tự",
        "Tạo các phần tử trong biến nội suy"
      ],
      answer: 0,
      explanation: "Lệnh pause tạm dừng thực thi chương trình (chờ nhấn phím hoặc sau một khoảng thời gian)."
    },
    {
      id: "5_1_7", section: "Dạng 5_1",
      question: "Lệnh LOWER dùng để ?",
      options: [
        "Cho ra chuỗi ký tự viết thường; cú pháp b = lower(s), b: biến chứa kết quả; s: tên biến chứa chuỗi ký tự hay chuỗi ký tự",
        "Tạo hàm biến phức",
        "Tạo chuỗi ký tự viết hoa",
        "Không tạo ra chuỗi kí tự"
      ],
      answer: 0,
      explanation: "lower(s) chuyển toàn bộ chữ in hoa trong chuỗi s thành chữ thường."
    },
    {
      id: "5_1_8", section: "Dạng 5_1",
      question: "Lệnh SETSTR dùng để ?",
      options: [
        "Cho ra ký tự tương ứng với số thứ tự trong bảng mã ASCII; cú pháp x = Set Str(n), x: biến chứa ký tự tương ứng (thuộc bảng mã ASCII), n: số nguyên (0 ≤ n ≤ 255)",
        "Trả về kích thước chuỗi tương ứng",
        "Cho ra kí tự số nguyên dương",
        "Trả về kí tự thuộc bảng mã ASCII"
      ],
      answer: 0,
      explanation: "setstr(n) (hiện nay thay bằng char(n)) chuyển mã số ASCII (0..255) thành ký tự tương ứng."
    },
    {
      id: "5_1_9", section: "Dạng 5_1",
      question: "Lệnh ROUND dùng để ?",
      options: [
        "Làm tròn số sao cho gần số nguyên nhất; cú pháp y = round(x)",
        "Lệnh vòng lặp dùng để thực hiện lặp lại một số lần cố định",
        "Lệnh vòng lặp dùng để thực hiện một điều kiện nào đó",
        "Lệnh làm tròn số lớn và đặt điều kiện."
      ],
      answer: 0,
      explanation: "round(x) làm tròn số x đến số nguyên gần nhất."
    },
    {
      id: "5_1_10", section: "Dạng 5_1",
      question: "Lệnh MEAN dùng để ?",
      options: ["Tìm giá trị trung bình của ma trận", "Tìm giá trị nhỏ nhất", "Tìm giá trị lớn nhất", "Lệnh vòng lặp"],
      answer: 0,
      explanation: "mean(A) tính giá trị trung bình cộng các phần tử."
    },
    // DẠNG 5_2
    {
      id: "5_2_1", section: "Dạng 5_2",
      question: "Để xác định hệ số đồng thời của phụ tải sinh hoạt với n = 56, số lượng hộ dùng điện ghi trên bảng sau:",
      code: "n = [1 2 5 10 20 35 50 100 200 300 400];\nkdt = [1 0.79 0.61 0.52 0.46 0.42 0.40 0.37 0.35 0.34 0.33];\nkdths = interp1(n, kdt, 56);",
      options: [
        "Có kết quả là kdths = 0.3964",
        "Có kết quả là kdths = 2.4965",
        "Có kết quả là kdths = 3.3",
        "Có kết quả là kdths = 5.33"
      ],
      answer: 0,
      explanation: "Nội suy tuyến tính giữa (50, 0.40) và (100, 0.37): 0.40 + (56 - 50)/(100 - 50) × (0.37 - 0.40) = 0.40 - 0.0036 = 0.3964."
    },
    {
      id: "5_2_2", section: "Dạng 5_2",
      question: "Lệnh yi = interp1(x, Y, xi) có ý nghĩa gì?",
      options: [
        "Lệnh trả về véc tơ yi chứa các phần tử tương ứng với các phần tử của xi mà giá trị trả về đó được xác định bằng cách nội suy trong véc tơ x và Y",
        "Lệnh nội suy",
        "Lệnh ngắt sử dụng trong bài toán nội suy",
        "Lệnh trả về véc tơ của yi chứa các phần tử nội suy"
      ],
      answer: 0,
      explanation: "interp1(x, Y, xi) thực hiện nội suy 1 chiều, trả về vectơ yi ứng với các điểm nội suy xi dựa trên bảng dữ liệu (x, Y)."
    },
    {
      id: "5_2_3", section: "Dạng 5_2",
      question: "Tính tích phân số sau: I = int(f, 0, 1); f = 2*x^2*cos(x) ?",
      options: ["I = 4*cos(1) - 2*sin(1)", "I = 4*cos(0) - 2*sin(0)", "I = 0.", "I = 1."],
      answer: 0,
      explanation: "Tích phân từng phần: ∫ 2x²cos(x)dx = [2x²sin(x) + 4xcos(x) - 4sin(x)] từ 0 đến 1 = 4*cos(1) - 2*sin(1)."
    },
    {
      id: "5_2_4", section: "Dạng 5_2",
      question: "Lệnh Collect(f, x) có công dụng gì ?",
      options: [
        "Là lệnh nhóm thừa số chung theo biến; trong đó f là hàm và x là biến",
        "Lệnh lựa chọn hàm số.",
        "Lệnh vẽ một phần đồ thị",
        "Lệnh thay thế"
      ],
      answer: 0,
      explanation: "collect(f, x) gom các hệ số cùng lũy thừa của biến x trong biểu thức symbolic f."
    },
    {
      id: "5_2_5", section: "Dạng 5_2",
      question: "Lệnh Subs dùng để ?",
      options: [
        "Là lệnh thay thế; ví dụ subs(f, {x, y, z}, {1, 2, 3}); thay thế x, y, z bằng 1, 2, 3",
        "Lệnh vẽ y theo biến x thuộc khoảng [xo xm]",
        "Lệnh vẽ đường thẳng trong mặt phẳng",
        "Lệnh đặt thừa số chung"
      ],
      answer: 0,
      explanation: "subs (substitute) dùng để thay thế biến symbolic trong biểu thức bằng giá trị số hoặc biểu thức khác."
    },
    {
      id: "5_2_6", section: "Dạng 5_2",
      question: "Lệnh MIN dùng để ?",
      options: ["Tính giá trị nhỏ nhất; cú pháp m = min(x)", "Tính giá trị trung bình.", "Tính giá trị lớn nhất.", "Tính giá trị riêng."],
      answer: 0,
      explanation: "min(x) tìm phần tử có giá trị nhỏ nhất trong mảng/vectơ."
    },
    {
      id: "5_2_7", section: "Dạng 5_2",
      question: "Lệnh SORT dùng để ?",
      options: [
        "Sắp xếp mảng hay ma trận theo thứ tự tăng dần; kq = sort(x); kq: biến chứa kết quả, nếu x là ma trận thì sắp xếp theo thứ tự tăng dần của từng cột",
        "Lệnh tính ma trận",
        "Lệnh vẽ trong không gian trong khoảng [xo xm]",
        "Lệnh tính tích phân"
      ],
      answer: 0,
      explanation: "sort(x) sắp xếp các phần tử tăng dần (theo từng cột nếu x là ma trận)."
    },
    {
      id: "5_2_8", section: "Dạng 5_2",
      question: "Lệnh SUM dùng để ?",
      options: ["Dùng tính tổng của các phần tử", "Lệnh vẽ điểm - đường thẳng trong mặt phẳng", "Lệnh dùng tính tích các phần tử", "Lệnh tính đạo hàm"],
      answer: 0,
      explanation: "sum tính tổng các phần tử của vectơ hoặc tổng theo cột của ma trận."
    },
    {
      id: "5_2_9", section: "Dạng 5_2",
      question: "Kết quả của đoạn code sau là gì ?",
      code: "x = [1 2 3 4];\ny = [2 4 6 8];\nxi = 2.5;\nyi = interp1(x, y, xi);\ndisp(yi);",
      options: ["5", "4.5", "6", "Lỗi"],
      answer: 0,
      explanation: "y = 2x, nên tại xi = 2.5 giá trị nội suy tuyến tính là yi = (4 + 6)/2 = 5."
    },
    {
      id: "5_2_10", section: "Dạng 5_2",
      question: "Đoạn mã sau tính tích phân theo phương pháp nào ?",
      code: "x = 0:0.1:1;\ny = x.^2;\nI = trapz(x, y);",
      options: ["Hình thang", "Simpson", "Midpoint", "Monte Carlo"],
      answer: 0,
      explanation: "trapz là viết tắt của Trapezoidal numerical integration (phương pháp hình thang)."
    },
    // DẠNG 5_3
    {
      id: "5_3_1", section: "Dạng 5_3",
      question: "Kết quả của đoạn code sau là gì ?",
      code: "f = @(x) x.^3;\nI = integral(f, 0, 2);\ndisp(I);",
      options: ["4", "2", "8", "6"],
      answer: 0,
      explanation: "∫₀² x³ dx = [x⁴/4]₀² = 16/4 = 4."
    },
    {
      id: "5_3_2", section: "Dạng 5_3",
      question: "Trong MATLAB, phương pháp Simpson được sử dụng với hàm nào ?",
      options: ["quad", "integral", "simpson", "integrate"],
      answer: 0,
      explanation: "Hàm quad trong MATLAB sử dụng thuật toán cầu phương Simpson thích nghi (adaptive Simpson quadrature)."
    },
    {
      id: "5_3_3", section: "Dạng 5_3",
      question: "Lệnh nào trong MATLAB giúp giải hệ phương trình tuyến tính một cách hiệu quả ?",
      options: ["linsolve(A, b)", "inv(A)*b", "solve(A, b)", "det(A)/b"],
      answer: 0,
      explanation: "linsolve(A, b) (hoặc A\\b) giải hệ tuyến tính Ax = b nhanh và chính xác hơn nhiều so với tính nghịch đảo inv(A)*b."
    },
    {
      id: "5_3_4", section: "Dạng 5_3",
      question: "Lệnh nào sau đây dùng để giải phương trình vi phân thường trong MATLAB ?",
      options: ["ode45", "integral", "diff", "solve"],
      answer: 0,
      explanation: "ode45 là bộ giải phương trình vi phân thường (ODE - Ordinary Differential Equation) phổ biến nhất trong MATLAB."
    },
    {
      id: "5_3_5", section: "Dạng 5_3",
      question: "Hàm ode45 trong MATLAB sử dụng phương pháp nào để giải phương trình vi phân ?",
      options: ["Runge-Kutta bậc 4-5", "Euler", "Adams-Bashforth", "Newton-Raphson"],
      answer: 0,
      explanation: "ode45 triển khai phương pháp Runge-Kutta bậc 4 và bậc 5 (Dormand-Prince)."
    },
    {
      id: "5_3_6", section: "Dạng 5_3",
      question: "Cho dữ liệu sau. Giá trị yi gần đúng bằng:",
      code: "x = [0 1 2 3];\ny = [1 2 5 10];\nxi = 1.5;\nyi = interp1(x, y, xi, 'linear');",
      options: ["3.5", "4.0", "4.5", "5.0"],
      answer: 0,
      explanation: "xi = 1.5 nằm chính giữa x = 1 (y = 2) và x = 2 (y = 5), nên nội suy tuyến tính cho yi = (2 + 5)/2 = 3.5."
    },
    {
      id: "5_3_7", section: "Dạng 5_3",
      question: "Cho đoạn mã sau. Đoạn mã trên đang áp dụng phương pháp nào và giá trị gần đúng của tích phân là:",
      code: "x = 0:0.5:2;\ny = x.^2;\nI = (0.5/3)*(y(1) + 4*y(2) + 2*y(3) + 4*y(4) + y(5));",
      options: ["Hình thang, I ≈ 2.75", "Simpson 1/3, I ≈ 2.67", "Midpoint, I ≈ 2.50", "Monte Carlo, I ≈ 3.00"],
      answer: 1,
      explanation: "Công thức (h/3)·(y₁ + 4y₂ + 2y₃ + 4y₄ + y₅) là quy tắc Simpson 1/3. Giá trị I = (0.5/3)·(0 + 1 + 2 + 9 + 4) = 8/3 ≈ 2.67."
    },
    {
      id: "5_3_8", section: "Dạng 5_3",
      question: "Đoạn mã sau tính biến đổi Laplace cho kết quả nào ?",
      code: "syms t s;\nf = exp(-2*t);\nF = laplace(f);\ndisp(F);",
      options: ["1/(s+2)", "1/(s-2)", "exp(-2*s)", "Lỗi"],
      answer: 0,
      explanation: "Biến đổi Laplace của e^(-at) là 1/(s + a). Với a = 2 → 1/(s + 2)."
    },
    {
      id: "5_3_9", section: "Dạng 5_3",
      question: "Cho biểu thức symbolic sau. Hàm f(t) thu được là:",
      code: "syms s\nF = 1/(s*(s+2));\nf = ilaplace(F);",
      options: ["e^(-2t)", "1/2·(1 - e^(-2t))", "t·e^(-2t)", "2·e^(-t)"],
      answer: 1,
      explanation: "Phân tích 1/(s(s+2)) = 1/2·[1/s - 1/(s+2)], biến đổi Laplace ngược thu được f(t) = 1/2·(1 - e^(-2t))."
    },
    {
      id: "5_3_10", section: "Dạng 5_3",
      question: "Xét phương trình vi phân dy/dt = -2y, y(0) = 1 và đoạn mã sau. Phát biểu nào sau đây đúng nhất ?",
      code: "[t,y] = ode45(@(t,y)-2*y, [0 1], 1);",
      options: [
        "y giảm tuyến tính theo thời gian",
        "y giảm theo hàm mũ và tiệm cận về 0",
        "y dao động điều hòa",
        "y tăng theo thời gian"
      ],
      answer: 1,
      explanation: "Nghiệm giải tích là y(t) = e^(-2t), giảm theo quy luật hàm mũ và tiệm cận về 0 khi t tăng."
    },
    // DẠNG 5_4
    {
      id: "5_4_1", section: "Dạng 5_4",
      question: "Phương pháp nội suy đa thức Lagrange được sử dụng để:",
      options: [
        "Xấp xỉ giá trị của một hàm số tại một điểm chưa biết",
        "Tính đạo hàm của một hàm số",
        "Giải phương trình vi phân",
        "Giải hệ phương trình tuyến tính"
      ],
      answer: 0,
      explanation: "Nội suy Lagrange xây dựng đa thức đi qua các điểm dữ liệu đã biết để xấp xỉ giá trị hàm tại điểm chưa biết."
    },
    {
      id: "5_4_2", section: "Dạng 5_4",
      question: "Trong MATLAB, hàm nào dùng để thực hiện nội suy đa thức Lagrange ?",
      options: ["polyfit", "interp1", "lagrange", "integrate"],
      answer: 0,
      explanation: "MATLAB không có hàm built-in tên lagrange; dùng polyfit(x, y, n-1) để tìm đa thức nội suy bậc n-1 đi qua n điểm (trùng duy nhất với đa thức Lagrange)."
    },
    {
      id: "5_4_3", section: "Dạng 5_4",
      question: "Phương pháp hình thang dùng để:",
      options: [
        "Xấp xỉ tích phân xác định của một hàm số",
        "Xấp xỉ đạo hàm của một hàm số",
        "Giải phương trình vi phân",
        "Xác định nghiệm của một phương trình"
      ],
      answer: 0,
      explanation: "Phương pháp hình thang tính gần đúng tích phân xác định bằng tổng diện tích các hình thang nhỏ."
    },
    {
      id: "5_4_4", section: "Dạng 5_4",
      question: "Đoạn mã sau sử dụng phương pháp nội suy/xấp xỉ nào ?",
      code: "x = [0 1 2];\ny = [1 3 2];\np = polyfit(x, y, 2);",
      options: [
        "Xấp xỉ đa thức bình phương tối thiểu",
        "Nội suy tuyến tính",
        "Nội suy Newton",
        "Nội suy Lagrange"
      ],
      answer: 0,
      explanation: "Hàm polyfit trong MATLAB sử dụng phương pháp bình phương tối thiểu (least-squares polynomial fitting) để tìm hệ số đa thức."
    },
    {
      id: "5_4_5", section: "Dạng 5_4",
      question: "Kết quả của đoạn code sau là gì ?",
      code: "x = [1 2 3 4];\ny = [2 4 6 8];\nxi = 2.5;\nyi = interp1(x, y, xi, 'spline');\ndisp(yi);",
      options: ["5.125", "5", "4.5", "Lỗi"],
      answer: 1,
      explanation: "Vì các điểm (x, y) nằm chính xác trên đường thẳng y = 2x nên đường nội suy spline bậc 3 cũng trùng với y = 2x → tại xi = 2.5 cho yi = 5."
    }
  ]
});

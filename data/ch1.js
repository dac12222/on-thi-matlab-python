window.QUIZ_CHAPTERS = window.QUIZ_CHAPTERS || [];
window.QUIZ_CHAPTERS.push({
  id: 1,
  title: "Chương 1: Tổng quan & Lập trình cơ bản MATLAB",
  shortTitle: "Chương 1",
  topic: "MATLAB",
  questions: [
    // DẠNG 1_1
    {
      id: "1_1_1", section: "Dạng 1_1",
      question: "Cửa sổ làm việc chính của Matlab là cửa sổ nào ?",
      options: ["Cửa sổ Workspace", "Cửa sổ Command History", "Cửa sổ M_file", "Cửa sổ Command Window"],
      answer: 3,
      explanation: "Command Window là cửa sổ làm việc chính để nhập và thực thi trực tiếp các câu lệnh trong MATLAB."
    },
    {
      id: "1_1_2", section: "Dạng 1_1",
      question: "Matlab là viết tắt của cụm từ nào sau đây:",
      options: ["Matrix laboratory", "Math laboratory", "Math lab", "Mathematical laboratory"],
      answer: 0,
      explanation: "MATLAB là viết tắt của MATrix LABoratory (Phòng thí nghiệm ma trận)."
    },
    {
      id: "1_1_3", section: "Dạng 1_1",
      question: "Trong Matlab lệnh sqrt(a) được hiểu là:",
      options: ["Tính a bình phương", "Lấy độ lớn của số phức a", "Tính giá trị tuyệt đối của a", "Lấy căn bậc hai của số a"],
      answer: 3,
      explanation: "Hàm sqrt(a) (square root) dùng để tính căn bậc hai của a."
    },
    {
      id: "1_1_4", section: "Dạng 1_1",
      question: "Kết quả trả về của phép toán 2~=2 trong Matlab là:",
      options: ["NaN", "inf", "1", "0"],
      answer: 3,
      explanation: "Toán tử ~= là phép so sánh khác nhau. Vì 2 bằng 2 nên 2 ~= 2 sai, trả về 0 (logical false)."
    },
    {
      id: "1_1_5", section: "Dạng 1_1",
      question: "Kết quả của phép toán log(exp(10)) trong Matlab là:",
      options: ["1", "10", "5", "20"],
      answer: 1,
      explanation: "Trong MATLAB, log(x) là logarit tự nhiên (cơ số e), nên log(exp(10)) = ln(e^10) = 10."
    },
    {
      id: "1_1_6", section: "Dạng 1_1",
      question: "Kết quả của phép toán ceil(3.5678) trong Matlab là:",
      options: ["4", "0", "3", "1"],
      answer: 0,
      explanation: "Hàm ceil làm tròn lên số nguyên lớn hơn gần nhất về phía +∞: ceil(3.5678) = 4."
    },
    {
      id: "1_1_7", section: "Dạng 1_1",
      question: "Kết quả của phép toán floor(3.55) trong Matlab là:",
      options: ["3", "0", "4", "1"],
      answer: 0,
      explanation: "Hàm floor làm tròn xuống số nguyên nhỏ hơn gần nhất về phía -∞: floor(3.55) = 3."
    },
    {
      id: "1_1_8", section: "Dạng 1_1",
      question: "Kết quả của phép toán rem(26,3) trong Matlab là:",
      options: ["1", "2", "3", "4"],
      answer: 1,
      explanation: "rem(26, 3) trả về số dư của phép chia 26 cho 3: 26 = 8*3 + 2, nên kết quả là 2."
    },
    {
      id: "1_1_9", section: "Dạng 1_1",
      question: "Vòng lặp While dùng để ?",
      options: [
        "Vòng lặp while dùng để thực hiện lại một số lần cố định, nhưng không biết trước được số lần lặp lại",
        "Vòng lặp while dùng để cho phép một nhóm lệnh thực hiện lặp lại một số lần cố định.",
        "Vòng lặp while dùng để thực hiện một điều kiện nào đó.",
        "Vòng lặp while dùng để khi một chuỗi các lệnh đánh giá dựa trên một biểu thức thử hoặc biểu thức điều kiện với nhiều giá trị thử khác nhau"
      ],
      answer: 0,
      explanation: "Vòng lặp while thực hiện lặp khi điều kiện còn đúng và không biết trước số lần lặp (khác với for biết trước số lần lặp cố định)."
    },
    {
      id: "1_1_10", section: "Dạng 1_1",
      question: "Vòng lặp For dùng để ?",
      options: [
        "Vòng lặp For dùng để thực hiện lại một số lần cố định, nhưng không biết trước được số lần lặp lại.",
        "Vòng lặp For dùng để cho phép một nhóm lệnh thực hiện lặp lại một số lần cố định.",
        "Vòng lặp For dùng để thực hiện một điều kiện nào đó.",
        "Vòng lặp For dùng để khi một chuỗi các lệnh đánh giá dựa trên một biểu thức thử hoặc biểu thức điều kiện với nhiều giá trị thử khác nhau."
      ],
      answer: 1,
      explanation: "Vòng lặp for cho phép thực hiện lặp lại một nhóm lệnh với số lần lặp xác định trước."
    },
    {
      id: "1_1_11", section: "Dạng 1_1",
      question: "Hàm imag(x) trong Matlab được hiểu là:",
      options: ["Lấy độ lớn của số phức x", "Lấy góc pha của số phức x", "Lấy phần thực của số phức x", "Lấy phần ảo của số phức x"],
      answer: 3,
      explanation: "imag(x) trả về phần ảo (imaginary part) của số phức x."
    },
    {
      id: "1_1_12", section: "Dạng 1_1",
      question: "Hàm real(x) trong Matlab được hiểu là:",
      options: ["Lấy độ lớn của số phức x", "Lấy góc pha của số phức x", "Lấy phần thực của số phức x", "Lấy phần ảo của số phức x"],
      answer: 2,
      explanation: "real(x) trả về phần thực (real part) của số phức x."
    },
    {
      id: "1_1_13", section: "Dạng 1_1",
      question: "Trong Matlab lệnh a^b được hiểu là:",
      options: ["a nhân với b", "a chia cho b", "a cộng với b", "a lũy thừa b"],
      answer: 3,
      explanation: "Toán tử ^ là phép tính lũy thừa trong MATLAB (a mũ b)."
    },
    {
      id: "1_1_14", section: "Dạng 1_1",
      question: "Trong Matlab lệnh a/b được hiểu là:",
      options: ["a nhân với b", "a chia cho b", "a cộng với b", "a lũy thừa b"],
      answer: 1,
      explanation: "Toán tử / thực hiện phép chia phải (a chia cho b)."
    },
    {
      id: "1_1_15", section: "Dạng 1_1",
      question: "Hằng số inf trong Matlab được hiểu là:",
      options: ["Không xác định", "Đáp số gần nhất", "Vô nghiệm", "Vô cùng lớn"],
      answer: 3,
      explanation: "inf (infinity) biểu diễn giá trị vô cùng lớn (ví dụ 1/0 = Inf)."
    },
    {
      id: "1_1_16", section: "Dạng 1_1",
      question: "Hàm abs(x) trong Matlab được hiểu là:",
      options: ["Lấy góc pha của số phức x", "Lấy độ lớn của số phức x", "Lấy phần thực của số phức x", "Lấy phần ảo của số phức x"],
      answer: 1,
      explanation: "abs(x) trả về giá trị tuyệt đối của số thực hoặc độ lớn (mô-đun) của số phức x."
    },
    {
      id: "1_1_17", section: "Dạng 1_1",
      question: "Hằng số ans trong Matlab được hiểu là:",
      options: ["Không xác định", "Đáp số gần nhất", "Vô cùng lớn", "Vô nghiệm"],
      answer: 1,
      explanation: "Biến mặc định ans lưu trữ kết quả (đáp số) của phép tính gần nhất khi không gán cho biến cụ thể."
    },
    {
      id: "1_1_18", section: "Dạng 1_1",
      question: "Muốn thực hiện a nhân với b nhân với c trong Matlab ta viết lệnh:",
      options: ["a*b*c", "a.b.c", "(a/b)/c", "(a^b)^c"],
      answer: 0,
      explanation: "Phép nhân trong MATLAB dùng dấu sao (*), do đó viết là a*b*c."
    },
    {
      id: "1_1_19", section: "Dạng 1_1",
      question: "Hàm log10(a) trong Matlab được hiểu là:",
      options: ["Tính e lũy thừa a", "Tính logarit cơ số e của a", "Lấy căn bậc hai của số a", "Tính logarit cơ số 10 của a"],
      answer: 3,
      explanation: "log10(a) tính logarit thập phân (cơ số 10) của a."
    },
    {
      id: "1_1_20", section: "Dạng 1_1",
      question: "Các lệnh điều khiển chương trình trong MATLAB bao gồm những lệnh nào ?",
      options: [
        "Lệnh if-else-elseif, switch, break, continue, for, while, try-catch, return",
        "Lệnh if, switch, break, continue, for, while",
        "Lệnh if-else-elseif, switch, break, continue, for",
        "Lệnh if-else-elseif, switch, break, continue, for, while"
      ],
      answer: 0,
      explanation: "Đầy đủ các lệnh điều khiển luồng trong MATLAB gồm: if-else-elseif, switch, break, continue, for, while, try-catch, return."
    },
    // DẠNG 1_2
    {
      id: "1_2_1", section: "Dạng 1_2",
      question: "Kết quả của phép toán ceil(5.67) + floor(3.89) + rem(17,4) trong Matlab là:",
      options: ["9", "4", "7", "10"],
      answer: 3,
      explanation: "ceil(5.67) = 6; floor(3.89) = 3; rem(17, 4) = 1. Tổng = 6 + 3 + 1 = 10."
    },
    {
      id: "1_2_2", section: "Dạng 1_2",
      question: "Kết quả của phép toán fix(5.67) + mod(25,4) - rem(-17,5) trong Matlab là:",
      options: ["9", "5", "7", "8"],
      answer: 3,
      explanation: "fix(5.67) = 5; mod(25, 4) = 1; rem(-17, 5) = -17 - fix(-17/5)*5 = -17 - (-3)*5 = -2. Kết quả: 5 + 1 - (-2) = 8."
    },
    {
      id: "1_2_3", section: "Dạng 1_2",
      question: "Kết quả của phép toán (ceil(7.678)*sqrt(25)) + log10(100) + sign(-15) trong Matlab là:",
      options: ["40", "41", "42", "39"],
      answer: 1,
      explanation: "ceil(7.678) = 8; sqrt(25) = 5; log10(100) = 2; sign(-15) = -1. Kết quả: 8*5 + 2 + (-1) = 41."
    },
    {
      id: "1_2_4", section: "Dạng 1_2",
      question: "Một M-File của MATLAB có đoạn chương trình như sau. Chương trình được thực thi, i có giá trị:",
      code: "i = 10\nwhile i < 15\n    i = i + 1\nend",
      options: ["0", "5", "10", "15"],
      answer: 3,
      explanation: "Vòng while tăng i lần lượt từ 10 → 11 → 12 → 13 → 14 → 15. Khi i = 15, điều kiện i < 15 sai nên thoát vòng lặp với i = 15."
    },
    {
      id: "1_2_5", section: "Dạng 1_2",
      question: "Một M-File của MATLAB có đoạn chương trình như sau. Chương trình trên được thực thi, s có giá trị:",
      code: "s = 0 + 1 + 2 + 3\nif s == 8\n    s = 200\nend",
      options: ["1", "8", "6", "200"],
      answer: 2,
      explanation: "Ban đầu s = 6. Điều kiện s == 8 sai nên lệnh s = 200 không thực thi. Kết quả s = 6."
    },
    {
      id: "1_2_6", section: "Dạng 1_2",
      question: "Một M-File của MATLAB có đoạn chương trình như sau. Chương trình được thực thi, i có giá trị:",
      code: "i = 10\nwhile i > 40\n    i = i + 1\nend",
      options: ["40", "5", "10", "41"],
      answer: 2,
      explanation: "Với i = 10, điều kiện i > 40 sai ngay từ đầu nên vòng lặp không chạy. Giá trị i vẫn là 10."
    },
    {
      id: "1_2_7", section: "Dạng 1_2",
      question: "Một M-File của MATLAB có đoạn chương trình như sau. Chương trình được thực thi, s có giá trị:",
      code: "s = 0;\nfor i = 1:2\n    s = s + i;\nend\ns",
      options: ["s = 3", "s = 2", "s = 1", "s = 0"],
      answer: 0,
      explanation: "i chạy 1, 2: s = 0 + 1 + 2 = 3."
    },
    {
      id: "1_2_8", section: "Dạng 1_2",
      question: "Một M-File của MATLAB có đoạn chương trình như sau. Chương trình được thực thi, B có giá trị:",
      code: "A = 1+2+2+2;\nB = A + A\nif A > B\n    B = B + A\nend",
      options: ["14", "17", "19", "21"],
      answer: 0,
      explanation: "A = 7, B = 14. Vì A > B (7 > 14) sai nên B giữ nguyên giá trị 14."
    },
    {
      id: "1_2_9", section: "Dạng 1_2",
      question: "Một M-File của MATLAB có đoạn chương trình như sau. Chương trình được thực thi, B có giá trị:",
      code: "A = 1+2+3+4;\nB = A + A;\nif A < B\n    B = B + A\nend",
      options: ["15", "20", "25", "30"],
      answer: 3,
      explanation: "A = 10, B = 20. Điều kiện A < B đúng nên B = 20 + 10 = 30."
    },
    {
      id: "1_2_10", section: "Dạng 1_2",
      question: "Một M-File của MATLAB có đoạn chương trình như sau. Chương trình được thực thi, B có giá trị:",
      code: "A = 6+2+4+2+6;\nB = 2*A + 3*A\nif A > B\n    B = B + A\nend",
      options: ["20", "40", "100", "21"],
      answer: 2,
      explanation: "A = 20, B = 5*20 = 100. Điều kiện A > B sai nên B = 100."
    },
    {
      id: "1_2_11", section: "Dạng 1_2",
      question: "Một M-File của MATLAB có đoạn chương trình như sau. Chương trình được thực thi, B có giá trị:",
      code: "A = 20;\nB = 2*A + 4*A;\nif A < B\n    B = B + A\nend",
      options: ["20", "120", "40", "140"],
      answer: 3,
      explanation: "A = 20, B = 6*20 = 120. Điều kiện A < B đúng nên B = 120 + 20 = 140."
    },
    {
      id: "1_2_12", section: "Dạng 1_2",
      question: "Một M-File của MATLAB có đoạn chương trình như sau. M-File trên để tính ?",
      code: "n = input('enter n:')\np = 1;\nfor i = 1:n\n    p = p * i\nend",
      options: ["n", "p", "p*i", "i"],
      answer: 1,
      explanation: "Đoạn chương trình tính giá trị biến p (giai thừa p = n!)."
    },
    {
      id: "1_2_13", section: "Dạng 1_2",
      question: "Một M-File của MATLAB có đoạn chương trình như sau. Chương trình được thực thi, total có giá trị:",
      code: "clear all\nclc\nN = 2016\ntotal = 1;\nfor i = 1:2017:N\n    total = total + i\nend",
      options: ["1", "2", "2016", "2015"],
      answer: 1,
      explanation: "Vector 1:2017:2016 chỉ có 1 phần tử duy nhất là i = 1 (vì 1 + 2017 = 2018 > 2016). Do đó total = 1 + 1 = 2."
    },
    {
      id: "1_2_14", section: "Dạng 1_2",
      question: "Kết quả của phép toán 2^(3^3/3 - 3) + log(exp(10)) trong Matlab là:",
      options: ["74", "1088", "9", "11"],
      answer: 0,
      explanation: "3^3 = 27; 27/3 = 9; 9 - 3 = 6; 2^6 = 64. log(exp(10)) = 10. Tổng = 64 + 10 = 74."
    },
    {
      id: "1_2_15", section: "Dạng 1_2",
      question: "Kết quả của phép toán 2*fix(1.98) + 3*ceil(1.0868) + mod(16,5) trong Matlab là:",
      options: ["9", "6", "8", "Lỗi"],
      answer: 0,
      explanation: "fix(1.98) = 1; ceil(1.0868) = 2; mod(16, 5) = 1. Kết quả: 2*1 + 3*2 + 1 = 9."
    },
    {
      id: "1_2_16", section: "Dạng 1_2",
      question: "Kết quả của phép toán and(10 > 3, 2 > 4) + 5*ceil(1.109) + mod(-11,-5) trong Matlab là:",
      options: ["10.6198", "7", "9", "Lỗi"],
      answer: 2,
      explanation: "and(10>3, 2>4) = 0; 5*ceil(1.109) = 5*2 = 10; mod(-11, -5) = -11 - floor(-11/-5)*(-5) = -11 - 2*(-5) = -1. Kết quả: 0 + 10 - 1 = 9."
    },
    {
      id: "1_2_17", section: "Dạng 1_2",
      question: "Một M-File có tên file là total.m như sau. Chương trình được thực thi, s có giá trị:",
      code: "s = 0;\nfor i = 1:30\n    s = s + i;\nend\ns",
      options: ["s = 465", "s = 565", "s = 365", "s = 265"],
      answer: 0,
      explanation: "Tổng từ 1 đến 30 bằng 30 × 31 / 2 = 465."
    },
    {
      id: "1_2_18", section: "Dạng 1_2",
      question: "Kết quả của phép toán -3*sign(-18.22) + real(3 + 7i) + mod(-11,-5) + imag(3 + 7i) trong Matlab là:",
      options: ["12", "60", "19", "Lỗi"],
      answer: 0,
      explanation: "-3*(-1) + 3 + (-1) + 7 = 3 + 3 - 1 + 7 = 12."
    },
    {
      id: "1_2_19", section: "Dạng 1_2",
      question: "Kết quả của phép toán round(7.678) - mod(27,4) + abs(3+4i) + conv(4,8) trong Matlab là:",
      options: ["44", "43", "42", "45"],
      answer: 2,
      explanation: "round(7.678) = 8; mod(27,4) = 3; abs(3+4i) = 5; conv(4,8) = 4*8 = 32. Kết quả: 8 - 3 + 5 + 32 = 42."
    },
    {
      id: "1_2_20", section: "Dạng 1_2",
      question: "Một M-File có tên file là total.m như sau. M-File trên để tính ?",
      code: "s = 0;\nfor i = 1:15\n    s = s + i;\nend\ns",
      options: ["s= 1+2+3+ . . . +15", "s= 1+2+3+ . . . +i", "s= 1+2+3+ . . . +s", "s= 1+2+3+ . . . +100"],
      answer: 0,
      explanation: "Vòng lặp cộng dồn i chạy từ 1 đến 15, tức tính tổng s = 1 + 2 + 3 + ... + 15."
    },
    // DẠNG 1_3
    {
      id: "1_3_1", section: "Dạng 1_3",
      question: "Một M-File của MATLAB có đoạn chương trình như sau. Chương trình được thực thi, s có giá trị:",
      code: "clear all\nm = 1\nn = 2\ns = 0\nfor i = 1:m\n    for j = 1:n\n        s = s + 1\n    end\nend",
      options: ["0", "2", "4", "6"],
      answer: 1,
      explanation: "Hai vòng lặp lồng nhau chạy m × n = 1 × 2 = 2 lần, mỗi lần tăng s thêm 1 → s = 2."
    },
    {
      id: "1_3_2", section: "Dạng 1_3",
      question: "Một M-File của MATLAB có đoạn chương trình như sau. Chương trình được thực thi, s có giá trị:",
      code: "clear all\nm = 3\nn = 3\ns = 0\nfor i = 1:m\n    for j = 1:n\n        s = s + 1\n    end\nend",
      options: ["3", "1", "0", "9"],
      answer: 3,
      explanation: "Hai vòng lặp lồng nhau chạy m × n = 3 × 3 = 9 lần → s = 9."
    },
    {
      id: "1_3_3", section: "Dạng 1_3",
      question: "Trong cửa sổ Command Window của MATLAB thực hiện các lệnh sau. Khi chạy chương trình, kết quả là:",
      code: ">> z1 = complex(3,4);\n>> z2 = conj(z1);\n>> z3 = complex(5,7);\n>> z1 + z2 + z3",
      options: ["11+7i", "7", "11-7i", "3-4i"],
      answer: 0,
      explanation: "z1 = 3+4i, z2 = 3-4i, z3 = 5+7i → z1 + z2 + z3 = (3+3+5) + (4-4+7)i = 11 + 7i."
    },
    {
      id: "1_3_4", section: "Dạng 1_3",
      question: "Trong cửa sổ Command Window của MATLAB thực hiện các lệnh sau. Khi chạy chương trình, kết quả là:",
      code: ">> z1 = complex(3,4);\n>> z2 = conj(z1);\n>> z3 = complex(5,7);\n>> (z1/z2) + z3",
      options: ["4.72+7.96i", "7", "4.72-7.96i", "3-4i"],
      answer: 0,
      explanation: "z1/z2 = (3+4i)/(3-4i) = (-7 + 24i)/25 = -0.28 + 0.96i. Cộng z3 = 5+7i được 4.72 + 7.96i."
    },
    {
      id: "1_3_5", section: "Dạng 1_3",
      question: "Trong cửa sổ Command Window của MATLAB thực hiện các lệnh sau. Khi chạy chương trình, kết quả là:",
      code: ">> z1 = complex(3,4);\n>> z2 = mod(9,4);\n>> z3 = complex(8,7);\n>> z1 + z2 + z3",
      options: ["4", "12+11i", "0.375-0.5i", "12-11i"],
      answer: 1,
      explanation: "z1 = 3+4i, z2 = 1, z3 = 8+7i → z1 + z2 + z3 = 12 + 11i."
    },
    {
      id: "1_3_6", section: "Dạng 1_3",
      question: "Trong cửa sổ Command Window của MATLAB thực hiện các lệnh sau. Khi chạy chương trình, kết quả là:",
      code: ">> z1 = complex(3,4);\n>> z2 = mod(-9,4);\n>> z3 = complex(8,5);\n>> (z1/z2) + z3",
      options: ["9.0000 - 6.3333i", "4", "9.0000 + 6.3333i", "3+4i"],
      answer: 2,
      explanation: "mod(-9, 4) = -9 - floor(-9/4)*4 = -9 - (-3)*4 = 3. z1/z2 = 1 + 1.3333i. Cộng 8+5i = 9.0000 + 6.3333i."
    },
    {
      id: "1_3_7", section: "Dạng 1_3",
      question: "Trong cửa sổ Command Window của MATLAB thực hiện các lệnh sau. Khi chạy chương trình, kết quả là:",
      code: ">> z1 = complex(10,8);\n>> z2 = mod(-9,4);\n>> z3 = sign(-30);\n>> z1 + z2 - z3",
      options: ["14-8i", "4", "10+8i", "14+8i"],
      answer: 3,
      explanation: "z1 = 10+8i, z2 = 3, z3 = -1 → z1 + z2 - z3 = (10+8i) + 3 - (-1) = 14 + 8i."
    },
    {
      id: "1_3_8", section: "Dạng 1_3",
      question: "Trong cửa sổ Command Window của MATLAB thực hiện các lệnh sau. Khi chạy chương trình, kết quả là:",
      code: ">> z1 = complex(15,8);\n>> z2 = conj(z1);\n>> z3 = conv(3,5);\n>> (z1*z2) + z3",
      options: ["15+8i", "15", "304", "15-8i"],
      answer: 2,
      explanation: "z1*z2 = 15² + 8² = 225 + 64 = 289. z3 = conv(3,5) = 15. Tổng = 289 + 15 = 304."
    },
    {
      id: "1_3_9", section: "Dạng 1_3",
      question: "Trong cửa sổ Command Window của MATLAB thực hiện các lệnh sau. Khi chạy chương trình, kết quả là:",
      code: ">> z1 = complex(12,7);\n>> z2 = abs(3+4i);\n>> z3 = mod(19,4);\n>> (z1 - z2) * z3",
      options: ["21-21i", "21+21i", "12+7i", "19"],
      answer: 1,
      explanation: "z1 = 12+7i, z2 = 5, z3 = 3 → (z1 - z2)*z3 = (7 + 7i)*3 = 21 + 21i."
    },
    {
      id: "1_3_10", section: "Dạng 1_3",
      question: "Một M-File của MATLAB có đoạn chương trình như sau. Chương trình được thực thi với x = 7 thì y = ?",
      code: "if 2 < x < 10\n    y = 4*x\nelseif 10 < x < 40\n    y = 10*x\nelse\n    y = 500\nend",
      options: ["y = 7", "y = 28", "y = 300", "y = 500"],
      answer: 1,
      explanation: "Với x = 7 thỏa mãn 2 < x < 10 → y = 4 × 7 = 28."
    },
    {
      id: "1_3_11", section: "Dạng 1_3",
      question: "Một M-File của MATLAB có đoạn chương trình như sau. Chương trình được thực thi với x = 15 thì y = ?",
      code: "if 2 < x < 10\n    y = 4*x\nelseif 10 < x < 40\n    y = 10*x\nelse\n    y = 500\nend",
      options: ["y = 40", "y = 150", "y = 300", "y = 500"],
      answer: 1,
      explanation: "Theo ý định của đề (10 < x < 40), với x = 15 → y = 10 × 15 = 150. (Lưu ý thực tế trong MATLAB cần viết 10 < x && x < 40)."
    },
    {
      id: "1_3_12", section: "Dạng 1_3",
      question: "Trong cửa sổ Command Window của MATLAB thực hiện các lệnh sau. Khi chạy chương trình, kết quả là:",
      code: ">> z1 = complex(3,4);\n>> z2 = conj(z1);\n>> z3 = complex(3,2);\n>> (z1/z2 + z3) * conj(z3)",
      options: ["14.08 + 3.44i", "4 + 2i", "3 + 2i", "Lỗi"],
      answer: 0,
      explanation: "z1/z2 = -0.28 + 0.96i → z1/z2 + z3 = 2.72 + 2.96i. Nhân với (3 - 2i) = 14.08 + 3.44i."
    },
    {
      id: "1_3_13", section: "Dạng 1_3",
      question: "Một M-File của MATLAB có đoạn chương trình như sau. Chương trình được thực thi với T = 2 thì h = ?",
      code: "if T < 30\n    h = 2*T + 1\nelseif T < 10\n    h = T - 2\nelse\n    h = 0\nend",
      options: ["h = 2", "h = 30", "h = 9", "h = 5"],
      answer: 3,
      explanation: "Với T = 2, điều kiện đầu tiên T < 30 đúng ngay nên thực thi h = 2*2 + 1 = 5 rồi thoát khỏi cấu trúc if (không xét nhánh elseif)."
    },
    {
      id: "1_3_14", section: "Dạng 1_3",
      question: "Trong cửa sổ Command Window của MATLAB thực hiện các lệnh sau. Khi chạy chương trình, kết quả là:",
      code: ">> z1 = abs(8+6i);\n>> z2 = complex(8,5);\n>> z3 = mod(23,7);\n>> (z1*z2*z3) * conj(z2)",
      options: ["1870", "8+6i", "1780", "40"],
      answer: 2,
      explanation: "z1 = 10, z3 = 2, z2*conj(z2) = 8² + 5² = 89 → 10 × 2 × 89 = 1780."
    },
    {
      id: "1_3_15", section: "Dạng 1_3",
      question: "Một M-File của MATLAB có đoạn chương trình như sau. Chương trình được thực thi với z = 200 thì w = ?",
      code: "if z < 5\n    w = 2*z\nelseif z < 10\n    w = 9 - z\nelseif z < 100\n    w = sqrt(z)\nelse\n    w = z\nend",
      options: ["w = 2", "w = 0", "w = 9", "w = 200"],
      answer: 3,
      explanation: "z = 200 không thỏa các điều kiện trên nên chạy vào nhánh else → w = z = 200."
    },
    {
      id: "1_3_16", section: "Dạng 1_3",
      question: "Trong cửa sổ Command Window của MATLAB thực hiện các lệnh sau. Khi chạy chương trình, kết quả là:",
      code: ">> z1 = conv(3,7);\n>> z2 = complex(8,5);\n>> z3 = complex(2,8);\n>> z1 + z2 + z3",
      options: ["31-13i", "8+5i", "31+13i", "21"],
      answer: 2,
      explanation: "z1 = 21, z2 = 8+5i, z3 = 2+8i → z1 + z2 + z3 = 31 + 13i."
    },
    {
      id: "1_3_17", section: "Dạng 1_3",
      question: "Một M-File của MATLAB có đoạn chương trình như sau. Chương trình được thực thi, s có giá trị:",
      code: "clear all\nm = 4\nn = 8\ns = 0\nfor i = 1:m\n    for j = 1:n\n        s = s + 1\n    end\nend",
      options: ["30", "4", "8", "32"],
      answer: 3,
      explanation: "Số lần lặp bằng m × n = 4 × 8 = 32 → s = 32."
    },
    {
      id: "1_3_18", section: "Dạng 1_3",
      question: "Trong cửa sổ Command Window của MATLAB thực hiện các lệnh sau. Khi chạy chương trình, kết quả là:",
      code: ">> z1 = complex(4,2);\n>> z2 = complex(1,3);\n>> z3 = complex(3,2);\n>> (z1\\z2 + z3) * conj(z3)",
      options: ["15.5 + 0.5i", "3 + i", "Lỗi", "Kết quả khác"],
      answer: 0,
      explanation: "z1\\z2 = z2/z1 = (1+3i)/(4+2i) = 0.5 + 0.5i. Cộng z3 = 3+2i được 3.5 + 2.5i. Nhân với conj(z3) = 3-2i ra 15.5 + 0.5i."
    },
    {
      id: "1_3_19", section: "Dạng 1_3",
      question: "Một M-File của MATLAB có đoạn chương trình như sau. Chương trình được thực thi với n = 20 thì m = ?",
      code: "if n > 8\n    m = 3*n + 4*n\nelse\n    m = 4*n - 3*n\nend",
      options: ["m = 140", "m = 20", "m = 120", "Lỗi"],
      answer: 0,
      explanation: "Vì n = 20 > 8 nên thực thi m = 3*20 + 4*20 = 140."
    },
    {
      id: "1_3_20", section: "Dạng 1_3",
      question: "Trong cửa sổ Command Window của MATLAB thực hiện các lệnh sau. Khi chạy chương trình, kết quả là:",
      code: ">> z1 = complex(9,5);\n>> z2 = mod(18,5);\n>> z3 = sqrt(100);\n>> (z1*z2) + z3",
      options: ["37+15i", "5", "37-15i", "18"],
      answer: 0,
      explanation: "z2 = mod(18,5) = 3; z3 = 10. (9+5i)*3 + 10 = 27 + 15i + 10 = 37 + 15i."
    }
  ]
});

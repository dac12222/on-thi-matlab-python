window.QUIZ_CHAPTERS = window.QUIZ_CHAPTERS || [];
window.QUIZ_CHAPTERS.push({
  id: 3,
  title: "Chương 3: Ma trận và Mảng trong MATLAB",
  shortTitle: "Chương 3",
  topic: "MATLAB Ma trận",
  questions: [
    // DẠNG 3_1 (mã câu hỏi 3_3_1 .. 3_3_15)
    {
      id: "3_3_1", section: "Dạng 3_1",
      question: "Cho A = [2 7 9 7 ; 3 1 5 6 ; 8 1 2 5; 1 2 3 5], viết lệnh Matlab để gán cho ma trận B là các cột ở vị trí chẵn ?",
      options: ["B=A(:,2:2:end)", "B = A(1:2:end,:)", "B=A'", "B=1./A"],
      answer: 0,
      explanation: "A(:, 2:2:end) lấy tất cả các dòng (:) và các cột bắt đầu từ 2, bước nhảy 2 đến cuối (các cột chẵn)."
    },
    {
      id: "3_3_2", section: "Dạng 3_1",
      question: "Cho A = [1 2 3; 4 5 6; 7 8 9], viết lệnh Matlab để gán cho ma trận C là các dòng ở vị trí lẻ?",
      options: ["C=A(:,2:2:end)", "C = A(1:2:end,:)", "C=A'", "C=1./A"],
      answer: 1,
      explanation: "A(1:2:end, :) lấy các dòng 1, 3, ... (vị trí lẻ) và tất cả các cột (:)."
    },
    {
      id: "3_3_3", section: "Dạng 3_1",
      question: "Cho A = [1 2 3; 4 5 6; 7 8 9], viết lệnh Matlab để gán cho ma trận A thành chuyển vị của nó?",
      options: ["A=A(:,2:2:end)", "A= A(1:2:end,:)", "A=A'", "A=1./A"],
      answer: 2,
      explanation: "Dấu nháy đơn (') thực hiện phép chuyển vị ma trận trong MATLAB."
    },
    {
      id: "3_3_4", section: "Dạng 3_1",
      question: "Cho ma trận A=[12.11 -7.9 9.23; 5.06 6.35 21.7;-3.34 2.67 14.38] viết lệnh Matlab để làm tròn những phần tử của A đến số nguyên gần nhất",
      options: ["round(A)", "ceil(A)", "floor(A)", "fix(A)"],
      answer: 0,
      explanation: "round(A) làm tròn các phần tử đến số nguyên gần nhất."
    },
    {
      id: "3_3_5", section: "Dạng 3_1",
      question: "Cho ma trận A=[12.11 -7.9 9.23; 5.06 6.35 21.7;-3.34 2.67 14.38] viết lệnh Matlab để làm tròn những phần tử của A đến số nguyên lớn hơn. Làm tròn về dương",
      options: ["round(A)", "ceil(A)", "floor(A)", "fix(A)"],
      answer: 1,
      explanation: "ceil(A) làm tròn lên số nguyên lớn hơn gần nhất (về phía +∞)."
    },
    {
      id: "3_3_6", section: "Dạng 3_1",
      question: "Cho ma trận A=[12.11 -7.9 9.23; 5.06 6.35 21.7;-3.34 2.67 14.38] viết lệnh Matlab để làm tròn những phần tử của A đến số nguyên nhỏ hơn. Làm tròn về âm",
      options: ["round(A)", "ceil(A)", "floor(A)", "fix(A)"],
      answer: 2,
      explanation: "floor(A) làm tròn xuống số nguyên nhỏ hơn gần nhất (về phía -∞)."
    },
    {
      id: "3_3_7", section: "Dạng 3_1",
      question: "Cho ma trận A=[12.11 -7.9 9.23; 5.06 6.35 21.7;-3.34 2.67 14.38] viết lệnh Matlab để làm tròn những phần tử của A về 0",
      options: ["round(A)", "ceil(A)", "floor(A)", "fix(A)"],
      answer: 3,
      explanation: "fix(A) cắt phần thập phân, làm tròn các phần tử hướng về 0."
    },
    {
      id: "3_3_8", section: "Dạng 3_1",
      question: "Cho ma trận B=[15.11 -7.9 9.23; 5.06 6.35 21.7;-3.34 2.67 14.38] viết lệnh Matlab để làm tròn những phần tử của B về 0",
      options: ["round(B)", "ceil(B)", "floor(B)", "fix(B)"],
      answer: 3,
      explanation: "fix(B) làm tròn các phần tử của ma trận B về phía 0."
    },
    {
      id: "3_3_9", section: "Dạng 3_1",
      question: "Cho đoạn chương trình sau. Kích thước của ma trận D = A+B là ?",
      code: "A = ones(1,6); B = eye(1,6); C = rand(6,6);",
      options: ["1x6", "6x6", "6x1", "Lỗi"],
      answer: 0,
      explanation: "A và B đều có kích thước 1×6 nên phép cộng D = A + B hợp lệ và có kích thước 1×6."
    },
    {
      id: "3_3_10", section: "Dạng 3_1",
      question: "Cho các vectơ x = [1 4 8], y = [2 1 5] và A = [ 1 2; 4 1; 8 5], xác định biểu thức nào sau đây, viết đúng và cho kết quả hợp lý",
      options: ["A = x + y", "A = [x' y']", "A = [x'; y']", "A = [x; y]"],
      answer: 1,
      explanation: "x' và y' là các vectơ cột 3×1; ghép ngang [x' y'] tạo ra ma trận 3×2 là [1 2; 4 1; 8 5]."
    },
    {
      id: "3_3_11", section: "Dạng 3_1",
      question: "Cho ma trận A = [ 2 4 1 ; 6 7 2 ; 3 5 9], viết câu lệnh thực hiện: Tính tổng các cột của A ?",
      options: ["sum(A,2)", "sum(A)", "sum(A,3)", "sum(A,9)"],
      answer: 1,
      explanation: "sum(A) (hoặc sum(A,1)) mặc định tính tổng theo từng cột của ma trận A. Còn sum(A,2) tính tổng theo từng hàng."
    },
    {
      id: "3_3_12", section: "Dạng 3_1",
      question: "Cho ma trận A = [ 2 4 1 ; 6 7 2 ; 3 5 9], viết câu lệnh thực hiện: Gán hàng 1 và 3 cùng của A cho một vectơ tên y ?",
      options: ["y=A([1 3],:)", "y=A([4 5],:)", "y=A([1 9],:)", "y=A([2 9],:)"],
      answer: 0,
      explanation: "A([1 3], :) truy xuất đồng thời hàng 1 và hàng 3 với toàn bộ các cột."
    },
    {
      id: "3_3_13", section: "Dạng 3_1",
      question: "Cho ma trận A=[2,4,6 ; 3,5,7 ; 4,6,8], hãy truy xuất phần tử dòng 2 cột 3 ?",
      options: ["A(3,2)", "A(:,2:3)", "A(2,3)", "A([1 3],[2 3])"],
      answer: 2,
      explanation: "Cú pháp truy xuất phần tử dòng i, cột j là A(i, j) → A(2, 3)."
    },
    {
      id: "3_3_14", section: "Dạng 3_1",
      question: "Cho ma trận A=[2,4,6 ; 3,5,7 ; 4,6,8], hãy tạo một ma trận con gồm các phần tử dòng 1,3 và cột 2,3 ?",
      options: ["A(3,2)", "A(2,:)", "A([1 3];[2 3])", "A([1 3],[2 3])"],
      answer: 3,
      explanation: "Chỉ số dòng và chỉ số cột ngăn cách bởi dấu phẩy: A([1 3], [2 3])."
    },
    {
      id: "3_3_15", section: "Dạng 3_1",
      question: "Cho ma trận A=[2,4,6 ; 3,5,7 ; 4,6,8], hãy viết câu lệnh tạo ra ma trận con cột 2, 3 của A ?",
      options: ["A(3,2)", "A(:,2:3)", "A([1 3];[2 3])", "A([1 3],[2 3])"],
      answer: 1,
      explanation: "A(:, 2:3) lấy toàn bộ các dòng của cột 2 và cột 3."
    },
    // DẠNG 3_2 (mã câu hỏi 3_4_1 .. 3_4_15)
    {
      id: "3_4_1", section: "Dạng 3_2",
      question: "Cho ma trận A=[12.11 -7.9 9.23; 5.06 6.35 21.7;-3.34 2.67 14.38] viết lệnh Matlab để: Sắp xếp những phần tử trong mỗi cột của A theo thứ tự tăng dần",
      options: ["round(A)", "sort(A) ; B(end:-1:1,:)", "B(end:-1:1,:)", "sort(A)"],
      answer: 3,
      explanation: "Hàm sort(A) mặc định sắp xếp các phần tử trong từng cột theo thứ tự tăng dần."
    },
    {
      id: "3_4_2", section: "Dạng 3_2",
      question: "Cho ma trận A=[12.11 -7.9 9.23; 5.06 6.35 21.7;-3.34 2.67 14.38] viết lệnh Matlab để: Sắp xếp những phần tử trong mỗi cột của A theo thứ tự giảm dần",
      options: ["round(A)", "sort(A) ; B(end:-1:1,:)", "B(end:-1:1,:)", "sort(A)"],
      answer: 1,
      explanation: "Sắp xếp tăng dần bằng sort(A) rồi đảo ngược thứ tự các hàng bằng B(end:-1:1,:) sẽ thu được thứ tự giảm dần theo từng cột (hoặc dùng sort(A,'descend'))."
    },
    {
      id: "3_4_3", section: "Dạng 3_2",
      question: "Viết câu lệnh tạo ra ma trận có đường chéo tạo bởi các số thực 1,3,4,6,7",
      options: ["magic[1,3,4,6,7]", "diag([1,3,4,6,7])", "diag [1,3,4,6,7]", "magic([1,3,4,6,7])"],
      answer: 1,
      explanation: "Hàm diag(v) tạo ma trận đường chéo với các phần tử trên đường chéo chính là vectơ v."
    },
    {
      id: "3_4_4", section: "Dạng 3_2",
      question: "Cho ma trận B=[12.11 -7.9 9.23; 5.06 6.35 21.7;-3.34 2.67 14.38] viết lệnh Matlab để: Tìm log cơ số e của giá trị tuyệt đối tất cả các phần tử của B",
      options: ["A=abs(B); log(A)", "A=abs(B(:,:)); log10(B (:,:))", "A=absB(:)) log10A(:)", "A=abs(B,:); log(B,:)"],
      answer: 0,
      explanation: "abs(B) lấy giá trị tuyệt đối từng phần tử, sau đó log(A) tính logarit tự nhiên (cơ số e)."
    },
    {
      id: "3_4_5", section: "Dạng 3_2",
      question: "Cho ma trận B=[12.11 -7.9 9.23; 5.06 6.35 21.7;-3.34 2.67 14.38] viết lệnh Matlab để tìm log cơ số 10 của giá trị tuyệt đối tất cả các phần tử của B",
      options: ["A=abs(B); log(B)", "A=abs(B(:,:)); log10(A(:,:))", "A=absB(:)) log10A(:)", "A=abs(B,:); log(A,:)"],
      answer: 1,
      explanation: "A = abs(B(:,:)) lấy trị tuyệt đối toàn bộ phần tử, sau đó log10(A(:,:)) tính logarit cơ số 10."
    },
    {
      id: "3_4_6", section: "Dạng 3_2",
      question: "Cho ma trận: C=[6 9 5 1; 8 7 2 3 ; 1 3 4 4 ; 5 2 8 2] , D=[4 8 ; 3 7 ; 2 3; 5 1]. Tạo ma trận E1 là 2 cột nằm giữa của ma trận C sử dụng toán tử ':'",
      options: ["E1=C(:;[2 4])", "E1=C(:,[2 3])", "E1=C([2 3],:)", "E1=C(:,[2 1])"],
      answer: 1,
      explanation: "C có 4 cột nên 2 cột nằm giữa là cột 2 và cột 3 → E1 = C(:, [2 3])."
    },
    {
      id: "3_4_7", section: "Dạng 3_2",
      question: "Cho vectơ x=[1 2 3 4 5], y=[7 7 7 7 7]. Viết câu lệnh tạo ra ma trận B có tính chất: dòng 1 và 2 có giá trị là vectơ x, dòng 3 và 4 có giá trị là vectơ y?",
      options: ["B=[y;x;y;x]", "B=[x;x;y;y]", "B=[x;y; x; y]", "B=[x y; x y]"],
      answer: 1,
      explanation: "Dấu chấm phẩy (;) dùng để xuống dòng khi ghép ma trận: [x; x; y; y]."
    },
    {
      id: "3_4_8", section: "Dạng 3_2",
      question: "Cho vectơ x=[1 2 3 4 5], y=[7 7 7 7 7]. Viết câu lệnh tạo ra ma trận C có tính chất: cột 1 và 2 có giá trị là vectơ x, cột 3 và 4 có giá trị là vectơ y?",
      options: ["B=[ x' y' x' y']", "B=[x' x' y' y']", "B=[ x' y' y' x']", "B=[ x' y' y' x']"],
      answer: 1,
      explanation: "Chuyển vị x', y' thành vectơ cột rồi ghép ngang theo thứ tự [x' x' y' y']."
    },
    {
      id: "3_4_9", section: "Dạng 3_2",
      question: "Cho vectơ x=[1 2 3 4 5], y=[6 7 2 2 2]. Viết câu lệnh tạo ra ma trận B có tính chất: dòng 3 và 4 có giá trị là vectơ x, dòng 1 và 2 có giá trị là vectơ y",
      options: ["B=[y;x;y;x]", "B=[x;x;y;y]", "B=[y;x;x;y]", "B=[y;y;x;x]"],
      answer: 3,
      explanation: "Dòng 1, 2 là y; dòng 3, 4 là x → B = [y; y; x; x]."
    },
    {
      id: "3_4_10", section: "Dạng 3_2",
      question: "Cho ma trận B=[12.11 -7.9 9.23; 5.06 6.35 21.7;-3.34 2.67 14.38] viết lệnh Matlab để: Sắp xếp những phần tử trong mỗi cột của B theo thứ tự tăng dần",
      options: ["round(A)", "sort(end:-1:1,:)", "B(end:-1:1,:)", "sort(B)"],
      answer: 3,
      explanation: "sort(B) sắp xếp các phần tử trong từng cột của B theo thứ tự tăng dần."
    },
    {
      id: "3_4_11", section: "Dạng 3_2",
      question: "Cho đoạn chương trình sau. Kết quả của phép nhân D = A*B là:",
      code: "A = ones(1,6); B = diag([1,2,3,4,5,6]);",
      options: ["D=[ 1 2 3 4 5 6]", "D=(1,2,3,4,5,6)", "D=[1;2;3;4;5;6]", "D= lỗi"],
      answer: 0,
      explanation: "A kích thước 1×6 gồm toàn số 1 nhân với ma trận đường chéo B kích thước 6×6 tạo ra vectơ hàng 1×6 là [1 2 3 4 5 6]."
    },
    {
      id: "3_4_12", section: "Dạng 3_2",
      question: "Cho đoạn lệnh sau. Đoạn lệnh trên giải hệ phương trình nào sau đây?",
      code: "A = [2 -1; 1 1]\nB = [2; 5]\nX = inv(A)*B",
      options: [
        "2*X1 - X2 = -2 ; X1 + X2 = 5",
        "2*X1 - X2 - 2 = 0 ; X1 + X2 - 5 = 0",
        "2*X1 - X2 = 2 ; X1 + X2 = -5",
        "2*X1 + X2 = -2 ; X1 + X2 = 5"
      ],
      answer: 1,
      explanation: "A*X = B ⇔ 2*X1 - X2 = 2 và X1 + X2 = 5, tương đương 2*X1 - X2 - 2 = 0 và X1 + X2 - 5 = 0."
    },
    {
      id: "3_4_13", section: "Dạng 3_2",
      question: "Cho đoạn chương trình sau. Kích thước của ma trận D = ((6*A + 3*B)*A*C là:",
      code: "A = ones(1,6); B = eye(1,6); C = magic(6);",
      options: ["1x6", "Kết quả khác", "Lỗi", "6x1"],
      answer: 2,
      explanation: "(6*A + 3*B) có kích thước 1×6 không thể nhân ma trận (*) với A (1×6) vì số cột vế trái ≠ số hàng vế phải (đồng thời thiếu dấu ngoặc đóng) → Báo lỗi."
    },
    {
      id: "3_4_14", section: "Dạng 3_2",
      question: "Cho đoạn lệnh sau. Đoạn lệnh trên giải hệ phương trình nào sau đây?",
      code: "A = [6 -1; 4 1]\nB = [6; 15]\nX = inv(A)*B",
      options: [
        "6*X1 - X2 = 6 ; 4X1 + X2 = 15",
        "6*X1 - X2 - 6 = 0 ; 4*X1 + X2 - 15 = 0",
        "6*X1 + X2 = 6 ; 4*X1 + X2 = 15",
        "6*X1 + X2 = -6 ; 4*X1 + X2 = 15"
      ],
      answer: 1,
      explanation: "A*X = B ⇔ 6*X1 - X2 = 6 và 4*X1 + X2 = 15 ⇔ 6*X1 - X2 - 6 = 0 và 4*X1 + X2 - 15 = 0 (đúng cú pháp nhân * và cùng mẫu với câu 3_4_12; lưu ý về mặt toán học phương án A cũng biểu diễn cùng hệ nhưng thiếu dấu * ở 4X1)."
    },
    {
      id: "3_4_15", section: "Dạng 3_2",
      question: "Cho đoạn chương trình sau. Kết quả của phép tính D = (22*A + 7*B).*A*C là:",
      code: "A = ones(1,5); B = eye(1,5); C = zeros(5,5);",
      options: ["D=[ 0 0 0 0 0]", "D= [5 5 5 5 5]", "Lỗi", "Kết quả khác"],
      answer: 0,
      explanation: "(22*A + 7*B).*A có kích thước 1×5, nhân với ma trận không C kích thước 5×5 cho kết quả ma trận 1×5 gồm toàn số 0: [0 0 0 0 0]."
    }
  ]
});

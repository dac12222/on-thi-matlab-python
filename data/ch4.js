window.QUIZ_CHAPTERS = window.QUIZ_CHAPTERS || [];
window.QUIZ_CHAPTERS.push({
  id: 4,
  title: "Chương 4: Đồ họa và Vẽ đồ thị trong MATLAB",
  shortTitle: "Chương 4",
  topic: "MATLAB Đồ họa",
  questions: [
    // DẠNG 4_1
    {
      id: "4_1_1", section: "Dạng 4_1",
      question: "Cú pháp nào cho phép vẽ đường đỏ, nét đứt, có dấu tròn tại mỗi điểm dữ liệu ?",
      options: ["'r--o'", "'r:o'", "'g--x'", "'b-o'"],
      answer: 0,
      explanation: "'r' là màu đỏ (red), '--' là nét đứt, 'o' là ký hiệu điểm tròn."
    },
    {
      id: "4_1_2", section: "Dạng 4_1",
      question: "Lệnh nào dùng để thay đổi độ dày nét vẽ trên đồ thị ?",
      options: ["LineStyle", "MarkerSize", "LineWidth", "StrokeSize"],
      answer: 2,
      explanation: "Thuộc tính LineWidth quy định độ dày của đường vẽ trên đồ thị."
    },
    {
      id: "4_1_3", section: "Dạng 4_1",
      question: "Khi sử dụng plot(x,y,'LineWidth',2), thuộc tính LineWidth tác động đến yếu tố nào ?",
      options: ["Độ dày đường vẽ", "Độ mịn đường vẽ", "Màu đường vẽ", "Kiểu nét vẽ"],
      answer: 0,
      explanation: "'LineWidth', 2 thiết lập độ dày đường vẽ bằng 2 point."
    },
    {
      id: "4_1_4", section: "Dạng 4_1",
      question: "Cần kẻ ô mắt lưới trên đồ thị, cú pháp sử dụng là:",
      options: ["grid off", "grid clear", "grid on", "grid set"],
      answer: 2,
      explanation: "Lệnh grid on bật hiển thị lưới tọa độ trên đồ thị."
    },
    {
      id: "4_1_5", section: "Dạng 4_1",
      question: "Lệnh nào được dùng để giữ lại đồ thị cũ khi vẽ thêm đồ thị mới ?",
      options: ["grid", "hold off", "figure", "hold on"],
      answer: 3,
      explanation: "hold on giữ lại đồ thị hiện tại để vẽ chồng thêm các đồ thị tiếp theo lên cùng hệ trục."
    },
    {
      id: "4_1_6", section: "Dạng 4_1",
      question: "Lệnh nào dùng để vẽ biểu đồ cột trong Matlab ?",
      options: ["bar(x, y)", "plot(x, y, 'bars')", "column(x, y)", "linebar(x, y)"],
      answer: 0,
      explanation: "Hàm bar(x, y) dùng để vẽ biểu đồ cột đứng trong MATLAB."
    },
    {
      id: "4_1_7", section: "Dạng 4_1",
      question: "Để chia cửa sổ đồ họa ra thành các ô nhỏ, có pxq ô. Và đồ thị sẽ được vẽ vào ô thứ i. Ta sử dụng cú pháp nào ?",
      options: ["plot(p,q,i)", "subplot(i, p,q)", "plot(i, p,q)", "subplot(p,q,i)"],
      answer: 3,
      explanation: "subplot(p, q, i) chia cửa sổ thành lưới p hàng × q cột và chọn ô thứ i để vẽ."
    },
    {
      id: "4_1_8", section: "Dạng 4_1",
      question: "Lệnh nào dùng để đặt tiêu đề cho đồ thị ?",
      options: ["label('Tiêu đề')", "title('Tiêu đề')", "heading('Tiêu đề')", "plot.title('Tiêu đề')"],
      answer: 1,
      explanation: "Hàm title('Tiêu đề') đặt tiêu đề phía trên đồ thị."
    },
    {
      id: "4_1_9", section: "Dạng 4_1",
      question: "Lệnh nào đặt nhãn cho trục hoành (trục x) ?",
      options: ["xaxis('Trục X')", "xlabel('Trục X')", "xtext('Trục X')", "xname('Trục X')"],
      answer: 1,
      explanation: "xlabel('...') đặt nhãn cho trục hoành (Ox)."
    },
    {
      id: "4_1_10", section: "Dạng 4_1",
      question: "Để vẽ đồ thị dạng quạt với diện tích tỉ lệ với phần trăm, ta sử dụng cú pháp nào ?",
      options: ["plot(x, y)", "bar (x,y)", "pen(x,y)", "pie(x,y)"],
      answer: 3,
      explanation: "Hàm pie dùng để vẽ biểu đồ hình tròn (dạng quạt) biểu diễn tỉ lệ phần trăm."
    },
    {
      id: "4_1_11", section: "Dạng 4_1",
      question: "Hàm \"figure\" trong Matlab có tác dụng gì ?",
      options: ["Vẽ đường thẳng mới", "Tạo một cửa sổ đồ họa mới", "Xóa toàn bộ đồ thị", "Đóng cửa sổ hiện tại"],
      answer: 1,
      explanation: "Lệnh figure tạo ra một cửa sổ đồ họa (Figure window) mới."
    },
    {
      id: "4_1_12", section: "Dạng 4_1",
      question: "Muốn vẽ nhiều đường trong cùng một đồ thị với các màu khác nhau, lệnh đúng là:",
      options: ["plot(x1,y1); plot(x2,y2)", "plot(x1,y1,x2,y2)", "plot(y1,y2)", "plot([x1 x2],[y1 y2])"],
      answer: 1,
      explanation: "plot(x1, y1, x2, y2) vẽ đồng thời nhiều đường lên cùng một đồ thị với các màu tự động phân biệt."
    },
    {
      id: "4_1_13", section: "Dạng 4_1",
      question: "Để vẽ các thanh đứng có độ cao là yᵢ tương ứng tại vị trí xᵢ, ta sử dụng cú pháp nào ?",
      options: ["bar(x,y)", "plot(x, y)", "draw(x,y)", "pie(x,y)"],
      answer: 0,
      explanation: "bar(x, y) vẽ các cột đứng có chiều cao y(i) đặt tại hoành độ x(i)."
    },
    {
      id: "4_1_14", section: "Dạng 4_1",
      question: "Muốn tạo nhiều đồ thị trong cùng một cửa sổ theo dạng ma trận, dùng lệnh nào ?",
      options: ["subplot(m,n,p)", "gridplot(m,n,p)", "plotgrid(m,n,p)", "panelplot(m,n,p)"],
      answer: 0,
      explanation: "subplot(m, n, p) sắp xếp nhiều đồ thị con theo lưới ma trận m hàng × n cột."
    },
    {
      id: "4_1_15", section: "Dạng 4_1",
      question: "Để vẽ đồ thị hàm số được cho dưới dạng tổng quát, ta sử dụng cú pháp nào ?",
      options: ["plot(function,limits)", "bar(function,limits)", "fplot(function,limits)", "pie(function,limits)"],
      answer: 2,
      explanation: "Hàm fplot(function, limits) vẽ trực tiếp đồ thị của biểu thức hàm số trên khoảng limits."
    },
    {
      id: "4_1_16", section: "Dạng 4_1",
      question: "Cú pháp để đặt giới hạn cho hệ trục tọa độ khi vẽ là:",
      options: ["plot([xmin xmax ymin ymax])", "axis([xmin xmax ymin ymax])", "axis([xmax xmin ymax ymin])", "axis([ymin ymax xmin xmax])"],
      answer: 1,
      explanation: "axis([xmin xmax ymin ymax]) thiết lập giới hạn trục X từ xmin đến xmax và trục Y từ ymin đến ymax."
    },
    {
      id: "4_1_17", section: "Dạng 4_1",
      question: "Để lưu giữ đồ thị hiện hữu, khi chúng ta thực hiện lệnh vẽ tiếp theo thì đồ thị mới sẽ được thêm vào đồ thị cũ, chúng ta sử dụng cú pháp nào?:",
      options: ["Keep", "Hold", "Take", "Write"],
      answer: 1,
      explanation: "Lệnh hold (hoặc hold on) giữ đồ thị hiện có khi vẽ thêm đồ thị mới."
    },
    {
      id: "4_1_18", section: "Dạng 4_1",
      question: "Để vẽ 1 đường z theo i và một đường g theo i , chúng ta sử dụng cú pháp nào ?",
      options: ["Plot(i,z,g)", "Plot2(i,z,g)", "Plot(i, z,i,g)", "Plot2(i, z,i,g)"],
      answer: 2,
      explanation: "Cú pháp vẽ 2 đường (i, z) và (i, g) trên cùng đồ thị là plot(i, z, i, g)."
    },
    {
      id: "4_1_19", section: "Dạng 4_1",
      question: "Đặt đoạn text tại một điểm tuỳ ý trên đồ thị bằng cách click trái chuột, cú pháp sử dụng là:",
      options: ["gtext('string')", "mtext(x,y,'string')", "stext(x,y,'string')", "text(x,y,'string')"],
      answer: 0,
      explanation: "gtext('string') cho phép đặt chuỗi văn bản tại vị trí bất kỳ trên đồ thị bằng cách nhấp chuột."
    },
    {
      id: "4_1_20", section: "Dạng 4_1",
      question: "Lệnh Subplot có công dụng gì ?",
      options: ["Vẽ đồ thị con trong một đồ thị lớn", "Vẽ nhiều đồ thị trong một figure", "Vẽ một phần đồ thị", "Vẽ một đồ thị lớn"],
      answer: 1,
      explanation: "subplot dùng để chia cửa sổ figure thành nhiều ô để vẽ nhiều đồ thị trong cùng một figure."
    },
    // DẠNG 4_2
    {
      id: "4_2_1", section: "Dạng 4_2",
      question: "Trong khi vẽ đồ thị, để thêm thuộc tính nét vẽ, ta sử dụng cú pháp nào ?",
      options: ["plot(X1,Y1,LineSpec,...)", "set(X1,Y1,LineSpec,...)", "property(X1,Y1,LineSpec,...)", "modify(X1,Y1,LineSpec,...)"],
      answer: 0,
      explanation: "Tham số LineSpec trong plot(X1, Y1, LineSpec, ...) dùng để chỉ định kiểu nét, ký hiệu điểm và màu sắc."
    },
    {
      id: "4_2_2", section: "Dạng 4_2",
      question: "Lệnh nào đặt giới hạn trục X từ 0 đến 10 và trục Y từ −5 đến 5 ?",
      options: ["axis([0 10 -5 5])", "bxis([0 -5 10 5])", "cxis([0 10 -5 5])", "dxis([0 -5 10 5])"],
      answer: 0,
      explanation: "axis([xmin xmax ymin ymax]) → axis([0 10 -5 5])."
    },
    {
      id: "4_2_3", section: "Dạng 4_2",
      question: "Để đặt nhãn 2 trục tọa độ Ox và Oy cho đồ thị thể hiện dòng điện trong ngày của một xí nghiệp, chúng ta sử dụng cú pháp nào ?",
      options: [
        "plot('Thoi gian, s'), plot('Dong dien, I')",
        "title('Thoi gian, s'), label('Dong dien, I')",
        "xlabel('Thoi gian, s'), ylabel('Dong dien, I')",
        "ylabel('Thoi gian, s'), xlabel('Dong dien, I')"
      ],
      answer: 2,
      explanation: "Trục Ox (thời gian) dùng xlabel, trục Oy (dòng điện) dùng ylabel."
    },
    {
      id: "4_2_4", section: "Dạng 4_2",
      question: "Trong biểu đồ plot(x, y, 'g*'), dấu * thể hiện điều gì ?",
      options: ["Đường liền", "Nét đứt", "Marker (ký hiệu điểm) dạng dấu sao", "Đường màu xanh đậm"],
      answer: 2,
      explanation: "'g' là màu xanh lá (green), còn '*' là ký hiệu điểm (marker) hình dấu sao."
    },
    {
      id: "4_2_5", section: "Dạng 4_2",
      question: "Lệnh semilogx(x,y) có đặc điểm gì ?",
      options: [
        "Trục X tuyến tính, trục Y logarit",
        "Trục X logarit, trục Y tuyến tính",
        "Cả hai trục đều logarit",
        "Không trục nào logarit"
      ],
      answer: 1,
      explanation: "semilogx dùng thang đo logarit cơ số 10 cho trục X và thang tuyến tính cho trục Y."
    },
    {
      id: "4_2_6", section: "Dạng 4_2",
      question: "Cho một cú pháp sau. Khi chạy chương trình, kết quả sẽ là :",
      code: "t = 0:pi/25:2*pi;\nplot(t,sin(t),'--'); grid on",
      options: ["Đồ thị dạng nét chấm", "Đồ thị dạng nét liền", "Đồ thị dạng nét chấm gạch", "Đồ thị dạng nét đứt"],
      answer: 3,
      explanation: "Ký hiệu '--' biểu thị đường vẽ dạng nét đứt."
    },
    {
      id: "4_2_7", section: "Dạng 4_2",
      question: "Cho một cú pháp sau. Khi chạy chương trình, kết quả sẽ là :",
      code: "t = 0:pi/20:2*pi;\nplot(t,tan(t),'-* y'); grid on",
      options: [
        "Đồ thị hàm tan nét liền sao, màu vàng",
        "Đồ thị nét liền, màu đỏ",
        "Đồ thị nét liền, màu xanh",
        "Đồ thị nét sao, màu xanh"
      ],
      answer: 0,
      explanation: "'-' là nét liền, '*' là dấu sao, 'y' là màu vàng (yellow) cho hàm tan(t)."
    },
    {
      id: "4_2_8", section: "Dạng 4_2",
      question: "Cho một cú pháp sau. Khi chạy chương trình, kết quả sẽ là :",
      code: "t = 0:pi/20:2*pi;\nplot(t,sin(t),'- g','LineWidth',5 )",
      options: [
        "Đồ thị nét liền, màu xanh, có độ lớn nét vẽ tính theo đơn vị point là 5",
        "Đồ thị nét liền, màu xanh, có độ lớn nét vẽ tính theo đơn vị mm là 5",
        "Đồ thị nét liền, màu xanh, có độ lớn nét vẽ tính theo đơn vị line là 5",
        "Đồ thị nét liền, màu xanh, có độ lớn nét vẽ tính theo đơn vị m là 5"
      ],
      answer: 0,
      explanation: "'-' là nét liền, 'g' là xanh lá, và đơn vị mặc định của LineWidth trong MATLAB là point (1 point = 1/72 inch)."
    },
    {
      id: "4_2_9", section: "Dạng 4_2",
      question: "Cho cú pháp sau. Khi chạy chương trình, kết quả là :",
      code: "x = -2:0.5:2; bar(x,2*x-1,'g')",
      options: ["Đồ thị có màu đỏ", "Đồ thị có độ lớn đường nét là 5", "Đồ thị có độ lớn đường nét là 10", "Đồ thị có màu xanh lá"],
      answer: 3,
      explanation: "Tham số 'g' (green) quy định các cột của biểu đồ bar có màu xanh lá."
    },
    {
      id: "4_2_10", section: "Dạng 4_2",
      question: "Cho một m-file có nội dung sau. Khi chạy m-file trên, kết quả sẽ là :",
      code: "f = 60;\nT = 1/f;\nt = 0:T/100:2*T;\nv = 380*cos(2*pi*f*t);\nplot(t,v);\ngrid on",
      options: [
        "Vẽ một hàm cos có biên độ 380, góc pha dương 30 độ",
        "Vẽ một hàm cos có biên độ 380, góc pha 0 độ",
        "Vẽ một hàm cos có trị hiệu dụng 380, góc pha 0 độ",
        "Vẽ một hàm cos có trị hiệu dụng 380, góc pha dương 30 độ"
      ],
      answer: 1,
      explanation: "v = 380*cos(2*pi*f*t + 0) là hàm cosin có biên độ cực đại 380 và góc pha ban đầu bằng 0 độ."
    },
    {
      id: "4_2_11", section: "Dạng 4_2",
      question: "Để tạo nhãn \"DIEN AP AC\" như hình vẽ, chúng ta sử dụng cú pháp nào ?",
      diagram: "plot_4_2_11",
      options: ["xlabel ('DIEN AP AC')", "ylabel ('DIEN AP AC')", "title('DIEN AP AC'); grid on", "plot('DIEN AP AC')"],
      answer: 2,
      explanation: "Nhãn nằm ở phía trên đỉnh đồ thị là tiêu đề (title) kèm lưới ô vuông (grid on)."
    },
    {
      id: "4_2_12", section: "Dạng 4_2",
      question: "Cần vẽ đồ thị như hình vẽ, các lệnh thực hiện là:",
      diagram: "plot_4_2_12",
      options: ["t=0:0.1:1;plot(t);hold on", "t=0:0.1:1;plot(t);grid", "t=0:0.1:1;plot(t);grid off", "t=0:0.1:1;plot(t);clear"],
      answer: 1,
      explanation: "t = 0:0.1:1 có 11 điểm từ 0 đến 1; plot(t) vẽ theo chỉ số 1..11 tạo đường thẳng đi lên từ (1,0) đến (11,1) kèm lưới (grid)."
    },
    {
      id: "4_2_13", section: "Dạng 4_2",
      question: "Đặt đoạn text tại điểm có toạ độ (x,y) trên đồ thị, cú pháp sử dụng là :",
      options: ["text(x,y,'string')", "gtext(x,y,'string')", "mtext(x,y,'string')", "stext(x,y,'string')"],
      answer: 0,
      explanation: "text(x, y, 'string') đặt chuỗi ký tự tại đúng tọa độ (x, y) trên đồ thị."
    },
    {
      id: "4_2_14", section: "Dạng 4_2",
      question: "Cho một cú pháp sau. Khi chạy chương trình, kết quả sẽ là :",
      code: "t = 0:pi/20:2*pi;\nplot(t,sin(t),'-- r','LineWidth',5 )",
      options: [
        "Đồ thị nét đứt, màu đỏ, có độ lớn nét vẽ tính theo đơn vị point là 5",
        "Đồ thị nét đứt, màu đỏ, có độ lớn nét vẽ tính theo đơn vị mm là 5",
        "Đồ thị nét đứt, màu đỏ, có độ lớn nét vẽ tính theo đơn vị line là 5",
        "Đồ thị nét đứt, màu đỏ, có độ lớn nét vẽ tính theo đơn vị m là 5"
      ],
      answer: 0,
      explanation: "'--' là nét đứt, 'r' là màu đỏ, 'LineWidth', 5 đặt độ dày nét vẽ là 5 point."
    },
    {
      id: "4_2_15", section: "Dạng 4_2",
      question: "Cho các giả thiết sau. Để vẽ đồng thời 3 vec tơ điện áp va, vb, vc ta sử dụng cú pháp nào? :",
      code: "f = 50; T = 1/f\nt = 0:T/100:2*T\nva = 127*cos(2*pi*f*t)\nvb = 127*cos(2*pi*f*t+120*pi/180)\nvc = 127*cos(2*pi*f*t-120*pi/180)",
      options: ["plot(t,va); plot(t,vb); plot(t,vc)", "plot(va,vb,vc)", "plot(t,va,t,vb,t,vc)", "plot(t,va,vb,vc)"],
      answer: 2,
      explanation: "plot(t, va, t, vb, t, vc) vẽ đồng thời 3 đường va(t), vb(t), vc(t) trên cùng hệ trục."
    },
    {
      id: "4_2_16", section: "Dạng 4_2",
      question: "Cần vẽ đồ thị điện áp theo thời gian với yêu cầu giới hạn theo trục điện áp [-200, 200]-V, giới hạn theo trục thời gian [0, 0.05]-s, cú pháp sử dụng là :",
      options: ["axis([0 0.05 -200 200])", "bxis([0 0.05 -200 200])", "dxis([0 0.05 -200 200])", "cxis([0 0.05 -200 200])"],
      answer: 0,
      explanation: "Lệnh chuẩn là axis([xmin xmax ymin ymax]) → axis([0 0.05 -200 200])."
    },
    {
      id: "4_2_17", section: "Dạng 4_2",
      question: "Cho một cú pháp sau. Khi chạy chương trình, kết quả sẽ là :",
      code: "t = 0:pi/10:2*pi;\nplot(t,sin(t),'-- r o', 'LineWidth',15 )",
      options: [
        "Có 15 maker \"r\" sẽ được đặt tại các điểm vẽ, màu tím",
        "Có 15 maker \"o\" sẽ được đặt tại các điểm vẽ, màu đỏ",
        "Có 15 maker \"2\" sẽ được đặt tại các điểm vẽ, màu vàng",
        "Có 15 maker \"--\" sẽ được đặt tại các điểm vẽ, màu xanh"
      ],
      answer: 1,
      explanation: "Trong chuỗi '-- r o', ký hiệu marker là 'o' và màu là đỏ ('r') (theo đáp án chuẩn của ngân hàng đề; lưu ý thực tế LineWidth là độ dày nét vẽ 15pt)."
    },
    // DẠNG 4_3
    {
      id: "4_3_1", section: "Dạng 4_3",
      question: "Cần vẽ đồ thị như hình vẽ, các lệnh thực hiện là:",
      diagram: "plot_4_3_1",
      options: [
        "t=0:0.1:12;plot(sin(t));hold on",
        "t=0:-0.1:10;plot(sin(t));grid",
        "t=0:-0.1:-15;plot(sin(t));grid on",
        "t=-0:-0.1:10;plot(cos(t));clear"
      ],
      answer: 2,
      explanation: "t = 0:-0.1:-15 có 151 điểm (trục hoành 0..160), giá trị âm nên sin(t) bắt đầu từ 0 đi xuống -1 và có lưới grid on."
    },
    {
      id: "4_3_2", section: "Dạng 4_3",
      question: "Để vẽ đồ thị sau, ta sử dụng cú pháp nào ?",
      diagram: "plot_4_3_2",
      options: [
        "y = -4:0.1:5; bar(-y,2*y)",
        "y = -5:0.1:4; bar(x,x)",
        "y = -4:0.1:4; bar(y,-2*y)",
        "y = -5:0.4:5; bar(y,2*y); grid on"
      ],
      answer: 3,
      explanation: "Trục hoành từ -5 đến 5 (bước 0.4), trục tung từ -10 đến 10 (tức 2*y) và có lưới grid on."
    },
    {
      id: "4_3_3", section: "Dạng 4_3",
      question: "Để vẽ đồ thị sau, ta sử dụng cú pháp nào ?",
      diagram: "plot_4_3_3",
      options: [
        "x = [1 2 3; 4 5 6; 7 8 9]; bar(x,3)",
        "x = [1 2 3; 2 5 6; 7 6 9]; bar(x)",
        "x = [1 4 7; 2 5 8; 3 6 9]; bar(x)",
        "x = [1 4 7; 2 5 8; 3 5 9]; bar(x,3)"
      ],
      answer: 1,
      explanation: "Đọc chiều cao từng nhóm cột trên hình: nhóm 1 là [1, 2, 3], nhóm 2 là [2, 5, 6], nhóm 3 là [7, 6, 9] → x = [1 2 3; 2 5 6; 7 6 9]; bar(x)."
    },
    {
      id: "4_3_4", section: "Dạng 4_3",
      question: "Cho một cú pháp sau. Khi chạy chương trình, kết quả sẽ là:",
      code: "t = 0:pi/20:2*pi;\nplot(t,cos(t),'-* r'); grid on;",
      diagram: "plot_4_3_4",
      options: [
        "Đồ thị cos(t) dạng nét liền sao màu đỏ",
        "Đồ thị cos(t) dạng nét chấm màu xanh",
        "Đồ thị cos(t) dạng nét chấm gạch",
        "Đồ thị cos(t) dạng nét đứt"
      ],
      answer: 0,
      explanation: "'-' là nét liền, '*' là dấu sao, 'r' là màu đỏ của hàm cos(t)."
    },
    {
      id: "4_3_5", section: "Dạng 4_3",
      question: "Cho một cú pháp sau. Khi chạy chương trình, kết quả sẽ là:",
      code: "t = 0:pi/20:2*pi;\nplot(t,tan(t),'-* r'); grid on;",
      diagram: "plot_4_3_5",
      options: [
        "Đồ thị tan(t) dạng nét chấm màu xanh",
        "Đồ thị tan(t) dạng nét liền sao màu đỏ",
        "Đồ thị tan(t) dạng nét chấm gạch",
        "Đồ thị tan(t) dạng nét đứt"
      ],
      answer: 1,
      explanation: "'-* r' vẽ đồ thị tan(t) dạng nét liền kèm dấu sao màu đỏ."
    },
    {
      id: "4_3_6", section: "Dạng 4_3",
      question: "Cho các giả thiết sau. Để vẽ đồng thời 3 vec tơ điện áp a, b, c ta sử dụng cú pháp nào ?",
      code: "f = 50; T = 1/f\nt = 0:T/100:2*T\na = 220*cos(2*pi*f*t)\nb = 220*cos(2*pi*f*t+120*pi/180)\nc = 220*cos(2*pi*f*t-120*pi/180)",
      options: ["plot(t,a,t,b,t,c)", "plot(t,a,b,c)", "plot(t,a); plot(t,b); plot(t,c);", "plot(a,b,c)"],
      answer: 0,
      explanation: "plot(t, a, t, b, t, c) vẽ đồng thời cả 3 điện áp pha a, b, c theo thời gian t."
    },
    {
      id: "4_3_7", section: "Dạng 4_3",
      question: "Cho một m-file có nội dung sau. Khi chạy m-file trên, kết quả sẽ là :",
      code: "f = 50\nT = 1/f\nt = 0:T/100:2*T\nv = 250*sin(2*pi*f*t - 30)\nplot(t,v)",
      options: [
        "Vẽ một hàm sin có biên độ 250, góc pha âm 30 độ",
        "Vẽ một hàm sin có biên độ 250, góc pha 30 độ",
        "Vẽ một hàm sin có trị hiệu dụng 250, góc pha âm 30 độ",
        "Vẽ một hàm sin có trị hiệu dụng 250, góc pha 30 độ"
      ],
      answer: 0,
      explanation: "Hệ số đứng trước sin là biên độ 250 và pha ban đầu là -30 (âm 30 độ theo đề bài)."
    },
    {
      id: "4_3_8", section: "Dạng 4_3",
      question: "Cho đoạn chương trình sau:",
      code: "f = 50; T = 1/f\nt = 0:T/200:2*T\nt1 = t(1:2:400)\nva = 220*sin(2*pi*f*t)\nvb = 220*sin(2*pi*f*t + 90)\nvc = 220*sin(2*pi*f*t - 90)\nv1 = va(1:2:400);\nfigure(1)\nsubplot(2,2,1); plot(t,va,'--r');\nsubplot(2,2,2); plot(t,vb,'--k');\nsubplot(2,2,3); plot(t,vc,'--g');\nsubplot(2,2,4); plot(t1,v1,'--m');",
      options: [
        "Vẽ sóng Sine va theo t màu đỏ, vb theo t màu đen, vc theo t màu xanh và v1 theo t1 màu tím( magenta) trên một hình chia làm bốn góc nhỏ",
        "Đoạn chương trình trên báo lỗi lệnh subplot",
        "Đoạn chương trình trên báo lỗi lệnh plot",
        "Đoạn chương trình trên báo lỗi vì kích thước các vector không giống nhau"
      ],
      answer: 0,
      explanation: "t và va/vb/vc đều dài 401 phần tử; t1 và v1 đều dài 200 phần tử nên không lỗi. Chương trình chia figure(1) thành 4 ô 2×2 vẽ 4 đường với màu r (đỏ), k (đen), g (xanh lá), m (tím magenta)."
    },
    {
      id: "4_3_9", section: "Dạng 4_3",
      question: "Để vẽ đồ thị sau, ta sử dụng cú pháp nào ?",
      diagram: "plot_4_3_9",
      options: [
        "y=[150 300 150 300]; bar(y)",
        "y=[50 150 300 300]; pie(y)",
        "y=[150 300 150 300]; pie(y)",
        "y=[100 120 200 250]; bar(y)"
      ],
      answer: 3,
      explanation: "Biểu đồ cột gồm 4 cột có chiều cao lần lượt là 100, 120, 200, 250 → y = [100 120 200 250]; bar(y)."
    },
    {
      id: "4_3_10", section: "Dạng 4_3",
      question: "Cần vẽ đồ thị như hình vẽ, các lệnh thực hiện là:",
      diagram: "plot_4_3_10",
      options: [
        "t=0:0.1:15;plot(tan(t))",
        "t=0:-0.1:15;plot(tan(t));grid",
        "t=0:-0.1:-15;plot(tan(t));grid on",
        "t=-0:-0.1:10;plot(tan(t))"
      ],
      answer: 2,
      explanation: "Đồ thị có lưới (grid on) và 151 điểm (0..160). Phương án B và D tạo vector rỗng (bước âm nhưng cận trên dương), chỉ có C đúng."
    },
    {
      id: "4_3_11", section: "Dạng 4_3",
      question: "Để vẽ đồ thị sau, chúng ta sử dụng cú pháp nào ?",
      diagram: "plot_4_3_11",
      options: [
        "x = [2500 4000 4000]; pie(x,3)",
        "X = [2000 4000 4000]; bar(x)",
        "X = [2500 4000 5000]; plot(x[3])",
        "X = [2500 2500 5000]; pie(x)"
      ],
      answer: 3,
      explanation: "Biểu đồ tròn gồm 3 phần tỉ lệ 25%, 25%, 50% tương ứng với các giá trị [2500 2500 5000] và dùng hàm pie."
    },
    {
      id: "4_3_12", section: "Dạng 4_3",
      question: "Để vẽ đồ thị sau, chúng ta sử dụng cú pháp nào ?",
      diagram: "plot_4_3_12",
      options: [
        "x = [1 4 3 2]; explode = [0 1 0 1 ]; pie(x,explode)",
        "x = [1 2 3 4]; explode = [0 1 0 1 ]; pie(x,explode)",
        "x = [1 2 3 5]; explode = [0 0 1 3 ]; pie(x,explode)",
        "x = [1 2 3 4]; explode = [1 1 0 0 ]; pie(x,explode)"
      ],
      answer: 1,
      explanation: "Theo chiều ngược kim đồng hồ từ đỉnh 12h: 10% (1), 20% (2, tách), 30% (3), 40% (4, tách) → x = [1 2 3 4]; explode = [0 1 0 1]."
    },
    {
      id: "4_3_13", section: "Dạng 4_3",
      question: "Để vẽ đồ thị sau, ta sử dụng cú pháp nào ?",
      diagram: "plot_4_3_13",
      options: [
        "y = [150 300 150 300]; bar(y)",
        "y = [12 20 15 25 78]; pie(y)",
        "y = [150 300 150 300]; bar(y)",
        "y = [150 150 300 300]; bar(y)"
      ],
      answer: 1,
      explanation: "Biểu đồ tròn (pie) gồm 5 lát: tổng 12+20+15+25+78 = 150, tỉ lệ tương ứng 8%, 13%, 10%, 17%, 52%."
    },
    {
      id: "4_3_14", section: "Dạng 4_3",
      question: "Để vẽ đồ thị sau, ta sử dụng cú pháp nào ?",
      diagram: "plot_4_3_14",
      options: [
        "x = [1 4 3 2]; explode = [0 1 0 1 ]; pie(x,explode)",
        "x = [1 2 3 4]; explode = [0 1 0 2]; pie(x,explode)",
        "x = [1 2 3 4]; explode = [0 0 1 1 ]; pie(x,explode)",
        "x = [1 2 3 4]; explode = [1 1 0 0 ]; pie(x,explode)"
      ],
      answer: 0,
      explanation: "Theo chiều ngược kim đồng hồ từ 12h: 10% (1), 40% (4, tách), 30% (3), 20% (2, tách) → x = [1 4 3 2]; explode = [0 1 0 1]."
    },
    {
      id: "4_3_15", section: "Dạng 4_3",
      question: "Để vẽ đồ thị sau, ta sử dụng cú pháp nào ?",
      diagram: "plot_4_3_15",
      options: [
        "y =[7 6 5;6 8 1;4 5 9;2 3 4]; subplot(221); bar3(y,'detached');",
        "y =[7 6 5;6 8 1;4 5 9;2 3 4]; subplot(222); bar3(y,'detached');",
        "y =[7 6 5;6 8 1;4 5 9;2 3 4]; subplot(223); bar3(y,'detached');",
        "y =[7 6 5;6 8 1;4 5 9;2 3 4]; subplot(224); bar3(y,'detached');"
      ],
      answer: 0,
      explanation: "Trong ví dụ chuẩn của MATLAB về bar3, biểu đồ kiểu 'detached' nằm ở ô đầu tiên subplot(221)."
    },
    {
      id: "4_3_16", section: "Dạng 4_3",
      question: "Cần vẽ đồ thị như hình vẽ, các lệnh thực hiện là:",
      diagram: "plot_4_3_16",
      options: [
        "t=0:0.1:15;plot(atan (t));hold on",
        "t=0:-0.1:15;plot(atan (t));",
        "t=0:-0.2:-15;plot(atan(t));grid on",
        "t=-0:-0.1:15;plot(atan (t));clear"
      ],
      answer: 2,
      explanation: "t = 0:-0.2:-15 có 76 điểm (trục x đến 80), atan(t) giảm từ 0 về -π/2 ≈ -1.57 và có lưới grid on."
    },
    {
      id: "4_3_17", section: "Dạng 4_3",
      question: "Cho một cú pháp sau. Khi chạy chương trình, kết quả sẽ là:",
      code: "t = 0:pi/20:2*pi;\nplot(t,acos(t),'-* b'); grid on",
      diagram: "plot_4_3_17",
      options: [
        "Đồ thị dạng nét chấm sao",
        "Đồ thị hình acos(t) dạng nét liền sao màu xanh nước biển",
        "Đồ thị dạng nét chấm gạch sao",
        "Đồ thị dạng nét đứt sao"
      ],
      answer: 1,
      explanation: "'-* b' là nét liền (-), ký hiệu dấu sao (*), màu xanh nước biển (b - blue) cho hàm acos(t)."
    },
    {
      id: "4_3_18", section: "Dạng 4_3",
      question: "Để vẽ đồ thị sau, ta sử dụng cú pháp nào ?",
      diagram: "plot_4_3_18",
      options: [
        "x = -6:0.5:6; bar(x,2*x)",
        "x = -5:0.5:5; bar(x,x)",
        "x = -5:0.5:8; bar(x,2*x)",
        "x = -6:0.5:6; bar(x,-2*x)"
      ],
      answer: 2,
      explanation: "Quan sát hình: cột đầu tại x = -5 có chiều cao -10, cột cuối tại x = 8 có chiều cao 16 → x = -5:0.5:8; bar(x, 2*x)."
    },
    // DẠNG 4_4
    {
      id: "4_4_1", section: "Dạng 4_4",
      question: "Trong Matlab, khi sử dụng câu lệnh plot(x, y), làm thế nào để truy cập và thay đổi thuộc tính của đường vẽ sau khi nó đã được tạo ra mà không cần vẽ lại ?",
      options: [
        "Dùng lệnh update_plot(x, y, 'LineWidth', 2)",
        "Sử dụng lệnh clf để xóa cửa sổ và vẽ lại từ đầu",
        "Sử dụng lệnh hold on và gọi lại hàm plot với các tham số mới",
        "Sử dụng biến handle trả về từ hàm plot"
      ],
      answer: 3,
      explanation: "Lưu đối tượng đồ họa trả về h = plot(x, y), sau đó dùng h.LineWidth = 2 hoặc set(h, ...) để thay đổi thuộc tính mà không cần vẽ lại."
    },
    {
      id: "4_4_2", section: "Dạng 4_4",
      question: "Khi vẽ biểu đồ bằng lệnh pie(X), làm thế nào để tách rời một 'miếng bánh' ra khỏi tâm biểu đồ ?",
      options: [
        "Cung cấp thêm một vector logic 'explode' làm tham số thứ hai",
        "Dùng chuột kéo miếng bánh ra",
        "Thay đổi thuộc tính 'Offset' của đối tượng Pie",
        "Sử dụng lệnh pullout()"
      ],
      answer: 0,
      explanation: "Dùng cú pháp pie(X, explode), trong đó các phần tử khác 0 (hoặc true) trong vector explode sẽ được tách rời ra ngoài."
    },
    {
      id: "4_4_3", section: "Dạng 4_4",
      question: "Để vẽ đồ thị sau, chúng ta sử dụng cú pháp nào ?",
      diagram: "plot_4_4_3",
      options: [
        "subplot(2,1,2); subplot(2,1,2); x=[2 4 8]; plot(x)",
        "subplot(1,2,2); subplot(1,2,2); x=[2 4 8]; plot(x)",
        "subplot(1,2,2); subplot(1,2,2); x=[2 4 8]; plot(x)",
        "subplot(2,1,1); subplot(2,1,2); x=[2 4 6]; plot(x)"
      ],
      answer: 3,
      explanation: "Cửa sổ chia 2 hàng 1 cột: ô trên (2,1,1) để trống, ô dưới (2,1,2) vẽ đường thẳng qua (1,2), (2,4), (3,6) ứng với x = [2 4 6]."
    },
    {
      id: "4_4_4", section: "Dạng 4_4",
      question: "Lệnh nào dùng để thay đổi giới hạn hiển thị của trục X mà không làm mất đi dữ liệu đã vẽ ?",
      options: ["crop([xmin xmax])", "axis tight", "xlim([xmin xmax])", "set(gca, 'XData', [xmin xmax])"],
      answer: 2,
      explanation: "xlim([xmin xmax]) chỉ thay đổi phạm vi hiển thị của trục X mà vẫn giữ nguyên dữ liệu đồ thị."
    },
    {
      id: "4_4_5", section: "Dạng 4_4",
      question: "Cú pháp để vẽ đồ thị sau là cú pháp nào ?",
      diagram: "plot_4_4_5",
      options: [
        "t=10:10:10e4; loglog(t,2t)",
        "t=10:10:10e4; loglogxy(t,t)",
        "t=10:10:10e4; loglogx(t,t)",
        "t=10:10:10e5; loglog(t,t); grid on"
      ],
      answer: 3,
      explanation: "Cả hai trục đều là thang logarit từ 10¹ đến 10⁶ (10e5 = 10⁶), có lưới → loglog(t, t); grid on."
    },
    {
      id: "4_4_6", section: "Dạng 4_4",
      question: "Khi sử dụng lệnh subplot(m, n, p), nếu muốn một biểu đồ chiếm toàn bộ hàng đầu tiên trong lưới 2×2, tham số p phải là gì ?",
      options: ["1", "0", "1:4", "[1 2]"],
      answer: 3,
      explanation: "Trong lưới 2×2, hàng đầu tiên gồm hai ô số 1 và số 2 → subplot(2, 2, [1 2])."
    },
    {
      id: "4_4_7", section: "Dạng 4_4",
      question: "Để vẽ đồ thị sau, chúng ta sử dụng cú pháp nào ?",
      diagram: "plot_4_4_7",
      options: [
        "subplot(1,2,1); subplot(1,2,1); x=[2 4 8]; plot(x)",
        "subplot(1,2,1); subplot(1,2,2); subplot(2,2,3); x=[2 4 8]; plot(x)",
        "subplot(1,2,1); subplot(1,2,2); x=[2 4 8]; plot(x)",
        "subplot(1,2,2); subplot(1,2,3); x=[2 4 8]; plot(x)"
      ],
      answer: 1,
      explanation: "Bên phải là ô cao nguyên cột subplot(1,2,2) trống; góc dưới trái là subplot(2,2,3) vẽ x = [2 4 8] (trục y từ 2 đến 8)."
    },
    {
      id: "4_4_8", section: "Dạng 4_4",
      question: "Khi sử dụng hàm pie(X), nếu sum(X) < 1, Matlab sẽ xử lý biểu đồ như thế nào ?",
      options: [
        "Tự động thêm một phần 'Other' để đủ 100%",
        "Báo lỗi 'Data must sum to at least 1'",
        "Tự động chuẩn hóa dữ liệu để tổng bằng 1",
        "Vẽ một hình tròn không đầy đủ (bánh khuyết)"
      ],
      answer: 3,
      explanation: "Khi tổng các phần tử của X nhỏ hơn 1, hàm pie(X) vẽ đúng phần tương ứng và để trống phần còn lại (tạo hình tròn khuyết)."
    },
    {
      id: "4_4_9", section: "Dạng 4_4",
      question: "Để vẽ đồ thị sau, chúng ta sử dụng cú pháp:",
      diagram: "plot_4_4_9",
      options: [
        "pie(1:3;1,{'I1','I2','I3'})",
        "pie(1,2,3,{'I1','I2','I3'})",
        "pie(1:3,{'%dongdien- I1','%dongdien- I3','%dongdien- I2'})",
        "pie(1-3,{'I1','I2','I3'})"
      ],
      answer: 2,
      explanation: "Dữ liệu là vector 1:3 (tỉ lệ 1:2:3) kèm cell array chứa 3 nhãn đúng như trên hình."
    },
    {
      id: "4_4_10", section: "Dạng 4_4",
      question: "Để thay đổi nhãn của trục hoành từ số sang chữ (ví dụ: 'Tháng 1', 'Tháng 2') cho đồ thị cột, bạn sử dụng:",
      options: ["xlabel()", "barlabels()", "xticklabels()", "set(gca, 'Name', ...)"],
      answer: 2,
      explanation: "Hàm xticklabels({'Tháng 1', 'Tháng 2', ...}) dùng để gán nhãn chữ cho các vạch chia trên trục X."
    },
    {
      id: "4_4_11", section: "Dạng 4_4",
      question: "Hàm nào được sử dụng để lấy thông tin chi tiết về các thuộc tính có thể thay đổi của một đối tượng bar ?",
      options: ["help bar", "show(h)", "properties(h)", "get(h) hoặc inspect(h)"],
      answer: 3,
      explanation: "get(h) liệt kê toàn bộ thuộc tính và giá trị hiện tại, còn inspect(h) mở cửa sổ Property Inspector cho đối tượng đồ họa h."
    },
    {
      id: "4_4_12", section: "Dạng 4_4",
      question: "Để vẽ đồ thị sau, chúng ta sử dụng cú pháp nào ?",
      diagram: "plot_4_4_12",
      options: [
        "subplot(1,2,1); subplot(1,2,1); x=[2 4 8]; plot(x)",
        "subplot(1,2,1); subplot(1,2,2); x=[2 4 8]; plot(x)",
        "subplot(1,2,1]; subplot(1,2,2); x=[2 4 8]; plot(x)",
        "subplot(1,2,2); subplot(1,2,2); x=[2 4 8]; plot(x)"
      ],
      answer: 1,
      explanation: "Cửa sổ chia 1 hàng 2 cột: ô trái (1,2,1) trống, ô phải (1,2,2) vẽ đường x = [2 4 8]."
    },
    {
      id: "4_4_13", section: "Dạng 4_4",
      question: "Làm thế nào để gắn một chú thích (Legend) vào biểu đồ bánh thể hiện đúng ý nghĩa các màu ?",
      options: [
        "Không thể tạo legend cho biểu đồ bánh",
        "Hàm pie tự động tạo legend",
        "Sử dụng lệnh legend({'A', 'B', ...}) sau khi vẽ",
        "Phải sử dụng hàm pielegend"
      ],
      answer: 2,
      explanation: "Sau khi gọi pie(X), dùng lệnh legend({'A', 'B', ...}) để hiển thị hộp chú thích ứng với màu từng lát bánh."
    },
    {
      id: "4_4_14", section: "Dạng 4_4",
      question: "Để vẽ đồ thị sau, chúng ta sử dụng cú pháp:",
      diagram: "plot_4_4_14",
      options: [
        "subplot(2,1,2); subplot(2,1,2); x=[2 4 8]; plot(x)",
        "subplot(1,2,2); subplot(1,2,2); x=[2 4 7]; plot(x)",
        "subplot(2,2,2); subplot(2,1,2); x=[2 4 6]; plot(x)",
        "subplot(1,2,1); subplot(1,2,2); x=[2 4 8]; plot(x)"
      ],
      answer: 2,
      explanation: "Góc trên bên phải là subplot(2,2,2) trống; hàng dưới chiếm cả chiều rộng là subplot(2,1,2) vẽ x = [2 4 6] (trục y từ 2 đến 6)."
    },
    {
      id: "4_4_15", section: "Dạng 4_4",
      question: "Trong biểu đồ cột xếp chồng (stacked bar), làm thế nào để xác định tổng chiều cao của một nhóm cột tại vị trí x ?",
      options: ["mean(y(x, :))", "sum(y(x, :))", "y(x, end)", "max(y(x, :))"],
      answer: 1,
      explanation: "Mỗi hàng y(x, :) chứa giá trị các thành phần xếp chồng tại vị trí x, nên tổng chiều cao là sum(y(x, :))."
    },
    {
      id: "4_4_16", section: "Dạng 4_4",
      question: "Để điều chỉnh khoảng cách giữa các nhóm cột trong đồ thị bar, bạn nên thay đổi tham số nào ?",
      options: [
        "Tham số 'width'",
        "Thiết lập 'BarSpacing' thành 'wide'",
        "Sử dụng lệnh 'spacing(value)'",
        "Điều chỉnh thuộc tính 'XInterval' của đối tượng Axes"
      ],
      answer: 0,
      explanation: "Tham số width (thuộc tính BarWidth, mặc định 0.8) trong bar(y, width) điều chỉnh độ rộng cột và từ đó thay đổi khoảng cách giữa các nhóm cột."
    },
    {
      id: "4_4_17", section: "Dạng 4_4",
      question: "Làm thế nào để tách rời (explode) tất cả các miếng của một biểu đồ bánh 3D có 5 phần tử ?",
      options: [
        "Sử dụng pie3(X, 'explode')",
        "Thiết lập thuộc tính 'Offset' của đối tượng Patch",
        "Sử dụng pie3(X, ones(1,5))",
        "Sử dụng lệnh pullout(all) sau khi vẽ"
      ],
      answer: 2,
      explanation: "ones(1,5) tạo vector [1 1 1 1 1] nên pie3(X, ones(1,5)) sẽ tách rời cả 5 miếng của biểu đồ bánh 3D."
    }
  ]
});

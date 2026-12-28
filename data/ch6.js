window.QUIZ_CHAPTERS = window.QUIZ_CHAPTERS || [];
window.QUIZ_CHAPTERS.push({
  id: 6,
  title: "Chương 6: Mô phỏng hệ thống với Simulink",
  shortTitle: "Chương 6",
  topic: "Simulink",
  questions: [
    // DẠNG 6_1 (PDF ghi DẠNG 5_1)
    {
      id: "6_1_1", section: "Dạng 6_1",
      question: "Simulink là gì ?",
      options: [
        "Một ngôn ngữ lập trình",
        "Một công cụ mô phỏng và mô hình hóa hệ thống động học",
        "Một phần mềm vẽ đồ thị",
        "Một công cụ thiết kế mạch điện"
      ],
      answer: 1,
      explanation: "Simulink là môi trường lập trình đồ họa dùng để mô hình hóa, mô phỏng và phân tích các hệ thống động học."
    },
    {
      id: "6_1_2", section: "Dạng 6_1",
      question: "Simulink được tích hợp với phần mềm nào ?",
      options: ["MATLAB", "Python", "C++", "Java"],
      answer: 0,
      explanation: "Simulink là công cụ do MathWorks phát triển và tích hợp trực tiếp với MATLAB."
    },
    {
      id: "6_1_3", section: "Dạng 6_1",
      question: "Khối (Block) trong Simulink dùng để làm gì ?",
      options: [
        "Để vẽ đồ thị",
        "Để biểu diễn các thành phần của hệ thống",
        "Để viết code",
        "Để thiết kế giao diện người dùng"
      ],
      answer: 1,
      explanation: "Mỗi khối (Block) trong Simulink đại diện cho một phần tử/thành phần toán học hoặc vật lý của hệ thống."
    },
    {
      id: "6_1_4", section: "Dạng 6_1",
      question: "Khối \"Scope\" trong Simulink dùng để làm gì ?",
      options: ["Hiển thị tín hiệu theo thời gian", "Tạo tín hiệu đầu vào", "Tính toán các phép toán", "Lưu dữ liệu"],
      answer: 0,
      explanation: "Khối Scope hoạt động như máy hiện sóng, hiển thị dạng sóng tín hiệu theo thời gian mô phỏng."
    },
    {
      id: "6_1_5", section: "Dạng 6_1",
      question: "Khối \"Constant\" trong Simulink dùng để làm gì ?",
      options: ["Tạo một tín hiệu không đổi", "Tạo một tín hiệu hình sin", "Tạo một tín hiệu ngẫu nhiên", "Tạo một tín hiệu xung"],
      answer: 0,
      explanation: "Khối Constant xuất ra một giá trị hằng số không đổi theo thời gian."
    },
    {
      id: "6_1_6", section: "Dạng 6_1",
      question: "Khối \"Sum\" trong Simulink dùng để làm gì ?",
      options: ["Cộng các tín hiệu", "Nhân các tín hiệu", "Tích phân tín hiệu", "Đạo hàm tín hiệu"],
      answer: 0,
      explanation: "Khối Sum thực hiện phép cộng (hoặc trừ) đại số các tín hiệu đầu vào."
    },
    {
      id: "6_1_7", section: "Dạng 6_1",
      question: "Khối \"Gain\" trong Simulink dùng để làm gì ?",
      options: ["Nhân tín hiệu với một hằng số", "Cộng tín hiệu với một hằng số", "Tích phân tín hiệu", "Đạo hàm tín hiệu"],
      answer: 0,
      explanation: "Khối Gain khuếch đại tín hiệu bằng cách nhân đầu vào với một hệ số hằng."
    },
    {
      id: "6_1_8", section: "Dạng 6_1",
      question: "Khối \"Integrator\" trong Simulink dùng để làm gì?",
      options: ["Tích phân tín hiệu", "Đạo hàm tín hiệu", "Cộng các tín hiệu", "Nhân các tín hiệu"],
      answer: 0,
      explanation: "Khối Integrator (1/s) thực hiện phép tích phân tín hiệu đầu vào theo thời gian."
    },
    {
      id: "6_1_9", section: "Dạng 6_1",
      question: "Khối \"Derivative\" trong Simulink dùng để làm gì ?",
      options: ["Đạo hàm tín hiệu", "Tích phân tín hiệu", "Cộng các tín hiệu", "Nhân các tín hiệu"],
      answer: 0,
      explanation: "Khối Derivative (du/dt) tính đạo hàm gần đúng của tín hiệu đầu vào theo thời gian."
    },
    {
      id: "6_1_10", section: "Dạng 6_1",
      question: "Khối \"Transfer Fcn\" trong Simulink dùng để làm gì ?",
      options: ["Biểu diễn hàm truyền của hệ thống", "Tạo tín hiệu đầu vào", "Hiển thị tín hiệu", "Lưu dữ liệu"],
      answer: 0,
      explanation: "Transfer Fcn mô phỏng khâu tuyến tính thông qua hàm truyền đạt trong miền Laplace."
    },
    {
      id: "6_1_11", section: "Dạng 6_1",
      question: "Cho các khối như hình vẽ sau. Hãy cho biết khối Step lấy ở thư viện nào của Simulink ?",
      diagram: "sim_blocks_1",
      options: ["Sources", "Sinks", "Continuous", "Math Operations"],
      answer: 0,
      explanation: "Khối Step là nguồn tạo tín hiệu bậc thang nên nằm trong thư viện Sources."
    },
    {
      id: "6_1_12", section: "Dạng 6_1",
      question: "Cho các khối như hình vẽ sau. Hãy cho biết khối Gain lấy ở thư viện nào của Simulink ?",
      diagram: "sim_blocks_1",
      options: ["Sources", "Sinks", "Continuous", "Math Operations"],
      answer: 3,
      explanation: "Khối Gain thực hiện phép nhân hệ số nên nằm trong thư viện Math Operations."
    },
    {
      id: "6_1_13", section: "Dạng 6_1",
      question: "Cho các khối như hình vẽ sau. Hãy cho biết khối Scope lấy ở thư viện nào của Simulink ?",
      diagram: "sim_blocks_1",
      options: ["Sources", "Sinks", "Continuous", "Math Operations"],
      answer: 1,
      explanation: "Khối Scope là thiết bị hiển thị đầu ra nên nằm trong thư viện Sinks."
    },
    {
      id: "6_1_14", section: "Dạng 6_1",
      question: "Cho các khối như hình vẽ sau. Hãy cho biết khối \"Transfer Fcn\" lấy ở thư viện nào của Simulink ?",
      diagram: "sim_blocks_1",
      options: ["Sources", "Sinks", "Continuous", "Math Operations"],
      answer: 2,
      explanation: "Transfer Fcn là khối hệ thống liên tục nên nằm trong thư viện Continuous."
    },
    {
      id: "6_1_15", section: "Dạng 6_1",
      question: "Cho các khối như hình vẽ sau. Hãy cho biết khối Integrator lấy ở thư viện nào của Simulink ?",
      diagram: "sim_blocks_2",
      options: ["Sources", "Sinks", "Continuous", "Math Operations"],
      answer: 2,
      explanation: "Integrator (1/s) là khâu tích phân liên tục nằm trong thư viện Continuous."
    },
    // DẠNG 6_2
    {
      id: "6_2_1", section: "Dạng 6_2",
      question: "Cho các khối như hình vẽ sau. Hãy cho biết khối Derivative lấy ở thư viện nào của Simulink ?",
      diagram: "sim_blocks_2",
      options: ["Sources", "Sinks", "Continuous", "Discontinuities"],
      answer: 2,
      explanation: "Khối Derivative (du/dt) nằm trong thư viện Continuous."
    },
    {
      id: "6_2_2", section: "Dạng 6_2",
      question: "Cho các khối như hình vẽ sau. Hãy cho biết khối Add lấy ở thư viện nào của Simulink ?",
      diagram: "sim_blocks_2",
      options: ["Sources", "Sinks", "Continuous", "Math Operations"],
      answer: 3,
      explanation: "Khối Add (cộng tín hiệu) nằm trong thư viện Math Operations."
    },
    {
      id: "6_2_3", section: "Dạng 6_2",
      question: "Cho các khối như hình vẽ sau. Hãy cho biết khối \"Math Function\" lấy ở thư viện nào của Simulink ?",
      diagram: "sim_blocks_2",
      options: ["Sources", "Sinks", "Continuous", "Math Operations"],
      answer: 3,
      explanation: "Khối Math Function nằm trong thư viện Math Operations."
    },
    {
      id: "6_2_4", section: "Dạng 6_2",
      question: "Cho các khối như hình vẽ sau. Hãy cho biết khối \"Sine Wave\" lấy ở thư viện nào của Simulink ?",
      diagram: "sim_blocks_3",
      options: ["Sources", "Sinks", "Continuous", "Math Operations"],
      answer: 0,
      explanation: "Sine Wave là nguồn phát tín hiệu hình sin nằm trong thư viện Sources."
    },
    {
      id: "6_2_5", section: "Dạng 6_2",
      question: "Cho các khối như hình vẽ sau. Hãy cho biết khối Sqrt lấy ở thư viện nào của Simulink ?",
      diagram: "sim_blocks_3",
      options: ["Sources", "Sinks", "Continuous", "Math Operations"],
      answer: 3,
      explanation: "Khối Sqrt (căn bậc hai) nằm trong thư viện Math Operations."
    },
    {
      id: "6_2_6", section: "Dạng 6_2",
      question: "Cho các khối như hình vẽ sau. Hãy cho biết khối Switch lấy ở thư viện nào của Simulink ?",
      diagram: "sim_blocks_3",
      options: ["Sources", "Sinks", "Continuous", "Signal Routing"],
      answer: 3,
      explanation: "Khối Switch (chuyển mạch tín hiệu) nằm trong thư viện Signal Routing."
    },
    {
      id: "6_2_7", section: "Dạng 6_2",
      question: "Cho các khối như hình vẽ sau. Hãy cho biết khối \"PID Controller\" lấy ở thư viện nào của Simulink ?",
      diagram: "sim_blocks_3",
      options: ["Sources", "Sinks", "Continuous", "Signal Routing"],
      answer: 2,
      explanation: "Khối PID Controller nằm trong thư viện Continuous của Simulink."
    },
    {
      id: "6_2_8", section: "Dạng 6_2",
      question: "Cho các khối như hình vẽ sau. Hãy cho biết khối Step có tác dụng gì ?",
      diagram: "sim_blocks_1",
      options: ["Khai báo dạng tín hiệu đầu vào", "Thực hiện phép toán học", "Hiển thị dạng tín hiệu đầu ra", "Khai báo hàm truyền"],
      answer: 0,
      explanation: "Step là khối nguồn tạo tín hiệu đầu vào dạng hàm nấc (bậc thang)."
    },
    {
      id: "6_2_9", section: "Dạng 6_2",
      question: "Cho các khối như hình vẽ sau. Hãy cho biết khối Gain có tác dụng gì ?",
      diagram: "sim_blocks_1",
      options: ["Khai báo dạng tín hiệu đầu vào", "Thực hiện phép toán học", "Hiển thị dạng tín hiệu đầu ra", "Khai báo hàm truyền"],
      answer: 1,
      explanation: "Khối Gain thực hiện phép toán nhân tín hiệu với một hệ số."
    },
    {
      id: "6_2_10", section: "Dạng 6_2",
      question: "Cho các khối như hình vẽ sau. Hãy cho biết khối Scope có tác dụng gì ?",
      diagram: "sim_blocks_1",
      options: ["Khai báo dạng tín hiệu đầu vào", "Thực hiện phép toán học", "Hiển thị dạng tín hiệu đầu ra", "Khai báo hàm truyền"],
      answer: 2,
      explanation: "Khối Scope hiển thị đồ thị dạng sóng tín hiệu đầu ra theo thời gian."
    },
    // DẠNG 6_3
    {
      id: "6_3_1", section: "Dạng 6_3",
      question: "Cho sơ đồ mô phỏng Simulink như hình vẽ. Khối To Workspace (simout) dùng để:",
      diagram: "sim_subsystem",
      options: [
        "Hiển thị tín hiệu trực tiếp theo thời gian thực",
        "Lưu tín hiệu ra file *.slx",
        "Thay thế Scope khi mô phỏng dài",
        "Ghi dữ liệu tín hiệu mô phỏng để xử lý trong MATLAB"
      ],
      answer: 3,
      explanation: "Khối To Workspace xuất dữ liệu mô phỏng sang Workspace của MATLAB (mặc định tên biến simout) để phân tích, vẽ đồ thị hoặc xử lý thêm."
    },
    {
      id: "6_3_2", section: "Dạng 6_3",
      question: "Cho sơ đồ mô phỏng Simulink như hình vẽ. Trong sơ đồ, Subsystem có 2 ngõ vào (In1, In2) và 1 ngõ ra (Out1). Nhận định nào sau đây là hợp lý nhất?",
      diagram: "sim_subsystem",
      options: [
        "Subsystem thực hiện một phép toán hoặc xử lý tín hiệu từ hai Sine Wave",
        "Subsystem chỉ dùng để nhóm các khối, không ảnh hưởng tín hiệu",
        "Subsystem làm trễ tín hiệu đầu vào",
        "Subsystem chỉ dùng trong hệ rời rạc"
      ],
      answer: 0,
      explanation: "Hai nguồn Sine Wave được nối vào In1, In2 của Subsystem và cho ra 1 tín hiệu Out1 → Subsystem thực hiện phép toán/xử lý kết hợp hai tín hiệu này."
    },
    {
      id: "6_3_3", section: "Dạng 6_3",
      question: "Cho sơ đồ mô phỏng Simulink như hình vẽ. Hai khối Sine Wave có tín hiệu: x₁(t) = 3sin(2πt), x₂(t) = 3sin(2πt + 60°). Subsystem thực hiện phép cộng: y(t) = x₁(t) + x₂(t). Biên độ cực đại của tín hiệu y(t) là:",
      diagram: "sim_subsystem",
      options: ["3", "3√3", "6", "6√2"],
      answer: 1,
      explanation: "Biên độ tổng hợp A = √(A₁² + A₂² + 2A₁A₂cos(60°)) = √(9 + 9 + 2·3·3·0.5) = √27 = 3√3."
    },
    {
      id: "6_3_4", section: "Dạng 6_3",
      question: "Cho sơ đồ mô phỏng Simulink như hình vẽ. Hai khối Sine Wave có: x₁(t) = 2sin(πt), x₂(t) = 2sin(πt). Subsystem cộng hai tín hiệu. Giá trị đầu ra tại thời điểm t = 0.5 (s) là:",
      diagram: "sim_subsystem",
      options: ["2", "4", "0", "-2"],
      answer: 1,
      explanation: "Tại t = 0.5: sin(0.5π) = 1 → y(0.5) = 2·1 + 2·1 = 4."
    },
    {
      id: "6_3_5", section: "Dạng 6_3",
      question: "Cho sơ đồ mô phỏng Simulink như hình vẽ. Giả sử hai khối Sine Wave có: cùng biên độ, cùng tần số, khác pha đầu. Nếu Subsystem thực hiện phép cộng hai tín hiệu, hiện tượng nào sau đây có thể xảy ra?",
      diagram: "sim_subsystem",
      options: [
        "Biên độ đầu ra phụ thuộc vào độ lệch pha",
        "Biên độ đầu ra luôn bằng tổng biên độ hai tín hiệu",
        "Tần số đầu ra luôn gấp đôi",
        "Tín hiệu đầu ra không còn dạng Sine"
      ],
      answer: 0,
      explanation: "Tổng 2 dao động điều hòa cùng tần số là một dao động điều hòa cùng tần số có biên độ A = 2A₀|cos(Δφ/2)| phụ thuộc vào độ lệch pha Δφ."
    },
    {
      id: "6_3_6", section: "Dạng 6_3",
      question: "Một mô hình Simulink gồm: Một khối Integrator, đầu vào của Integrator là tín hiệu u(t) = 3, điều kiện đầu của Integrator bằng 2. Hàm y(t) ở đầu ra Integrator là:",
      options: ["y(t) = 3t", "y(t) = 2 + 3t", "y(t) = 2e^(3t)", "y(t) = 3e^(2t)"],
      answer: 1,
      explanation: "Đầu ra tích phân y(t) = y(0) + ∫₀ᵗ u(τ) dτ = 2 + ∫₀ᵗ 3 dτ = 2 + 3t."
    },
    {
      id: "6_3_7", section: "Dạng 6_3",
      question: "Một hệ được mô phỏng bằng khối Transfer Fcn với G(s) = 1/(s+2). Đầu vào là tín hiệu Step đơn vị tại t = 0. Nhận xét nào sau đây là đúng nhất về đáp ứng đầu ra?",
      options: [
        "Tăng tuyến tính theo thời gian",
        "Dao động điều hòa",
        "Tăng theo hàm mũ và tiệm cận về 1",
        "Giảm theo hàm mũ về 0"
      ],
      answer: 2,
      explanation: "Đáp ứng nấc của khâu quán tính bậc 1 G(s) = 1/(s+2) là y(t) = 0.5(1 - e^(-2t)), tăng theo quy luật hàm mũ về giá trị xác lập hữu hạn (đề bài có nhầm nhẹ giá trị xác lập 0.5 thành 1, nên C là đáp án đúng nhất)."
    },
    {
      id: "6_3_8", section: "Dạng 6_3",
      question: "Trong Simulink, khi mô phỏng một hệ động học liên tục, nếu bước tích phân (step size) chọn quá lớn, hiện tượng nào sau đây dễ xảy ra nhất?",
      options: [
        "Mô phỏng chạy chậm hơn",
        "Kết quả mô phỏng mất ổn định hoặc sai lệch lớn",
        "Không ảnh hưởng đến kết quả",
        "Chỉ ảnh hưởng đến đồ thị Scope"
      ],
      answer: 1,
      explanation: "Bước tích phân quá lớn làm tăng sai số cắt cụt và có thể làm bộ giải số bị mất ổn định hoặc dao động sai lệch lớn."
    },
    {
      id: "6_3_9", section: "Dạng 6_3",
      question: "Trong mô hình vòng kín Simulink sử dụng PID Controller, khi tăng hệ số tích phân Ki quá lớn, hiện tượng nào sau đây thường xảy ra?",
      options: [
        "Thời gian đáp ứng nhanh hơn và không quá điều chỉnh",
        "Sai lệch tĩnh tăng lên",
        "Hệ dễ bị dao động và quá điều chỉnh",
        "Hệ trở nên ổn định hơn"
      ],
      answer: 2,
      explanation: "Tăng Ki quá lớn làm giảm độ dự trữ pha, khiến hệ thống tăng độ vọt lố (quá điều chỉnh), dao động mạnh và có nguy cơ mất ổn định."
    },
    {
      id: "6_3_10", section: "Dạng 6_3",
      question: "Trong mô hình Simulink, việc thêm khối Transport Delay vào đường tín hiệu phản hồi sẽ:",
      options: [
        "Làm hệ ổn định hơn",
        "Không ảnh hưởng đến động học hệ",
        "Có thể làm giảm biên độ tín hiệu",
        "Có thể gây dao động hoặc mất ổn định hệ"
      ],
      answer: 3,
      explanation: "Khâu trễ Transport Delay (e^(-τs)) làm trễ pha mà không giảm biên độ, do đó làm giảm độ dự trữ pha và dễ gây dao động hoặc mất ổn định hệ kín."
    },
    // DẠNG 6_4
    {
      id: "6_4_1", section: "Dạng 6_4",
      question: "Cho sơ đồ khối mô phỏng hệ thống điều khiển trong Simulink như hình vẽ sau. Xét cấu trúc hồi tiếp âm trong sơ đồ. Yếu tố nào sau đây ảnh hưởng trực tiếp nhất đến ổn định hệ?",
      diagram: "sim_ctrl_1",
      options: ["Khối Step", "Tham số PID", "Khối Scope", "Hệ số khuếch đại hiển thị"],
      answer: 1,
      explanation: "Tham số bộ điều khiển PID nằm trực tiếp trong vòng kín hồi tiếp âm nên quyết định vị trí cực hệ kín và tính ổn định của hệ thống."
    },
    {
      id: "6_4_2", section: "Dạng 6_4",
      question: "Cho sơ đồ khối mô phỏng hệ thống điều khiển trong Simulink như hình vẽ sau. Khối G₁(s) = (4s² + 4s + 1) / (0.01s² + 0.4s + 1) trong sơ đồ có vai trò hợp lý nhất là:",
      diagram: "sim_ctrl_1",
      options: ["Đối tượng chính cần điều khiển", "Khâu lọc nhiễu đo", "Khâu bù động học", "Khâu tích phân sai lệch"],
      answer: 2,
      explanation: "Khối này nằm trên nhánh truyền thẳng ('Khau bu') có tử số triệt tiêu mẫu số đối tượng (4s² + 4s + 1), đóng vai trò là khâu bù động học (feedforward compensator)."
    },
    {
      id: "6_4_3", section: "Dạng 6_4",
      question: "Cho sơ đồ khối mô phỏng hệ thống điều khiển trong Simulink như hình vẽ sau. Trong sơ đồ khối nào làm cho hệ không còn tuyến tính ?",
      diagram: "sim_ctrl_2",
      options: ["Discrete PID Controller", "Zero-Pole", "Step", "Saturation"],
      answer: 3,
      explanation: "Khối Saturation (bão hòa giới hạn tín hiệu trên/dưới) là phần tử phi tuyến."
    },
    {
      id: "6_4_4", section: "Dạng 6_4",
      question: "Cho sơ đồ khối mô phỏng hệ thống điều khiển trong Simulink như hình vẽ sau. Trong cấu trúc có Saturation, nếu tăng mạnh hệ số D, hiện tượng nào có khả năng xảy ra nhất ?",
      diagram: "sim_ctrl_2",
      options: [
        "Giảm vọt lố nhưng tăng nhạy cảm với nhiễu cao tần",
        "Mất ổn định do tích phân",
        "Tăng sai lệch tĩnh",
        "Hệ chậm hơn đáng kể"
      ],
      answer: 0,
      explanation: "Khâu vi phân D giúp hãm vọt lố, nhưng khi tăng mạnh D sẽ khuếch đại nhiễu tần số cao (dễ đẩy tín hiệu điều khiển vào vùng bão hòa Saturation)."
    },
    {
      id: "6_4_5", section: "Dạng 6_4",
      question: "Cho hình vẽ sau. Hãy cho biết sơ đồ Simulink trên thực hiện phương trình vi phân nào dưới đây ?",
      diagram: "sim_ode_10_50",
      options: [
        "10·dv(t)/dt = u(t) + 50v(t)",
        "10·dv(t)/dt = u(t) - 50v(t)",
        "10·dv(t)/dt = -u(t) - 50v(t)",
        "10·dv(t)/dt = -u(t) + 50v(t)"
      ],
      answer: 1,
      explanation: "Sau khối Add (+u, -50v) đi qua Gain 1/10 được vdot = dv/dt = (1/10)(u - 50v) ⇔ 10·dv(t)/dt = u(t) - 50v(t)."
    },
    {
      id: "6_4_6", section: "Dạng 6_4",
      question: "Cho hình vẽ sau. Hãy cho biết sơ đồ Simulink trên thực hiện phương trình vi phân nào dưới đây ?",
      diagram: "sim_ode_2_20",
      options: [
        "2·dv(t)/dt = u(t) - 20v(t)",
        "2·dv(t)/dt = u(t) + 20v(t)",
        "2·dv(t)/dt = -u(t) - 20v(t)",
        "2·dv(t)/dt = -u(t) + 20v(t)"
      ],
      answer: 0,
      explanation: "Gain = 1/2, Gain1 = 20 hồi tiếp âm vào Add (+ -) → dv/dt = (1/2)(u - 20v) ⇔ 2·dv(t)/dt = u(t) - 20v(t)."
    },
    {
      id: "6_4_7", section: "Dạng 6_4",
      question: "Cho hình vẽ sau. Hãy cho biết sơ đồ Simulink trên thực hiện phương trình vi phân nào dưới đây ?",
      diagram: "sim_ode_20_60",
      options: [
        "20·dv(t)/dt = -u(t) - 60v(t)",
        "20·dv(t)/dt = u(t) - 60v(t)",
        "20·dv(t)/dt = -u(t) + 60v(t)",
        "20·dv(t)/dt = u(t) + 60v(t)"
      ],
      answer: 1,
      explanation: "Gain = 1/20, Gain1 = 60 hồi tiếp âm vào Add (+ -) → 20·dv(t)/dt = u(t) - 60v(t)."
    },
    {
      id: "6_4_8", section: "Dạng 6_4",
      question: "Cho hình vẽ sau. Hãy cho biết sơ đồ Simulink trên thực hiện phương trình vi phân nào dưới đây ?",
      diagram: "sim_ode_15_45",
      options: [
        "15·dv(t)/dt = u(t) - 45v(t)",
        "15·dv(t)/dt = u(t) + 45v(t)",
        "15·dv(t)/dt = -u(t) - 45v(t)",
        "15·dv(t)/dt = -u(t) + 45v(t)"
      ],
      answer: 0,
      explanation: "Gain = 1/15, Gain1 = 45 hồi tiếp âm vào Add (+ -) → 15·dv(t)/dt = u(t) - 45v(t)."
    },
    {
      id: "6_4_9", section: "Dạng 6_4",
      question: "Cho hình vẽ sau. Hãy cho biết sơ đồ Simulink trên thực hiện phương trình vi phân nào dưới đây ?",
      diagram: "sim_ode_8_32",
      options: [
        "8·dv(t)/dt = u(t) - 32v(t)",
        "8·dv(t)/dt = u(t) + 32v(t)",
        "8·dv(t)/dt = -u(t) - 32v(t)",
        "8·dv(t)/dt = -u(t) + 32v(t)"
      ],
      answer: 0,
      explanation: "Gain = 1/8, Gain1 = 32 hồi tiếp âm vào Add (+ -) → 8·dv(t)/dt = u(t) - 32v(t)."
    },
    {
      id: "6_4_10", section: "Dạng 6_4",
      question: "Cho hình vẽ sau. Hãy cho biết sơ đồ Simulink trên thực hiện phương trình vi phân nào dưới đây ?",
      diagram: "sim_ode_12_48",
      options: [
        "12·dv(t)/dt = -u(t) + 48v(t)",
        "12·dv(t)/dt = -u(t) - 48v(t)",
        "12·dv(t)/dt = u(t) - 48v(t)",
        "12·dv(t)/dt = u(t) + 48v(t)"
      ],
      answer: 2,
      explanation: "Gain = 1/12, Gain1 = 48 hồi tiếp âm vào Add (+ -) → 12·dv(t)/dt = u(t) - 48v(t)."
    }
  ]
});

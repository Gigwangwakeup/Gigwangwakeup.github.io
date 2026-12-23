// 이 파일만 고치면 사이트 내용이 바뀝니다.
// 주소를 비워 두면("") 그 링크는 화면에 나오지 않습니다.

const STM32 = "https://github.com/Gigwangwakeup/STM32-Clang/tree/main/";
const HDL = "https://github.com/Gigwangwakeup/HDL/tree/main/";
const AXI = "https://github.com/Gigwangwakeup/Verilog-HDL/tree/main/basys3/AXI/";
const VGA = "https://github.com/Gigwangwakeup/Verilog-HDL/tree/main/basys3/VGA/";

const profile = {
  name: "이기광",
  email: "lmop624@naver.com",
  github: "https://github.com/Gigwangwakeup",
  linkedin: "https://www.linkedin.com/in/%EA%B8%B0%EA%B4%91-%EC%9D%B4-538212345/",
  youtube: "https://www.youtube.com/@gigwangwakeup",
  updated: "2026-12-23",
};

// 첫 화면의 특징 목록
const features = [
  "전력설비 부분방전 진단 장비의 FPGA 로직 설계와 검증 2년 7개월",
  "RV32I 멀티사이클 CPU와 APB 버스 (4인 팀), 100MHz에서 팀 최종본 WNS +0.171ns, 본인 수정본 +1.676ns",
  "SystemVerilog와 UVM 1.2 테스트벤치, Synopsys VCS와 Verdi",
  "MicroBlaze AXI4-Lite 주변장치, STM32 펌웨어와 FreeRTOS",
];

const interests = "차량용 반도체, NPU";

// 경력
const career = {
  company: "유호전기공업(주) 연구소",
  role: "FPGA 로직 설계와 검증",
  period: "2023.11 ~ 2026.06",
  rows: [
    ["PD 검출 비교 간격 단축", "실시간 비교 구조에 남아 있던 1MHz 고정 다운샘플링을 가변 구조로 바꿔, 비교 간격을 1us에서 200ns로 줄임"],
    ["32채널 확장", "FPGA 2개 마스터 슬레이브 구성. 보드 사이 핀 12개 제약에서 12비트 원시값 대신 MCU 교정 후의 8비트 값을 넘겨 클럭, 동기, 윈도우 펄스, 게이팅까지 12핀 안에 배치"],
    ["FPGA 원격 업데이트", "JTAG 대신 QSPI 멀티부트(STARTUPE2, ICAPE2, 골든 이미지 복귀)를 제안하고 FPGA 쪽을 구현. 랙 한 대 기준 업데이트 시간 약 20분에서 약 6분"],
    ["IEC 61850-9-2 이더넷 송신", "레퍼런스의 MAC 송신 모듈을 가져와 수정하고 Wireshark로 패킷 검증"],
    ["ADS5295 LVDS ADC 수신", "외주 설계(ISERDESE2, IDELAYE2)를 분석하고 Vivado 시뮬레이션과 보드 동작으로 검증"],
  ],
};

// 이력 타임라인. 왼쪽부터 순서대로 그립니다. now: true인 칸이 지금 하는 일입니다.
const history = [
  { when: "2023.11 ~ 2026.06", tag: "경력", title: "유호전기공업 연구소", detail: "FPGA 로직 설계와 검증 2년 7개월. PD 검출, 32채널 확장, 원격 업데이트" },
  { when: "2026.07 ~ 2027.02", tag: "교육", title: "AI 시스템반도체 설계 교육과정", detail: "RTL 설계부터 검증, 임베디드, SoC까지" },
  { when: "2026.07 ~ 08", tag: "HDL", title: "Verilog RTL", detail: "UART, FIFO, 센서 스마트워치를 Basys3에서" },
  { when: "2026.09 ~ 10", tag: "HDL", title: "SystemVerilog, UVM, RISC-V", detail: "FIFO UVM 검증, RV32I 멀티사이클 CPU (4인 팀)" },
  { when: "2026.10 ~ 11", tag: "임베디드", title: "STM32, FreeRTOS", detail: "스마트워치, 엘리베이터, RC카 (팀 2개)" },
  { when: "2026.11", tag: "SoC", title: "MicroBlaze, AXI", detail: "AXI4-Lite GPIO, UART, SPI IP를 C로 제어" },
  { when: "2026.12", tag: "SoC", title: "VGA 영상 처리", detail: "SMPTE 컬러바, OV7670 카메라 크로마키 시스템 (6인 팀)" },
  { when: "2026.12 ~", tag: "프로젝트", title: "팀 최종 프로젝트", detail: "진행 중", now: true },
];

// 설계와 검증 프로젝트. 그림은 assets 폴더에 둡니다.
const designWorks = [
  {
    title: "RV32I 멀티사이클 CPU와 APB 버스",
    team: "4인 팀 프로젝트. 맡은 일: CPU 구조와 명령어, APB 연결 참여, 제출 후 AI 검증과 결함 수정",
    summary: "RISC-V CPU와 AMBA APB 버스를 설계해 RAM, GPI, GPO, GPIO를 연결하고 Basys3 보드에서 동작을 확인했습니다.",
    points: [
      "멀티사이클 제어 FSM에서 store와 load를 뺀 명령어를 3단계로 줄여 R형 실행 50ns에서 30ns",
      "C로 작성한 0~10 누적합 프로그램을 CPU에서 실행해 sum = 55 확인",
      "AI 에이전트로 엣지 케이스를 검증해 결함 8건을 찾아 수정",
    ],
    stats: [["100MHz 타이밍 여유 (본인 수정본)", "WNS +1.676ns"], ["시스템 시뮬레이션 (수정 전 8 / 18)", "18 / 18 통과"], ["AI 검증 점수", "50에서 81"]],
    tags: "SystemVerilog, RISC-V, AMBA APB, Vivado",
    image: { src: "assets/cpu-sum-waveform.png", width: 1920, height: 900, alt: "누적합 프로그램의 스택 프레임, 어셈블리, 시뮬레이션 파형. 최종 sum = 55가 표시되어 있다." },
    caption: "누적합 프로그램 실행 결과. Dmem의 sum이 55가 된다",
    github: HDL + "SystemVerilogHDL/RV32I_MultiCycle_APB",
    youtube: "",
  },
  {
    title: "VGA 크로마키와 필터 시스템",
    team: "6인 팀 프로젝트. 맡은 일: SCCB, TOP 작업, 배경 저장 방식 제안",
    summary: "Basys3에서 OV7670 카메라 영상을 실시간으로 처리해 VGA로 출력합니다. 초록 배경을 흰색, 하늘, 해변으로 바꾸고 필터 7종을 적용하며, 휴대폰 블루투스로 제어합니다.",
    points: [
      "OV7670 레지스터를 읽고 쓰는 SCCB 통신 모듈 작성",
      "TOP에서 모듈을 연결하며 틀린 부분을 고치고 크로마키를 보완",
      "남은 BRAM이 1.5개라 최소 13개가 필요한 배경 2장을 LUT에 두도록 제안 (전체 LUT 53%)",
      "AI(Claude)를 활용해 디더링과 YUV422를 적용하고 초록 등고선을 완화",
    ],
    stats: [],
    tags: "SystemVerilog, MicroBlaze, OV7670, SCCB, VGA, Vivado, Vitis",
    image: { src: "https://img.youtube.com/vi/2BxC12OzazU/maxresdefault.jpg", width: 1280, height: 720, alt: "크로마키 데모 화면. 왼쪽은 배경이 해변으로 바뀐 카메라 영상, 오른쪽은 명령을 보내는 휴대폰 화면" },
    caption: "휴대폰 명령으로 배경을 해변으로 바꾼 데모 영상",
    github: "https://github.com/Gigwangwakeup/Project2-VGA-Chroma-Key-Filter-System",
    youtube: "https://youtu.be/2BxC12OzazU",
  },
  {
    title: "FIFO UVM 검증",
    team: "교육과정 개인 과제",
    summary: "Synopsys VCS와 Verdi 환경에서 UVM 1.2 테스트벤치를 만들어 FIFO를 검증했습니다. 레퍼런스 모델과 비교하는 scoreboard가 설계 버그를 잡았습니다.",
    points: [
      "리셋 직후 empty가 0으로 나오는 DUT 버그를 찾아 empty <= 1로 수정",
      "모델이 full을 먼저 판단하던 문제가 모델 쪽 원인임을 구분해 수정",
      "full, empty, data를 항목별로 나눠 어디서 틀렸는지 바로 보이게 구성",
    ],
    stats: [],
    tags: "SystemVerilog, UVM 1.2, Synopsys VCS, Verdi",
    image: { src: "assets/fifo-uvm-log.png", width: 830, height: 195, alt: "UVM 로그. empty mismatch: expected = 1, dut = 0 오류가 반복해서 찍혀 있다." },
    caption: "수정 전 시뮬레이션 로그. scoreboard가 잡아낸 empty 불일치",
    github: HDL + "SystemVerilogHDL/UVM_Verification",
    youtube: "",
  },
  {
    title: "MicroBlaze AXI 주변장치",
    team: "교육과정 개인 과제",
    summary: "Basys3에 MicroBlaze를 올리고 AXI4-Lite GPIO, UART, SPI 마스터 IP를 붙였습니다. C에서는 드라이버 함수 없이 레지스터 주소로 바로 접근합니다.",
    points: [
      "GPIO IP를 5개로 늘려 LED 16개와 버튼 4개에 연결, LED 파도타기 방향을 버튼으로 전환",
      "UART IP의 SR, TDR, RDR, CR 레지스터를 C 구조체로 감싼 송수신 드라이버 작성",
      "SPI 마스터 IP로 보낸 값을 RTL SPI 슬레이브가 받아 FND에 10진수로 표시",
      "5회 연속 전송 테스트벤치로 2회차부터 MISO가 1비트 밀리는 버그를 찾아, CSN 하강 에지에서 bit7을 내보내도록 수정",
    ],
    stats: [],
    tags: "MicroBlaze, AXI4-Lite, Vivado IP Integrator, Vitis",
    image: { src: "https://img.youtube.com/vi/6P4IyXeRwGo/hqdefault.jpg", width: 480, height: 360, alt: "Basys3 보드의 LED 파도타기 동작 영상 첫 화면" },
    caption: "GPIO IP로 만든 LED 파도타기 동작 영상",
    github: AXI,
    youtube: "https://youtu.be/6P4IyXeRwGo",
  },
  {
    title: "UART로 제어하는 시계와 스톱워치",
    team: "교육과정 개인 과제",
    summary: "FPGA 시계와 스톱워치를 버튼뿐 아니라 PC에서 보낸 문자로도 제어합니다. 테스트벤치에서 생긴 race condition의 원인을 파형으로 찾아 해결했습니다.",
    points: [
      "16배 오버샘플링 UART RX, TX FSM과 ASCII 명령 디코더 구현",
      "#delay 종료 시점과 @(posedge clk)가 겹쳐 rx_done이 사라지는 현상을 분석",
    ],
    stats: [],
    tags: "Verilog, UART, FSM, Basys3, Vivado",
    image: { src: "assets/uart-waveform.png", width: 1693, height: 388, alt: "시뮬레이션 파형. rx_data는 72, 73, 44, 55로 바뀌지만 sw_run만 한 번 올라간다." },
    caption: "수신 데이터는 들어오는데 첫 명령만 인식되던 파형",
    github: HDL + "VerilogHDL/UART_Stopwatch_Watch",
    youtube: "",
  },
];

// 임베디드 프로젝트. 사진은 직접 찍은 것입니다.
const boardWorks = [
  {
    title: "카드 권한 엘리베이터",
    team: "2인 팀 프로젝트",
    text: "카드에 등록된 층으로만 가는 3층 엘리베이터. 스텝모터로 움직이고 포토인터럽터로 층을 감지하며, PC의 Python 모델이 보드의 UART 응답을 자동으로 비교합니다.",
    tags: "STM32, 2-process FSM, UART 프레임",
    image: { src: "assets/photo-elevator.jpg", width: 629, height: 571, alt: "나무로 만든 엘리베이터 모형과 NUCLEO 보드, LCD가 연결된 브레드보드" },
    github: STM32 + "11.elevator_teamproject",
    youtube: "https://youtu.be/DzziKFpWq6o",
  },
  {
    title: "FreeRTOS RC카",
    team: "2인 팀 프로젝트. 맡은 일: 초음파 3개 순차 측정, 자율 주행 적용",
    text: "앱 조이스틱으로 조종하는 수동 주행과 초음파 센서 3개로 벽 사이를 따라가는 자율 주행. 통신, 모터, 거리 측정을 Task로 나누고 Queue와 Mutex로 연결했습니다.",
    tags: "STM32, FreeRTOS, HC-SR04, BLE",
    image: { src: "assets/photo-minicar.jpg", width: 426, height: 688, alt: "바퀴 4개, 배터리, NUCLEO 보드, LCD, 초음파 센서가 달린 RC카를 위에서 찍은 사진" },
    github: STM32 + "12.minicar",
    youtube: "https://youtu.be/dA1R1ajughA",
  },
  {
    title: "스텝모터 아날로그 시계",
    team: "교육과정 개인 과제",
    text: "28BYJ-48 스텝모터 3개로 시침, 분침, 초침을 움직입니다. 4096스텝이 60으로 나누어 떨어지지 않아 누적 시간 전체를 스텝으로 환산해 오차가 쌓이지 않게 했습니다.",
    tags: "STM32, 스텝모터, DS3231 RTC",
    image: { src: "assets/photo-clock.jpg", width: 1080, height: 1134, alt: "스텝모터 3개와 시간이 표시된 LCD, NUCLEO 보드가 연결된 브레드보드" },
    github: STM32 + "06.%20analogClock_motor",
    youtube: "",
  },
  {
    title: "STM32 스마트워치",
    team: "교육과정 개인 과제",
    text: "버튼 하나로 달력, 온습도, 거리, 스톱워치 화면을 바꿉니다. 버튼 입력을 링 버퍼 큐에 이벤트로 넣었다가 꺼내 쓰는 구조로 만들었습니다.",
    tags: "STM32, 이벤트 큐, I2C, EXTI",
    image: { src: "assets/photo-smartwatch.jpg", width: 1095, height: 908, alt: "시간과 온습도가 표시된 LCD, 버튼 3개, NUCLEO 보드가 연결된 브레드보드" },
    github: STM32 + "09.smartWatch",
    youtube: "https://youtu.be/WrtU32gcCLM",
  },
];

// 실습 기록 표: [이름, 내용, 기술, 코드 주소, 영상 주소(없으면 생략)]
const labs = [
  {
    group: "STM32, NUCLEO-F411RE",
    items: [
      ["LedButton", "버튼 3개로 LED 켜기, 끄기, 깜빡이기", "GPIO", STM32 + "01.%20LedButton", "https://youtu.be/PHVp_eQLd3s"],
      ["fnd_upcount", "4자리 FND에 0000~9999 카운트", "FND 다이나믹 구동", STM32 + "02.%20fnd_upcount", "https://youtu.be/eAawd6hGVtU"],
      ["upcount_btn", "버튼으로 Run, Stop, Clear 하는 카운터", "상태 머신, 디바운싱", STM32 + "03.%20upcount_btn", "https://youtu.be/mtN9CPtj1FM"],
      ["watch_stopwatch", "FND 시계와 스톱워치 모드 전환", "타이머 인터럽트, 계층 구조", STM32 + "04.%20watch_stopwatch", "https://youtu.be/rNxt5Wopu6s"],
      ["LCD_RTC_I2C", "RTC 시계와 스톱워치를 LCD와 FND에 표시", "I2C, DS3231, LCD", STM32 + "05.%20LCD_RTC_I2C", "https://youtu.be/iRg4LzfZHFg"],
      ["dist_temp_humid_sensor", "거리와 온습도를 LCD에 표시", "HC-SR04, DHT11, EXTI", STM32 + "07.dist_temp_humid_sensor", "https://youtu.be/dXcSvcG28Dc"],
      ["PWM", "버튼으로 주파수와 듀티비를 바꾸고 로직 애널라이저로 확인", "타이머 PWM, ARR, CCR", STM32 + "08.PWM", "https://youtu.be/4HH5ssXN-Mc"],
      ["joystick_count", "조이스틱 기울기에 따라 X, Y 카운트 증감", "ADC, DMA, I2C LCD", STM32 + "10.joystick_count", "https://youtu.be/B6OzkROBXMQ"],
    ],
  },
  {
    group: "FPGA, Basys3",
    items: [
      ["UART_FIFO_Loopback", "FIFO를 설계, 검증한 뒤 UART와 연결한 루프백", "FIFO, self-checking TB", HDL + "VerilogHDL/UART_FIFO_Loopback"],
      ["Sensor_Smartwatch", "시계, 스톱워치, 초음파, 온습도를 하나로 통합", "센서 프로토콜, UART 명령", HDL + "VerilogHDL/Sensor_Smartwatch_MiniProject"],
      ["RV32I_SingleCycle", "RV32I 싱글사이클 CPU의 datapath와 제어 신호 구현", "SystemVerilog, Harvard 구조", HDL + "SystemVerilogHDL/RV32I_SingleCycle"],
      ["AXI_GPIO_led_button", "커스텀 GPIO IP 5개로 LED 16개 파도타기", "AXI4-Lite, MicroBlaze, Vitis", AXI + "01.Microblaze_AXI_GPIO_led_button", "https://youtu.be/6P4IyXeRwGo"],
      ["AXI_GPIO_UART", "커스텀 UART IP로 송수신하고 받은 글자를 콘솔에 출력", "AXI4-Lite, UART FSM", AXI + "02.Microblaze_AXI_GPIO_UART"],
      ["AXI_SPI_FND", "SPI 마스터 IP로 보낸 값을 SPI 슬레이브가 받아 FND에 표시", "AXI4-Lite, SPI Mode 0, Module Reference", AXI + "03.Microblaze_AXI_SPI_FND", "https://youtu.be/ngjX6M4hAqI"],
      ["VGA_SMPTE_Colorbar", "640×480@60Hz VGA 타이밍을 구현해 화면조정용 SMPTE 컬러바 출력", "VGA 동기 신호, Clocking Wizard(MMCM)", VGA + "01.vga_smpte_colorbar", "https://youtu.be/q4n_iV7p6cg"],
    ],
  },
];

import React, { useState, useEffect } from "react";
import { 
  Sparkles, Phone, ArrowRight, Video, Clock, Frown, Activity, 
  CloudLightning, VolumeX, Zap, Users, Palette, Shield, Eye, 
  RefreshCw, Smile, Mic, BatteryCharging, Plus, HardDrive, 
  Umbrella, CheckCircle2, Truck, Headphones, Star, User, 
  MapPin, ShoppingCart, Lock, Settings, Gift, Code, Smartphone, 
  Tablet, Monitor, Copy, Download, Database, Flame, Trash2, 
  PlusCircle, Check, Info, ExternalLink, Moon, Sun
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

// Định nghĩa Interface cho Cấu hình Ladipage
interface GiftItem {
  id: string;
  title: string;
  desc: string;
  val: string;
  iconName: "hard-drive" | "umbrella" | "tripod" | "graduation-cap" | "sparkles";
}

interface LadipageConfig {
  productName: string;
  hotline: string;
  originalPrice: number;
  discountPrice: number;
  colorTheme: "gold" | "red" | "blue" | "green";
  videoResolution: string;
  chargingTime: string;
  durationLimit: number; // số phút đếm ngược
}

interface Order {
  id: string;
  fullName: string;
  phoneNumber: string;
  address: string;
  comboChoice: string;
  note: string;
  time: string;
  status: "Mới" | "Đã liên hệ" | "Hủy";
}

export default function App() {
  // 1. Khởi tạo State Cấu hình mặc định
  const [config, setConfig] = useState<LadipageConfig>({
    productName: "DJI Pocket 4 Standard Combo",
    hotline: "098 6467 014",
    originalPrice: 14500000,
    discountPrice: 10890000,
    colorTheme: "gold",
    videoResolution: "4K Ultra HD / 120fps",
    chargingTime: "80% trong 16 Phút",
    durationLimit: 135, // 2 giờ 15 phút
  });

  // 2. State danh sách quà tặng
  const [gifts, setGifts] = useState<GiftItem[]>([
    {
      id: "gift-1",
      title: "Thẻ nhớ SanDisk Extreme 128GB PRO",
      desc: "Chuyên quay video 4K tốc độ cao mượt mà không giật lag",
      val: "450.000đ",
      iconName: "hard-drive"
    },
    {
      id: "gift-2",
      title: "Bao đựng chống sốc đa năng DJI",
      desc: "Chất liệu cao cấp, bảo vệ máy quay tối đa khỏi trầy xước",
      val: "350.000đ",
      iconName: "umbrella"
    },
    {
      id: "gift-3",
      title: "Chân đế Mini Tripod Kim Loại",
      desc: "Thiết kế ba chân vững chắc, đặt máy tự đứng quay vlog một mình",
      val: "300.000đ",
      iconName: "sparkles"
    },
    {
      id: "gift-4",
      title: "Khóa học Online 'Xây Kênh Triệu View'",
      desc: "Bí kíp thực chiến xây dựng thương hiệu cá nhân của chuyên gia",
      val: "1.400.000đ",
      iconName: "graduation-cap"
    }
  ]);

  // 3. State thiết bị xem trước (Preview Device Mode)
  const [deviceMode, setDeviceMode] = useState<"mobile" | "tablet" | "desktop">("mobile");

  // 4. State Tab quản lý ở Panel Trái
  const [activeTab, setActiveTab] = useState<"content" | "gifts" | "export" | "crm">("content");

  // 5. State Danh sách đơn hàng cục bộ (Mock CRM)
  const [orders, setOrders] = useState<Order[]>([
    {
      id: "ord-1",
      fullName: "Nguyễn Văn Thắng",
      phoneNumber: "0912 345 678",
      address: "Số 12 Ngõ 84 Trần Duy Hưng, Hà Nội",
      comboChoice: "DJI Pocket 4 Standard Combo - 10.890.000đ",
      note: "Giao giờ hành chính giúp mình",
      time: "02/07/2026, 12:45",
      status: "Mới"
    },
    {
      id: "ord-2",
      fullName: "Trần Thị Mai",
      phoneNumber: "0987 654 321",
      address: "Chung cư Sunrise City, Quận 7, TP.HCM",
      comboChoice: "DJI Pocket 4 Standard Combo - 10.890.000đ",
      note: "Gọi điện trước khi giao",
      time: "02/07/2026, 13:10",
      status: "Đã liên hệ"
    }
  ]);

  // 6. State Đăng ký thành công và hiển thị hóa đơn trong Preview
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [lastSubmittedName, setLastSubmittedName] = useState("");
  const [lastSubmittedCombo, setLastSubmittedCombo] = useState("");

  // 7. Đồng hồ đếm ngược trong Preview
  const [countdown, setCountdown] = useState(config.durationLimit * 60);

  useEffect(() => {
    setCountdown(config.durationLimit * 60);
  }, [config.durationLimit]);

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown((prev) => (prev > 0 ? prev - 1 : config.durationLimit * 60));
    }, 1000);
    return () => clearInterval(timer);
  }, [config.durationLimit]);

  const formatCountdown = (totalSecs: number) => {
    const h = Math.floor(totalSecs / 3600);
    const m = Math.floor((totalSecs % 3600) / 60);
    const s = totalSecs % 60;
    return {
      h: String(h).padStart(2, "0"),
      m: String(m).padStart(2, "0"),
      s: String(s).padStart(2, "0"),
    };
  };

  const { h, m, s } = formatCountdown(countdown);

  // 8. Style mapping cho tông màu chủ đạo
  const themeStyles = {
    gold: {
      primary: "text-[#D4AF37]",
      bgPrimary: "bg-[#D4AF37]",
      bgHover: "hover:bg-[#C5A028]",
      borderPrimary: "border-[#D4AF37]/30",
      glow: "shadow-[#D4AF37]/20",
      gradient: "from-yellow-100 via-[#D4AF37] to-amber-600",
      hex: "#D4AF37"
    },
    red: {
      primary: "text-red-500",
      bgPrimary: "bg-red-500",
      bgHover: "hover:bg-red-400",
      borderPrimary: "border-red-500/50",
      glow: "shadow-red-500/20",
      gradient: "from-red-400 via-rose-500 to-red-600",
      hex: "#ef4444"
    },
    blue: {
      primary: "text-sky-400",
      bgPrimary: "bg-sky-400",
      bgHover: "hover:bg-sky-300",
      borderPrimary: "border-sky-400/50",
      glow: "shadow-sky-400/20",
      gradient: "from-sky-300 via-blue-400 to-indigo-500",
      hex: "#38bdf8"
    },
    green: {
      primary: "text-emerald-400",
      bgPrimary: "bg-emerald-400",
      bgHover: "hover:bg-emerald-300",
      borderPrimary: "border-emerald-400/50",
      glow: "shadow-emerald-400/20",
      gradient: "from-emerald-300 via-emerald-400 to-teal-500",
      hex: "#34d399"
    }
  };

  const currentTheme = themeStyles[config.colorTheme];

  // 9. Xử lý lưu đơn hàng trong Live Preview
  const handlePreviewSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const fullName = formData.get("fullName") as string;
    const phoneNumber = formData.get("phoneNumber") as string;
    const address = formData.get("address") as string;
    const comboChoice = formData.get("comboChoice") as string;
    const note = formData.get("note") as string;

    const newOrder: Order = {
      id: `ord-${Date.now()}`,
      fullName,
      phoneNumber,
      address,
      comboChoice,
      note,
      time: new Date().toLocaleString("vi-VN"),
      status: "Mới"
    };

    setOrders([newOrder, ...orders]);
    setLastSubmittedName(fullName);
    setLastSubmittedCombo(comboChoice);
    setShowSuccessModal(true);
    e.currentTarget.reset();
  };

  // 10. Thêm / Xóa / Cập nhật quà tặng
  const handleUpdateGift = (id: string, field: keyof GiftItem, value: string) => {
    setGifts(gifts.map(g => g.id === id ? { ...g, [field]: value } : g));
  };

  // 11. Tạo chuỗi code HTML đơn lẻ cho việc Xuất bản
  const getCompiledHTMLCode = () => {
    const totalGiftsVal = gifts.reduce((acc, curr) => {
      const numeric = parseInt(curr.val.replace(/\D/g, ""));
      return isNaN(numeric) ? acc : acc + numeric;
    }, 0);

    const formatPriceVND = (price: number) => {
      return price.toLocaleString("vi-VN") + " VNĐ";
    };

    const giftHTMLList = gifts.map(g => `
                            <!-- Quà tặng: ${g.title} -->
                            <div class="flex items-center gap-3.5 bg-zinc-950/60 p-3 rounded-xl border border-zinc-800/80">
                                <div class="w-10 h-10 rounded-lg bg-gold/15 text-gold flex items-center justify-center shrink-0">
                                    <i data-lucide="${g.iconName === "sparkles" ? "sparkles" : g.iconName === "hard-drive" ? "hard-drive" : g.iconName === "umbrella" ? "umbrella" : g.iconName === "graduation-cap" ? "graduation-cap" : "gift"}" class="w-5 h-5"></i>
                                </div>
                                <div>
                                    <h5 class="text-sm font-bold text-white">${g.title}</h5>
                                    <p class="text-xs text-zinc-400">${g.desc} (Trị giá ${g.val})</p>
                                </div>
                            </div>`).join("\n");

    return `<!DOCTYPE html>
<html lang="vi">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${config.productName} - Ưu Đãi Độc Quyền</title>
    <!-- Tích hợp Tailwind CSS CDN -->
    <script src="https://cdn.tailwindcss.com"></script>
    <!-- Tích hợp Google Fonts (Inter & Space Grotesk) -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Space+Grotesk:wght@500;600;700&display=swap" rel="stylesheet">
    <!-- Tích hợp thư viện Icon Lucide -->
    <script src="https://unpkg.com/lucide@latest"></script>
    <style>
        body {
            font-family: 'Inter', sans-serif;
            background-color: #050505;
            color: #f3f4f6;
        }
        .font-display {
            font-family: 'Space Grotesk', sans-serif;
        }
        /* Hiệu ứng chuyển động mượt */
        .transition-all-300 {
            transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }
        /* Tông màu chủ đạo tùy chỉnh (${config.colorTheme}) */
        .text-gold {
            color: ${currentTheme.hex};
        }
        .bg-gold {
            background-color: ${currentTheme.hex};
        }
        .border-gold {
            border-color: ${currentTheme.hex};
        }
        .hover-gold:hover {
            background-color: ${currentTheme.hex};
            opacity: 0.9;
            box-shadow: 0 0 25px ${currentTheme.hex}40;
        }
        /* Sophisticated Gold Shadow */
        .shadow-gold-lux {
            box-shadow: 0 0 50px rgba(212, 175, 55, 0.1);
        }
    </style>
</head>
<body class="overflow-x-hidden">

    <!-- ==========================================
         1. THANH THÔNG BÁO ƯU ĐÃI KHẨN CẤP (ANNOUNCEMENT BAR)
         ========================================== -->
    <div class="bg-gradient-to-r from-zinc-900 via-${config.colorTheme === "gold" ? "yellow-600" : config.colorTheme === "red" ? "red-600" : config.colorTheme === "blue" ? "sky-600" : "emerald-600"} to-black text-white py-2.5 px-4 text-center text-xs md:text-sm font-semibold tracking-wide flex justify-center items-center gap-2">
        <i data-lucide="sparkles" class="w-4 h-4 text-gold animate-pulse"></i>
        <span>ƯU ĐÃI LỚN NHẤT NĂM: TIẾT KIỆM NGAY ${(config.originalPrice - config.discountPrice).toLocaleString("vi-VN")}đ + BỘ QUÀ TẶNG TRỊ GIÁ ${(totalGiftsVal > 0 ? totalGiftsVal.toLocaleString("vi-VN") : "2.500.000")}đ!</span>
        <span class="hidden md:inline bg-white text-black px-2 py-0.5 rounded text-[10px] font-bold">GIỚI HẠN</span>
    </div>

    <!-- ==========================================
         2. THANH TIÊU ĐỀ THƯƠNG HIỆU (MINI HEADER)
         ========================================== -->
    <header class="border-b border-zinc-800 bg-black/80 backdrop-blur-md sticky top-0 z-50">
        <div class="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
            <div class="flex items-center gap-2">
                <span class="bg-gold text-black font-extrabold px-2.5 py-1 rounded text-sm font-display tracking-wider">DJI</span>
                <span class="font-bold text-white tracking-tight text-lg">POCKET 4</span>
            </div>
            
            <div class="flex items-center gap-4">
                <a href="tel:${config.hotline.replace(/\s+/g, "")}" class="hidden sm:flex items-center gap-2 text-zinc-300 hover:text-white transition-all text-sm font-medium">
                    <i data-lucide="phone" class="w-4 h-4 text-gold"></i>
                    <span>Hotline: ${config.hotline}</span>
                </a>
                <a href="#booking-form" class="bg-gold text-black font-bold px-4 py-2 rounded-full text-xs sm:text-sm hover-gold transition-all-300 flex items-center gap-2">
                    <span>ĐẶT HÀNG NGAY</span>
                    <i data-lucide="arrow-right" class="w-4 h-4"></i>
                </a>
            </div>
        </div>
    </header>

    <!-- ==========================================
         3. HERO SECTION - GIỚI THIỆU HOÀNH TRÁNG (HERO)
         ========================================== -->
    <section class="relative pt-12 pb-20 md:py-32 overflow-hidden bg-gradient-to-b from-zinc-950 via-zinc-900 to-zinc-950">
        <!-- Vòng hào quang màu mờ đằng sau -->
        <div class="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] md:w-[600px] md:h-[600px] rounded-full bg-yellow-500/10 blur-[100px] pointer-events-none"></div>

        <div class="max-w-7xl mx-auto px-4 relative z-10">
            <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                
                <!-- Cột thông tin chữ -->
                <div class="lg:col-span-7 space-y-6 text-center lg:text-left">
                    <span class="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-zinc-800 border border-zinc-700 text-xs text-zinc-300 font-medium">
                        <span class="w-2 h-2 rounded-full bg-gold animate-ping"></span>
                        Bảo bối sản xuất video ngắn triệu view
                    </span>
                    
                    <h1 class="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white font-display leading-tight">
                        ${config.productName.split("Combo")[0]} <br class="hidden sm:inline">
                        <span class="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-yellow-400 to-amber-500">Standard Combo</span>
                    </h1>
                    
                    <p class="text-zinc-400 text-sm sm:text-lg max-w-xl mx-auto lg:mx-0 leading-relaxed">
                        Thiết bị quay phim tích hợp chống rung 3 trục thế hệ mới. Phù hợp nhất cho Vloggers, TikTokers, xây dựng kênh thương hiệu cá nhân bền vững.
                    </p>

                    <!-- Điểm nổi bật nhanh -->
                    <div class="grid grid-cols-2 gap-3 pt-4 max-w-md mx-auto lg:mx-0 text-left text-xs sm:text-sm">
                        <div class="flex items-center gap-2 text-zinc-300">
                            <i data-lucide="check-circle" class="w-5 h-5 text-gold shrink-0"></i>
                            <span>Cảm biến CMOS 1-inch</span>
                        </div>
                        <div class="flex items-center gap-2 text-zinc-300">
                            <i data-lucide="check-circle" class="w-5 h-5 text-gold shrink-0"></i>
                            <span>Màn hình xoay linh hoạt</span>
                        </div>
                        <div class="flex items-center gap-2 text-zinc-300">
                            <i data-lucide="check-circle" class="w-5 h-5 text-gold shrink-0"></i>
                            <span>Chống rung 3 trục vật lý</span>
                        </div>
                        <div class="flex items-center gap-2 text-zinc-300">
                            <i data-lucide="check-circle" class="w-5 h-5 text-gold shrink-0"></i>
                            <span>Bám đuổi ActiveTrack 7.0</span>
                        </div>
                    </div>

                    <!-- Nút kêu gọi hành động -->
                    <div class="pt-6 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                        <a href="#booking-form" class="w-full sm:w-auto text-center bg-gold text-black font-bold px-8 py-4 rounded-xl text-base hover-gold transition-all-300 shadow-lg flex justify-center items-center gap-3">
                            <span>MUA NGAY - ƯU ĐÃI ĐỘC QUYỀN</span>
                            <i data-lucide="arrow-right" class="w-5 h-5"></i>
                        </a>
                        <a href="https://zalo.me/${config.hotline.replace(/\s+/g, "")}" target="_blank" class="w-full sm:w-auto text-center border border-zinc-700 bg-zinc-900/50 hover:bg-zinc-900 text-white font-medium px-8 py-4 rounded-xl text-base transition-all flex justify-center items-center gap-2">
                            <i data-lucide="message-square" class="w-5 h-5 text-sky-400"></i>
                            <span>Nhắn tin tư vấn Zalo</span>
                        </a>
                    </div>
                </div>

                <!-- Cột hình ảnh sản phẩm hoành tráng -->
                <div class="lg:col-span-5 relative flex justify-center">
                    <div class="relative w-full max-w-sm sm:max-w-md">
                        <div class="absolute inset-0 bg-gradient-to-tr from-yellow-500/10 to-transparent rounded-3xl blur-2xl transform rotate-12 scale-105"></div>
                        <div class="relative bg-zinc-900/50 border border-zinc-800 p-4 rounded-3xl backdrop-blur-sm">
                            <img src="https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=600" alt="DJI Pocket 4" class="w-full h-auto rounded-2xl object-cover shadow-2xl transition-all duration-500 hover:scale-[1.02]">
                            
                            <div class="absolute -bottom-4 -left-4 bg-zinc-950/90 border border-zinc-800 p-3.5 rounded-2xl flex items-center gap-3 shadow-xl">
                                <div class="p-2 rounded-lg bg-yellow-500/10 text-gold">
                                    <i data-lucide="video" class="w-6 h-6"></i>
                                </div>
                                <div>
                                    <p class="text-[10px] text-zinc-400 font-medium uppercase tracking-widest">ĐỘ PHÂN GIẢI</p>
                                    <p class="text-sm font-bold text-white font-display">${config.videoResolution}</p>
                                </div>
                            </div>

                            <div class="absolute -top-4 -right-4 bg-zinc-950/90 border border-zinc-800 p-3.5 rounded-2xl flex items-center gap-3 shadow-xl">
                                <div class="p-2 rounded-lg bg-yellow-500/10 text-gold">
                                    <i data-lucide="clock" class="w-6 h-6"></i>
                                </div>
                                <div>
                                    <p class="text-[10px] text-zinc-400 font-medium uppercase tracking-widest">SẠC CHUYÊN DỤNG</p>
                                    <p class="text-sm font-bold text-white font-display">${config.chargingTime}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    </section>

    <!-- ==========================================
         4. SECTION KHÁCH HÀNG GẶP NỖI ĐAU (PROBLEMS)
         ========================================== -->
    <section class="py-20 bg-zinc-950 border-t border-b border-zinc-900">
        <div class="max-w-4xl mx-auto px-4">
            <div class="text-center space-y-4 mb-16">
                <span class="text-gold text-xs font-semibold tracking-wider uppercase bg-gold/10 px-3 py-1 rounded-full">Trở ngại thường gặp</span>
                <h2 class="text-2xl sm:text-4xl font-bold tracking-tight text-white font-display">
                    Bạn Có Đang Chật Vật Khi Làm Video Một Mình?
                </h2>
                <div class="w-20 h-1 bg-gold mx-auto rounded-full"></div>
            </div>

            <div class="space-y-4">
                <div class="bg-zinc-900/40 border border-zinc-800/80 rounded-2xl p-5 flex gap-4 hover:border-zinc-700 transition-all">
                    <div class="p-2.5 rounded-xl bg-red-500/10 text-red-500 h-fit shrink-0">
                        <i data-lucide="frown" class="w-6 h-6"></i>
                    </div>
                    <div>
                        <h4 class="text-base sm:text-lg font-semibold text-white mb-1">Mệt mỏi với thiết bị cồng kềnh</h4>
                        <p class="text-zinc-400 text-sm leading-relaxed">
                            Mỗi lần có ý tưởng quay phim là phải mang vác chân máy nặng, gimbal rung lắc lớn, máy ảnh to đùng. Việc lắp ráp cài đặt tốn hết 15-20 phút, vừa mệt vừa làm nguội lạnh nguồn cảm hứng ban đầu.
                        </p>
                    </div>
                </div>

                <div class="bg-zinc-900/40 border border-zinc-800/80 rounded-2xl p-5 flex gap-4 hover:border-zinc-700 transition-all">
                    <div class="p-2.5 rounded-xl bg-red-500/10 text-red-500 h-fit shrink-0">
                        <i data-lucide="activity" class="w-6 h-6"></i>
                    </div>
                    <div>
                        <h4 class="text-base sm:text-lg font-semibold text-white mb-1">Video bị rung bần bật, giảm chuyên nghiệp</h4>
                        <p class="text-zinc-400 text-sm leading-relaxed">
                            Quay bằng tay không qua điện thoại khi di chuyển đi bộ làm khung hình giật cục, méo góc. Khán giả chỉ xem vài giây là mỏi mắt, bỏ qua video của bạn dù nội dung có hay đến thế nào.
                        </p>
                    </div>
                </div>

                <div class="bg-zinc-900/40 border border-zinc-800/80 rounded-2xl p-5 flex gap-4 hover:border-zinc-700 transition-all">
                    <div class="p-2.5 rounded-xl bg-red-500/10 text-red-500 h-fit shrink-0">
                        <i data-lucide="cloud-lightning" class="w-6 h-6"></i>
                    </div>
                    <div>
                        <h4 class="text-base sm:text-lg font-semibold text-white mb-1">Quay đêm xám xịt, loang lổ hạt nhiễu (Noise)</h4>
                        <p class="text-zinc-400 text-sm leading-relaxed">
                            Quay trong nhà, quán cafe thiếu sáng, hay dạo phố đêm bằng camera điện thoại thường dính hạt nhiễu mờ tịt. Cảm biến quá nhỏ không thể tái tạo lại độ trong trẻo và chi tiết điện ảnh của sản phẩm.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- ==========================================
         5. SECTION GIẢI PHÁP TỪ SẢN PHẨM (SOLUTIONS)
         ========================================== -->
    <section class="py-20 bg-gradient-to-b from-zinc-950 to-zinc-900">
        <div class="max-w-7xl mx-auto px-4">
            <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                
                <div class="lg:col-span-5 order-2 lg:order-1 flex justify-center">
                    <div class="relative w-full max-w-sm sm:max-w-md">
                        <div class="absolute -inset-2 bg-gold/15 rounded-3xl blur-xl pointer-events-none"></div>
                        <div class="relative border border-zinc-800 bg-zinc-950 p-4 rounded-3xl">
                            <img src="https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&q=80&w=600" alt="Giải pháp làm video ngắn" class="w-full h-auto rounded-2xl object-cover shadow-2xl">
                            <div class="absolute -bottom-6 right-6 bg-gold text-black px-4 py-2 rounded-full font-bold text-xs shadow-xl flex items-center gap-1.5 font-display">
                                <i data-lucide="heart" class="fill-current w-4 h-4 text-black"></i>
                                Giải pháp "All-In-One" hoàn mỹ!
                            </div>
                        </div>
                    </div>
                </div>

                <div class="lg:col-span-7 order-1 lg:order-2 space-y-6">
                    <span class="text-gold text-xs font-semibold tracking-wider uppercase bg-gold/10 px-3 py-1 rounded-full">Cách giải quyết triệt để</span>
                    <h2 class="text-2xl sm:text-4xl font-bold tracking-tight text-white font-display leading-tight">
                        DJI Pocket 4 - Đập Tan Mọi Rào Cản Kỹ Thuật Làm Clip!
                    </h2>
                    <p class="text-zinc-300 text-sm sm:text-base leading-relaxed">
                        Hãy tập trung hoàn toàn vào nội dung kịch bản và diễn xuất, mọi vấn đề kỹ thuật hãy giao phó cho <strong>DJI Pocket 4</strong>. Với hệ thống tự động bám mặt thông minh, video của bạn sẽ luôn mượt mà hoàn hảo như có một cameraman chuyên nghiệp đi cùng hỗ trợ.
                    </p>

                    <div class="space-y-4 pt-2">
                        <div class="flex gap-3">
                            <div class="w-6 h-6 rounded-full bg-gold/20 flex items-center justify-center text-gold shrink-0 mt-0.5">
                                <i data-lucide="zap" class="w-4 h-4"></i>
                            </div>
                            <p class="text-zinc-300 text-sm">
                                <strong class="text-white">Bật máy quay trong 1 giây:</strong> Chỉ với một cú xoay màn hình ngang dọc là máy đã sẵn sàng lấy nét, không mất thời gian căn chỉnh cân bằng như gimbal điện thoại cũ.
                            </p>
                        </div>

                        <div class="flex gap-3">
                            <div class="w-6 h-6 rounded-full bg-gold/20 flex items-center justify-center text-gold shrink-0 mt-0.5">
                                <i data-lucide="users" class="w-4 h-4"></i>
                            </div>
                            <p class="text-zinc-300 text-sm">
                                <strong class="text-white">ActiveTrack 7.0 bám đuổi tuyệt đối:</strong> Máy tự khóa điểm gương mặt và di chuyển ống kính theo bạn mượt mà khi di chuyển. Bạn thoải mái nói, di chuyển tự nhiên nhất.
                            </p>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    </section>

    <!-- ==========================================
         6. SECTION LỢI ÍCH NỔI BẬT CHUYÊN SÂU (BENEFITS)
         ========================================== -->
    <section class="py-20 bg-zinc-950 border-t border-b border-zinc-900">
        <div class="max-w-7xl mx-auto px-4">
            
            <div class="text-center space-y-4 mb-16">
                <span class="text-gold text-xs font-semibold tracking-wider uppercase bg-gold/10 px-3 py-1 rounded-full">Thông số vượt trội</span>
                <h2 class="text-2xl sm:text-4xl font-bold tracking-tight text-white font-display">
                    Những Nâng Cấp Tạo Nên Giá Trị Cho DJI Pocket 4
                </h2>
                <div class="w-20 h-1 bg-gold mx-auto rounded-full"></div>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                
                <div class="bg-zinc-900/50 border border-zinc-800/60 p-6 rounded-2xl hover:border-gold/50 transition-all">
                    <div class="w-11 h-11 rounded-lg bg-gold/10 text-gold flex items-center justify-center mb-5">
                        <i data-lucide="shield" class="w-5 h-5"></i>
                    </div>
                    <h3 class="text-base font-bold text-white mb-2">Chống rung cơ học 3 trục</h3>
                    <p class="text-zinc-400 text-xs sm:text-sm leading-relaxed">
                        Chống rung vật lý thực sự bằng motor triệt tiêu dao động cực nhạy, giúp khuôn hình lướt đi vô cùng mượt mà như máy quay chuyên nghiệp.
                    </p>
                </div>

                <div class="bg-zinc-900/50 border border-zinc-800/60 p-6 rounded-2xl hover:border-gold/50 transition-all">
                    <div class="w-11 h-11 rounded-lg bg-gold/10 text-gold flex items-center justify-center mb-5">
                        <i data-lucide="eye" class="w-5 h-5"></i>
                    </div>
                    <h3 class="text-base font-bold text-white mb-2">Cảm biến CMOS 1-inch khủng</h3>
                    <p class="text-zinc-400 text-xs sm:text-sm leading-relaxed">
                        Chụp tối đỉnh cao, dải động rộng tái tạo chi tiết vùng sáng tối hài hòa và hỗ trợ xóa phông vật lý mịn màng mượt mắt.
                    </p>
                </div>

                <div class="bg-zinc-900/50 border border-zinc-800/60 p-6 rounded-2xl hover:border-gold/50 transition-all">
                    <div class="w-11 h-11 rounded-lg bg-gold/10 text-gold flex items-center justify-center mb-5">
                        <i data-lucide="refresh-cw" class="w-5 h-5"></i>
                    </div>
                    <h3 class="text-base font-bold text-white mb-2">Màn hình cảm ứng xoay 2-inch</h3>
                    <p class="text-zinc-400 text-xs sm:text-sm leading-relaxed">
                        Hỗ trợ chuyển đổi nhanh tỷ lệ 16:9 và 9:16 lập tức mà không làm hao hụt độ phân giải vật lý của camera như trên điện thoại.
                    </p>
                </div>

            </div>
        </div>
    </section>

    <!-- ==========================================
         7. COMBO ƯU ĐÃI & BỘ QUÀ TẶNG TRỊ GIÁ KHỦNG (COMBO & OFFERS)
         ========================================== -->
    <section class="py-20 bg-zinc-900/40">
        <div class="max-w-6xl mx-auto px-4">
            
            <div class="text-center space-y-4 mb-16">
                <span class="text-gold text-xs font-semibold tracking-wider uppercase bg-gold/10 px-3 py-1 rounded-full">Bộ combo giới hạn</span>
                <h2 class="text-2xl sm:text-4xl font-bold tracking-tight text-white font-display">
                    Đăng Ký Đặt Hàng Nhận Combo Quà Hấp Dẫn
                </h2>
                <div class="w-20 h-1 bg-gold mx-auto rounded-full"></div>
            </div>

            <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
                
                <div class="lg:col-span-6 bg-zinc-950 border border-zinc-800 p-6 sm:p-8 rounded-3xl flex flex-col justify-between">
                    <div>
                        <h3 class="text-xl font-bold text-white mb-4 flex items-center gap-2">
                            <span class="w-2 h-2 rounded-full bg-gold"></span>
                            Bộ DJI Pocket 4 Standard Combo
                        </h3>
                        <p class="text-zinc-400 text-xs sm:text-sm mb-6 leading-relaxed">
                            Trang bị đầy đủ những phụ kiện cốt lõi chính hãng từ DJI giúp bảo vệ thiết bị và sẵn sàng sáng tạo mọi nội dung.
                        </p>
                        
                        <div class="rounded-2xl border border-zinc-800 overflow-hidden mb-6">
                            <img src="https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&q=80&w=600" alt="DJI Standard combo" class="w-full h-48 sm:h-56 object-cover">
                        </div>

                        <ul class="space-y-2 text-xs sm:text-sm text-zinc-400">
                            <li class="flex items-center gap-2">
                                <i data-lucide="plus" class="w-4 h-4 text-gold"></i>
                                <span>1x Thân máy quay DJI Pocket 4</span>
                            </li>
                            <li class="flex items-center gap-2">
                                <i data-lucide="plus" class="w-4 h-4 text-gold"></i>
                                <span>1x Bao đựng chống va đập bảo vệ camera</span>
                            </li>
                            <li class="flex items-center gap-2">
                                <i data-lucide="plus" class="w-4 h-4 text-gold"></i>
                                <span>1x Cáp sạc siêu tốc Type-C to Type-C</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div class="lg:col-span-6 bg-gradient-to-br from-zinc-900 to-black border-2 border-gold p-6 sm:p-8 rounded-3xl flex flex-col justify-between relative">
                    <div class="absolute -top-1 right-12 bg-gold text-black text-[10px] font-black px-4 py-1 rounded-b-lg">
                        QUÀ TẶNG KÈM
                    </div>

                    <div class="space-y-5">
                        <h3 class="text-lg font-bold text-white">Quà Tặng Đi Kèm Khi Đăng Ký Mua Máy:</h3>
                        
                        <div class="space-y-2.5">
                            ${giftHTMLList}
                        </div>

                        <div class="bg-black border border-zinc-800 p-4 rounded-xl text-center space-y-1">
                            <p class="text-zinc-500 line-through text-xs font-semibold">Giá thị trường: ${formatPriceVND(config.originalPrice)}</p>
                            <p class="text-[10px] text-gold font-bold uppercase tracking-widest">Giá ưu đãi đặc biệt hôm nay</p>
                            <p class="text-2xl sm:text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-yellow-200 via-yellow-400 to-amber-500">
                                ${formatPriceVND(config.discountPrice)}
                            </p>
                        </div>
                    </div>

                    <div class="pt-6 border-t border-zinc-800 mt-6 text-center space-y-2">
                        <p class="text-[11px] text-zinc-400 font-semibold">Thời gian áp dụng ưu đãi còn lại:</p>
                        <div class="flex justify-center items-center gap-3">
                            <div class="bg-zinc-800 text-white font-bold w-10 py-1.5 rounded text-sm" id="hours-box">02</div>
                            <span class="text-gold font-bold text-sm">:</span>
                            <div class="bg-zinc-800 text-white font-bold w-10 py-1.5 rounded text-sm" id="mins-box">14</div>
                            <span class="text-gold font-bold text-sm">:</span>
                            <div class="bg-zinc-800 text-white font-bold w-10 py-1.5 rounded text-sm" id="secs-box">59</div>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    </section>

    <!-- ==========================================
         8. CAM KẾT CHÍNH SÁCH VÀNG (POLICIES)
         ========================================== -->
    <section class="py-12 bg-zinc-900/60 border-t border-b border-zinc-800">
        <div class="max-w-6xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div class="space-y-1.5">
                <i data-lucide="shield-check" class="w-5 h-5 text-gold mx-auto"></i>
                <h5 class="text-xs font-bold text-white">BẢO HÀNH 12 THÁNG</h5>
                <p class="text-[10px] text-zinc-400">Chính hãng DJI Việt Nam lỗi 1 đổi 1 trong 30 ngày</p>
            </div>
            <div class="space-y-1.5">
                <i data-lucide="truck" class="w-5 h-5 text-gold mx-auto"></i>
                <h5 class="text-xs font-bold text-white">MIỄN PHÍ GIAO HÀNG</h5>
                <p class="text-[10px] text-zinc-400">Giao hàng nhanh toàn quốc, kiểm tra thử máy mới thanh toán</p>
            </div>
            <div class="space-y-1.5">
                <i data-lucide="headphones" class="w-5 h-5 text-gold mx-auto"></i>
                <h5 class="text-xs font-bold text-white">ĐỒNG HÀNH TRỌN ĐỜI</h5>
                <p class="text-[10px] text-zinc-400">Kỹ thuật viên DJI tư vấn cài đặt sử dụng trọn đời</p>
            </div>
            <div class="space-y-1.5">
                <i data-lucide="star" class="w-5 h-5 text-gold mx-auto"></i>
                <h5 class="text-xs font-bold text-white">CAM KẾT CHÍNH HÃNG</h5>
                <p class="text-[10px] text-zinc-400">Đền bù 200% nếu phát hiện hàng nhái hàng dựng kém chất lượng</p>
            </div>
        </div>
    </section>

    <!-- ==========================================
         9. FORM ĐĂNG KÝ ĐẶT HÀNG / TƯ VẤN (ORDER FORM)
         ========================================== -->
    <section id="booking-form" class="py-20 bg-gradient-to-b from-zinc-950 via-zinc-900 to-zinc-950 scroll-mt-10">
        <div class="max-w-xl mx-auto px-4">
            <div class="bg-zinc-900 border-2 border-zinc-800 rounded-3xl p-6 sm:p-8 relative overflow-hidden">
                <div class="absolute top-0 left-0 right-0 h-1.5 bg-gold"></div>

                <div class="text-center space-y-2 mb-8">
                    <h3 class="text-xl sm:text-2xl font-bold text-white">Đăng Ký Đặt Hàng Nhận Giảm Giá 25%</h3>
                    <p class="text-zinc-400 text-xs">
                        Để lại thông tin chính xác. Đội ngũ chuyên viên DJI VN sẽ liên hệ xác nhận trong 10-15 phút.
                    </p>
                </div>

                <form id="order-form" class="space-y-4">
                    <div>
                        <label for="fullName" class="block text-xs font-bold text-zinc-300 uppercase mb-1">Họ tên của bạn *</label>
                        <input type="text" id="fullName" name="fullName" required placeholder="Nhập họ và tên đầy đủ" class="w-full bg-zinc-950 border border-zinc-800 text-white px-4 py-3 rounded-xl text-sm placeholder:text-zinc-600 outline-none">
                    </div>

                    <div>
                        <label for="phoneNumber" class="block text-xs font-bold text-zinc-300 uppercase mb-1">Số điện thoại (Zalo) *</label>
                        <input type="tel" id="phoneNumber" name="phoneNumber" required placeholder="Nhập số điện thoại liên hệ" class="w-full bg-zinc-950 border border-zinc-800 text-white px-4 py-3 rounded-xl text-sm placeholder:text-zinc-600 outline-none">
                    </div>

                    <div>
                        <label for="address" class="block text-xs font-bold text-zinc-300 uppercase mb-1">Địa chỉ nhận hàng *</label>
                        <input type="text" id="address" name="address" required placeholder="Số nhà, tên đường, quận, thành phố" class="w-full bg-zinc-950 border border-zinc-800 text-white px-4 py-3 rounded-xl text-sm placeholder:text-zinc-600 outline-none">
                    </div>

                    <div>
                        <label for="comboChoice" class="block text-xs font-bold text-zinc-300 uppercase mb-1">Chọn gói sản phẩm</label>
                        <select id="comboChoice" name="comboChoice" class="w-full bg-zinc-950 border border-zinc-800 text-white px-4 py-3 rounded-xl text-sm outline-none">
                            <option value="standard-combo">DJI Pocket 4 Standard Combo - ${formatPriceVND(config.discountPrice)}</option>
                            <option value="only-machine">Chỉ mua thân máy DJI Pocket 4 - 9.890.000đ</option>
                            <option value="consult">Tôi cần đăng ký tư vấn thêm</option>
                        </select>
                    </div>

                    <div>
                        <label for="note" class="block text-xs font-bold text-zinc-300 uppercase mb-1">Ghi chú (nếu có)</label>
                        <textarea id="note" name="note" rows="2" placeholder="Yêu cầu cụ thể, khung giờ nhận hàng..." class="w-full bg-zinc-950 border border-zinc-800 text-white p-3 rounded-xl text-sm placeholder:text-zinc-600 outline-none resize-none"></textarea>
                    </div>

                    <button type="submit" class="w-full bg-gold text-black font-extrabold text-sm uppercase py-4 rounded-xl hover-gold transition-all duration-300 flex justify-center items-center gap-2 cursor-pointer">
                        <i data-lucide="shopping-cart" class="w-4 h-4"></i>
                        <span>XÁC NHẬN ĐĂNG KÝ MUA NGAY</span>
                    </button>
                </form>

                <div id="success-modal" class="hidden absolute inset-0 bg-zinc-950 flex flex-col items-center justify-center text-center p-6 space-y-4">
                    <div class="w-12 h-12 rounded-full bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
                        <i data-lucide="check" class="w-6 h-6"></i>
                    </div>
                    <div class="space-y-1">
                        <h4 class="text-lg font-bold text-white">ĐĂNG KÝ THÀNH CÔNG!</h4>
                        <p class="text-xs text-zinc-300" id="success-msg"></p>
                    </div>
                    <button onclick="document.getElementById('success-modal').classList.add('hidden')" class="border border-zinc-800 text-zinc-400 px-4 py-2 rounded-lg text-xs">Quay lại</button>
                </div>
            </div>
        </div>
    </section>

    <!-- ==========================================
         10. CHÂN TRANG PHÁP LÝ (FOOTER)
         ========================================== -->
    <footer class="bg-black text-zinc-500 text-xs py-12 border-t border-zinc-900">
        <div class="max-w-7xl mx-auto px-4 text-center space-y-4">
            <p class="font-bold text-white text-sm">DJI VIỆT NAM AUTHORIZED SHOWROOM</p>
            <p>Showroom chính thức: 35A Nguyễn Gia Thiều, Hoàn Kiếm, Hà Nội</p>
            <p>Hotline hỗ trợ kỹ thuật / tư vấn Zalo: <strong class="text-gold font-bold">${config.hotline}</strong></p>
            <div class="w-20 h-0.5 bg-zinc-800 mx-auto"></div>
            <p>© 2026 DJI Việt Nam. Landing page mẫu được xây dựng tối ưu cho tỉ lệ chuyển đổi.</p>
        </div>
    </footer>

    <!-- ICON CHAT ZALO FLOATING -->
    <a href="https://zalo.me/${config.hotline.replace(/\s+/g, "")}" target="_blank" class="fixed bottom-6 right-6 z-40 bg-sky-500 text-white w-12 h-12 rounded-full flex items-center justify-center shadow-2xl hover:scale-110 active:scale-95 transition-all text-sm font-bold">
        Zalo
    </a>

    <script>
        // Khởi động các icon từ thư viện Lucide
        lucide.createIcons();

        // Đồng hồ đếm ngược (Mặc định: 2 giờ 14 phút 59 giây)
        let totalSeconds = (${config.durationLimit} * 60) - 1;
        const hoursBox = document.getElementById('hours-box');
        const minsBox = document.getElementById('mins-box');
        const secsBox = document.getElementById('secs-box');

        function updateCountdown() {
            if (totalSeconds <= 0) {
                totalSeconds = (${config.durationLimit} * 60);
            }
            const h = Math.floor(totalSeconds / 3600);
            const m = Math.floor((totalSeconds % 3600) / 60);
            const s = totalSeconds % 60;

            if (hoursBox) hoursBox.textContent = String(h).padStart(2, '0');
            if (minsBox) minsBox.textContent = String(m).padStart(2, '0');
            if (secsBox) secsBox.textContent = String(s).padStart(2, '0');
            totalSeconds--;
        }
        setInterval(updateCountdown, 1000);
        updateCountdown();

        // Xử lý gửi Form đặt hàng
        const orderForm = document.getElementById('order-form');
        const successModal = document.getElementById('success-modal');
        const successMsg = document.getElementById('success-msg');

        if (orderForm) {
            orderForm.addEventListener('submit', function(e) {
                e.preventDefault();
                const fullName = document.getElementById('fullName').value;
                const comboChoice = document.getElementById('comboChoice');
                const selectedText = comboChoice.options[comboChoice.selectedIndex].text;
                
                if (successMsg) {
                    successMsg.innerHTML = "Chúc mừng <strong>" + fullName + "</strong> đã giữ ưu đãi thành công.<br>Đơn hàng: <strong>" + selectedText + "</strong>.";
                }
                if (successModal) {
                    successModal.classList.remove('hidden');
                }
                orderForm.reset();
            });
        }
    </script>
</body>
</html>`;
  };

  // 12. Sao chép HTML vào Clipboard
  const handleCopyCode = () => {
    navigator.clipboard.writeText(getCompiledHTMLCode());
    alert("Đã sao chép toàn bộ mã nguồn index.html vào bộ nhớ đệm!");
  };

  // 13. Tải xuống file HTML
  const handleDownloadHTML = () => {
    const htmlContent = getCompiledHTMLCode();
    const blob = new Blob([htmlContent], { type: "text/html;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "index.html";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  // Format giá tiền tiện lợi
  const formatPriceVND = (price: number) => {
    return price.toLocaleString("vi-VN") + "đ";
  };

  return (
    <div className="min-h-screen bg-[#050505] text-zinc-100 flex flex-col font-sans select-none overflow-hidden">
      
      {/* HEADER BẢNG ĐIỀU KHIỂN & KHÔNG GIAN LÀM VIỆC */}
      <header className="bg-[#111111] border-b border-[#222222] px-6 py-4 flex flex-col sm:flex-row justify-between items-center gap-4 shrink-0 shadow-[0_4px_30px_rgba(0,0,0,0.5)]">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-gradient-to-tr from-[#D4AF37] to-yellow-300 rounded-xl text-black">
            <Flame className="w-6 h-6 stroke-[2.5]" />
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tight text-white flex items-center gap-2 font-display">
              LadiPage Live Customizer <span className="text-xs bg-[#050505] text-[#D4AF37] px-2 py-0.5 rounded-full border border-[#D4AF37]/20">DJI Pocket 4 Edition</span>
            </h1>
            <p className="text-xs text-zinc-500">Tự động biên dịch, xem trước đa kích thước và xuất file index.html chỉ với 1 click</p>
          </div>
        </div>

        {/* Nút hành động nhanh */}
        <div className="flex items-center gap-2">
          <a
            href="/dji_pocket4_ladipage.html"
            target="_blank"
            className="px-4 py-2 bg-[#050505] border border-[#222] hover:bg-[#1a1a1a] rounded-xl text-xs font-semibold flex items-center gap-2 transition-all text-zinc-300"
          >
            <ExternalLink className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>Xem File HTML Gốc</span>
          </a>
          <button 
            onClick={handleCopyCode}
            className="px-4 py-2 bg-[#050505] border border-[#D4AF37]/20 hover:bg-[#D4AF37]/10 text-[#D4AF37] rounded-xl text-xs font-semibold flex items-center gap-2 transition-all cursor-pointer"
          >
            <Copy className="w-3.5 h-3.5" />
            <span>Sao chép Code</span>
          </button>
          <button 
            onClick={handleDownloadHTML}
            className="px-4 py-2 bg-[#D4AF37] text-black font-bold rounded-xl text-xs flex items-center gap-2 hover:bg-[#C5A028] transition-all cursor-pointer shadow-lg shadow-[#D4AF37]/10"
          >
            <Download className="w-3.5 h-3.5 stroke-[2.5]" />
            <span>Tải file index.html</span>
          </button>
        </div>
      </header>

      {/* KHU VỰC TRUNG TÂM CHIA ĐÔI */}
      <div className="flex-1 flex flex-col lg:flex-row overflow-hidden">
        
        {/* PANEL TRÁI: BẢNG ĐIỀU KHIỂN SỬA ĐỔI NỘI DUNG */}
        <aside className="w-full lg:w-[460px] bg-[#111111] border-r border-[#222222] flex flex-col shrink-0 overflow-hidden">
          
          {/* THANH TAB TIÊU ĐỀ BẢNG ĐIỀU KHIỂN */}
          <div className="grid grid-cols-4 border-b border-[#222222] bg-[#050505] p-1 gap-1">
            <button
              onClick={() => setActiveTab("content")}
              className={`py-3 text-[11px] font-bold rounded-lg flex flex-col items-center justify-center gap-1 transition-all cursor-pointer ${
                activeTab === "content" ? "bg-[#1f1f1f] text-[#D4AF37] border border-[#D4AF37]/10" : "text-zinc-400 hover:text-zinc-200"
              }`}
            >
              <Settings className="w-4 h-4" />
              <span>Nội Dung</span>
            </button>
            <button
              onClick={() => setActiveTab("gifts")}
              className={`py-3 text-[11px] font-bold rounded-lg flex flex-col items-center justify-center gap-1 transition-all cursor-pointer ${
                activeTab === "gifts" ? "bg-[#1f1f1f] text-[#D4AF37] border border-[#D4AF37]/10" : "text-zinc-400 hover:text-zinc-200"
              }`}
            >
              <Gift className="w-4 h-4" />
              <span>Quà Tặng</span>
            </button>
            <button
              onClick={() => setActiveTab("crm")}
              className={`py-3 text-[11px] font-bold rounded-lg flex flex-col items-center justify-center gap-1 transition-all cursor-pointer relative ${
                activeTab === "crm" ? "bg-[#1f1f1f] text-[#D4AF37] border border-[#D4AF37]/10" : "text-zinc-400 hover:text-zinc-200"
              }`}
            >
              <Database className="w-4 h-4" />
              <span>CRM Đơn ({orders.length})</span>
              {orders.some(o => o.status === "Mới") && (
                <span className="absolute top-1 right-2 w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
              )}
            </button>
            <button
              onClick={() => setActiveTab("export")}
              className={`py-3 text-[11px] font-bold rounded-lg flex flex-col items-center justify-center gap-1 transition-all cursor-pointer ${
                activeTab === "export" ? "bg-[#1f1f1f] text-[#D4AF37] border border-[#D4AF37]/10" : "text-zinc-400 hover:text-zinc-200"
              }`}
            >
              <Code className="w-4 h-4" />
              <span>Xuất Code</span>
            </button>
          </div>

          {/* CHI TIẾT TỪNG TAB */}
          <div className="flex-1 overflow-y-auto p-5 space-y-6 scrollbar-thin scrollbar-thumb-zinc-800">
            
            {/* TAB 1: CẤU HÌNH THÔNG TIN SẢN PHẨM & LIÊN HỆ */}
            {activeTab === "content" && (
              <div className="space-y-5 animate-fadeIn">
                <div className="space-y-1.5 border-b border-zinc-800/80 pb-3">
                  <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-amber-400" />
                    Thông Tin Cơ Bản Sản Phẩm
                  </h3>
                  <p className="text-xs text-zinc-500">Chỉnh sửa nội dung hiển thị chính xác trên Ladipage</p>
                </div>

                {/* Tên sản phẩm */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-zinc-400 uppercase tracking-wide">Tên sản phẩm hiển thị</label>
                  <input
                    type="text"
                    value={config.productName}
                    onChange={(e) => setConfig({ ...config, productName: e.target.value })}
                    className="w-full bg-zinc-900 border border-zinc-800 focus:border-amber-400 rounded-xl px-4 py-3 text-sm text-white outline-none transition-all"
                  />
                </div>

                {/* Hotline & Zalo */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-zinc-400 uppercase tracking-wide">Hotline / Zalo liên hệ</label>
                  <input
                    type="text"
                    value={config.hotline}
                    onChange={(e) => setConfig({ ...config, hotline: e.target.value })}
                    placeholder="Ví dụ: 098 6467 014"
                    className="w-full bg-zinc-900 border border-zinc-800 focus:border-amber-400 rounded-xl px-4 py-3 text-sm text-white outline-none transition-all"
                  />
                  <p className="text-[10px] text-zinc-500">Khách hàng sẽ click gọi hoặc nhắn tin Zalo qua số này.</p>
                </div>

                {/* Bảng giá */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-zinc-400 uppercase tracking-wide">Giá ưu đãi (VND)</label>
                    <input
                      type="number"
                      value={config.discountPrice}
                      onChange={(e) => setConfig({ ...config, discountPrice: parseInt(e.target.value) || 0 })}
                      className="w-full bg-zinc-900 border border-zinc-800 focus:border-amber-400 rounded-xl px-4 py-3 text-sm text-white outline-none transition-all"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-zinc-400 uppercase tracking-wide">Giá gốc thị trường</label>
                    <input
                      type="number"
                      value={config.originalPrice}
                      onChange={(e) => setConfig({ ...config, originalPrice: parseInt(e.target.value) || 0 })}
                      className="w-full bg-zinc-900 border border-zinc-800 focus:border-amber-400 rounded-xl px-4 py-3 text-sm text-white outline-none transition-all"
                    />
                  </div>
                </div>

                {/* Tông màu chủ đạo */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-zinc-400 uppercase tracking-wide block">Tông màu chủ đạo Ladipage</label>
                  <div className="grid grid-cols-4 gap-2">
                    {[
                      { key: "gold", label: "Vàng Gold", color: "bg-[#dfb33a]" },
                      { key: "red", label: "Đỏ Ruby", color: "bg-red-500" },
                      { key: "blue", label: "Xanh dương", color: "bg-sky-400" },
                      { key: "green", label: "Xanh lục", color: "bg-emerald-400" }
                    ].map((theme) => (
                      <button
                        key={theme.key}
                        onClick={() => setConfig({ ...config, colorTheme: theme.key as any })}
                        className={`p-2 rounded-xl border flex flex-col items-center gap-1 transition-all cursor-pointer ${
                          config.colorTheme === theme.key 
                            ? "border-white bg-zinc-800" 
                            : "border-zinc-800 bg-zinc-900/50 hover:bg-zinc-900"
                        }`}
                      >
                        <span className={`w-4 h-4 rounded-full ${theme.color}`}></span>
                        <span className="text-[10px] text-zinc-300">{theme.label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Thông số bổ sung */}
                <div className="space-y-4 pt-3 border-t border-zinc-800/80">
                  <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-wider">Thông số phụ trợ kỹ thuật</h4>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-zinc-500 uppercase">Độ phân giải video</label>
                      <input
                        type="text"
                        value={config.videoResolution}
                        onChange={(e) => setConfig({ ...config, videoResolution: e.target.value })}
                        className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-2 text-xs text-white outline-none"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-zinc-500 uppercase">Thời gian sạc nhanh</label>
                      <input
                        type="text"
                        value={config.chargingTime}
                        onChange={(e) => setConfig({ ...config, chargingTime: e.target.value })}
                        className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-2 text-xs text-white outline-none"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-zinc-500 uppercase">Thời gian đếm ngược ưu đãi (Phút)</label>
                    <input
                      type="number"
                      value={config.durationLimit}
                      onChange={(e) => setConfig({ ...config, durationLimit: parseInt(e.target.value) || 60 })}
                      className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-2 text-xs text-white outline-none"
                    />
                  </div>
                </div>

              </div>
            )}

            {/* TAB 2: QUẢN LÝ QUÀ TẶNG KÈM THEO */}
            {activeTab === "gifts" && (
              <div className="space-y-5 animate-fadeIn">
                <div className="space-y-1.5 border-b border-zinc-800 pb-3">
                  <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
                    <Gift className="w-4 h-4 text-amber-400" />
                    Bộ Quà Tặng Đính Kèm
                  </h3>
                  <p className="text-xs text-zinc-500">Chỉnh sửa giá trị, tiêu đề và chi tiết quà tặng để tăng tỷ lệ chốt đơn</p>
                </div>

                <div className="space-y-4">
                  {gifts.map((gift, idx) => (
                    <div key={gift.id} className="bg-zinc-900/50 border border-zinc-850 p-4 rounded-2xl space-y-3 relative group">
                      <span className="absolute top-3 right-4 bg-zinc-800 text-zinc-400 text-[10px] font-bold px-2 py-0.5 rounded-full">
                        Quà {idx + 1}
                      </span>
                      
                      {/* Tiêu đề quà */}
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-zinc-500 uppercase">Tên món quà</label>
                        <input
                          type="text"
                          value={gift.title}
                          onChange={(e) => handleUpdateGift(gift.id, "title", e.target.value)}
                          className="w-full bg-zinc-950 border border-zinc-800 focus:border-amber-400 rounded-xl px-3 py-2 text-xs text-white outline-none"
                        />
                      </div>

                      {/* Giá trị món quà */}
                      <div className="grid grid-cols-12 gap-3">
                        <div className="col-span-8 space-y-1">
                          <label className="text-[10px] font-bold text-zinc-500 uppercase">Mô tả ngắn</label>
                          <input
                            type="text"
                            value={gift.desc}
                            onChange={(e) => handleUpdateGift(gift.id, "desc", e.target.value)}
                            className="w-full bg-zinc-950 border border-zinc-800 focus:border-amber-400 rounded-xl px-3 py-2 text-xs text-white outline-none"
                          />
                        </div>
                        <div className="col-span-4 space-y-1">
                          <label className="text-[10px] font-bold text-zinc-500 uppercase">Trị giá</label>
                          <input
                            type="text"
                            value={gift.val}
                            onChange={(e) => handleUpdateGift(gift.id, "val", e.target.value)}
                            className="w-full bg-zinc-950 border border-zinc-800 focus:border-amber-400 rounded-xl px-3 py-2 text-xs text-white outline-none"
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="bg-zinc-900/30 border border-dashed border-zinc-800 p-4 rounded-xl text-center text-xs text-zinc-500">
                  <p>Mặc định hiển thị 4 quà tặng tối ưu nhất. Tổng trị giá quà tặng sẽ tự động được cộng dồn và hiển thị nổi bật ở khu vực giá bán.</p>
                </div>
              </div>
            )}

            {/* TAB 3: DANH SÁCH KHÁCH HÀNG ĐĂNG KÝ (CRM CỤC BỘ) */}
            {activeTab === "crm" && (
              <div className="space-y-4 animate-fadeIn">
                <div className="space-y-1.5 border-b border-zinc-800 pb-3 flex justify-between items-center">
                  <div>
                    <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
                      <Database className="w-4 h-4 text-emerald-400" />
                      Danh Sách Đơn Hàng Đã Đăng Ký
                    </h3>
                    <p className="text-xs text-zinc-500">Đơn hàng của khách điền thử trong live preview</p>
                  </div>
                  
                  <button 
                    onClick={() => setOrders([])}
                    className="text-xs text-red-400 hover:text-red-300 font-semibold cursor-pointer"
                  >
                    Xóa sạch
                  </button>
                </div>

                {orders.length === 0 ? (
                  <div className="text-center py-12 space-y-2">
                    <Database className="w-10 h-10 text-zinc-700 mx-auto" />
                    <p className="text-sm text-zinc-400 font-medium">Chưa có đơn đăng ký thử nào</p>
                    <p className="text-xs text-zinc-600 max-w-xs mx-auto">Hãy cuộn xuống chân trang của Live Preview bên phải, điền form đặt hàng và trải nghiệm thực tế đơn đổ về đây!</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {orders.map((ord) => (
                      <div key={ord.id} className="bg-zinc-900 border border-zinc-800 p-4 rounded-2xl space-y-2.5 relative">
                        <span className="absolute top-3.5 right-4 bg-emerald-500/10 text-emerald-400 text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded">
                          {ord.status}
                        </span>
                        
                        <div className="space-y-0.5">
                          <p className="text-xs text-zinc-500 font-medium">{ord.time}</p>
                          <h4 className="text-sm font-bold text-white flex items-center gap-1.5">
                            <User className="w-3.5 h-3.5 text-zinc-400" />
                            {ord.fullName}
                          </h4>
                        </div>

                        <div className="space-y-1 text-xs text-zinc-300 bg-zinc-950 p-2.5 rounded-xl border border-zinc-850">
                          <p><strong className="text-zinc-500 font-medium">SĐT/Zalo:</strong> <span className="text-amber-400 font-bold">{ord.phoneNumber}</span></p>
                          <p><strong className="text-zinc-500 font-medium">Địa chỉ:</strong> {ord.address}</p>
                          <p><strong className="text-zinc-500 font-medium">Gói chọn:</strong> {ord.comboChoice}</p>
                          {ord.note && <p><strong className="text-zinc-500 font-medium">Ghi chú:</strong> <span className="italic">"{ord.note}"</span></p>}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* TAB 4: XUẤT CODE & EXPORT FILE */}
            {activeTab === "export" && (
              <div className="space-y-5 animate-fadeIn">
                <div className="space-y-1.5 border-b border-zinc-800 pb-3">
                  <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
                    <Code className="w-4 h-4 text-[#D4AF37]" />
                    Xuất Bản & Lấy Mã Nguồn
                  </h3>
                  <p className="text-xs text-zinc-500">Sử dụng file index.html được cá nhân hóa trọn vẹn</p>
                </div>

                <div className="space-y-3">
                  <button 
                    onClick={handleDownloadHTML}
                    className="w-full bg-[#D4AF37] text-black font-extrabold py-3.5 rounded-xl hover:bg-[#C5A028] transition-all flex justify-center items-center gap-2.5 cursor-pointer shadow-lg shadow-[#D4AF37]/10"
                  >
                    <Download className="w-5 h-5 stroke-[2.5]" />
                    <span>TẢI VỀ FILE INDEX.HTML</span>
                  </button>

                  <button 
                    onClick={handleCopyCode}
                    className="w-full bg-zinc-900 border border-zinc-800 hover:bg-zinc-800 text-white font-bold py-3.5 rounded-xl transition-all flex justify-center items-center gap-2.5 cursor-pointer"
                  >
                    <Copy className="w-4.5 h-4.5 text-zinc-400" />
                    <span>SAO CHÉP MÃ NGUỒN HTML</span>
                  </button>
                </div>

                <div className="bg-zinc-900/60 p-4 rounded-2xl border border-zinc-800 space-y-3">
                  <h5 className="text-xs font-bold text-white flex items-center gap-1.5">
                    <Info className="w-4 h-4 text-[#D4AF37]" />
                    Hướng dẫn sử dụng chi tiết:
                  </h5>
                  <ol className="list-decimal list-inside space-y-2 text-xs text-zinc-400 leading-relaxed">
                    <li>Sau khi tải file <code className="text-[#D4AF37] font-mono font-semibold bg-zinc-950 px-1 py-0.5 rounded">index.html</code> về máy tính.</li>
                    <li>Bạn có thể nháy đúp chuột để mở xem trực tiếp trên trình duyệt ngoại tuyến ngay lập tức.</li>
                    <li>Tải file này lên Hosting cá nhân hoặc đấu nối trực tiếp vào các nền tảng Ladipage của bạn để chạy quảng cáo TikTok, Facebook.</li>
                    <li>Code đã được tối ưu hóa sẵn CDN Tailwind, Lucide Icons, tải nhanh thần tốc.</li>
                  </ol>
                </div>

                {/* Hộp xem trước code thu gọn */}
                <div className="space-y-2">
                  <p className="text-xs font-bold text-zinc-400 uppercase tracking-wide">Mã nguồn xem trước:</p>
                  <pre className="w-full h-40 bg-zinc-950 border border-zinc-900 rounded-xl p-3 text-[10px] text-zinc-500 overflow-y-auto font-mono scrollbar-thin">
                    {getCompiledHTMLCode()}
                  </pre>
                </div>
              </div>
            )}

          </div>

          {/* CHÂN PANEL TRÁI */}
          <div className="border-t border-[#222222] bg-[#050505] px-5 py-4 text-center text-[10px] text-zinc-600">
            Showroom DJI Pocket 4 Việt Nam • Hotline: {config.hotline}
          </div>
        </aside>

        {/* PANEL PHẢI: KHÔNG GIAN PREVIEW SẢN PHẨM HOẠT ĐỘNG HOÀN TOÀN TỰ ĐỘNG */}
        <main className="flex-1 bg-[#050505] flex flex-col overflow-hidden relative">
          
          {/* THANH ĐIỀU CHỈNH KHUNG XEM TRƯỚC (SIZE PREVIEWER) */}
          <div className="bg-[#111111] border-b border-[#222222] px-6 py-3 flex justify-between items-center shrink-0">
            <div className="flex items-center gap-2 text-xs font-semibold text-zinc-400">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
              <span>Chế độ Live Preview tự động đồng bộ</span>
            </div>

            {/* Trình lựa chọn kích thước màn hình */}
            <div className="bg-[#050505] p-0.5 rounded-xl border border-[#222222] flex items-center gap-1">
              <button
                onClick={() => setDeviceMode("mobile")}
                className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 text-xs font-bold transition-all cursor-pointer ${
                  deviceMode === "mobile" ? "bg-zinc-800 text-[#D4AF37] border border-[#D4AF37]/10" : "text-zinc-500 hover:text-zinc-300"
                }`}
                title="Xem trên điện thoại"
              >
                <Smartphone className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Di động</span>
              </button>
              <button
                onClick={() => setDeviceMode("tablet")}
                className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 text-xs font-bold transition-all cursor-pointer ${
                  deviceMode === "tablet" ? "bg-zinc-800 text-[#D4AF37] border border-[#D4AF37]/10" : "text-zinc-500 hover:text-zinc-300"
                }`}
                title="Xem trên máy tính bảng"
              >
                <Tablet className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Tablet</span>
              </button>
              <button
                onClick={() => setDeviceMode("desktop")}
                className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 text-xs font-bold transition-all cursor-pointer ${
                  deviceMode === "desktop" ? "bg-zinc-800 text-[#D4AF37] border border-[#D4AF37]/10" : "text-zinc-500 hover:text-zinc-300"
                }`}
                title="Xem trên máy tính để bàn"
              >
                <Monitor className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Desktop</span>
              </button>
            </div>
          </div>

          {/* VÙNG CHỨA MÀN PREVIEW */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-8 flex justify-center items-start scrollbar-thin scrollbar-thumb-zinc-800">
            
            {/* FRAME TRÌNH DIỄN MOBILE (IPHONE STYLE) */}
            {deviceMode === "mobile" && (
              <div className="w-[375px] min-h-[750px] bg-black border-[12px] border-zinc-900 rounded-[50px] shadow-[0_25px_60px_-15px_rgba(0,0,0,0.9)] relative overflow-hidden flex flex-col my-4">
                
                {/* Loa thoại & Camera trước của điện thoại (Notch) */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-40 h-6 bg-zinc-900 rounded-b-2xl z-50 flex items-center justify-center">
                  <div className="w-12 h-1 bg-zinc-800 rounded-full mb-1"></div>
                </div>

                {/* Nội dung thực sự của Ladipage */}
                <div className="flex-1 overflow-y-auto overflow-x-hidden scrollbar-none pt-4 bg-[#050505] text-zinc-100 flex flex-col pb-24">
                  {renderLadipageContent()}
                </div>
              </div>
            )}

            {/* FRAME TRÌNH DIỄN TABLET (IPAD STYLE) */}
            {deviceMode === "tablet" && (
              <div className="w-[768px] min-h-[960px] bg-black border-[16px] border-zinc-900 rounded-[40px] shadow-[0_25px_60px_-15px_rgba(0,0,0,0.9)] relative overflow-hidden flex flex-col my-4">
                <div className="flex-1 overflow-y-auto overflow-x-hidden bg-[#050505] text-zinc-100 flex flex-col">
                  {renderLadipageContent()}
                </div>
              </div>
            )}

            {/* FRAME TRÌNH DIỄN DESKTOP (FULL SIZE) */}
            {deviceMode === "desktop" && (
              <div className="w-full max-w-5xl bg-[#050505] border border-zinc-800 rounded-3xl shadow-2xl overflow-hidden flex flex-col my-4">
                <div className="bg-zinc-950 px-4 py-2 flex items-center gap-1.5 border-b border-zinc-850 shrink-0">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-500/80"></span>
                  <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80"></span>
                  <span className="w-2.5 h-2.5 rounded-full bg-green-500/80"></span>
                  <span className="text-[10px] text-zinc-600 font-mono ml-4">https://landing.dji.vn/pocket-4-standard-combo</span>
                </div>
                <div className="flex-1 overflow-y-auto overflow-x-hidden max-h-[700px] text-zinc-100 flex flex-col">
                  {renderLadipageContent()}
                </div>
              </div>
            )}

          </div>

        </main>

      </div>

    </div>
  );

  // HÀM RENDER NỘI DUNG LẬP TRÌNH CHO LADIPAGE (DYNAMIC COMPONENT)
  function renderLadipageContent() {
    const totalGiftsVal = gifts.reduce((acc, curr) => {
      const numeric = parseInt(curr.val.replace(/\D/g, ""));
      return isNaN(numeric) ? acc : acc + numeric;
    }, 0);

    return (
      <div className="w-full text-zinc-100 text-left relative selection:bg-amber-400 selection:text-black">
        
        {/* 1. THANH ANNOUNCEMENT BAR */}
        <div className={`bg-gradient-to-r ${config.colorTheme === "gold" ? "from-yellow-600 via-yellow-500 to-amber-700" : config.colorTheme === "red" ? "from-red-600 via-rose-500 to-red-700" : config.colorTheme === "blue" ? "from-sky-600 via-blue-500 to-indigo-700" : "from-emerald-600 via-emerald-500 to-teal-700"} text-white py-2 px-3 text-center text-[10px] sm:text-xs font-semibold tracking-wide flex justify-center items-center gap-1.5 z-20 relative`}>
          <Sparkles className="w-3.5 h-3.5 text-white animate-bounce shrink-0" />
          <span>GIẢM GIÁ 25% + BỘ QUÀ TẶNG {(totalGiftsVal > 0 ? (totalGiftsVal / 1000000).toFixed(1) + "TR" : "2.5TR")} CHỈ HÔM NAY!</span>
        </div>

        {/* 2. HEADER */}
        <header className="border-b border-zinc-900 bg-black/90 backdrop-blur-md sticky top-0 z-30 px-4 py-3 flex justify-between items-center">
          <div className="flex items-center gap-1.5">
            <span className={`bg-white text-black font-extrabold px-1.5 py-0.5 rounded text-[11px] tracking-wider`}>DJI</span>
            <span className="font-bold text-white text-sm tracking-tight">POCKET 4</span>
          </div>
          <div className="flex items-center gap-2">
            <a href={`tel:${config.hotline}`} className="flex items-center gap-1 text-[11px] text-zinc-400 font-medium hover:text-white transition-all">
              <Phone className={`w-3 h-3 ${currentTheme.primary}`} />
              <span className="hidden sm:inline">{config.hotline}</span>
            </a>
            <a href="#booking-form-prev" className={`${currentTheme.bgPrimary} ${currentTheme.bgHover} text-black font-extrabold px-3 py-1.5 rounded-full text-[10px] tracking-wide flex items-center gap-1 transition-all`}>
              <span>MUA NGAY</span>
              <ArrowRight className="w-3 h-3" />
            </a>
          </div>
        </header>

        {/* 3. HERO SECTION */}
        <section className="relative pt-8 pb-14 px-4 overflow-hidden bg-gradient-to-b from-zinc-950 via-zinc-900 to-zinc-950">
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 rounded-full bg-yellow-500/5 blur-[60px] pointer-events-none"></div>

          <div className="space-y-5 text-center max-w-lg mx-auto relative z-10">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-[10px] text-zinc-300 font-medium">
              <span className={`w-1.5 h-1.5 rounded-full ${currentTheme.bgPrimary} animate-ping`}></span>
              Giải pháp tối ưu của Content Creator
            </span>
            
            <h1 className="text-2xl sm:text-3.5xl font-extrabold tracking-tight text-white leading-tight">
              {config.productName.split("Combo")[0]} <br/>
              <span className={`text-transparent bg-clip-text bg-gradient-to-r ${currentTheme.gradient}`}>Standard Combo</span>
            </h1>
            
            <p className="text-zinc-400 text-xs sm:text-sm max-w-sm mx-auto leading-relaxed">
              Thiết bị ghi hình chống rung cơ học 3 trục đỉnh cao bỏ túi. Lựa chọn hoàn hảo để quay Vlogs, TikTok, xây kênh thương hiệu cá nhân.
            </p>

            {/* Highlight specs */}
            <div className="grid grid-cols-2 gap-2 max-w-xs mx-auto text-left text-[11px] text-zinc-300">
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className={`w-4 h-4 ${currentTheme.primary} shrink-0`} />
                <span>Cảm biến 1-inch CMOS</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className={`w-4 h-4 ${currentTheme.primary} shrink-0`} />
                <span>Màn hình xoay 2"</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className={`w-4 h-4 ${currentTheme.primary} shrink-0`} />
                <span>Chống rung 3 trục cơ</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className={`w-4 h-4 ${currentTheme.primary} shrink-0`} />
                <span>ActiveTrack 7.0 AI</span>
              </div>
            </div>

            {/* CTA */}
            <div className="pt-3 flex flex-col gap-2.5 max-w-xs mx-auto">
              <a href="#booking-form-prev" className={`w-full ${currentTheme.bgPrimary} ${currentTheme.bgHover} text-black font-extrabold py-3 rounded-xl text-xs tracking-wide flex justify-center items-center gap-2 shadow-lg transition-all`}>
                <span>XEM ƯU ĐÃI ĐẶC BIỆT 25%</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a href={`https://zalo.me/${config.hotline.replace(/\s+/g, "")}`} target="_blank" className="w-full border border-zinc-800 bg-zinc-900/50 hover:bg-zinc-900 text-white font-semibold py-3 rounded-xl text-xs flex justify-center items-center gap-1.5 transition-all">
                <span>Tư vấn qua Zalo</span>
              </a>
            </div>

            {/* Hình ảnh */}
            <div className="pt-8 relative flex justify-center">
              <div className="relative w-full max-w-[280px]">
                <div className={`absolute -inset-1 bg-gradient-to-tr ${config.colorTheme === "gold" ? "from-yellow-500/20" : config.colorTheme === "red" ? "from-red-500/20" : config.colorTheme === "blue" ? "from-sky-500/20" : "from-emerald-500/20"} to-transparent rounded-2xl blur-xl`}></div>
                <div className="relative bg-zinc-900 border border-zinc-800 p-2.5 rounded-2xl">
                  <img src="/src/assets/images/dji_pocket4_hero_1782999132304.jpg" alt="DJI Pocket 4" className="w-full h-auto rounded-xl object-cover shadow-xl" />
                  
                  {/* Badge đè */}
                  <div className="absolute -bottom-2 -left-2 bg-zinc-950 border border-zinc-850 p-2 rounded-xl flex items-center gap-1.5 shadow-lg">
                    <Video className={`w-4.5 h-4.5 ${currentTheme.primary}`} />
                    <div className="text-[9px] text-left">
                      <p className="text-zinc-500 font-bold">ĐỘ PHÂN GIẢI</p>
                      <p className="font-extrabold text-white">{config.videoResolution}</p>
                    </div>
                  </div>

                  <div className="absolute -top-2 -right-2 bg-zinc-950 border border-zinc-850 p-2 rounded-xl flex items-center gap-1.5 shadow-lg">
                    <Clock className={`w-4.5 h-4.5 ${currentTheme.primary}`} />
                    <div className="text-[9px] text-left">
                      <p className="text-zinc-500 font-bold">SẠC PIN</p>
                      <p className="font-extrabold text-white">{config.chargingTime}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* 4. PROBLEMS SECTION */}
        <section className="py-14 px-4 bg-zinc-950 border-t border-b border-zinc-900">
          <div className="max-w-md mx-auto space-y-8">
            <div className="text-center space-y-2">
              <span className={`text-xs ${currentTheme.primary} font-bold tracking-wider uppercase`}>Gặp khó khi làm video?</span>
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white">Bạn Có Gặp Những Vấn Đề Này?</h2>
              <div className={`w-12 h-0.5 ${currentTheme.bgPrimary} mx-auto rounded-full`}></div>
            </div>

            <div className="space-y-3.5">
              {[
                {
                  icon: <Frown className="w-5 h-5 text-red-500" />,
                  title: "Lỉnh kỉnh thiết bị cồng kềnh",
                  desc: "Chân máy to nặng, máy ảnh DSLR lắp ráp mất 15 phút rườm rà khiến cảm hứng quay phim bay mất."
                },
                {
                  icon: <Activity className="w-5 h-5 text-red-500" />,
                  title: "Video bị rung bần bật khi vừa đi vừa nói",
                  desc: "Camera điện thoại quay vlogs vừa di chuyển vừa cầm tay giật cục làm khán giả khó chịu và vuốt qua."
                },
                {
                  icon: <CloudLightning className="w-5 h-5 text-red-500" />,
                  title: "Quay đêm tối loang lổ hạt nhiễu (Noise)",
                  desc: "Góc quán cafe tối hay phố phường lên đèn qua điện thoại xám xịt, mờ ảo thiếu thẩm mỹ nghiêm trọng."
                }
              ].map((prob, i) => (
                <div key={i} className="bg-zinc-900/40 border border-zinc-850 p-4 rounded-xl flex gap-3.5 hover:border-zinc-800 transition-all">
                  <div className="p-2 bg-red-500/5 rounded-lg shrink-0 h-fit">
                    {prob.icon}
                  </div>
                  <div className="space-y-0.5 text-left">
                    <h4 className="text-xs sm:text-sm font-bold text-white">{prob.title}</h4>
                    <p className="text-zinc-400 text-[11px] leading-relaxed">{prob.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. SOLUTIONS SECTION */}
        <section className="py-14 px-4 bg-zinc-900/10">
          <div className="max-w-md mx-auto space-y-6">
            <span className={`text-xs ${currentTheme.primary} font-bold uppercase tracking-wider block text-center sm:text-left`}>Giải pháp đột phá</span>
            <h2 class="text-xl sm:text-2xl font-bold text-white text-center sm:text-left leading-snug">
              DJI Pocket 4 - Đưa Chất Lượng Clip Lên Tầm Cao Mới!
            </h2>
            <p className="text-zinc-300 text-xs leading-relaxed text-center sm:text-left">
              Chỉ nằm trọn trong lòng bàn tay nhưng sức mạnh sánh ngang máy quay lớn. Việc của bạn chỉ là bật máy, diễn xuất tự tin, DJI Pocket 4 sẽ lo toàn bộ khâu chống rung, bám theo chủ thể và lọc âm vượt trội.
            </p>

            <div className="relative flex justify-center py-4">
              <div className="relative w-full max-w-[280px]">
                <div className="absolute inset-0 bg-yellow-500/5 rounded-2xl blur-lg"></div>
                <div className="relative border border-zinc-800 bg-zinc-950 p-2.5 rounded-2xl">
                  <img src="/src/assets/images/dji_pocket4_creator_1782999146463.jpg" alt="Creator using DJI" className="w-full h-auto rounded-xl object-cover" />
                  <div className="absolute -bottom-3 right-4 bg-amber-400 text-black px-3 py-1 rounded-full font-extrabold text-[10px] shadow-lg flex items-center gap-1">
                    <span>Quay một mình cực dễ!</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-3 pt-3 text-left">
              <div className="flex gap-2 text-xs">
                <span className={`w-5 h-5 rounded-full ${config.colorTheme === "gold" ? "bg-amber-400/20 text-amber-400" : config.colorTheme === "red" ? "bg-red-500/20 text-red-500" : config.colorTheme === "blue" ? "bg-sky-400/20 text-sky-400" : "bg-emerald-400/20 text-emerald-400"} flex items-center justify-center font-bold shrink-0 mt-0.5`}>✓</span>
                <p className="text-zinc-300"><strong className="text-white">Khởi động 1 giây:</strong> Chỉ cần xoay nhẹ màn hình là máy bật, bắt trọn từng khoảnh khắc cảm xúc chân thực nhất.</p>
              </div>
              <div className="flex gap-2 text-xs">
                <span className={`w-5 h-5 rounded-full ${config.colorTheme === "gold" ? "bg-amber-400/20 text-amber-400" : config.colorTheme === "red" ? "bg-red-500/20 text-red-500" : config.colorTheme === "blue" ? "bg-sky-400/20 text-sky-400" : "bg-emerald-400/20 text-emerald-400"} flex items-center justify-center font-bold shrink-0 mt-0.5`}>✓</span>
                <p className="text-zinc-300"><strong className="text-white">ActiveTrack 7.0 AI:</strong> Khóa cứng gương mặt, đi dạo phố chạy nhảy máy vẫn tự căn góc bám đuổi mượt mà.</p>
              </div>
            </div>
          </div>
        </section>

        {/* 6. BENEFITS SECTION */}
        <section className="py-14 px-4 bg-zinc-950 border-t border-b border-zinc-900">
          <div className="max-w-md mx-auto space-y-8">
            <div className="text-center space-y-2">
              <span className={`text-xs ${currentTheme.primary} font-bold uppercase tracking-wider`}>Nâng cấp phần cứng</span>
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white">Tính Năng Vượt Trội</h2>
              <div className={`w-12 h-0.5 ${currentTheme.bgPrimary} mx-auto rounded-full`}></div>
            </div>

            <div className="grid grid-cols-1 gap-4 text-left">
              {[
                {
                  icon: <Shield className="w-5 h-5" />,
                  title: "Chống Rung Cơ Học 3 Trục",
                  desc: "Sử dụng động cơ motor siêu nhỏ triệt tiêu rung giật tuyệt đối khi vừa chạy vừa nói."
                },
                {
                  icon: <Eye className="w-5 h-5" />,
                  title: "Cảm Biến 1-inch CMOS Cực Khủng",
                  desc: "Thu nhận ánh sáng vượt trội, xóa phông mịn màng vật lý, thách thức màn đêm."
                },
                {
                  icon: <RefreshCw className="w-5 h-5" />,
                  title: "Màn Hình Xoay 2-inch Cảm Ứng",
                  desc: "Xoay ngang sang quay 16:9 Youtube, xoay dọc sang 9:16 TikTok chỉ trong nửa giây."
                }
              ].map((b, i) => (
                <div key={i} className="bg-zinc-900/50 border border-zinc-850 p-4.5 rounded-xl space-y-2 hover:border-zinc-800 transition-all">
                  <div className={`w-9 h-9 rounded-lg bg-zinc-950 text-gold border border-zinc-850 flex items-center justify-center`}>
                    <span className={currentTheme.primary}>{b.icon}</span>
                  </div>
                  <h4 className="text-xs sm:text-sm font-bold text-white">{b.title}</h4>
                  <p className="text-zinc-400 text-[11px] leading-relaxed">{b.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 7. COMBO & OFFERS */}
        <section className="py-14 px-4 bg-zinc-900/20">
          <div className="max-w-md mx-auto space-y-8">
            <div className="text-center space-y-2">
              <span className={`text-xs ${currentTheme.primary} font-bold uppercase tracking-wider`}>Ưu đãi khẩn cấp</span>
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white">Standard Combo Mở Bán</h2>
              <div className={`w-12 h-0.5 ${currentTheme.bgPrimary} mx-auto rounded-full`}></div>
            </div>

            {/* Cột Combo máy */}
            <div className="bg-zinc-950 border border-zinc-850 p-5 rounded-2xl space-y-4 text-left">
              <h3 className="text-sm sm:text-base font-bold text-white flex items-center gap-1.5">
                <span className={`w-2 h-2 rounded-full ${currentTheme.bgPrimary}`}></span>
                Bộ DJI Pocket 4 Standard Combo
              </h3>
              <p className="text-zinc-400 text-[11px] leading-relaxed">
                Combo gốc bao gồm thân máy, cáp sạc Type-C, và bao đựng bảo vệ chống xước gọn gàng tiện lợi.
              </p>
              <div className="rounded-xl overflow-hidden border border-zinc-900">
                <img src="/src/assets/images/dji_pocket4_combo_1782999162246.jpg" alt="DJI combo package" className="w-full h-40 object-cover" />
              </div>
            </div>

            {/* Khung quà tặng */}
            <div className={`bg-gradient-to-br from-zinc-900 to-black border-2 ${currentTheme.borderPrimary} p-5 rounded-2xl space-y-5 text-left relative`}>
              <div className={`absolute -top-1.5 right-6 ${currentTheme.bgPrimary} text-black text-[9px] font-black px-3 py-0.5 rounded-b`}>
                ƯU ĐÃI HÔM NAY
              </div>

              <h4 className="text-xs sm:text-sm font-bold text-white">Quà Tặng Giới Hạn Tích Hợp Sẵn:</h4>
              <div className="space-y-2.5">
                {gifts.map((g) => (
                  <div key={g.id} className="flex items-center gap-3 bg-zinc-950 p-2.5 rounded-xl border border-zinc-900">
                    <div className={`w-8 h-8 rounded bg-zinc-900 flex items-center justify-center shrink-0`}>
                      <Gift className={`w-4 h-4 ${currentTheme.primary}`} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <h5 className="text-[11px] font-bold text-white truncate">{g.title}</h5>
                      <p className="text-[10px] text-zinc-500 truncate">{g.desc} ({g.val})</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Bảng giá */}
              <div className="bg-black border border-zinc-900 p-3.5 rounded-xl text-center space-y-1">
                <p className="text-zinc-500 line-through text-[11px] font-semibold">Giá niêm yết: {formatPriceVND(config.originalPrice)}</p>
                <p className={`text-[9px] ${currentTheme.primary} font-bold uppercase tracking-wider`}>Khách hàng mua hôm nay chỉ cần trả:</p>
                <p className="text-2xl font-extrabold text-white font-display">
                  {formatPriceVND(config.discountPrice)}
                </p>
              </div>

              {/* Countdown */}
              <div className="pt-3 border-t border-zinc-800 text-center space-y-1.5">
                <p className="text-[10px] text-zinc-400">Số lượng quà tặng sắp hết! Ưu đãi kết thúc trong:</p>
                <div className="flex justify-center items-center gap-2">
                  <div className="bg-zinc-800 text-white font-extrabold text-xs px-2 py-1 rounded">{h}</div>
                  <span className={`font-bold text-xs ${currentTheme.primary}`}>:</span>
                  <div className="bg-zinc-800 text-white font-extrabold text-xs px-2 py-1 rounded">{m}</div>
                  <span className={`font-bold text-xs ${currentTheme.primary}`}>:</span>
                  <div className="bg-zinc-800 text-white font-extrabold text-xs px-2 py-1 rounded">{s}</div>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* 8. TESTIMONIALS SECTION */}
        <section className="py-14 px-4 bg-zinc-950 border-t border-b border-zinc-900">
          <div className="max-w-md mx-auto space-y-8 text-left">
            <div className="text-center space-y-2">
              <span className={`text-xs ${currentTheme.primary} font-bold uppercase tracking-wider`}>Nhận xét thực tế</span>
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white">Được Hàng Nghìn Creator Tin Dùng</h2>
              <div className={`w-12 h-0.5 ${currentTheme.bgPrimary} mx-auto rounded-full`}></div>
            </div>

            <div className="space-y-4">
              <div className="bg-zinc-900/30 border border-zinc-850 p-4 rounded-xl space-y-3">
                <p className="text-zinc-300 text-xs italic leading-relaxed">
                  "Quay vlogs ẩm thực tối dạo phố cực trong và nét. Cảm biến 1-inch xử lý thiếu sáng đỉnh chóp không dính tí noise nào luôn!"
                </p>
                <div className="flex items-center gap-2 pt-2 border-t border-zinc-850/60">
                  <div className={`w-8 h-8 rounded-full ${currentTheme.bgPrimary} text-black font-extrabold flex items-center justify-center text-xs shrink-0`}>N</div>
                  <div>
                    <h5 className="text-[11px] font-bold text-white">Thành Nam</h5>
                    <p className="text-[9px] text-zinc-500">Kênh Review Thức Ăn (120k follower)</p>
                  </div>
                </div>
              </div>

              <div className="bg-zinc-900/30 border border-zinc-850 p-4 rounded-xl space-y-3">
                <p className="text-zinc-300 text-xs italic leading-relaxed">
                  "Trước tự quay 1 mình lo lệch khung hình, giờ bật ActiveTrack 7.0 lên nó tự khóa và bám theo mặt mình nhạy dã man. Quay phố xá mượt như bay."
                </p>
                <div className="flex items-center gap-2 pt-2 border-t border-zinc-850/60">
                  <div className={`w-8 h-8 rounded-full ${currentTheme.bgPrimary} text-black font-extrabold flex items-center justify-center text-xs shrink-0`}>M</div>
                  <div>
                    <h5 className="text-[11px] font-bold text-white">Mai Anh</h5>
                    <p className="text-[9px] text-zinc-500">TikTok Daily Creator (Triệu view)</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 9. POLICIES SECTION */}
        <section className="py-10 bg-zinc-900/40 border-b border-zinc-900 px-4">
          <div className="max-w-md mx-auto grid grid-cols-2 gap-4 text-center">
            <div className="space-y-1 bg-zinc-950 p-3 rounded-xl border border-zinc-900">
              <Truck className={`w-4 h-4 ${currentTheme.primary} mx-auto`} />
              <h5 className="text-[10px] font-bold text-white">GIAO HỎA TỐC</h5>
              <p className="text-[9px] text-zinc-500">Miễn phí giao hàng, kiểm tra mới trả tiền</p>
            </div>
            <div className="space-y-1 bg-zinc-950 p-3 rounded-xl border border-zinc-900">
              <Shield className={`w-4 h-4 ${currentTheme.primary} mx-auto`} />
              <h5 className="text-[10px] font-bold text-white">BẢO HÀNH VÀNG</h5>
              <p className="text-[9px] text-zinc-500">12 tháng DJI Việt Nam lỗi 1 đổi 1 trong 30 ngày</p>
            </div>
            <div className="space-y-1 bg-zinc-950 p-3 rounded-xl border border-zinc-900">
              <Headphones className={`w-4 h-4 ${currentTheme.primary} mx-auto`} />
              <h5 className="text-[10px] font-bold text-white">ĐỒNG HÀNH 24/7</h5>
              <p className="text-[9px] text-zinc-500">Kỹ thuật viên DJI hướng dẫn sử dụng qua zalo</p>
            </div>
            <div className="space-y-1 bg-zinc-950 p-3 rounded-xl border border-zinc-900">
              <Star className={`w-4 h-4 ${currentTheme.primary} mx-auto`} />
              <h5 className="text-[10px] font-bold text-white">CHÍNH HÃNG 100%</h5>
              <p className="text-[9px] text-zinc-500">Đền bù 200% nếu phát hiện máy nhái kém chất lượng</p>
            </div>
          </div>
        </section>

        {/* 10. FORM ĐĂNG KÝ */}
        <section id="booking-form-prev" className="py-14 px-4 bg-zinc-950 scroll-mt-6">
          <div className="max-w-md mx-auto bg-zinc-900 border border-zinc-850 p-5 sm:p-6 rounded-2xl relative overflow-hidden">
            <div className={`absolute top-0 left-0 right-0 h-1 ${currentTheme.bgPrimary}`}></div>
            
            <div className="text-center space-y-1.5 mb-6">
              <h3 className="text-base sm:text-lg font-bold text-white">Đăng Ký Đặt Hàng Nhận Suất</h3>
              <p className="text-zinc-400 text-[10px] leading-relaxed">
                Để lại thông tin chính xác. Chúng tôi sẽ gọi xác nhận trong vòng 10-15 phút.
              </p>
            </div>

            <form onSubmit={handlePreviewSubmit} className="space-y-3.5 text-xs text-left">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-zinc-400 uppercase">Họ và tên khách hàng *</label>
                <input
                  type="text"
                  name="fullName"
                  required
                  placeholder="Nhập đầy đủ họ và tên"
                  className="w-full bg-zinc-950 border border-zinc-800 text-white px-3 py-2.5 rounded-lg outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-zinc-400 uppercase">Số điện thoại liên hệ *</label>
                <input
                  type="tel"
                  name="phoneNumber"
                  required
                  placeholder="Số điện thoại di động / Zalo"
                  className="w-full bg-zinc-950 border border-zinc-800 text-white px-3 py-2.5 rounded-lg outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-zinc-400 uppercase">Địa chỉ nhận hàng *</label>
                <input
                  type="text"
                  name="address"
                  required
                  placeholder="Địa chỉ chi tiết nhận máy"
                  className="w-full bg-zinc-950 border border-zinc-800 text-white px-3 py-2.5 rounded-lg outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-zinc-400 uppercase">Gói mua hàng</label>
                <select name="comboChoice" className="w-full bg-zinc-950 border border-zinc-800 text-white px-3 py-2.5 rounded-lg outline-none">
                  <option value="DJI Pocket 4 Standard Combo">DJI Pocket 4 Standard Combo - {formatPriceVND(config.discountPrice)}</option>
                  <option value="DJI Pocket 4 Body Only">Chỉ mua máy lẻ không phụ kiện - 9.890.000đ</option>
                  <option value="Tư vấn">Yêu cầu gọi điện tư vấn thêm trước khi đặt</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-zinc-400 uppercase">Ghi chú thêm</label>
                <textarea
                  name="note"
                  rows={2}
                  placeholder="Yêu cầu giờ giao, quà tặng kèm..."
                  className="w-full bg-zinc-950 border border-zinc-800 text-white px-3 py-2 rounded-lg outline-none resize-none"
                ></textarea>
              </div>

              <button type="submit" className={`w-full ${currentTheme.bgPrimary} ${currentTheme.bgHover} text-black font-extrabold py-3.5 rounded-lg text-xs uppercase tracking-wide flex justify-center items-center gap-1.5 transition-all cursor-pointer`}>
                <ShoppingCart className="w-4 h-4 text-black" />
                <span>XÁC NHẬN ĐẶT HÀNG NGAY BÂY GIỜ</span>
              </button>

              <p className="text-[9px] text-zinc-500 text-center flex justify-center items-center gap-1">
                <Lock className="w-3 h-3" />
                Bảo mật dữ liệu cá nhân 100%
              </p>
            </form>

            <AnimatePresence>
              {showSuccessModal && (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="absolute inset-0 bg-zinc-950/95 flex flex-col items-center justify-center p-5 text-center space-y-4"
                >
                  <div className="w-12 h-12 rounded-full bg-emerald-500/15 text-emerald-400 flex items-center justify-center animate-bounce">
                    <Check className="w-6 h-6 stroke-[3]" />
                  </div>
                  <div className="space-y-1 max-w-[280px]">
                    <h4 className="text-sm font-bold text-white">ĐĂNG KÝ THÀNH CÔNG!</h4>
                    <p className="text-[11px] text-zinc-300">
                      Chúc mừng anh/chị <span className="text-amber-400 font-extrabold">{lastSubmittedName}</span> đã gửi thông tin đặt thành công bộ <span className="font-bold text-white">{lastSubmittedCombo}</span>.
                    </p>
                    <p className="text-[9px] text-zinc-500 leading-normal">
                      Kỹ thuật viên DJI VN sẽ gọi tư vấn xác nhận thông số và thời gian giao hàng trong 10-15 phút tới.
                    </p>
                  </div>
                  <button 
                    onClick={() => setShowSuccessModal(false)}
                    className="border border-zinc-800 bg-zinc-900 text-zinc-400 px-4 py-1.5 rounded-lg text-[10px] font-semibold hover:bg-zinc-850"
                  >
                    Quay lại
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </section>

        {/* 11. CHÂN TRANG */}
        <footer className="bg-black text-zinc-600 text-[10px] py-10 px-4 border-t border-zinc-900 text-center space-y-3.5">
          <p className="font-extrabold text-zinc-400 text-xs">DJI VIỆT NAM AUTHORIZED SHOWROOM</p>
          <p>Địa chỉ: 35A Nguyễn Gia Thiều, Quận Hoàn Kiếm, TP. Hà Nội</p>
          <p>Hotline bán hàng: <strong className={currentTheme.primary}>{config.hotline}</strong></p>
          <div className="w-12 h-px bg-zinc-800 mx-auto"></div>
          <p>© 2026 DJI Việt Nam • Tất cả quyền được bảo lưu.</p>
        </footer>

      </div>
    );
  }
}

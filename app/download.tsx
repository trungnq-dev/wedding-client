/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { 
  Globe, 
  Sparkles, 
  Share2, 
  FileEdit, 
  TrendingUp, 
  Star, 
  PartyPopper,
  ChevronRight,
  Menu
} from "lucide-react";

export default function App() {
  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-stone-50/70 backdrop-blur-xl border-b border-stone-200/20">
        <div className="flex justify-between items-center px-8 py-4 max-w-screen-2xl mx-auto">
          <div className="text-2xl font-headline italic text-primary">The Atelier</div>
          <div className="hidden md:flex gap-10 items-center">
            <a className="text-secondary font-semibold border-b border-secondary/30 text-sm tracking-wide" href="#">Gallery</a>
            <a className="text-primary hover:text-secondary transition-colors duration-300 text-sm tracking-wide" href="#">How It Works</a>
            <a className="text-primary hover:text-secondary transition-colors duration-300 text-sm tracking-wide" href="#">Reviews</a>
            <a className="text-primary hover:text-secondary transition-colors duration-300 text-sm tracking-wide" href="#">Pricing</a>
          </div>
          <div className="flex items-center gap-4">
            <button className="bg-primary text-on-primary px-6 py-2 rounded-sm font-label text-sm uppercase tracking-widest active:opacity-80 active:scale-[0.99] transition-all">
              Start Creating
            </button>
            <button className="md:hidden text-primary">
              <Menu size={24} />
            </button>
          </div>
        </div>
      </nav>

      <main>
        {/* Hero Section */}
        <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img 
              className="w-full h-full object-cover" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCtx6rbfpsx8hG34i7JH5IExCn1ils5m4VfpbPkkC4OvGxTEMUpmAZ4KbcYxpyCbkAt2RrBghs6djanxwT4U-0PRFxI2xNRkxK5jtLebgBjPjuwkV4hKw-RkBV_Wf7RptcP8fOZvsT2uN9XlWuNTtQV-bI1gMT32Fdk_9iyrvoL56_A3XzgRbv4cUI1dMoXisnLIjSEScjaFkUkU5-gRz6u9N706GN39QGHE44EjHCLEwjr5ZtOYEU7kSZ1Ud2uG3Pg-csAZTD78zkW" 
              alt="Outdoor wedding setup"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/40 to-background"></div>
          </div>
          <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="glass-card p-12 md:p-16 rounded-xl border border-white/20 shadow-2xl"
            >
              <h1 className="font-headline text-4xl md:text-6xl lg:text-7xl text-primary leading-tight mb-6">
                Tạo thiệp cưới online miễn phí – Đẳng cấp & cá nhân hóa
              </h1>
              <p className="font-body text-lg md:text-xl text-on-surface-variant mb-10 max-w-2xl mx-auto tracking-wide leading-relaxed">
                Tạo dấu ấn riêng với tên miền cá nhân hóa theo tên cô dâu & chú rể (ví dụ: <span className="italic font-semibold text-secondary">anhnam-linhchi.com</span>) hoàn toàn miễn phí.
              </p>
              <div className="flex flex-col sm:flex-row gap-6 justify-center">
                <button className="bg-primary text-on-primary px-10 py-4 rounded-sm font-label text-sm uppercase tracking-widest hover:bg-primary/90 transition-all shadow-lg">
                  Tạo thiệp ngay
                </button>
                <button className="border border-secondary/20 text-secondary px-10 py-4 rounded-sm font-label text-sm uppercase tracking-widest hover:bg-secondary/5 transition-all">
                  Xem demo
                </button>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Features Bento Grid */}
        <section className="py-24 px-8 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Main Feature */}
            <motion.div 
              whileHover={{ y: -5 }}
              className="md:col-span-2 bg-surface-container-low p-12 rounded-xl flex flex-col justify-between group overflow-hidden relative"
            >
              <div className="relative z-10">
                <Globe className="text-secondary mb-6" size={40} />
                <h3 className="font-headline text-3xl text-primary mb-4">Tên miền riêng miễn phí</h3>
                <p className="text-on-surface-variant max-w-md">Thay vì một đường dẫn phức tạp, hãy sở hữu website riêng với tên của hai bạn. Chuyên nghiệp, dễ nhớ và hoàn toàn miễn phí.</p>
              </div>
              <div className="absolute -right-20 -bottom-20 opacity-10 group-hover:opacity-20 transition-opacity duration-500">
                <Globe size={320} />
              </div>
            </motion.div>

            {/* Secondary Features */}
            <motion.div 
              whileHover={{ scale: 1.02 }}
              className="bg-primary text-on-primary p-12 rounded-xl flex flex-col justify-between"
            >
              <div>
                <Sparkles className="text-secondary mb-6" size={40} />
                <h3 className="font-headline text-2xl mb-4">Mẫu thiết kế độc bản</h3>
              </div>
              <p className="text-primary-container/80 text-sm">Bộ sưu tập hàng trăm mẫu thiệp từ phong cách Vintage đến hiện đại được cập nhật liên tục.</p>
            </motion.div>

            <motion.div 
              whileHover={{ shadow: "0 20px 25px -5px rgb(0 0 0 / 0.1)" }}
              className="bg-surface-container-lowest p-12 rounded-xl border border-outline-variant/15 flex flex-col justify-between transition-shadow duration-300"
            >
              <div>
                <Share2 className="text-secondary mb-6" size={40} />
                <h3 className="font-headline text-2xl text-primary mb-4">Chia sẻ dễ dàng</h3>
              </div>
              <p className="text-on-surface-variant text-sm">Tích hợp QR Code, gửi qua Facebook, Zalo, iMessage chỉ với một lần chạm.</p>
            </motion.div>

            <motion.div 
              whileHover={{ y: -5 }}
              className="md:col-span-2 bg-surface-container p-12 rounded-xl flex items-center gap-8 group"
            >
              <div className="w-full md:w-1/2">
                <FileEdit className="text-secondary mb-6" size={40} />
                <h3 className="font-headline text-2xl text-primary mb-4">Tùy chỉnh không giới hạn</h3>
                <p className="text-on-surface-variant text-sm">Thay đổi màu sắc, font chữ, hình ảnh và âm nhạc theo cá tính riêng của bạn.</p>
              </div>
              <div className="hidden md:block w-1/2 overflow-hidden rounded-lg">
                <img 
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-700" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCDXzNaR2UG2M43tm79VALkl-WHlgzYCrDHMdwj3sJKIp1RAiJTrAOx_88E9MzH5jruS4XMcwukw-CpdBdOKh0M3qaUfopAv0K5QAV4iWo6kuAu6h4L254PKtAtoQ89NEzpN-epl7BqarFndX0LPRzJlZy3GV3IRGrtzse_vQeyhSd0NgRa8EC4syZb9qjHkYGhqh-plweLASAsqAH3P864S9L1c0QKctjLBDAXSES9wwFYZkLrRdQZjxB3kEyLJpXYdVqA4bjeszwB" 
                  alt="Customization preview"
                  referrerPolicy="no-referrer"
                />
              </div>
            </motion.div>
          </div>
        </section>

        {/* Template Demo Gallery */}
        <section className="py-24 bg-surface-container-low overflow-hidden">
          <div className="max-w-7xl mx-auto px-8">
            <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
              <div>
                <h2 className="font-headline text-4xl md:text-5xl text-primary mb-4">Kho mẫu thiệp tinh tế</h2>
                <p className="text-on-surface-variant uppercase tracking-widest text-xs font-semibold">Cảm hứng từ những đám cưới hoàng gia</p>
              </div>
              <button className="text-secondary font-label text-sm uppercase tracking-widest flex items-center gap-2 border-b border-secondary/30 pb-1 hover:border-secondary transition-all">
                Xem tất cả 500+ mẫu <TrendingUp size={18} />
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
              {templates.map((template, idx) => (
                <motion.div 
                  key={idx}
                  whileHover={{ y: -10 }}
                  className={`group cursor-pointer ${idx % 2 !== 0 ? 'md:mt-8' : ''}`}
                >
                  <div className="aspect-[3/4] overflow-hidden rounded-xl mb-4 relative">
                    <img 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                      src={template.image} 
                      alt={template.name}
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <span className="bg-white text-primary px-4 py-2 text-xs uppercase tracking-tighter rounded-sm">Xem chi tiết</span>
                    </div>
                  </div>
                  <h4 className="font-headline text-lg text-primary">{template.name}</h4>
                  <p className="text-on-surface-variant text-xs uppercase tracking-widest">{template.style}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* How It Works Timeline */}
        <section className="py-24 max-w-5xl mx-auto px-8">
          <h2 className="font-headline text-4xl text-center text-primary mb-20">Quy trình đơn giản trong 5 phút</h2>
          <div className="relative">
            <div className="absolute left-1/2 top-0 bottom-0 w-px bg-outline-variant/30 hidden md:block"></div>
            <div className="space-y-24">
              {steps.map((step, idx) => (
                <div key={idx} className="relative flex flex-col md:flex-row items-center gap-12">
                  <div className={`md:w-1/2 ${idx % 2 === 0 ? 'md:text-right hidden md:block' : 'hidden md:block'}`}>
                    {idx % 2 === 0 && (
                      <>
                        <h3 className="font-headline text-2xl text-primary">{step.title}</h3>
                        <p className="text-on-surface-variant text-sm mt-2">{step.desc}</p>
                      </>
                    )}
                  </div>
                  <div className={`w-12 h-12 rounded-full ${idx === 1 ? 'bg-primary text-on-primary' : 'bg-secondary text-on-secondary'} flex items-center justify-center font-bold relative z-10 shadow-lg`}>
                    {idx + 1}
                  </div>
                  <div className={`md:w-1/2 ${idx % 2 !== 0 ? '' : 'md:hidden'}`}>
                    <h3 className="font-headline text-2xl text-primary">{step.title}</h3>
                    <p className="text-on-surface-variant text-sm mt-2">{step.desc}</p>
                  </div>
                  {idx % 2 !== 0 && <div className="md:w-1/2 hidden md:block"></div>}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-24 bg-surface-container-low">
          <div className="max-w-7xl mx-auto px-8">
            <div className="text-center mb-16">
              <h2 className="font-headline text-4xl text-primary mb-4">Chia sẻ từ các cặp đôi</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {testimonials.map((t, idx) => (
                <motion.div 
                  key={idx}
                  whileHover={{ y: -5 }}
                  className="bg-surface-container-lowest p-10 rounded-xl shadow-sm border border-outline-variant/10"
                >
                  <div className="flex gap-1 text-secondary mb-6">
                    {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
                  </div>
                  <p className="text-on-surface mb-8 italic leading-relaxed">"{t.quote}"</p>
                  <div className="flex items-center gap-4">
                    <img 
                      className="w-12 h-12 rounded-full object-cover" 
                      src={t.avatar} 
                      alt={t.name}
                      referrerPolicy="no-referrer"
                    />
                    <div>
                      <p className="font-headline text-sm text-primary">{t.name}</p>
                      <p className="text-xs text-on-surface-variant uppercase tracking-widest">{t.role}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="py-24">
          <div className="max-w-5xl mx-auto px-8">
            <div className="bg-primary-container rounded-xl p-16 text-center overflow-hidden relative">
              <div className="absolute top-0 right-0 p-12 opacity-10">
                <PartyPopper size={240} className="text-primary" />
              </div>
              <div className="relative z-10">
                <h2 className="font-headline text-4xl text-primary mb-6">Bắt đầu hành trình hạnh phúc của bạn</h2>
                <p className="text-on-primary-container text-lg mb-10 max-w-xl mx-auto">Tạo thiệp ngay hôm nay và nhận trọn bộ tính năng: Website riêng + Tên miền cá nhân hóa + QR Code + Phản hồi RSVP.</p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <button className="bg-primary text-on-primary px-12 py-4 rounded-sm font-label text-sm uppercase tracking-widest hover:bg-primary/90 transition-all shadow-xl">
                    Miễn phí ngay bây giờ
                  </button>
                  <button className="bg-white text-primary px-12 py-4 rounded-sm font-label text-sm uppercase tracking-widest border border-primary/10 hover:bg-stone-50 transition-all">
                    Xem các mẫu mới nhất
                  </button>
                </div>
                <p className="mt-8 text-secondary font-semibold uppercase tracking-[0.2em] text-[10px]">No credit card required</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="w-full border-t border-stone-200/20 bg-background">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 px-12 py-16 max-w-7xl mx-auto text-center md:text-left">
          <div>
            <div className="text-xl font-headline text-primary mb-6">The Atelier</div>
            <p className="text-on-surface-variant text-xs uppercase tracking-widest opacity-70">© 2024 The Digital Atelier. Crafted for Forever.</p>
          </div>
          <div className="flex flex-col md:flex-row gap-8 justify-center md:justify-end">
            <div className="space-y-4">
              <a className="block text-on-surface-variant hover:text-secondary transition-all duration-200 text-xs uppercase tracking-widest" href="#">Privacy Policy</a>
              <a className="block text-on-surface-variant hover:text-secondary transition-all duration-200 text-xs uppercase tracking-widest" href="#">Terms of Service</a>
            </div>
            <div className="space-y-4">
              <a className="block text-on-surface-variant hover:text-secondary transition-all duration-200 text-xs uppercase tracking-widest" href="#">Shipping & Returns</a>
              <a className="block text-on-surface-variant hover:text-secondary transition-all duration-200 text-xs uppercase tracking-widest" href="#">Contact Us</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

const templates = [
  {
    name: "Rosa Amour",
    style: "Romantic & Pink",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCvWvN8BJFgf8yIL3kjcLZrLXwcqK-p-I38rVxqxH5N8hwsZLQhg4Au5I4ApAdbm5T02UqMXkR8LVNZ_EBiEmPPkMjI-FlcBIBbfypNFIJ-nfWMR2pkrfJWv_KxdUqqkNIXddw0f3HxkMgb86DOeIKbT16JYHDezDzA4o8dqmBzLXDIsDZyOAlw7iMHyw_9XYD7NJe9S2gPq2CWWQrAvhnhO5-WW-MS00-SZ7Obczq6vRk6ieYe_-AkRQvFbch9dQbbLaxQA6XK_AmZ"
  },
  {
    name: "Emerald Night",
    style: "Luxury & Bold",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuB2ZqYWH5f1EIEES6Hl-Qvnj3N86js_CxUjeITa8s0kXwyeMsUMvBcDkRd4C4KJIvVPRGFj7b9xbD-LqkjNWnJKMrSwL9ZxZ4DBz4qigtJqikFd810VVKj8CRbGCcmBLRDON6EG0Sw4uMbQ_oQH4fxQSUOnbC0ZN1nPoaYlA55XBLA2A3TSRlNh-ivg4xpKfigmyzGX2jrqJH-pRcPCsZdC-Ig5QtE_7EtXHN-Jp3YlIy7iFCNrIMiXIRpNjskwEXMhOiVi-PAHMVrD"
  },
  {
    name: "Rustic Charm",
    style: "Boho & Warm",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDsDCSnSL0XbyG_OghLy9rCJ-x6kYL3oC6Ltm2LwcHeuReWaWbnbGIerMzS6B1n9gNnL6i2QNu_tth3h3F7VyneDw7Kn54DyJd5of23S0Y49IUhTOaNrjA2JdWOJOIGpxuKH4ICvD5zqPhZBg44hZ2BfnRcXWykx1XUtwukhchmHnTmLiVPI1nPACq40ae7S2o2ehS1HZABEFBFnzVYgbZpAd9Ak0ZjnPlHGpazG_OLBIGCkHwzpHMFjDdfWiOdjYiT6brgxVXMFhhJ"
  },
  {
    name: "Classic Muse",
    style: "Minimal & Chic",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAncw56H3biegcYDucTvpyzB5MQeEvyrObtQKVHi7EwtX36h_f6SKp8WicrTOz9r3OLl91i4DIPGVa7LWWSa4_7UQ9yLP6Tfaiw0C4AtF9K9r1-J2pLzoVpXIscPL4w7D0V7NlAyxqdo8ybBQzHSUYG2jFL7IOExaCIUuzmzwvaP7DEo9CfvECmEhplk49AShdhqDyPD0u5MQhzK5OQ0g_eUdwqHeVaGLm0YaAqtgHWot6Gm1T8TDP2SqfpZl0afkKd-hxnQ67G_v8w"
  }
];

const steps = [
  {
    title: "Chọn mẫu thiệp",
    desc: "Duyệt qua hàng trăm mẫu thiết kế phù hợp với phong cách đám cưới của bạn."
  },
  {
    title: "Nhập thông tin",
    desc: "Cập nhật tên cô dâu, chú rể, thời gian, địa điểm và đăng tải những bức ảnh kỷ niệm."
  },
  {
    title: "Xuất bản & Chia sẻ",
    desc: "Nhận tên miền miễn phí và gửi thiệp mời ngay lập tức tới tất cả khách mời."
  }
];

const testimonials = [
  {
    name: "Khánh Linh",
    role: "Cô dâu tháng 10",
    quote: "Mình cực kỳ bất ngờ vì có thể tạo website thiệp cưới sang xịn thế này mà lại không mất phí. Tên miền riêng làm khách mời ai cũng trầm trồ.",
    avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuDnIixvVPucb3UYNgWgG7Sqfjc2plVL8ZLAsBOUBlZM4T6X9v6FhxZ7Ggu212HzhbhJOT_ogAolGzPaWKXFDTGyiIKxoX10tv8qHEoKdaUPQgXg_VB1EZo7Qeh8cn_BKAS2czs7J7NfJIakhfl4dBeWBYrGkX5bn8G-AlDFoQC5A2D7ZGOVH0Z3gxn3cG_WnXIfsXGGb3K5_TXDNVBo1V-VpK-lj9XOQqnWfDGgFZMhk3ibHJqQlK6w5w3UKPh5Ik3WkUW2YbRAuFI5"
  },
  {
    name: "Minh Nam",
    role: "Chú rể tháng 12",
    quote: "Giao diện dễ dùng đến mức một người không rành công nghệ như mình cũng tự làm được trong 10 phút. Rất chuyên nghiệp và tinh tế.",
    avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuCtAIUndTmrm2qork7ipuvVd0tvGDnOjHcP_okvYIRhbMEpzbq7H-sgPbt1JgKQx3vfGcpMrnGGN_GoKixvPTL2r_c6ZlGSOkniNQH3eOkYQor6bNFUWdHV-V6XRkIC5Rn7IBxaYW9kWPdFNy0ZxIcwd9BkceUCBgdv4h5rvE9SoH9opwbv1Co_9yyxuwT9j6Fqh9eHUIBjXWnG9GjAMu5cNhuJPsgGiM9JCsQsZpKVqsRTZh7uYu-_0zrIG__csTmwvFnFWHAxlfl8"
  },
  {
    name: "Thùy Dương",
    role: "Wedding Planner",
    quote: "Mẫu mã ở đây thực sự khác biệt so với các trang khác. Nó có cái 'gu' riêng, rất editorial và sang trọng như tạp chí vậy.",
    avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuDE1qnf9c6Rx9Vzk4fvePHKPWIccI77vDsvqKe-yZSCs0qAGcE1icWCTOeQ37nPMisX70W7gEiVVBZThkWmxGF_Tr_k33kZEqOtp1M67WwYr9BS2H2bA-QfGrAqNBVxQxxw9nXMq5h07j_VN2u_QPwautYDShaVNkrYDJgEGPKw1KfJqplJsDzTdROY0nuBtf18gOu-io1HdS_lhTWJwG3kqqzV8jh8EfyTumIxFsSLkpqhMQ8OLFoZzLeiHjzOdrxZdJjWIsKLffnn"
  }
];

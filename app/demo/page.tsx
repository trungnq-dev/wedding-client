"use client";

import { useEffect, useRef, useState } from "react";

// ─── Love story data ───────────────────────────────────────────────────────────
const loveStory = [
  {
    title: "Lần đầu gặp nhau",
    date: "Tháng 3, 2020",
    emoji: "👀",
    description:
      "Một buổi chiều mưa nhẹ ở quán cà phê góc phố, chúng tôi tình cờ ngồi cùng bàn vì không còn chỗ trống. Anh nhìn sang, cô ấy mỉm cười lịch sự – và từ khoảnh khắc đó, thế giới của chúng tôi đã thay đổi mãi mãi.",
    image:
      "https://images.unsplash.com/photo-1511988617509-a57c8a288659?w=600&q=80",
    alt: "Hai người gặp nhau tại quán cà phê",
  },
  {
    title: "Bắt đầu hẹn hò",
    date: "Tháng 6, 2020",
    emoji: "💌",
    description:
      "Sau những buổi trò chuyện kéo dài đến tận khuya, cả hai nhận ra rằng mình không thể thiếu nhau. Anh tặng cô ấy một bó hoa nhỏ và rụt rè hỏi: \"Em có muốn làm người yêu anh không?\" – Câu trả lời là nụ cười rạng rỡ nhất mà anh từng thấy.",
    image:
      "https://images.unsplash.com/photo-1529636798458-92182e662485?w=600&q=80",
    alt: "Cặp đôi hẹn hò lãng mạn",
  },
  {
    title: "Chuyến đi đáng nhớ",
    date: "Tháng 9, 2022",
    emoji: "✈️",
    description:
      "Chúng tôi cùng nhau đặt vé chuyến đi đầu tiên tới Đà Lạt – nơi sương mù phủ kín những con đường thông xanh. Ngồi bên nhau trên đỉnh đồi nhìn hoàng hôn, anh biết đây là người anh muốn cùng đi mọi chuyến đường trong đời.",
    image:
      "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=600&q=80",
    alt: "Cặp đôi cùng nhau du lịch",
  },
  {
    title: "Lời cầu hôn",
    date: "Tháng 2, 2025",
    emoji: "💍",
    description:
      "Giữa những bông hoa hồng đỏ thắm và ánh nến lung linh, anh quỳ xuống và nói: \"Em là điều tuyệt vời nhất đã xảy ra trong cuộc đời anh. Anh muốn được yêu em mỗi ngày cho tới hơi thở cuối cùng. Em có lấy anh không?\" – Cô ấy gật đầu trong nước mắt hạnh phúc.",
    image:
      "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?w=600&q=80",
    alt: "Cầu hôn lãng mạn với nhẫn kim cương",
  },
];

// ─── Gallery photos ────────────────────────────────────────────────────────────
const galleryPhotos = [
  {
    src: "https://images.unsplash.com/photo-1606216794074-735e91aa2c92?w=500&q=80",
    alt: "Ảnh cưới lãng mạn 1",
    rotate: "-rotate-2",
  },
  {
    src: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=500&q=80",
    alt: "Ảnh cưới lãng mạn 2",
    rotate: "rotate-1",
  },
  {
    src: "https://images.unsplash.com/photo-1519741497674-611481863552?w=500&q=80",
    alt: "Ảnh cưới lãng mạn 3",
    rotate: "rotate-2",
  },
  {
    src: "https://images.unsplash.com/photo-1591604466107-ec97de577aff?w=500&q=80",
    alt: "Ảnh cưới lãng mạn 4",
    rotate: "-rotate-1",
  },
  {
    src: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=500&q=80",
    alt: "Ảnh cưới lãng mạn 5",
    rotate: "-rotate-3",
  },
  {
    src: "https://images.unsplash.com/photo-1532712938310-34cb3982ef74?w=500&q=80",
    alt: "Ảnh cưới lãng mạn 6",
    rotate: "rotate-2",
  },
];

// ─── Hook: Intersection Observer for scroll animations ─────────────────────────
function useScrollReveal() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return { ref, visible };
}

// ─── Gallery item component ────────────────────────────────────────────────────
function GalleryItem({
  photo,
  index,
}: {
  photo: (typeof galleryPhotos)[0];
  index: number;
}) {
  const { ref, visible } = useScrollReveal();
  const isLeft = index % 2 === 0;

  return (
    <div
      ref={ref}
      className={`gallery-item ${photo.rotate} ${
        visible
          ? isLeft
            ? "slide-in-left"
            : "slide-in-right"
          : "slide-hidden"
      }`}
    >
      <img
        src={photo.src}
        alt={photo.alt}
        className="w-full h-56 md:h-72 object-cover rounded-2xl shadow-xl"
      />
      <div className="photo-shimmer" />
    </div>
  );
}

// ─── Love Story Item ───────────────────────────────────────────────────────────
function LoveStoryItem({
  item,
  index,
}: {
  item: (typeof loveStory)[0];
  index: number;
}) {
  const { ref, visible } = useScrollReveal();
  const isLeft = index % 2 === 0;

  return (
    <div
      ref={ref}
      className={`love-story-item ${
        visible
          ? isLeft
            ? "slide-in-left"
            : "slide-in-right"
          : "slide-hidden"
      }`}
    >
      {/* Image side */}
      <div
        className={`love-story-image ${
          isLeft ? "order-1" : "order-1 md:order-2"
        }`}
      >
        <img
          src={item.image}
          alt={item.alt}
          className="w-full h-64 md:h-80 object-cover rounded-3xl shadow-2xl"
        />
        <div className="absolute -top-4 -right-4 w-12 h-12 bg-pink-400 rounded-full flex items-center justify-center text-2xl shadow-lg">
          {item.emoji}
        </div>
      </div>

      {/* Text side */}
      <div
        className={`love-story-text ${
          isLeft ? "order-2" : "order-2 md:order-1"
        }`}
      >
        <p className="text-sm text-pink-400 font-medium tracking-widest uppercase mb-2">
          {item.date}
        </p>
        <h3 className="text-2xl md:text-3xl font-serif text-pink-700 font-bold mb-4">
          {item.title}
        </h3>
        <p className="text-gray-600 leading-relaxed text-base md:text-lg">
          {item.description}
        </p>
        <div className="mt-6 w-16 h-1 bg-gradient-to-r from-pink-400 to-rose-400 rounded-full" />
      </div>
    </div>
  );
}

// ─── Main Page ─────────────────────────────────────────────────────────────────
export default function WeddingLandingPage() {
  const [countdown, setCountdown] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  // Countdown
  useEffect(() => {
    const weddingDate = new Date("2026-12-20T18:00:00").getTime();
    const interval = setInterval(() => {
      const now = new Date().getTime();
      const distance = weddingDate - now;
      setCountdown({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((distance / (1000 * 60)) % 60),
        seconds: Math.floor((distance / 1000) % 60),
      });
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  // Falling hearts
  useEffect(() => {
    const container = document.getElementById("falling-container");
    const createHeart = () => {
      const heart = document.createElement("div");
      heart.innerHTML = "💗";
      heart.className = "absolute text-pink-300 animate-fall";
      heart.style.left = Math.random() * 100 + "vw";
      heart.style.fontSize = Math.random() * 20 + 16 + "px";
      container?.appendChild(heart);
      setTimeout(() => heart.remove(), 6000);
    };
    const interval = setInterval(createHeart, 500);
    return () => clearInterval(interval);
  }, []);

  return (
    <main className="relative bg-pink-50 overflow-hidden">
      {/* Falling hearts container */}
      <div
        id="falling-container"
        className="fixed inset-0 pointer-events-none z-10"
      />

      {/* ── HERO ── */}
      <section className="h-screen flex items-center justify-center text-center px-6 bg-gradient-to-b from-pink-200 to-pink-50">
        <div className="space-y-6 animate-fadeIn">
          <p className="text-pink-400 tracking-[0.3em] uppercase text-sm font-medium">
            Trân trọng kính mời
          </p>
          <h1 className="text-5xl md:text-7xl font-serif text-pink-700">
            Đám Cưới
          </h1>
          <h2 className="text-3xl md:text-5xl font-bold text-pink-600">
            Nguyễn Văn A &amp; Trần Thị B
          </h2>
          <p className="text-lg md:text-xl text-pink-500">
            18:00 — Ngày 20 Tháng 12, 2026
          </p>
          <div className="flex justify-center gap-4 mt-8">
            <button className="px-8 py-3 bg-pink-500 text-white rounded-full shadow-lg hover:scale-105 hover:bg-pink-600 transition">
              Xem chi tiết
            </button>
            <button className="px-8 py-3 border-2 border-pink-400 text-pink-600 rounded-full hover:scale-105 hover:bg-pink-100 transition">
              Xác nhận tham dự
            </button>
          </div>
        </div>
      </section>

      {/* ── LOVE STORY ── */}
      <section className="py-24 px-6 max-w-6xl mx-auto">
        <div className="text-center mb-20">
          <p className="text-pink-400 tracking-widest uppercase text-sm mb-3">
            Hành trình của chúng tôi
          </p>
          <h2 className="text-4xl md:text-5xl text-pink-700 font-serif font-bold">
            Chuyện Tình Yêu
          </h2>
          <div className="mx-auto mt-4 w-24 h-1 bg-gradient-to-r from-pink-300 via-rose-400 to-pink-300 rounded-full" />
        </div>

        <div className="space-y-24">
          {loveStory.map((item, index) => (
            <LoveStoryItem key={index} item={item} index={index} />
          ))}
        </div>
      </section>

      {/* ── COUNTDOWN ── */}
      <section className="py-20 bg-gradient-to-r from-pink-100 via-rose-50 to-pink-100 text-center">
        <p className="text-pink-400 tracking-widest uppercase text-sm mb-3">
          Sắp đến rồi
        </p>
        <h2 className="text-4xl text-pink-700 font-serif font-bold mb-12">
          Đếm Ngược Đến Ngày Cưới
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto px-6">
          {[
            { label: "Ngày", value: countdown.days },
            { label: "Giờ", value: countdown.hours },
            { label: "Phút", value: countdown.minutes },
            { label: "Giây", value: countdown.seconds },
          ].map(({ label, value }) => (
            <div
              key={label}
              className="bg-white rounded-3xl shadow-lg p-6 hover:scale-105 transition"
            >
              <p className="text-4xl font-bold text-pink-600">
                {String(value).padStart(2, "0")}
              </p>
              <p className="text-gray-400 mt-1">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── GALLERY (2 cột, ảnh xoay nhẹ, fade-in animation) ── */}
      <section className="py-24 bg-pink-50 px-6">
        <div className="text-center mb-16">
          <p className="text-pink-400 tracking-widest uppercase text-sm mb-3">
            Kỷ niệm
          </p>
          <h2 className="text-4xl md:text-5xl text-pink-700 font-serif font-bold">
            Khoảnh Khắc
          </h2>
          <div className="mx-auto mt-4 w-24 h-1 bg-gradient-to-r from-pink-300 via-rose-400 to-pink-300 rounded-full" />
        </div>

        <div className="grid grid-cols-2 gap-6 md:gap-10 max-w-4xl mx-auto">
          {galleryPhotos.map((photo, index) => (
            <GalleryItem key={index} photo={photo} index={index} />
          ))}
        </div>
      </section>

      {/* ── EVENT INFO ── */}
      <section className="py-20 px-6 max-w-5xl mx-auto">
        <h2 className="text-4xl text-center text-pink-700 font-serif font-bold mb-16">
          Thông Tin Buổi Lễ
        </h2>
        <div className="grid md:grid-cols-2 gap-10">
          {[
            {
              icon: "🕕",
              label: "Thời gian",
              value: "18:00 — Thứ Bảy, 20/12/2026",
            },
            {
              icon: "📍",
              label: "Địa điểm",
              value: "Trung Tâm Tiệc Cưới ABC, Hà Nội",
            },
          ].map(({ icon, label, value }) => (
            <div
              key={label}
              className="bg-white rounded-3xl shadow-lg p-8 flex items-start gap-4 hover:scale-105 transition"
            >
              <span className="text-4xl">{icon}</span>
              <div>
                <p className="text-sm text-gray-400 mb-1">{label}</p>
                <p className="text-xl text-pink-600 font-bold">{value}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── RSVP ── */}
      <section className="py-20 px-6 max-w-xl mx-auto text-center">
        <p className="text-pink-400 tracking-widest uppercase text-sm mb-3">
          Chúng tôi rất mong gặp bạn
        </p>
        <h2 className="text-4xl text-pink-700 font-serif font-bold mb-12">
          Xác Nhận Tham Dự
        </h2>
        <form className="space-y-5">
          <input
            type="text"
            placeholder="Tên của bạn"
            className="w-full p-4 rounded-2xl border border-pink-200 focus:outline-none focus:ring-2 focus:ring-pink-400 bg-white"
          />
          <input
            type="text"
            placeholder="Số điện thoại"
            className="w-full p-4 rounded-2xl border border-pink-200 focus:outline-none focus:ring-2 focus:ring-pink-400 bg-white"
          />
          <select className="w-full p-4 rounded-2xl border border-pink-200 focus:outline-none focus:ring-2 focus:ring-pink-400 bg-white text-gray-600">
            <option>Có tham dự</option>
            <option>Không tham dự</option>
          </select>
          <textarea
            rows={3}
            placeholder="Lời chúc (tuỳ chọn)"
            className="w-full p-4 rounded-2xl border border-pink-200 focus:outline-none focus:ring-2 focus:ring-pink-400 bg-white resize-none"
          />
          <button
            type="submit"
            className="w-full py-4 bg-gradient-to-r from-pink-500 to-rose-500 text-white rounded-2xl font-semibold hover:scale-105 hover:shadow-xl transition text-lg"
          >
            Gửi xác nhận 💌
          </button>
        </form>
      </section>

      {/* ── FOOTER ── */}
      <footer className="py-12 text-center bg-gradient-to-t from-pink-100 to-pink-50">
        <p className="text-3xl font-serif text-pink-600 mb-2">
          Nguyễn Văn A &amp; Trần Thị B
        </p>
        <p className="text-pink-400">20 · 12 · 2026</p>
        <p className="text-pink-300 mt-4 text-sm">
          Cảm ơn bạn đã đến chung vui cùng chúng tôi ❤️
        </p>
      </footer>

      {/* ── Global styles + animations ── */}
      <style jsx global>{`
        /* Falling hearts */
        .animate-fall {
          animation: fall 6s linear forwards;
          position: absolute;
          top: -10vh;
        }

        /* Hero fade-in */
        .animate-fadeIn {
          animation: fadeIn 1.5s ease forwards;
        }

        /* Scroll-reveal helpers */
        .slide-hidden {
          opacity: 0;
        }
        .slide-in-left {
          animation: slideInLeft 0.8s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
        .slide-in-right {
          animation: slideInRight 0.8s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }

        /* Love story layout */
        .love-story-item {
          display: grid;
          grid-template-columns: 1fr;
          gap: 2rem;
          align-items: center;
        }
        @media (min-width: 768px) {
          .love-story-item {
            grid-template-columns: 1fr 1fr;
          }
        }
        .love-story-image {
          position: relative;
        }
        .love-story-text {
          padding: 1rem 0;
        }

        /* Gallery item */
        .gallery-item {
          position: relative;
          transition: transform 0.4s ease, box-shadow 0.4s ease;
          cursor: pointer;
          transform-origin: center;
        }
        .gallery-item:hover {
          transform: scale(1.04) rotate(0deg) !important;
          box-shadow: 0 20px 60px rgba(236, 72, 153, 0.25);
        }

        /* Rotation classes (Tailwind apply workaround) */
        .-rotate-2 {
          transform: rotate(-2deg);
        }
        .rotate-1 {
          transform: rotate(1deg);
        }
        .rotate-2 {
          transform: rotate(2deg);
        }
        .-rotate-1 {
          transform: rotate(-1deg);
        }
        .-rotate-3 {
          transform: rotate(-3deg);
        }

        /* Keyframes */
        @keyframes fall {
          0% {
            transform: translateY(-10vh) rotate(0deg);
            opacity: 1;
          }
          100% {
            transform: translateY(110vh) rotate(360deg);
            opacity: 0;
          }
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(40px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slideInLeft {
          from {
            opacity: 0;
            transform: translateX(-80px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes slideInRight {
          from {
            opacity: 0;
            transform: translateX(80px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
      `}</style>
    </main>
  );
}
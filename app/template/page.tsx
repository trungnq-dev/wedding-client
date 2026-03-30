export default function Template() {
  return (
    <main className="w-full max-w-4xl mx-auto px-0 pb-2 overflow-x-hidden">
      <div className="w-full overflow-x-hidden">
        <div
          className="container flex flex-col overflow-x-clip"
          data-testid="classic-template"
          style={{ backgroundColor: "rgb(var(--color-z-linen))", padding: 0 }}
        >
          {/* ── Top decorative banner ── */}
          <div
            className="relative w-full h-12 sm:h-16 md:h-[128px]"
            style={{ backgroundColor: "rgb(var(--color-z-red))" }}
          >
            <div
              className="absolute inset-0 opacity-40"
              style={{
                backgroundImage: 'url("/images/double-dragon.webp")',
                backgroundSize: "clamp(300px, 50vw, 500px)",
              }}
            />
          </div>

          {/* ── Hero – couple photos ── */}
          <div
            className="relative w-full py-6 sm:py-8 md:py-10 px-2 overflow-hidden"
            style={{ backgroundColor: "rgb(var(--color-z-linen))" }}
          >
            {/* background texture */}
            <div
              className="absolute inset-0 opacity-25"
              style={{
                backgroundImage: 'url("/images/double-dragon.webp")',
                backgroundSize: "clamp(300px, 50vw, 500px)",
                backgroundPositionY: "50%",
                mixBlendMode: "color-dodge",
              }}
            />

            {/* "Chữ Hỷ" ribbon */}
            <div
              className="absolute left-0 right-0 h-[40px] sm:h-[50px] md:h-[70px] top-[66px] sm:top-[88px] md:top-[125px] z-10"
              style={{ backgroundColor: "rgb(var(--color-z-red))" }}
            >
              <div
                className="absolute inset-0 opacity-40"
                style={{
                  backgroundImage: 'url("/images/double-dragon.webp")',
                  backgroundSize: "clamp(300px, 50vw, 500px)",
                  backgroundPositionY: "30%",
                }}
              />
              <img
                alt=""
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[52px] h-[52px] sm:w-[70px] sm:h-[70px] md:w-[96px] md:h-[96px]"
                src="/images/chu-hy.webp"
              />
            </div>

            {/* Couple portraits */}
            <div className="relative z-20 flex items-start justify-center gap-2 sm:gap-4 pointer-events-none">
              {/* Groom */}
              <div className="flex flex-col items-center flex-1 min-w-0 pointer-events-auto">
                <img
                  className="rounded-full w-[120px] h-[120px] sm:w-[160px] sm:h-[160px] md:w-[240px] md:h-[240px] object-cover"
                  alt="Quoc Trung"
                  src="https://d1kiuhmnc3a29.cloudfront.net/uploads/a1a6b431-9775-4e47-9e7c-15b6927b3892.webp"
                />
                <div
                  className="font-light text-xs sm:text-sm md:text-base mt-2 sm:mt-3 md:mt-4"
                  style={{ color: "rgb(var(--color-z-gray))", fontFamily: "Helvetica, Arial, sans-serif" }}
                >
                  <span>Trưởng Nam</span>
                </div>
                <div
                  className="text-2xl sm:text-3xl md:text-4xl whitespace-nowrap font-fz-aghita"
                  style={{ color: "rgb(var(--color-z-red))" }}
                >
                  Quoc Trung
                </div>
              </div>

              {/* Spacer for ribbon */}
              <div className="w-[52px] sm:w-[70px] md:w-[96px] shrink-0" />

              {/* Bride */}
              <div className="flex flex-col items-center flex-1 min-w-0 pointer-events-auto">
                <img
                  className="rounded-full w-[120px] h-[120px] sm:w-[160px] sm:h-[160px] md:w-[240px] md:h-[240px] object-cover"
                  alt="Quynh Nga"
                  src="https://d1kiuhmnc3a29.cloudfront.net/uploads/835cff1a-94d4-4195-8e67-e0f4ca270cbc.webp"
                />
                <div
                  className="font-light text-xs sm:text-sm md:text-base mt-2 sm:mt-3 md:mt-4"
                  style={{ color: "rgb(var(--color-z-gray))", fontFamily: "Helvetica, Arial, sans-serif" }}
                >
                  <span>Út Nữ</span>
                </div>
                <div
                  className="text-2xl sm:text-3xl md:text-4xl whitespace-nowrap font-fz-aghita"
                  style={{ color: "rgb(var(--color-z-red))" }}
                >
                  Quynh Nga
                </div>
              </div>
            </div>
          </div>

          {/* ── Section header: Thông tin lễ cưới ── */}
          <div
            className="w-full py-3 md:py-4"
            style={{ backgroundColor: "rgb(var(--color-z-red))" }}
          >
            <h2
              className="font-bold text-[20px] md:text-[24px] text-center uppercase tracking-wide"
              style={{ color: "rgb(var(--color-z-linen))", fontFamily: '"Times New Roman", serif' }}
            >
              <span>THÔNG TIN LỄ CƯỚI</span>
            </h2>
          </div>

          {/* ── Wedding ceremony details ── */}
          <div
            className="relative w-full overflow-hidden"
            style={{ backgroundColor: "rgb(var(--color-z-linen))" }}
          >
            <div
              className="absolute inset-0 opacity-25"
              style={{
                backgroundImage: 'url("/images/double-dragon.webp")',
                backgroundSize: "clamp(300px, 50vw, 500px)",
                backgroundPositionY: "10%",
                mixBlendMode: "color-dodge",
              }}
            />

            <div className="relative z-10">
              {/* Parents info */}
              <div
                className="w-full flex items-start justify-center gap-3 md:gap-8 mt-6 px-2 sm:px-4"
                style={{ color: "rgb(var(--color-z-red))", fontFamily: 'Baskerville, "Times New Roman", serif' }}
              >
                {/* Groom's parents */}
                <div className="flex-1 flex flex-col items-center gap-1 text-center max-w-[160px] md:max-w-[280px]">
                  <span className="text-[14px] md:text-[15px]" style={{ color: "rgb(var(--color-z-gray))" }}>
                    <span>Ông Bà</span>
                  </span>
                  <span className="text-[14px] md:text-[15px] font-semibold whitespace-nowrap" style={{ color: "rgb(var(--color-z-red))" }}>
                    Nguyen Van Manh
                  </span>
                  <span className="text-[14px] md:text-[15px] font-semibold whitespace-nowrap" style={{ color: "rgb(var(--color-z-red))" }}>
                    Le Thi Huong
                  </span>
                  <div
                    className="text-[12px] md:text-[13px] mt-1 whitespace-pre-line leading-tight flex flex-col"
                    style={{ color: "rgb(var(--color-z-gray))" }}
                  >
                    <span>Xom 4 thon sai khe quoc oai ha noi</span>
                  </div>
                </div>

                {/* Divider */}
                <div className="w-[1px] h-[60px] self-center" style={{ backgroundColor: "rgb(var(--color-z-red))" }} />

                {/* Bride's parents */}
                <div className="flex-1 flex flex-col items-center gap-1 text-center max-w-[160px] md:max-w-[280px]">
                  <span className="text-[14px] md:text-[15px]" style={{ color: "rgb(var(--color-z-gray))" }}>
                    <span>Ông Bà</span>
                  </span>
                  <span className="text-[14px] md:text-[15px] font-semibold whitespace-nowrap" style={{ color: "rgb(var(--color-z-red))" }}>
                    Ngoc Van
                  </span>
                  <span className="text-[14px] md:text-[15px] font-semibold whitespace-nowrap" style={{ color: "rgb(var(--color-z-red))" }}>
                    Lan Anh
                  </span>
                  <div
                    className="text-[12px] md:text-[13px] mt-1 whitespace-pre-line leading-tight flex flex-col"
                    style={{ color: "rgb(var(--color-z-gray))" }}
                  >
                    <span>hàm rồng thanh hóa</span>
                  </div>
                </div>
              </div>

              {/* Announcement text */}
              <div
                className="text-center text-[16px] md:text-[20px] uppercase tracking-wider mt-8 px-4 flex flex-col gap-2"
                style={{
                  whiteSpace: "pre-line",
                  color: "rgb(var(--color-z-red))",
                  fontFamily: 'Baskerville, "Times New Roman", serif',
                }}
              >
                <span>
                  TRÂN TRỌNG BÁO TIN{"\n"}LỄ THÀNH HÔN CỦA CON CHÚNG TÔI
                </span>
              </div>

              {/* Couple names */}
              <div className="relative flex flex-col items-center text-center gap-3 md:gap-4 mt-4 mb-6">
                <h3
                  className="font-fz-qellia w-[80%] flex items-center justify-center leading-[50px] md:leading-[100px]"
                  style={{ fontSize: 64, color: "rgb(var(--color-z-red))" }}
                >
                  Nguyên Quoc Trung
                </h3>
                <div
                  className="text-[12px] md:text-[13px] uppercase tracking-[0.2em]"
                  style={{ color: "rgb(var(--color-z-gray))", fontFamily: 'Baskerville, "Times New Roman", serif' }}
                >
                  <span>Trưởng Nam</span>
                </div>
                <div className="font-fz-qellia text-[30px] md:text-[35px]" style={{ color: "rgb(var(--color-z-gray))" }}>
                  &amp;
                </div>
                <h3
                  className="font-fz-qellia w-[80%] flex items-center justify-center leading-[50px] md:leading-[100px]"
                  style={{ fontSize: 64, color: "rgb(var(--color-z-red))" }}
                >
                  Le Quynh Nga
                </h3>
                <div
                  className="text-[12px] md:text-[13px] uppercase tracking-[0.2em]"
                  style={{ color: "rgb(var(--color-z-gray))", fontFamily: 'Baskerville, "Times New Roman", serif' }}
                >
                  <span>Út Nữ</span>
                </div>
              </div>

              {/* Ceremony date & time */}
              <div
                className="flex flex-col items-center justify-center w-full px-4 sm:px-6 py-8"
                style={{ color: "rgb(var(--color-z-gray))", fontFamily: 'Baskerville, "Times New Roman", serif' }}
              >
                <div style={{ color: "rgb(var(--color-z-red))" }}>
                  <span className="text-[16px] md:text-[20px] text-center whitespace-pre-line flex flex-col items-center leading-relaxed">
                    LỄ THÀNH HÔN ĐƯỢC CỬ HÀNH TẠI{"\n"}TƯ GIA
                  </span>
                </div>
                <p className="text-[14px] md:text-[15px] mt-2 text-center uppercase" style={{ color: "rgb(var(--color-z-gray))" }}>
                  VÀO LÚC 09:00
                </p>

                {/* Date row */}
                <div className="flex items-center justify-center mt-5" style={{ color: "rgb(var(--color-z-red))" }}>
                  <span
                    className="text-[14px] md:text-[15px] w-[70px] md:w-[85px] uppercase whitespace-nowrap"
                    style={{ color: "rgb(var(--color-z-gray))", fontFamily: 'Baskerville, "Times New Roman", serif', textAlign: "right" }}
                  >
                    <span>THỨ BẢY</span>
                  </span>
                  <span className="w-[1px] h-[25px] self-center opacity-50 mx-3 md:mx-4" style={{ backgroundColor: "rgb(var(--color-z-gray))" }} />
                  <span className="text-[32px] md:text-[38px]" style={{ color: "rgb(var(--color-z-red))" }}>
                    02
                  </span>
                  <span className="w-[1px] h-[25px] self-center opacity-50 mx-3 md:mx-4" style={{ backgroundColor: "rgb(var(--color-z-gray))" }} />
                  <span
                    className="text-[14px] md:text-[15px] w-[70px] md:w-[85px] uppercase whitespace-nowrap"
                    style={{ color: "rgb(var(--color-z-gray))", fontFamily: 'Baskerville, "Times New Roman", serif', textAlign: "left" }}
                  >
                    <span>THÁNG 05</span>
                  </span>
                </div>
                <div className="text-[20px] md:text-[22px] mt-2 text-center" style={{ color: "rgb(var(--color-z-gray))" }}>
                  2026
                </div>
                <div className="text-[13px] md:text-[14px] text-center mt-2 uppercase tracking-wide" style={{ color: "rgb(var(--color-z-gray))" }}>
                  (Tức ngày 16/03 Bính Ngọ)
                </div>
              </div>
            </div>
          </div>

          {/* ── Section header: Album ảnh cưới ── */}
          <div
            className="w-full py-3 md:py-4"
            style={{ backgroundColor: "rgb(var(--color-z-red))" }}
          >
            <h2
              className="font-bold text-[20px] md:text-[24px] text-center uppercase tracking-wide flex flex-col items-center"
              style={{ color: "rgb(var(--color-z-linen))", fontFamily: '"Times New Roman", serif' }}
            >
              <span>Album Ảnh Cưới</span>
            </h2>
          </div>

          {/* ── Photo gallery ── */}
          <div
            className="relative w-full overflow-hidden"
            style={{ backgroundColor: "rgb(var(--color-z-linen))" }}
          >
            <div
              className="absolute inset-0 opacity-25"
              style={{
                backgroundImage: 'url("/images/double-dragon.webp")',
                backgroundSize: "clamp(300px, 50vw, 500px)",
                backgroundPositionY: "40%",
                mixBlendMode: "color-dodge",
              }}
            />
            <div className="relative z-10 w-full max-w-lg mx-auto py-4 px-2 sm:px-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="relative aspect-square rounded-lg overflow-hidden group cursor-pointer">
                  <img
                    alt="Ảnh cưới 1"
                    className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-[1.03]"
                    src="https://d1kiuhmnc3a29.cloudfront.net/uploads/41b8b3d7-94dd-4aed-8ae5-9c9e76aa3388.webp"
                    style={{ objectPosition: "50% 50%" }}
                  />
                </div>
              </div>
            </div>

            {/* Lightbox dialog */}
            <dialog className="modal">
              <div className="modal-box max-w-none w-auto h-auto bg-transparent shadow-none p-0 m-0 cursor-pointer">
                <div className="flex flex-col items-center h-[100dvh] w-screen px-2 sm:px-4 pt-10 sm:pt-12 pb-4 sm:pb-6">
                  <form method="dialog" className="absolute right-2 sm:right-4 top-2 sm:top-4 z-10">
                    <button
                      className="btn btn-sm btn-circle btn-ghost text-white text-xl sm:text-2xl hover:bg-white/20"
                      aria-label="Close lightbox"
                    >
                      ✕
                    </button>
                  </form>
                  <div className="absolute top-2 sm:top-4 left-2 sm:left-4 text-white text-sm sm:text-lg bg-black/40 px-2 sm:px-3 py-1 rounded-full shadow-md z-10">
                    1 / 1
                  </div>
                  <div className="relative flex flex-1 w-full max-w-5xl items-center justify-center cursor-pointer px-8 sm:px-12 min-h-0">
                    <button
                      type="button"
                      className="btn btn-circle btn-ghost text-white text-2xl sm:text-4xl absolute left-0 sm:left-2 z-10 hover:bg-white/20 btn-sm sm:btn-md"
                      aria-label="Previous image"
                    >
                      ‹
                    </button>
                    <img
                      alt="Ảnh cưới 1"
                      className="max-h-full max-w-full rounded-xl sm:rounded-2xl object-contain shadow-2xl select-none cursor-default"
                      draggable={false}
                      src="https://d1kiuhmnc3a29.cloudfront.net/uploads/41b8b3d7-94dd-4aed-8ae5-9c9e76aa3388.webp"
                    />
                    <button
                      type="button"
                      className="btn btn-circle btn-ghost text-white text-2xl sm:text-4xl absolute right-0 sm:right-2 z-10 hover:bg-white/20 btn-sm sm:btn-md"
                      aria-label="Next image"
                    >
                      ›
                    </button>
                  </div>
                  {/* Thumbnails */}
                  <div
                    className="flex-shrink-0 flex gap-2 sm:gap-3 overflow-x-auto px-2 sm:px-4 py-2 sm:py-3 mt-3 sm:mt-4 bg-black/30 rounded-lg backdrop-blur-sm max-w-[90vw] sm:max-w-[80vw] cursor-default [&::-webkit-scrollbar]:hidden"
                    style={{ scrollbarWidth: "none" }}
                  >
                    <button
                      type="button"
                      className="flex-shrink-0 h-12 w-12 sm:h-16 sm:w-16 rounded-md sm:rounded-lg overflow-hidden transition-all duration-200 scale-105 shadow-lg"
                      aria-label="View image 1"
                      aria-current="true"
                      style={{ outline: "rgb(239, 68, 68) solid 2px", outlineOffset: 2 }}
                    >
                      <img
                        className="h-full w-full object-cover"
                        alt="Thumbnail 1"
                        draggable={false}
                        src="https://d1kiuhmnc3a29.cloudfront.net/uploads/41b8b3d7-94dd-4aed-8ae5-9c9e76aa3388.webp"
                      />
                    </button>
                  </div>
                </div>
              </div>
              <form method="dialog" className="modal-backdrop bg-black/85">
                <button>close</button>
              </form>
            </dialog>
          </div>

          {/* ── Section header: Thông tin tiệc cưới ── */}
          <div
            className="w-full py-3 md:py-4"
            style={{ backgroundColor: "rgb(var(--color-z-red))" }}
          >
            <h2
              className="font-bold text-[20px] md:text-[24px] text-center uppercase tracking-wide"
              style={{ color: "rgb(var(--color-z-linen))", fontFamily: '"Times New Roman", serif' }}
            >
              <span>THÔNG TIN TIỆC CƯỚI</span>
            </h2>
          </div>

          {/* ── Reception details ── */}
          <div
            className="relative w-full overflow-hidden"
            style={{ backgroundColor: "rgb(var(--color-z-linen))" }}
          >
            <div
              className="absolute inset-0 opacity-25"
              style={{
                backgroundImage: 'url("/images/double-dragon.webp")',
                backgroundSize: "clamp(300px, 50vw, 500px)",
                backgroundPositionY: "60%",
                mixBlendMode: "color-dodge",
              }}
            />

            <div className="relative z-10 flex flex-col items-center justify-center w-full px-2 sm:px-4 pt-6 pb-8 -mt-[1px]">
              <h3
                className="text-[16px] md:text-[20px] text-center uppercase flex flex-col items-center"
                style={{ color: "rgb(var(--color-z-red))", fontFamily: 'Baskerville, "Times New Roman", serif' }}
              >
                <span>Tiệc cưới sẽ diễn ra vào lúc:</span>
              </h3>
              <div
                className="text-[20px] md:text-[24px] font-semibold mt-2 text-center"
                style={{ color: "rgb(var(--color-z-red))", fontFamily: 'Baskerville, "Times New Roman", serif' }}
              >
                10:30
              </div>

              {/* Date row */}
              <div
                className="flex items-center justify-center mt-5"
                style={{ color: "rgb(var(--color-z-gray))", fontFamily: 'Baskerville, "Times New Roman", serif' }}
              >
                <span
                  className="text-[14px] md:text-[15px] w-[70px] md:w-[85px] uppercase whitespace-nowrap"
                  style={{ color: "rgb(var(--color-z-gray))", textAlign: "right" }}
                >
                  <span>THỨ SÁU</span>
                </span>
                <span className="w-[1px] h-[25px] self-center opacity-50 mx-3 md:mx-4" style={{ backgroundColor: "rgb(var(--color-z-gray))" }} />
                <span
                  className="text-[32px] md:text-[38px]"
                  style={{ color: "rgb(var(--color-z-red))", fontFamily: 'Baskerville, "Times New Roman", serif' }}
                >
                  24
                </span>
                <span className="w-[1px] h-[25px] self-center opacity-50 mx-3 md:mx-4" style={{ backgroundColor: "rgb(var(--color-z-gray))" }} />
                <span
                  className="text-[14px] md:text-[15px] w-[70px] md:w-[85px] uppercase whitespace-nowrap"
                  style={{ color: "rgb(var(--color-z-gray))", textAlign: "left" }}
                >
                  <span>THÁNG 04</span>
                </span>
              </div>
              <div
                className="text-[20px] md:text-[22px] mt-2 text-center"
                style={{ color: "rgb(var(--color-z-gray))", fontFamily: 'Baskerville, "Times New Roman", serif' }}
              >
                2026
              </div>
              <div
                className="text-[13px] md:text-[14px] text-center mt-2"
                style={{ color: "rgb(var(--color-z-gray))", fontFamily: 'Baskerville, "Times New Roman", serif' }}
              >
                (Tức ngày 08/03 Bính Ngọ)
              </div>

              {/* Reception schedule */}
              <div className="flex items-center justify-center gap-8 mt-4">
                <div className="flex flex-col items-center">
                  <span
                    className="text-[11px] uppercase"
                    style={{ color: "rgb(var(--color-z-gray))", fontFamily: 'Baskerville, "Times New Roman", serif' }}
                  >
                    <span>Đón khách</span>
                  </span>
                  <span
                    className="text-[20px] font-semibold mt-1"
                    style={{ color: "rgb(var(--color-z-red))", fontFamily: 'Baskerville, "Times New Roman", serif' }}
                  >
                    09:00
                  </span>
                </div>
                <div className="flex flex-col items-center">
                  <span
                    className="text-[11px] uppercase"
                    style={{ color: "rgb(var(--color-z-gray))", fontFamily: 'Baskerville, "Times New Roman", serif' }}
                  >
                    <span>Khai tiệc</span>
                  </span>
                  <span
                    className="text-[20px] font-semibold mt-1"
                    style={{ color: "rgb(var(--color-z-red))", fontFamily: 'Baskerville, "Times New Roman", serif' }}
                  >
                    10:30
                  </span>
                </div>
              </div>

              {/* Countdown */}
              <div className="flex items-center justify-center flex-col mt-4">
                <h2
                  className="text-[20px] uppercase text-center flex flex-col items-center"
                  style={{ color: "rgb(var(--color-z-gray))", fontFamily: 'Baskerville, "Times New Roman", serif' }}
                >
                  <span>Cùng đếm ngược</span>
                </h2>
                <div
                  className="text-center mt-2 text-[20px] font-semibold"
                  style={{ color: "rgb(var(--color-z-gray))", fontFamily: 'Baskerville, "Times New Roman", serif' }}
                >
                  <p>28 ngày 11 giờ 41 phút 26 giây</p>
                </div>
              </div>

              {/* Add to calendar */}
              <a
                href="https://www.google.com/calendar/render?action=TEMPLATE&text=%C4%90%C3%A1m%20c%C6%B0%E1%BB%9Bi%20Nguy%C3%AAn%20Quoc%20Trung-Le%20Quynh%20Nga&dates=20260424T033000Z/20260424T053000Z&ctz=Asia/Ho_Chi_Minh&details=Ti%E1%BB%87c%20c%C6%B0%E1%BB%9Bi%20c%E1%BB%A7a%20Nguy%C3%AAn%20Quoc%20Trung%20%26%20Le%20Quynh%20Nga%20t%E1%BA%A1i%20Nh%C3%A0%20h%C3%A0ng%20diamound&location=Nh%C3%A0%20h%C3%A0ng%20diamound"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center justify-center text-sm tracking-wider underline underline-offset-4 decoration-1 transition-opacity hover:opacity-70"
                style={{ color: "rgb(var(--color-z-red))", background: "none" }}
              >
                <span>Thêm vào lịch</span>
              </a>
            </div>

            {/* RSVP button */}
            <div className="relative z-10 flex flex-col items-center justify-center w-full pt-2 pb-8 md:pt-2 md:pb-10">
              <button
                className="text-sm md:text-base tracking-wider inline-flex items-center justify-center rounded-[10px] px-4 py-2 font-semibold transition-transform hover:scale-[1.03]"
                style={{
                  backgroundColor: "rgb(var(--color-z-red))",
                  color: "rgb(var(--color-z-linen))",
                  fontFamily: 'Baskerville, "Times New Roman", serif',
                }}
              >
                <span className="relative z-10 flex items-center gap-2">
                  <span>XÁC NHẬN THAM DỰ</span>
                </span>
              </button>
            </div>
          </div>

          {/* ── Venue ── */}
          <div
            className="relative w-full overflow-hidden"
            style={{ backgroundColor: "rgb(var(--color-z-linen))" }}
          >
            <div
              className="absolute inset-0 opacity-25"
              style={{
                backgroundImage: 'url("/images/double-dragon.webp")',
                backgroundSize: "clamp(300px, 50vw, 500px)",
                backgroundPositionY: "70%",
                mixBlendMode: "color-dodge",
              }}
            />
            <section className="relative z-10 flex flex-col items-center w-full pb-8">
              <div
                className="w-full py-3 md:py-4"
                style={{ backgroundColor: "rgb(var(--color-z-red))" }}
              >
                <h3
                  className="text-[20px] md:text-[24px] font-bold uppercase tracking-wide text-center px-2 flex flex-col items-center"
                  style={{ color: "rgb(var(--color-z-linen))", fontFamily: '"Times New Roman", serif' }}
                >
                  <span>Tiệc cưới sẽ tổ chức tại</span>
                </h3>
              </div>
              <div
                className="w-[92%] max-w-3xl mt-6 p-4 text-center text-sm md:text-base font-medium rounded-lg break-words whitespace-pre-line flex flex-col items-center"
                style={{
                  backgroundColor: "rgb(var(--color-z-linen))",
                  color: "rgb(var(--color-z-gray))",
                  fontFamily: 'Baskerville, "Times New Roman", serif',
                }}
              >
                <span>Nhà hàng diamound</span>
              </div>
              <div className="relative flex flex-col items-center gap-4 md:gap-5 w-full">
                <iframe
                  className="w-[92%] max-w-3xl mt-4 rounded-xl h-[350px] md:h-[450px]"
                  src="https://www.google.com/maps/embed/v1/place?key=AIzaSyAY8WQxGig6axA_jZil94btO9G6dhsFEKg&q=Nh%C3%A0%20h%C3%A0ng%20diamound"
                  loading="lazy"
                  allowFullScreen
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </section>
          </div>

          {/* ── Section header: Sổ lưu bút ── */}
          <div
            className="w-full py-3 md:py-4"
            style={{ backgroundColor: "rgb(var(--color-z-red))" }}
          >
            <h2
              className="text-[20px] md:text-[24px] font-bold uppercase tracking-wide text-center flex flex-col items-center"
              style={{ color: "rgb(var(--color-z-linen))", fontFamily: '"Times New Roman", serif' }}
            >
              <span>Sổ lưu bút</span>
            </h2>
          </div>

          {/* ── Guestbook ── */}
          <div
            className="relative w-full overflow-hidden"
            style={{ backgroundColor: "rgb(var(--color-z-linen))" }}
          >
            <div
              className="absolute inset-0 opacity-25"
              style={{
                backgroundImage: 'url("/images/double-dragon.webp")',
                backgroundSize: "clamp(300px, 50vw, 500px)",
                backgroundPositionY: "80%",
                mixBlendMode: "color-dodge",
              }}
            />
            <section
              className="relative z-10 flex flex-col items-center justify-center w-full py-8 px-2 sm:px-4"
              style={{ color: "rgb(var(--color-z-gray))" }}
            >
              <div className="text-center">
                <h2 className="hidden">
                  <span>Sổ lưu bút</span>
                </h2>
              </div>
              <form className="mt-6 mx-auto w-full max-w-full md:max-w-[600px]">
                <div className="bg-white rounded-lg p-6 shadow-lg border border-gray-200">
                  <div className="mb-4">
                    <input
                      placeholder="Nhập tên của bạn*"
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-red-400 focus:ring-2 focus:ring-red-200 outline-none"
                      required
                      type="text"
                      defaultValue=""
                    />
                  </div>
                  <textarea
                    placeholder="Nhập lời chúc của bạn*"
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-red-400 focus:ring-2 focus:ring-red-200 outline-none"
                    rows={4}
                    required
                    style={{ resize: "none" }}
                  />
                  <div className="mt-4 flex items-center justify-between text-xs">
                    <div className="flex items-center text-xs space-x-1" />
                    <button
                      type="submit"
                      className="px-4 sm:px-8 py-2 sm:py-3 rounded-full text-white font-medium transition-all duration-200 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed text-sm sm:text-base"
                      style={{ backgroundColor: "rgb(var(--color-z-red))" }}
                    >
                      <span>GỬI LỜI CHÚC</span>
                    </button>
                  </div>
                </div>
              </form>
              <div className="mt-8 w-full max-h-[500px] space-y-3 overflow-y-auto pr-2 mx-auto max-w-full md:max-w-[600px]">
                <p className="text-center text-sm opacity-70 flex flex-col items-center">
                  <span>Chưa có lời chúc nào. Hãy là người đầu tiên!</span>
                </p>
              </div>
            </section>
          </div>

          {/* ── Wedding gift / QR codes ── */}
          <div
            className="relative w-full overflow-hidden"
            style={{ backgroundColor: "rgb(var(--color-z-linen))" }}
          >
            <div
              className="absolute inset-0 opacity-25"
              style={{
                backgroundImage: 'url("/images/double-dragon.webp")',
                backgroundSize: "clamp(300px, 50vw, 500px)",
                backgroundPositionY: "85%",
                mixBlendMode: "color-dodge",
              }}
            />

            {/* Red divider */}
            <div
              className="relative z-10"
              style={{ backgroundColor: "rgb(var(--color-z-red))", height: 80 }}
            >
              <div
                className="absolute inset-0 opacity-40"
                style={{
                  backgroundImage: 'url("/images/double-dragon.webp")',
                  backgroundSize: "clamp(300px, 50vw, 500px)",
                }}
              />
            </div>

            <div className="flex flex-col items-center justify-center py-8 relative z-10">
              <h2 className="mb-6 text-2xl flex flex-col items-center" style={{ color: "rgb(70, 70, 70)" }}>
                <span>Hộp Mừng Cưới</span>
              </h2>

              <div className="flex flex-row gap-4 sm:gap-8 items-start justify-center px-4">
                {/* Groom QR */}
                <div className="flex flex-col items-center flex-1 max-w-[180px] sm:max-w-none">
                  <h3
                    className="mb-2 text-xs min-h-[2rem] flex items-end justify-center font-medium text-center line-clamp-2"
                    style={{ color: "rgb(136, 41, 37)" }}
                  >
                    Chú Rể - Quoc Trung
                  </h3>
                  <div className="w-32 h-32 sm:w-40 sm:h-40 bg-white rounded-xl p-2 shadow-lg flex items-center justify-center">
                    <img
                      alt="QR Code - Chú Rể - Quoc Trung"
                      className="w-full h-full object-contain"
                      src="https://qr.sepay.vn/img?bank=ICB&acc=0923493249&template=qronly"
                    />
                  </div>
                  <div className="mt-2 text-center space-y-0.5">
                    <p className="text-[10px]" style={{ color: "rgb(70, 70, 70)" }}>VietinBank</p>
                    <p className="text-[10px] font-mono" style={{ color: "rgb(70, 70, 70)" }}>0923493249</p>
                    <p className="text-[10px] font-semibold" style={{ color: "rgb(70, 70, 70)" }}>Trung</p>
                  </div>
                  <button
                    className="mt-1.5 text-[10px] px-2 py-1 inline-flex items-center gap-1 font-medium rounded-full transition-colors"
                    style={{ color: "rgb(136, 41, 37)" }}
                  >
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                    </svg>
                    Lưu QR
                  </button>
                </div>

                {/* Bride QR */}
                <div className="flex flex-col items-center flex-1 max-w-[180px] sm:max-w-none">
                  <h3
                    className="mb-2 text-xs min-h-[2rem] flex items-end justify-center font-medium text-center line-clamp-2"
                    style={{ color: "rgb(136, 41, 37)" }}
                  >
                    Cô Dâu - Quynh Nga
                  </h3>
                  <div className="w-32 h-32 sm:w-40 sm:h-40 bg-white rounded-xl p-2 shadow-lg flex items-center justify-center">
                    <img
                      alt="QR Code - Cô Dâu - Quynh Nga"
                      className="w-full h-full object-contain"
                      src="https://qr.sepay.vn/img?bank=SCB&acc=vxzcv12312&template=qronly"
                    />
                  </div>
                  <div className="mt-2 text-center space-y-0.5">
                    <p className="text-[10px]" style={{ color: "rgb(70, 70, 70)" }}>SCB</p>
                    <p className="text-[10px] font-mono" style={{ color: "rgb(70, 70, 70)" }}>vxzcv12312</p>
                    <p className="text-[10px] font-semibold" style={{ color: "rgb(70, 70, 70)" }}>Nga</p>
                  </div>
                  <button
                    className="mt-1.5 text-[10px] px-2 py-1 inline-flex items-center gap-1 font-medium rounded-full transition-colors"
                    style={{ color: "rgb(136, 41, 37)" }}
                  >
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                    </svg>
                    Lưu QR
                  </button>
                </div>
              </div>
            </div>

            {/* Closing quote */}
            <div className="relative z-10 py-8 text-center max-w-4xl mx-auto px-2 sm:px-4">
              <span
                className="whitespace-pre-line flex flex-col items-center gap-1 text-xl"
                style={{ color: "rgb(var(--color-z-gray))", fontFamily: 'Baskerville, "Times New Roman", serif' }}
              >
                <span>Sự hiện diện của quý khách là niềm vinh hạnh của gia đình chúng tôi!</span>
              </span>
            </div>
          </div>

          {/* ── Bottom decorative banner ── */}
          <div
            className="relative h-12 sm:h-16"
            style={{ backgroundColor: "rgb(var(--color-z-red))" }}
          >
            <div
              className="absolute inset-0 opacity-40"
              style={{
                backgroundImage: 'url("/images/double-dragon.webp")',
                backgroundSize: "clamp(300px, 50vw, 500px)",
                backgroundPositionY: "75%",
              }}
            />
          </div>

          {/* ── Footer ── */}
          <footer
            className="w-full flex items-center justify-center py-1.5"
            style={{ backgroundColor: "rgb(var(--color-z-linen))" }}
          >
            <a
              href="https://chungdoi.com?utm_source=guest&utm_medium=powered_by&utm_campaign=viral_acquisition"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs opacity-50 hover:opacity-70 transition-opacity"
              style={{ color: "rgb(var(--color-z-gray))" }}
            >
              ♡ chungdoi.com
            </a>
          </footer>
        </div>
      </div>
    </main>
  );
}
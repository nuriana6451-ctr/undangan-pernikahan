import { useEffect, useRef, useState } from "react";
import "./App.css";

function RevealSection({ children, className = "" }) {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      {
        threshold: 0.18,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`card scroll-reveal-card ${isVisible ? "is-visible" : ""} ${className}`}
    >
      {children}
    </section>
  );
}

function OrchidCluster({ position }) {
  return (
    <svg
      className={`orchid-cluster ${position}`}
      viewBox="0 0 240 240"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="orchidPinkGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFF0F6" />
          <stop offset="55%" stopColor="#F8BBD0" />
          <stop offset="100%" stopColor="#E91E63" />
        </linearGradient>

        <linearGradient id="orchidCrimsonGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F48FB1" />
          <stop offset="50%" stopColor="#C2185B" />
          <stop offset="100%" stopColor="#880E4F" />
        </linearGradient>

        <linearGradient id="leafGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FCE4EC" />
          <stop offset="100%" stopColor="#F48FB1" />
        </linearGradient>
      </defs>

      <path
        d="M210 215C165 212 122 188 96 148C138 152 180 174 210 215Z"
        fill="url(#leafGrad)"
        opacity="0.85"
      />
      <path
        d="M222 188C218 140 192 98 152 74C158 118 182 160 222 188Z"
        fill="#F8BBD0"
        opacity="0.8"
      />
      <path
        d="M182 224C132 232 86 218 54 188C96 178 142 188 182 224Z"
        fill="#FCE4EC"
        opacity="0.9"
      />
      <path
        d="M142 228C104 226 70 208 46 180C78 178 112 192 142 228Z"
        fill="#F48FB1"
        opacity="0.65"
      />

      <path
        d="M225 225C185 188 152 142 126 82C112 50 96 28 74 16"
        stroke="#9D174D"
        strokeWidth="2.4"
        strokeLinecap="round"
        opacity="0.6"
      />
      <path
        d="M185 190C148 182 110 166 74 142"
        stroke="#BE185D"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.5"
      />

      <g transform="translate(158, 156) rotate(-18)">
        <ellipse cx="0" cy="-24" rx="14" ry="22" fill="url(#orchidPinkGrad)" />
        <ellipse
          cx="-22"
          cy="12"
          rx="14"
          ry="22"
          transform="rotate(-58 -22 12)"
          fill="url(#orchidPinkGrad)"
        />
        <ellipse
          cx="22"
          cy="12"
          rx="14"
          ry="22"
          transform="rotate(58 22 12)"
          fill="url(#orchidPinkGrad)"
        />

        <ellipse
          cx="-23"
          cy="-9"
          rx="20"
          ry="14"
          transform="rotate(-18 -23 -9)"
          fill="#F8BBD0"
        />
        <ellipse
          cx="23"
          cy="-9"
          rx="20"
          ry="14"
          transform="rotate(18 23 -9)"
          fill="#F8BBD0"
        />

        <path
          d="M0 -5V-38M-5 -4L-32 -14M5 -4L32 -14M-4 3L-26 24M4 3L26 24"
          stroke="#EC407A"
          strokeWidth="1"
          opacity="0.45"
        />

        <path
          d="M0 4C-10 6 -13 18 -6 25C-2 22 2 22 6 25C13 18 10 6 0 4Z"
          fill="url(#orchidCrimsonGrad)"
        />
        <circle cx="0" cy="4" r="5" fill="#FFF8E1" stroke="#C2185B" strokeWidth="1.5" />
      </g>

      <g transform="translate(114, 188) rotate(14) scale(0.82)">
        <ellipse cx="0" cy="-24" rx="14" ry="22" fill="url(#orchidCrimsonGrad)" />
        <ellipse
          cx="-22"
          cy="12"
          rx="14"
          ry="22"
          transform="rotate(-58 -22 12)"
          fill="url(#orchidCrimsonGrad)"
        />
        <ellipse
          cx="22"
          cy="12"
          rx="14"
          ry="22"
          transform="rotate(58 22 12)"
          fill="url(#orchidCrimsonGrad)"
        />
        <ellipse
          cx="-23"
          cy="-9"
          rx="20"
          ry="14"
          transform="rotate(-18 -23 -9)"
          fill="#E91E63"
        />
        <ellipse
          cx="23"
          cy="-9"
          rx="20"
          ry="14"
          transform="rotate(18 23 -9)"
          fill="#E91E63"
        />
        <path
          d="M0 4C-10 6 -13 18 -6 25C-2 22 2 22 6 25C13 18 10 6 0 4Z"
          fill="#880E4F"
        />
        <circle cx="0" cy="4" r="5" fill="#FCE4EC" stroke="#880E4F" strokeWidth="1.5" />
      </g>

      <g transform="translate(192, 102) rotate(28) scale(0.74)">
        <ellipse cx="0" cy="-24" rx="14" ry="22" fill="url(#orchidPinkGrad)" />
        <ellipse
          cx="-22"
          cy="12"
          rx="14"
          ry="22"
          transform="rotate(-58 -22 12)"
          fill="url(#orchidPinkGrad)"
        />
        <ellipse
          cx="22"
          cy="12"
          rx="14"
          ry="22"
          transform="rotate(58 22 12)"
          fill="url(#orchidPinkGrad)"
        />
        <ellipse
          cx="-23"
          cy="-9"
          rx="20"
          ry="14"
          transform="rotate(-18 -23 -9)"
          fill="#F48FB1"
        />
        <ellipse
          cx="23"
          cy="-9"
          rx="20"
          ry="14"
          transform="rotate(18 23 -9)"
          fill="#F48FB1"
        />
        <path
          d="M0 4C-10 6 -13 18 -6 25C-2 22 2 22 6 25C13 18 10 6 0 4Z"
          fill="#C2185B"
        />
        <circle cx="0" cy="4" r="5" fill="#FFF8E1" stroke="#C2185B" strokeWidth="1.5" />
      </g>

      <g transform="translate(82, 144) rotate(-32) scale(0.64)">
        <ellipse cx="0" cy="-24" rx="14" ry="22" fill="url(#orchidPinkGrad)" />
        <ellipse
          cx="-22"
          cy="12"
          rx="14"
          ry="22"
          transform="rotate(-58 -22 12)"
          fill="url(#orchidPinkGrad)"
        />
        <ellipse
          cx="22"
          cy="12"
          rx="14"
          ry="22"
          transform="rotate(58 22 12)"
          fill="url(#orchidPinkGrad)"
        />
        <ellipse
          cx="-23"
          cy="-9"
          rx="20"
          ry="14"
          transform="rotate(-18 -23 -9)"
          fill="#F8BBD0"
        />
        <ellipse
          cx="23"
          cy="-9"
          rx="20"
          ry="14"
          transform="rotate(18 23 -9)"
          fill="#F8BBD0"
        />
        <path
          d="M0 4C-10 6 -13 18 -6 25C-2 22 2 22 6 25C13 18 10 6 0 4Z"
          fill="#AD1457"
        />
        <circle cx="0" cy="4" r="5" fill="#FFF8E1" stroke="#AD1457" strokeWidth="1.5" />
      </g>

      <g transform="translate(148, 56) rotate(-25)">
        <ellipse cx="0" cy="0" rx="8" ry="15" fill="#F48FB1" />
        <path d="M0 -15C4 -6 4 6 0 15" stroke="#C2185B" strokeWidth="1.4" />
      </g>
      <g transform="translate(106, 36) rotate(-40)">
        <ellipse cx="0" cy="0" rx="6.5" ry="12" fill="#F8BBD0" />
      </g>
      <g transform="translate(56, 174) rotate(-65)">
        <ellipse cx="0" cy="0" rx="6" ry="11" fill="#E91E63" opacity="0.85" />
      </g>
    </svg>
  );
}

function CuteLoveDoodle({ className = "", color = "#B91C3C", fillColor = "#E11D48" }) {
  return (
    <svg
      className={`cute-love-doodle ${className}`}
      viewBox="0 0 44 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M22 35C22 35 5 23.5 5 13C5 7.8 9.1 4 14 4C17.4 4 20.3 5.8 22 8.7C23.7 5.8 26.6 4 30 4C34.9 4 39 7.8 39 13C39 23.5 22 35 22 35Z"
        fill={fillColor}
        stroke={color}
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M13 11L18 16M16 9L21 15M26 9L22 15M29 11L24 17"
        stroke="#FFF0F5"
        strokeWidth="1.4"
        strokeLinecap="round"
        opacity="0.65"
      />
    </svg>
  );
}

function ButterflyDoodle({
  className = "",
  wingTop = "#F48FB1",
  wingBottom = "#E11D48",
  strokeColor = "#6D0E21",
}) {
  return (
    <div className={`butterfly-wrapper ${className}`} aria-hidden="true">
      <svg
        className="butterfly-svg"
        viewBox="0 0 56 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g className="wing-left">
          <path
            d="M27 23C21 10 7 6 4 15C2 21 11 26 27 25Z"
            fill={wingTop}
            stroke={strokeColor}
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M27 25C14 25 8 33 13 39C18 44 25 36 27 27Z"
            fill={wingBottom}
            stroke={strokeColor}
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <circle cx="14" cy="16" r="2.2" fill="#FFF0F5" opacity="0.8" />
        </g>

        <g className="wing-right">
          <path
            d="M29 23C35 10 49 6 52 15C54 21 45 26 29 25Z"
            fill={wingTop}
            stroke={strokeColor}
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M29 25C42 25 48 33 43 39C38 44 31 36 29 27Z"
            fill={wingBottom}
            stroke={strokeColor}
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <circle cx="42" cy="16" r="2.2" fill="#FFF0F5" opacity="0.8" />
        </g>

        <rect
          x="26.5"
          y="16"
          width="3"
          height="19"
          rx="1.5"
          fill={strokeColor}
        />
        <path
          d="M27 16C24 11 21 9 19 9M29 16C32 11 35 9 37 9"
          stroke={strokeColor}
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

function ScatteredButterflies({ variant = 1 }) {
  const sets = [
    [
      {
        cls: "bf-1",
        wingTop: "#F8BBD0",
        wingBottom: "#C2185B",
        stroke: "#6D0E21",
      },
      {
        cls: "bf-2",
        wingTop: "#E11D48",
        wingBottom: "#6D0E21",
        stroke: "#4A0715",
      },
    ],
    [
      {
        cls: "bf-3",
        wingTop: "#F48FB1",
        wingBottom: "#88132A",
        stroke: "#580919",
      },
      {
        cls: "bf-4",
        wingTop: "#FF85B3",
        wingBottom: "#B91C3C",
        stroke: "#6D0E21",
      },
    ],
    [
      {
        cls: "bf-2",
        wingTop: "#F8BBD0",
        wingBottom: "#88132A",
        stroke: "#580919",
      },
      {
        cls: "bf-3",
        wingTop: "#E11D48",
        wingBottom: "#9D174D",
        stroke: "#4A0715",
      },
    ],
  ];

  const items = sets[(variant - 1) % sets.length];

  return (
    <div className="scattered-butterflies-layer" aria-hidden="true">
      {items.map((bf, idx) => (
        <ButterflyDoodle
          key={idx}
          className={bf.cls}
          wingTop={bf.wingTop}
          wingBottom={bf.wingBottom}
          strokeColor={bf.stroke}
        />
      ))}
    </div>
  );
}

function ScatteredHearts({ variant = 1 }) {
  const palettes = [
    [
      { cls: "hl-1", color: "#B91C3C", fill: "#E11D48" },
      { cls: "hl-2", color: "#C2185B", fill: "#F48FB1" },
      { cls: "hl-3", color: "#B91C3C", fill: "#FF85B3" },
      { cls: "hl-4", color: "#88132A", fill: "#E11D48" },
    ],
    [
      { cls: "hl-5", color: "#C2185B", fill: "#F48FB1" },
      { cls: "hl-6", color: "#B91C3C", fill: "#E11D48" },
      { cls: "hl-7", color: "#E91E63", fill: "#FFC2D4" },
      { cls: "hl-8", color: "#B91C3C", fill: "#FF85B3" },
    ],
    [
      { cls: "hl-2", color: "#B91C3C", fill: "#E11D48" },
      { cls: "hl-4", color: "#C2185B", fill: "#FF85B3" },
      { cls: "hl-6", color: "#E91E63", fill: "#F48FB1" },
      { cls: "hl-1", color: "#88132A", fill: "#E11D48" },
    ],
  ];

  const list = palettes[(variant - 1) % palettes.length];

  return (
    <div className="scattered-hearts-layer" aria-hidden="true">
      {list.map((item, idx) => (
        <CuteLoveDoodle
          key={idx}
          className={item.cls}
          color={item.color}
          fillColor={item.fill}
        />
      ))}
    </div>
  );
}

function GalleryPlaneTrail({ className = "" }) {
  return (
    <svg
      className={`gallery-plane-trail ${className}`}
      viewBox="0 0 150 56"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M8 22C26 10 48 44 33 46C20 48 28 14 60 22C82 28 95 30 112 25"
        stroke="#B91C3C"
        strokeWidth="2"
        strokeDasharray="4 4"
        strokeLinecap="round"
      />
      <circle cx="8" cy="22" r="3.2" fill="#B91C3C" />
      <g transform="translate(120, 23) rotate(14)">
        <polygon
          points="-11,-6 13,0 -11,7 -6,1"
          fill="#E11D48"
          stroke="#88132A"
          strokeWidth="1.3"
          strokeLinejoin="round"
        />
        <line
          x1="-6"
          y1="1"
          x2="13"
          y2="0"
          stroke="#FFF0F5"
          strokeWidth="1.1"
        />
      </g>
    </svg>
  );
}

function CalendarJanuary2027({ highlightDay = 17 }) {
  const daysOfWeek = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
  const leadingBlanks = [null, null, null, null, null];
  const monthDays = Array.from({ length: 31 }, (_, i) => i + 1);
  const cells = [...leadingBlanks, ...monthDays];

  return (
    <div className="calendar-box">
      <CuteLoveDoodle className="love-pos-1" color="#B91C3C" fillColor="#E11D48" />
      <CuteLoveDoodle className="love-pos-2" color="#C2185B" fillColor="#F48FB1" />
      <CuteLoveDoodle className="love-pos-3" color="#B91C3C" fillColor="#E11D48" />
      <CuteLoveDoodle className="love-pos-4" color="#C2185B" fillColor="#FF85B3" />

      <div className="calendar-top-decor">
        <div className="save-date-stack">
          <span className="save-date-line-1 slow-text t-delay-1">SAVE THE</span>
          <span className="save-date-line-2 slow-text t-delay-2">DATE</span>
        </div>

        <svg
          className="rings-decor-svg"
          viewBox="0 0 112 92"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path
            d="M71 19C71 19 64.5 14.5 64.5 10.8C64.5 8.9 66 7.4 67.9 7.4C69.2 7.4 70.3 8.1 71 9.2C71.7 8.1 72.8 7.4 74.1 7.4C76 7.4 77.5 8.9 77.5 10.8C77.5 14.5 71 19 71 19Z"
            fill="#FFD6E4"
            stroke="#B91C3C"
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
          <path
            d="M90 25C90 25 85 21.8 85 19.2C85 17.8 86.1 16.7 87.5 16.7C88.5 16.7 89.3 17.2 90 18C90.7 17.2 91.5 16.7 92.5 16.7C93.9 16.7 95 17.8 95 19.2C95 21.8 90 25 90 25Z"
            fill="#FFF0F5"
            stroke="#E91E63"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />

          <path
            d="M42 23L50 13H62L70 23L56 35L42 23Z"
            fill="#FFF0F5"
            stroke="#B91C3C"
            strokeWidth="2.1"
            strokeLinejoin="round"
          />
          <path
            d="M48 23L56 35L64 23M42 23H70M50 13L53 23M62 13L59 23"
            stroke="#E91E63"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />

          <circle cx="44" cy="57" r="22" stroke="#B91C3C" strokeWidth="2.4" />
          <circle
            cx="44"
            cy="57"
            r="17.5"
            stroke="#F48FB1"
            strokeWidth="1.5"
          />
          <circle cx="68" cy="57" r="22" stroke="#C2185B" strokeWidth="2.4" />
          <circle
            cx="68"
            cy="57"
            r="17.5"
            stroke="#F48FB1"
            strokeWidth="1.5"
          />
        </svg>
      </div>

      <h3 className="calendar-month slow-text t-delay-2">JANUARI 2027</h3>

      <div className="calendar-weekdays slow-text t-delay-3">
        {daysOfWeek.map((day, idx) => (
          <div
            key={day}
            className={`calendar-weekday ${idx === 0 ? "is-sunday" : ""}`}
          >
            {day}
          </div>
        ))}
      </div>

      <div className="calendar-grid slow-text t-delay-4">
        {cells.map((day, idx) => {
          const isSunday = idx % 7 === 0;
          const isTarget = day === highlightDay;

          return (
            <div
              key={idx}
              className={`calendar-day ${isSunday ? "is-sunday" : ""} ${
                isTarget ? "is-love-day" : ""
              }`}
            >
              {day ? (
                <>
                  <span>{day}</span>
                  {isTarget && (
                    <svg
                      className="love-circle-svg"
                      viewBox="0 0 64 58"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      aria-hidden="true"
                    >
                      <path
                        d="M32 52C32 52 6 35 6 19.5C6 11.8 11.8 6 19.2 6C24.5 6 29.2 8.8 32 13.2C34.8 8.8 39.5 6 44.8 6C52.2 6 58 11.8 58 19.5C58 35 32 52 32 52Z"
                        stroke="#B91C3C"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  )}
                </>
              ) : null}
            </div>
          );
        })}
      </div>

      <svg
        className="plane-trail-svg"
        viewBox="0 0 280 68"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M24 22C58 12 88 54 60 56C38 58 50 18 106 28C148 35 168 40 196 32"
          stroke="#B91C3C"
          strokeWidth="2.2"
          strokeDasharray="4.5 4.5"
          strokeLinecap="round"
        />
        <circle cx="24" cy="22" r="4" fill="#B91C3C" />
        <g transform="translate(204, 28) rotate(22)">
          <path
            d="M-13 0L6 -3.5L13 -12L16 -10.8L11.5 -2L20.5 -1L23.5 -5.5L25.8 -4.4L22.5 1L25.8 6.4L23.5 7.5L20.5 3L11.5 4L16 12.8L13 14L6 5.5L-13 2.2V0Z"
            fill="#B91C3C"
          />
        </g>
      </svg>
    </div>
  );
}

function OurGallerySection() {
  return (
    <div className="gallery-wrapper">
      <h3 className="gallery-title slow-text t-delay-1">Our Gallery</h3>

      <div className="gallery-bento">
        <figure className="gallery-frame frame-large">
          <img src={`${import.meta.env.BASE_URL}foto4.jpeg`} alt="Momen Mempelai 1" />
        </figure>
        <figure className="gallery-frame frame-small">
          <img src={`${import.meta.env.BASE_URL}foto1.jpeg`} alt="Momen Mempelai 2" />
        </figure>

        <GalleryPlaneTrail className="trail-in-gap" />

        <figure className="gallery-frame frame-small frame-row2-left">
          <img src={`${import.meta.env.BASE_URL}foto6.jpeg`} alt="Momen Mempelai 3" />
        </figure>
        <figure className="gallery-frame frame-large frame-row2-right">
          <img src={`${import.meta.env.BASE_URL}foto3.jpeg`} alt="Momen Mempelai 4" />
        </figure>
      </div>
    </div>
  );
}

export default function App() {
  const [isOpen, setIsOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [copiedAccount, setCopiedAccount] = useState("");
  const [guestNameInput, setGuestNameInput] = useState("");
  const [attendance, setAttendance] = useState("Hadir");
  const [message, setMessage] = useState("");
  const [wishes, setWishes] = useState([
    {
      name: "Keluarga Besar",
      status: "Hadir",
      text: "Selamat menempuh hidup baru, semoga menjadi keluarga yang penuh cinta dan berkah.",
    },
  ]);

  const audioRef = useRef(null);

  const params = new URLSearchParams(window.location.search);
  const guestFromUrl = params.get("to")?.trim();
  const displayGuest = guestFromUrl || "Tamu Undangan";

  const handleOpenInvitation = async () => {
    setIsOpen(true);
    if (audioRef.current) {
      try {
        await audioRef.current.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
    }
  };

  const toggleMusic = async () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      try {
        await audioRef.current.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
    }
  };

  const handleCopyAccount = (accountId, accountNumber) => {
    navigator.clipboard.writeText(accountNumber);
    setCopiedAccount(accountId);
    setTimeout(() => {
      setCopiedAccount((prev) => (prev === accountId ? "" : prev));
    }, 2000);
  };

  const handleAddWish = (e) => {
    e.preventDefault();
    const sender =
      guestNameInput.trim() || (guestFromUrl ? guestFromUrl : "Tamu");
    if (!message.trim()) return;

    setWishes([
      { name: sender, status: attendance, text: message.trim() },
      ...wishes,
    ]);
    setGuestNameInput("");
    setMessage("");
  };

  return (
    <div className="invitation-wrapper">
      <audio ref={audioRef} src={`${import.meta.env.BASE_URL}lagu2.mpeg`} loop preload="auto" />

      <button
        type="button"
        className={`music-float-btn ${isPlaying ? "is-playing" : ""}`}
        onClick={toggleMusic}
        aria-label={isPlaying ? "Jeda lagu" : "Putar lagu"}
        title={isPlaying ? "Jeda lagu" : "Putar lagu"}
      >
        <span>{isPlaying ? "♫" : "▶"}</span>
      </button>

      {!isOpen ? (
        <section className="cover-screen cover-visible">
          <OrchidCluster position="top-left" />
          <OrchidCluster position="top-right" />
          <OrchidCluster position="bottom-left" />
          <OrchidCluster position="bottom-right" />
          <ScatteredHearts variant={1} />
          <ScatteredButterflies variant={1} />

          <div className="card-inner">
            <p className="subtitle slow-text t-delay-1">THE WEDDING OF</p>

            <img
              src={`${import.meta.env.BASE_URL}foto5.jpeg`}
              alt="Foto Mempelai"
              className="cover-photo"
            />

            <h1 className="couple-names slow-text t-delay-2">
              Ewin &amp; Rama
            </h1>
            <p className="wedding-date slow-text t-delay-3">
              Minggu, 17 Januari 2027
            </p>

            <div className="guest-box slow-text t-delay-4">
              <span>Kepada Yth. Bapak/Ibu/Saudara/i:</span>
              <strong>{displayGuest}</strong>
            </div>

            <button
              className="btn-primary slow-text t-delay-5"
              onClick={handleOpenInvitation}
            >
              Buka Undangan
            </button>
          </div>
        </section>
      ) : (
        <main className="main-content">
          <RevealSection className="ar-rum-card">
            <OrchidCluster position="top-left" />
            <OrchidCluster position="bottom-right" />
            <ScatteredHearts variant={2} />
            <ScatteredButterflies variant={2} />

            <div className="card-inner">
              <blockquote className="ar-rum-quote slow-text t-delay-1">
                &ldquo;Dan di antara tanda-tanda (kebesaran)-Nya ialah Dia
                menciptakan pasangan-pasangan untukmu dari jenismu sendiri agar
                kamu cenderung dan merasa tenteram kepadanya, dan Dia menjadikan
                di antaramu rasa kasih dan sayang. Sesungguhnya pada yang
                demikian itu benar-benar terdapat tanda-tanda (kebesaran Allah)
                bagi kaum yang berpikir.&rdquo;
              </blockquote>
              <span className="ar-rum-source slow-text t-delay-3">
                — Q.S. Ar-Rum Ayat 21
              </span>
            </div>
          </RevealSection>

          <RevealSection>
            <OrchidCluster position="top-right" />
            <OrchidCluster position="bottom-left" />
            <ScatteredHearts variant={3} />
            <ScatteredButterflies variant={3} />

            <div className="card-inner">
              <img
                src={`${import.meta.env.BASE_URL}foto2.jpeg`}
                alt="Pasangan Pengantin"
                className="couple-photo"
              />

              <div className="bride-groom-list">
                <div className="person-block slow-text t-delay-1">
                  <h2 className="person-name">Irwin Nugraha</h2>
                  <p className="person-parents">
                    Putra dari Bapak Alm. Wagio &amp; Ibu Nur Sia
                  </p>
                </div>

                <span className="ampersand-divider slow-text t-delay-2">
                  &amp;
                </span>

                <div className="person-block slow-text t-delay-3">
                  <h2 className="person-name">Siti Rama Sipahutar, S.E</h2>
                  <p className="person-parents">
                    Putri dari Bapak Ahmad Yakub Sipahutar &amp; Ibu Nur Miah Ritonga
                  </p>
                </div>
              </div>

              <p className="intro-message slow-text t-delay-4">
                Dengan memohon rahmat dan ridho Tuhan Yang Maha Esa, kami
                mengundang Bapak/Ibu/Saudara/i untuk menghadiri acara pernikahan
                kami.
              </p>
            </div>
          </RevealSection>

          <RevealSection>
            <OrchidCluster position="top-left" />
            <OrchidCluster position="bottom-right" />
            <ScatteredButterflies variant={1} />

            <div className="card-inner">
              <CalendarJanuary2027 highlightDay={17} />
            </div>
          </RevealSection>

          <RevealSection>
            <OrchidCluster position="top-right" />
            <OrchidCluster position="bottom-left" />
            <ScatteredHearts variant={1} />
            <ScatteredButterflies variant={2} />

            <div className="card-inner">
              <h3 className="slow-text t-delay-1">Waktu &amp; Tempat</h3>
              <div className="event-item slow-text t-delay-2">
                <strong>Akad</strong>
                <p>Sabtu, 16 Januari 2027 • 08.00 Wib s/d Selesai</p>
                <p>Dusun V Pandumaan, Desa Kp. Yaman</p>
              </div>
              <div className="event-item slow-text t-delay-3">
                <strong>Resepsi</strong>
                <p>Minggu, 17 Januari 2027 • 09.00 Wib s/d Selesai</p>
                <p>Dusun V Pandumaan, Desa Kp. Yaman</p>
              </div>
              <a
                className="btn-secondary slow-text t-delay-4"
                href="https://www.google.com/maps/place/2%C2%B019'54.2%22N+99%C2%B046'06.6%22E/@2.3322495,99.7679369,403m/data=!3m1!1e3!4m4!3m3!8m2!3d2.331721!4d99.768501"
                target="_blank"
                rel="noreferrer"
              >
                Buka Google Maps
              </a>
            </div>
          </RevealSection>

          <RevealSection>
            <OrchidCluster position="bottom-right" />
            <OrchidCluster position="top-left" />
            <ScatteredHearts variant={2} />
            <ScatteredButterflies variant={3} />

            <div className="card-inner">
              <h3 className="slow-text t-delay-1">Amplop Digital</h3>

              <div className="gift-account-list">
                <div className="gift-account-item slow-text t-delay-2">
                  <span className="gift-account-label">Rekening 1</span>
                  <p>
                    Bank BRI — <strong>536201009452506</strong>
                  </p>
                  <span className="gift-account-holder">a.n. Irwin Nugraha </span>
                  <button
                    type="button"
                    className="btn-secondary gift-copy-btn"
                    onClick={() => handleCopyAccount("acc1", "536201009452506")}
                  >
                    {copiedAccount === "acc1"
                      ? "Nomor Rekening Tersalin!"
                      : "Salin Nomor Rekening"}
                  </button>
                </div>

                <div className="gift-account-item slow-text t-delay-3">
                  <span className="gift-account-label">Rekening 2</span>
                  <p>
                    Bank Mandiri — <strong>1830007108706</strong>
                  </p>
                  <span className="gift-account-holder">a.n. Siti Rama</span>
                  <button
                    type="button"
                    className="btn-secondary gift-copy-btn"
                    onClick={() => handleCopyAccount("acc2", "1830007108706")}
                  >
                    {copiedAccount === "acc2"
                      ? "Nomor Rekening Tersalin!"
                      : "Salin Nomor Rekening"}
                  </button>
                </div>
              </div>
            </div>
          </RevealSection>

          <RevealSection>
            <OrchidCluster position="top-left" />
            <OrchidCluster position="bottom-right" />
            <ScatteredHearts variant={1} />
            <ScatteredButterflies variant={1} />

            <div className="card-inner">
              <OurGallerySection />
            </div>
          </RevealSection>

          <RevealSection>
            <OrchidCluster position="top-right" />
            <OrchidCluster position="bottom-left" />
            <ScatteredHearts variant={3} />
            <ScatteredButterflies variant={2} />

            <div className="card-inner">
              <h3 className="slow-text t-delay-1">Ucapan &amp; Doa</h3>
              <form onSubmit={handleAddWish} className="rsvp-form slow-text t-delay-2">
                <input
                  type="text"
                  placeholder={`Nama kamu (opsional: ${displayGuest})`}
                  value={guestNameInput}
                  onChange={(e) => setGuestNameInput(e.target.value)}
                />
                <select
                  value={attendance}
                  onChange={(e) => setAttendance(e.target.value)}
                >
                  <option value="Hadir">Hadir</option>
                  <option value="Masih Ragu">Masih Ragu</option>
                  <option value="Tidak Hadir">Tidak Hadir</option>
                </select>
                <textarea
                  rows="3"
                  placeholder="Tulis ucapan dan doa restu..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                />
                <button type="submit" className="btn-primary">
                  Kirim Ucapan
                </button>
              </form>

              <div className="wishes-list slow-text t-delay-3">
                {wishes.map((item, idx) => (
                  <div key={idx} className="wish-item">
                    <div className="wish-header">
                      <strong>{item.name}</strong>
                      <span>{item.status}</span>
                    </div>
                    <p>{item.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </RevealSection>
        </main>
      )}
    </div>
  );
}

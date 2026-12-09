import { useEffect, useState } from 'react';
import { motion } from 'motion/react';

const MARKER_FONT = "'Architects Daughter', cursive, sans-serif";

function drawTransition(delay: number, duration = 0.5) {
  return {
    pathLength: { delay, duration, ease: 'easeInOut' as const },
    opacity: { delay, duration: 0.08 },
  };
}

function fadeTransition(delay: number, duration = 0.28) {
  return {
    opacity: { delay, duration, ease: 'easeOut' as const },
  };
}

/**
 * Shared 8.2s animation loop counter so all 3 whiteboard sketches draw
 * smoothly over ~4.5s, pause ~3.5s while finished, and seamlessly redraw.
 */
export function useSketchLoop() {
  const [cycle, setCycle] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCycle((c) => c + 1);
    }, 8200);
    return () => window.clearInterval(timer);
  }, []);

  return cycle;
}

/**
 * Cadre 1: Animated Whiteboard Sketch — REQUEST REVIEWS
 * Draws personalized customer image invite -> SMS / EMAIL / WHATSAPP + auto follow-up loop (0s -> 4.5s)
 */
export function RequestReviewsSketch({ cycle }: { cycle: number }) {
  return (
    <svg
      key={`req-${cycle}`}
      viewBox="0 0 280 218"
      fill="none"
      className="w-full h-[210px] sm:h-[218px] select-none"
      aria-label="Hand-drawn diagram of requesting Google reviews with a personalized image via SMS, email, and WhatsApp"
    >
      {/* Title + Sketchy Underline (0.0s - 0.55s) */}
      <motion.text
        x="140"
        y="24"
        textAnchor="middle"
        fill="#111827"
        fontSize="16"
        fontWeight="700"
        style={{ fontFamily: MARKER_FONT }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={fadeTransition(0.05)}
      >
        REQUEST
      </motion.text>
      <motion.path
        d="M 86 30 Q 140 27 194 31"
        stroke="#111827"
        strokeWidth="2.4"
        strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={drawTransition(0.15, 0.45)}
      />

      {/* Personalized Image Invite Card (0.55s - 1.55s) */}
      <motion.path
        d="M 62 46 Q 134 42 204 46 Q 209 78 205 112 Q 134 116 62 112 Q 58 79 62 46 Z"
        stroke="#111827"
        strokeWidth="2.3"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="#FFFFFF"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={drawTransition(0.55, 0.7)}
      />
      {/* Cute hand-drawn smiling customer avatar inside personalized image */}
      <motion.path
        d="M 88 61 C 95 61 100 66 100 73 C 100 80 95 85 88 85 C 81 85 76 80 76 73 C 76 66 81 61 88 61 Z"
        stroke="#111827"
        strokeWidth="2"
        strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={drawTransition(1.05, 0.4)}
      />
      <motion.path
        d="M 84 71 L 84 72 M 92 71 L 92 72 M 83 77 Q 88 81 93 77"
        stroke="#111827"
        strokeWidth="1.9"
        strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={drawTransition(1.3, 0.3)}
      />
      <motion.path
        d="M 74 102 Q 88 90 102 102"
        stroke="#111827"
        strokeWidth="2"
        strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={drawTransition(1.4, 0.25)}
      />

      {/* Personalized "HI SARAH!" + Gold 5 Stars */}
      <motion.text
        x="151"
        y="69"
        textAnchor="middle"
        fill="#0284C7"
        fontSize="13.5"
        fontWeight="700"
        style={{ fontFamily: MARKER_FONT }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={fadeTransition(1.45)}
      >
        HI SARAH!
      </motion.text>
      <motion.text
        x="151"
        y="88"
        textAnchor="middle"
        fill="#F59E0B"
        fontSize="13"
        letterSpacing="2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={fadeTransition(1.65)}
      >
        ★★★★★
      </motion.text>
      <motion.path
        d="M 118 99 Q 152 97 186 100"
        stroke="#64748B"
        strokeWidth="2"
        strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={drawTransition(1.75, 0.35)}
      />

      {/* Three Branching Delivery Arrows (2.05s - 2.85s) */}
      <motion.path
        d="M 98 115 Q 72 135 56 155 M 52 146 L 56 156 L 65 151"
        stroke="#111827"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={drawTransition(2.05, 0.5)}
      />
      <motion.path
        d="M 134 115 Q 133 136 134 156 M 128 148 L 134 157 L 140 148"
        stroke="#111827"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={drawTransition(2.25, 0.5)}
      />
      <motion.path
        d="M 172 115 Q 198 135 214 155 M 205 151 L 214 156 L 217 146"
        stroke="#111827"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={drawTransition(2.45, 0.5)}
      />

      {/* Three Hand-Drawn Channel Boxes: SMS | EMAIL | WHATSAPP (2.85s - 3.65s) */}
      <motion.path
        d="M 20 164 Q 52 162 84 164 Q 86 179 84 194 Q 52 196 20 194 Q 18 179 20 164 Z"
        stroke="#111827"
        strokeWidth="2.1"
        strokeLinecap="round"
        fill="#FFFFFF"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={drawTransition(2.85, 0.4)}
      />
      <motion.text
        x="52"
        y="183"
        textAnchor="middle"
        fill="#111827"
        fontSize="11"
        fontWeight="700"
        style={{ fontFamily: MARKER_FONT }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={fadeTransition(3.05)}
      >
        SMS
      </motion.text>

      <motion.path
        d="M 96 164 Q 132 162 168 164 Q 170 179 168 194 Q 132 196 96 194 Q 94 179 96 164 Z"
        stroke="#111827"
        strokeWidth="2.1"
        strokeLinecap="round"
        fill="#FFFFFF"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={drawTransition(3.05, 0.4)}
      />
      <motion.text
        x="132"
        y="183"
        textAnchor="middle"
        fill="#111827"
        fontSize="11"
        fontWeight="700"
        style={{ fontFamily: MARKER_FONT }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={fadeTransition(3.25)}
      >
        EMAIL
      </motion.text>

      <motion.path
        d="M 178 164 Q 221 162 264 164 Q 266 179 264 194 Q 221 196 178 194 Q 176 179 178 164 Z"
        stroke="#0EA5E9"
        strokeWidth="2.3"
        strokeLinecap="round"
        fill="#F0F9FF"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={drawTransition(3.25, 0.45)}
      />
      <motion.text
        x="221"
        y="183"
        textAnchor="middle"
        fill="#0284C7"
        fontSize="10.5"
        fontWeight="700"
        style={{ fontFamily: MARKER_FONT }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={fadeTransition(3.45)}
      >
        WHATSAPP
      </motion.text>

      {/* Auto Follow-Up Marker Loop Arrow on Right (3.65s - 4.45s) */}
      <motion.path
        d="M 218 96 Q 248 92 246 72 Q 244 54 214 57 M 222 50 L 213 57 L 222 63"
        stroke="#16A34A"
        strokeWidth="2.3"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={drawTransition(3.65, 0.65)}
      />
      <motion.text
        x="246"
        y="112"
        textAnchor="middle"
        fill="#16A34A"
        fontSize="9.5"
        fontWeight="700"
        style={{ fontFamily: MARKER_FONT }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={fadeTransition(4.15)}
      >
        FOLLOW-UP
      </motion.text>
    </svg>
  );
}

/**
 * Cadre 2: Animated Whiteboard Sketch — RESPOND TO YOUR REVIEWS
 * Draws 5-star Google Review bubble -> stick figure owner -> warm personalized auto-reply + green checkmark (0s -> 4.5s)
 */
export function RespondReviewsSketch({ cycle }: { cycle: number }) {
  return (
    <svg
      key={`res-${cycle}`}
      viewBox="0 0 280 218"
      fill="none"
      className="w-full h-[210px] sm:h-[218px] select-none"
      aria-label="Hand-drawn diagram of automatically replying to Google reviews in a warm personalized manner"
    >
      {/* Title + Sketchy Underline (0.0s - 0.55s) */}
      <motion.text
        x="140"
        y="24"
        textAnchor="middle"
        fill="#111827"
        fontSize="16"
        fontWeight="700"
        style={{ fontFamily: MARKER_FONT }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={fadeTransition(0.05)}
      >
        RESPOND
      </motion.text>
      <motion.path
        d="M 86 30 Q 140 27 194 31"
        stroke="#111827"
        strokeWidth="2.4"
        strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={drawTransition(0.15, 0.45)}
      />

      {/* Top Customer Google Review Bubble (0.55s - 1.5s) */}
      <motion.path
        d="M 30 44 Q 124 40 216 44 Q 220 71 215 96 Q 134 100 54 96 L 38 106 L 42 95 Q 27 95 30 44 Z"
        stroke="#111827"
        strokeWidth="2.3"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="#FFFFFF"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={drawTransition(0.55, 0.7)}
      />
      <motion.text
        x="122"
        y="65"
        textAnchor="middle"
        fill="#F59E0B"
        fontSize="14"
        letterSpacing="2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={fadeTransition(1.05)}
      >
        ★★★★★
      </motion.text>
      <motion.text
        x="122"
        y="83"
        textAnchor="middle"
        fill="#111827"
        fontSize="12"
        fontWeight="700"
        style={{ fontFamily: MARKER_FONT }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={fadeTransition(1.25)}
      >
        &ldquo;BEST TEAM IN TOWN!&rdquo;
      </motion.text>

      {/* Swooping Arrow from Review -> Personalized Reply (1.5s - 2.05s) */}
      <motion.path
        d="M 222 76 Q 248 92 232 115 M 228 105 L 231 116 L 241 112"
        stroke="#0EA5E9"
        strokeWidth="2.3"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={drawTransition(1.5, 0.55)}
      />

      {/* Hand-Drawn Smiling Stick Figure Owner on Left (2.0s - 2.9s) */}
      <motion.path
        d="M 52 122 C 61 122 67 128 67 137 C 67 146 61 152 52 152 C 43 152 37 146 37 137 C 37 128 43 122 52 122 Z"
        stroke="#111827"
        strokeWidth="2.2"
        strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={drawTransition(2.0, 0.45)}
      />
      <motion.path
        d="M 47 134 L 47 135 M 57 134 L 57 135 M 46 142 Q 52 147 58 142"
        stroke="#111827"
        strokeWidth="2"
        strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={drawTransition(2.25, 0.25)}
      />
      <motion.path
        d="M 52 152 L 52 184 M 52 162 L 36 172 M 52 162 L 72 154 M 52 184 L 40 202 M 52 184 L 64 202"
        stroke="#111827"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={drawTransition(2.4, 0.55)}
      />

      {/* Owner Personalized Reply Bubble (2.85s - 3.7s) */}
      <motion.path
        d="M 86 122 Q 168 118 248 122 Q 252 152 248 180 Q 170 184 96 180 L 80 186 L 87 173 Q 84 148 86 122 Z"
        stroke="#0EA5E9"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="#F0F9FF"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={drawTransition(2.85, 0.7)}
      />
      <motion.text
        x="167"
        y="144"
        textAnchor="middle"
        fill="#0284C7"
        fontSize="12.5"
        fontWeight="700"
        style={{ fontFamily: MARKER_FONT }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={fadeTransition(3.25)}
      >
        THANKS SARAH!
      </motion.text>
      <motion.path
        d="M 110 157 Q 166 155 224 158 M 120 169 Q 166 167 212 170"
        stroke="#334155"
        strokeWidth="2"
        strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={drawTransition(3.4, 0.45)}
      />

      {/* Emerald Green Marker Circle + Checkmark Stamp (3.8s - 4.5s) */}
      <motion.path
        d="M 244 106 C 256 106 264 114 264 125 C 264 136 255 144 244 144 C 233 144 225 136 225 125 C 225 114 233 107 245 106"
        stroke="#16A34A"
        strokeWidth="2.6"
        strokeLinecap="round"
        fill="#FFFFFF"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={drawTransition(3.8, 0.45)}
      />
      <motion.path
        d="M 236 125 L 242 132 L 254 118"
        stroke="#16A34A"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={drawTransition(4.1, 0.35)}
      />
      <motion.text
        x="167"
        y="202"
        textAnchor="middle"
        fill="#16A34A"
        fontSize="11"
        fontWeight="700"
        style={{ fontFamily: MARKER_FONT }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={fadeTransition(4.25)}
      >
        AUTO REPLY SENT
      </motion.text>
    </svg>
  );
}

/**
 * Cadre 3: Animated Whiteboard Sketch — REPURPOSE YOUR 5-STAR REVIEWS
 * Draws 5-Star badge -> splits to Website Widget + IG/FB Social Posts with green growth arrow (0s -> 4.5s)
 */
export function RepurposeReviewsSketch({ cycle }: { cycle: number }) {
  return (
    <svg
      key={`rep-${cycle}`}
      viewBox="0 0 280 218"
      fill="none"
      className="w-full h-[210px] sm:h-[218px] select-none"
      aria-label="Hand-drawn diagram of repurposing 5-star reviews onto your website and social media posts automatically"
    >
      {/* Title + Sketchy Underline (0.0s - 0.55s) */}
      <motion.text
        x="140"
        y="24"
        textAnchor="middle"
        fill="#111827"
        fontSize="16"
        fontWeight="700"
        style={{ fontFamily: MARKER_FONT }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={fadeTransition(0.05)}
      >
        REPURPOSE
      </motion.text>
      <motion.path
        d="M 76 30 Q 140 27 204 31"
        stroke="#111827"
        strokeWidth="2.4"
        strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={drawTransition(0.15, 0.45)}
      />

      {/* Top Central 5-Star Review Badge (0.55s - 1.25s) */}
      <motion.path
        d="M 62 42 Q 140 39 218 42 Q 221 58 218 74 Q 140 77 62 74 Q 59 58 62 42 Z"
        stroke="#F59E0B"
        strokeWidth="2.4"
        strokeLinecap="round"
        fill="#FFFBEB"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={drawTransition(0.55, 0.55)}
      />
      <motion.text
        x="140"
        y="62"
        textAnchor="middle"
        fill="#D97706"
        fontSize="11.5"
        fontWeight="700"
        style={{ fontFamily: MARKER_FONT }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={fadeTransition(0.95)}
      >
        ★★★★★ 5-STAR
      </motion.text>

      {/* Two Branching Arrows to Website & Social (1.25s - 1.95s) */}
      <motion.path
        d="M 114 76 Q 86 90 74 106 M 70 96 L 74 107 L 84 102"
        stroke="#111827"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={drawTransition(1.25, 0.5)}
      />
      <motion.path
        d="M 166 76 Q 194 90 206 106 M 196 102 L 206 107 L 210 96"
        stroke="#111827"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={drawTransition(1.45, 0.5)}
      />

      {/* Left Box: Hand-Drawn Website Browser with Reviews Widget (1.95s - 3.05s) */}
      <motion.path
        d="M 22 114 Q 74 111 126 114 Q 128 144 126 174 Q 74 177 22 174 Q 20 144 22 114 Z"
        stroke="#111827"
        strokeWidth="2.2"
        strokeLinecap="round"
        fill="#FFFFFF"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={drawTransition(1.95, 0.6)}
      />
      <motion.path
        d="M 23 128 Q 74 126 125 128"
        stroke="#111827"
        strokeWidth="1.8"
        strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={drawTransition(2.35, 0.3)}
      />
      <motion.text
        x="74"
        y="124"
        textAnchor="middle"
        fill="#64748B"
        fontSize="8.5"
        fontWeight="700"
        style={{ fontFamily: MARKER_FONT }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={fadeTransition(2.45)}
      >
        YOUR-SITE.COM
      </motion.text>
      <motion.text
        x="74"
        y="147"
        textAnchor="middle"
        fill="#F59E0B"
        fontSize="12"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={fadeTransition(2.6)}
      >
        ★★★★★
      </motion.text>
      <motion.path
        d="M 38 158 Q 74 156 110 158 M 46 166 Q 74 165 102 166"
        stroke="#334155"
        strokeWidth="1.9"
        strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={drawTransition(2.7, 0.35)}
      />
      <motion.text
        x="74"
        y="196"
        textAnchor="middle"
        fill="#111827"
        fontSize="11.5"
        fontWeight="700"
        style={{ fontFamily: MARKER_FONT }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={fadeTransition(2.9)}
      >
        YOUR WEBSITE
      </motion.text>

      {/* Right Box: Hand-Drawn Social Media Post + Growth Arrow (3.0s - 4.45s) */}
      <motion.path
        d="M 154 114 Q 204 111 254 114 Q 256 144 254 174 Q 204 177 154 174 Q 152 144 154 114 Z"
        stroke="#0EA5E9"
        strokeWidth="2.3"
        strokeLinecap="round"
        fill="#F0F9FF"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={drawTransition(3.0, 0.6)}
      />
      <motion.text
        x="204"
        y="130"
        textAnchor="middle"
        fill="#0284C7"
        fontSize="10"
        fontWeight="700"
        style={{ fontFamily: MARKER_FONT }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={fadeTransition(3.35)}
      >
        IG &amp; FB POST
      </motion.text>
      <motion.text
        x="204"
        y="148"
        textAnchor="middle"
        fill="#F59E0B"
        fontSize="12"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={fadeTransition(3.5)}
      >
        ★★★★★
      </motion.text>
      {/* Hand-drawn heart icon + social lines */}
      <motion.path
        d="M 176 160 C 176 157 172 156 171 159 C 170 156 166 157 166 160 C 166 164 171 167 171 167 C 171 167 176 164 176 160 Z"
        stroke="#E11D48"
        strokeWidth="1.9"
        fill="#FFE4E6"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={drawTransition(3.6, 0.35)}
      />
      <motion.path
        d="M 184 162 Q 214 160 242 162"
        stroke="#334155"
        strokeWidth="1.9"
        strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={drawTransition(3.75, 0.3)}
      />

      {/* Upward Emerald Green Growth Arrow Popping Out (3.95s - 4.45s) */}
      <motion.path
        d="M 244 134 L 266 102 M 255 104 L 266 101 L 265 113"
        stroke="#16A34A"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={drawTransition(3.95, 0.5)}
      />
      <motion.text
        x="204"
        y="196"
        textAnchor="middle"
        fill="#0284C7"
        fontSize="11.5"
        fontWeight="700"
        style={{ fontFamily: MARKER_FONT }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={fadeTransition(4.1)}
      >
        SOCIAL POSTS
      </motion.text>
    </svg>
  );
}

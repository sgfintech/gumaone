import React, { useId } from "react";

/*
  GUMA OS editorial illustrations.

  These replace the stock photography on the seller and ecosystem pages with one hand-built
  vector language: warm paper, emerald ink, navy line work, lime and peach highlights. Each
  scene illustrates a job in a small shop — chat orders, the storefront, payment, delivery,
  print, packing, the counter, promos, stock and the closing shop at dusk.

  SVGs use preserveAspectRatio="slice" so the same scene can fill a 16:10 card, a square
  comparison tile or a wide banner without changing the markup.
*/

const C = {
  navy: "#0D243D",
  emerald: "#0F5E48",
  emeraldSoft: "#2C7F68",
  mint: "#E4F1E8",
  mintDeep: "#CFE8D9",
  paper: "#F7F4EC",
  cream: "#FBF8F1",
  lime: "#A9D95F",
  limeSoft: "#D7EDA9",
  sky: "#2BA8E0",
  skySoft: "#D9EEF8",
  peach: "#F5C26B",
  peachSoft: "#FBE4B9",
  coral: "#EC8B6A",
  sand: "#D9B98C",
  sandLight: "#EAD6B9",
  white: "#FFFFFF",
};

function Scene({ id, children, bg = C.paper, accent = C.mint, secondary = C.mint, dot = C.navy }) {
  return (
    <svg
      viewBox="0 0 640 400"
      preserveAspectRatio="xMidYMid slice"
      className="absolute inset-0 h-full w-full"
      aria-hidden="true"
    >
      <defs>
        <pattern id={`${id}-dots`} width="20" height="20" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.5" fill={dot} opacity="0.10" />
        </pattern>
      </defs>
      <rect width="640" height="400" fill={bg} />
      <circle cx="62" cy="54" r="150" fill={accent} opacity="0.68" />
      <circle cx="596" cy="360" r="180" fill={secondary} opacity="0.48" />
      <rect width="640" height="400" fill={`url(#${id}-dots)`} />
      {children}
    </svg>
  );
}

function Phone({ x = 238, y = 28, scale = 1, rotate = 0, children }) {
  const w = 170;
  const h = 340;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate} ${w / 2} ${h / 2}) scale(${scale})`}>
      <rect x="-7" y="-7" width={w + 14} height={h + 14} rx="34" fill={C.navy} opacity="0.10" />
      <rect width={w} height={h} rx="28" fill={C.navy} />
      <rect x="7" y="7" width={w - 14} height={h - 14} rx="21" fill={C.white} />
      <rect x={w / 2 - 18} y="11" width="36" height="5" rx="2.5" fill={C.navy} opacity="0.22" />
      {children}
    </g>
  );
}

function Bubble({ x, y, w = 124, h = 44, fill = C.white, tail = "left", children }) {
  const t =
    tail === "left"
      ? `M 18 ${h - 2} L 8 ${h + 11} L 34 ${h - 2}`
      : `M ${w - 34} ${h - 2} L ${w - 8} ${h + 11} L ${w - 18} ${h - 2}`;
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d={t} fill={fill} stroke={C.navy} strokeWidth="2.5" strokeLinejoin="round" />
      <rect width={w} height={h} rx="13" fill={fill} stroke={C.navy} strokeWidth="2.5" />
      {children}
    </g>
  );
}

function Cup({ x, y, scale = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path d="M 0 14 H 44 L 38 66 Q 36 72 30 72 H 14 Q 8 72 6 66 Z" fill={C.white} stroke={C.navy} strokeWidth="2.5" />
      <rect x="2" y="6" width="40" height="10" rx="4" fill={C.lime} stroke={C.navy} strokeWidth="2.5" />
      <path d="M 22 6 V -8" stroke={C.navy} strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="22" cy="-10" r="3" fill={C.emerald} />
      <rect x="10" y="34" width="24" height="3" rx="1.5" fill={C.emerald} opacity="0.32" />
    </g>
  );
}

function Parcel({ x, y, w = 110, h = 88, fill = C.sand }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect width={w} height={h} rx="10" fill={fill} stroke={C.navy} strokeWidth="2.5" />
      <path d={`M 0 ${h * 0.3} H ${w}`} stroke={C.navy} strokeWidth="2" opacity="0.55" />
      <path d={`M ${w * 0.5} 0 V ${h}`} stroke={C.cream} strokeWidth="9" opacity="0.8" />
      <rect x={w * 0.56} y={h * 0.42} width={w * 0.33} height={h * 0.25} rx="4" fill={C.white} stroke={C.navy} strokeWidth="1.8" />
      <path d={`M ${w * 0.62} ${h * 0.55} H ${w * 0.8}`} stroke={C.navy} strokeWidth="2" strokeLinecap="round" opacity="0.55" />
    </g>
  );
}

function Pin({ x, y, scale = 1, fill = C.emerald }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path d="M 0 -38 C -22 -38 -38 -19 -38 3 C -38 31 0 56 0 56 C 0 56 38 31 38 3 C 38 -19 22 -38 0 -38 Z" fill={fill} stroke={C.navy} strokeWidth="3" />
      <circle cx="0" cy="0" r="11" fill={C.white} />
    </g>
  );
}

function Spark({ x, y, scale = 1, fill = C.lime }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path d="M 0 -12 L 3 -3 L 12 0 L 3 3 L 0 12 L -3 3 L -12 0 L -3 -3 Z" fill={fill} />
    </g>
  );
}

function Plant({ x, y, scale = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path d="M 0 0 H 40 L 34 40 H 6 Z" fill={C.peach} stroke={C.navy} strokeWidth="2.5" />
      <path d="M 20 0 C 0 -30 5 -55 22 -62 C 30 -40 32 -20 20 0 Z" fill={C.lime} stroke={C.navy} strokeWidth="2.5" />
      <path d="M 20 0 C 42 -24 48 -48 34 -58 C 22 -40 16 -20 20 0 Z" fill={C.emerald} stroke={C.navy} strokeWidth="2.5" />
    </g>
  );
}

function ChatArt({ taglish = false }) {
  const id = useId().replace(/:/g, "");
  return (
    <Scene id={id} accent={C.mint}>
      <path d="M 48 400 V 190 C 48 120 100 70 170 70 C 240 70 292 120 292 190 V 400 Z" fill={C.mint} opacity="0.72" />
      <circle cx="535" cy="82" r="92" fill={C.peach} opacity="0.30" />
      <Bubble x={40} y={92} w={170} h={94} tail="right">
        <circle cx="24" cy="24" r="13" fill={C.peach} />
        <path d="M 19 26 Q 24 20 29 26" fill="none" stroke={C.navy} strokeWidth="2" strokeLinecap="round" />
        <rect x="46" y="16" width="94" height="5" rx="2.5" fill={C.navy} opacity="0.62" />
        <rect x="46" y="28" width="64" height="4" rx="2" fill={C.navy} opacity="0.24" />
        {taglish ? (
          <text x="18" y="62" fontFamily="Figtree, sans-serif" fontSize="20" fontWeight="700" fill={C.navy}>Salamat!</text>
        ) : (
          <>
            <rect x="16" y="48" width="138" height="28" rx="9" fill={C.mint} />
            <circle cx="30" cy="62" r="5" fill={C.emerald} />
            <rect x="42" y="59" width="78" height="4" rx="2" fill={C.emerald} opacity="0.5" />
          </>
        )}
      </Bubble>

      <Phone x={238} y={26} scale={0.98}>
        <rect x="14" y="22" width="128" height="28" rx="8" fill={C.navy} />
        <circle cx="30" cy="36" r="7" fill={C.lime} />
        <rect x="44" y="30" width="54" height="4" rx="2" fill={C.white} opacity="0.85" />
        <rect x="44" y="38" width="34" height="3" rx="1.5" fill={C.white} opacity="0.48" />

        <Bubble x={12} y={66} w={112} h={36} fill={C.mint}>
          <circle cx="15" cy="18" r="6" fill={C.emerald} opacity="0.28" />
          <rect x="28" y="11" width="58" height="4" rx="2" fill={C.emerald} opacity="0.58" />
          <rect x="28" y="20" width="38" height="4" rx="2" fill={C.emerald} opacity="0.3" />
        </Bubble>

        <Bubble x={34} y={112} w={112} h={46} fill={taglish ? C.emerald : C.navy}>
          {taglish ? (
            <text x="12" y="27" fontFamily="Figtree, sans-serif" fontSize="13" fontWeight="700" fill={C.white}>Sige, Kuya!</text>
          ) : (
            <>
              <rect x="12" y="12" width="70" height="4" rx="2" fill={C.white} opacity="0.78" />
              <rect x="12" y="22" width="48" height="4" rx="2" fill={C.white} opacity="0.4" />
            </>
          )}
        </Bubble>

        <Bubble x={12} y={170} w={96} h={34} fill={C.white}>
          <circle cx="15" cy="17" r="5" fill={C.peach} />
          <rect x="26" y="13" width="54" height="4" rx="2" fill={C.navy} opacity="0.35" />
          <rect x="26" y="21" width="34" height="3" rx="1.5" fill={C.navy} opacity="0.18" />
        </Bubble>

        <rect x="12" y="216" width="132" height="78" rx="12" fill={C.mint} />
        <circle cx="30" cy="238" r="9" fill={C.lime} />
        <path d="M 25 238 L 29 242 L 36 233" fill="none" stroke={C.emerald} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="45" y="228" width="68" height="4" rx="2" fill={C.navy} opacity="0.62" />
        <rect x="45" y="237" width="44" height="4" rx="2" fill={C.navy} opacity="0.25" />
        <rect x="24" y="254" width="88" height="4" rx="2" fill={C.emerald} opacity="0.25" />
        <rect x="24" y="264" width="66" height="4" rx="2" fill={C.emerald} opacity="0.18" />
      </Phone>

      <Parcel x={484} y={236} w={104} h={88} />
      <Cup x={514} y={102} scale={0.92} />
      <Spark x={450} y={88} scale={1.1} />
      <Spark x={572} y={180} scale={0.8} fill={C.peach} />
      <path d="M 40 362 H 600" stroke={C.navy} strokeWidth="3" strokeLinecap="round" opacity="0.22" />
    </Scene>
  );
}

function ShopArt() {
  const id = useId().replace(/:/g, "");
  return (
    <Scene id={id} accent={C.mint}>
      <circle cx="540" cy="74" r="72" fill={C.peach} opacity="0.48" />
      <path d="M 34 350 H 612" stroke={C.navy} strokeWidth="3" strokeLinecap="round" opacity="0.22" />

      {/* Storefront body */}
      <rect x="100" y="160" width="448" height="185" rx="20" fill={C.white} stroke={C.navy} strokeWidth="3" />
      <path d="M 90 160 L 116 102 H 532 L 558 160 Z" fill={C.emerald} stroke={C.navy} strokeWidth="3" />
      {Array.from({ length: 5 }).map((_, index) => {
        const x = 120 + index * 84;
        return (
          <path
            key={x}
            d={`M ${x} 104 H ${x + 42} L ${x + 18} 158 H ${x - 26} Z`}
            fill={index % 2 ? C.cream : C.emeraldSoft}
            opacity={index % 2 ? 0.9 : 0.65}
          />
        );
      })}
      <rect x="268" y="70" width="108" height="34" rx="17" fill={C.peach} stroke={C.navy} strokeWidth="2.5" />
      <text x="322" y="93" textAnchor="middle" fontFamily="Figtree, sans-serif" fontSize="13" fontWeight="800" letterSpacing="1.5" fill={C.navy}>OPEN</text>

      {/* Left display window */}
      <rect x="126" y="184" width="166" height="120" rx="10" fill={C.mint} stroke={C.navy} strokeWidth="2.5" />
      <path d="M 136 244 H 282" stroke={C.navy} strokeWidth="2" opacity="0.28" />
      <Cup x={146} y={226} scale={0.72} />
      <Cup x={188} y={230} scale={0.72} />
      <rect x="234" y="218" width="30" height="58" rx="7" fill={C.peachSoft} stroke={C.navy} strokeWidth="2.3" />
      <rect x="239" y="208" width="20" height="12" rx="3" fill={C.peach} stroke={C.navy} strokeWidth="2" />
      <rect x="146" y="286" width="126" height="6" rx="3" fill={C.emerald} opacity="0.25" />

      {/* Door */}
      <rect x="328" y="184" width="82" height="150" rx="9" fill={C.emerald} stroke={C.navy} strokeWidth="2.5" />
      <rect x="340" y="200" width="58" height="62" rx="6" fill={C.mint} opacity="0.9" />
      <circle cx="394" cy="266" r="4" fill={C.peach} />
      <path d="M 328 280 H 410" stroke={C.navy} strokeWidth="2" opacity="0.3" />

      {/* Right display window */}
      <rect x="438" y="184" width="86" height="108" rx="10" fill={C.mint} stroke={C.navy} strokeWidth="2.5" />
      <Parcel x={452} y={230} w={58} h={50} fill={C.sandLight} />
      <Plant x={470} y={184} scale={0.62} />
      <rect x="438" y="306" width="86" height="6" rx="3" fill={C.emerald} opacity="0.2" />

      {/* Hanging order bubble + parcel */}
      <Bubble x={26} y={206} w={76} h={58} tail="right">
        <circle cx="17" cy="18" r="6" fill={C.peach} />
        <rect x="28" y="14" width="34" height="4" rx="2" fill={C.navy} opacity="0.5" />
        <rect x="12" y="32" width="48" height="4" rx="2" fill={C.navy} opacity="0.2" />
        <rect x="12" y="41" width="34" height="4" rx="2" fill={C.navy} opacity="0.14" />
      </Bubble>
      <Parcel x={536} y={252} w={72} h={66} fill={C.peachSoft} />
      <Spark x={512} y={92} scale={1.1} />
      <Spark x={606} y={192} scale={0.7} fill={C.peach} />
    </Scene>
  );
}

function PaymentArt() {
  const id = useId().replace(/:/g, "");
  return (
    <Scene id={id} accent={C.skySoft} secondary={C.mint}>
      <circle cx="522" cy="84" r="82" fill={C.peach} opacity="0.38" />
      <path d="M 34 352 H 606" stroke={C.navy} strokeWidth="3" strokeLinecap="round" opacity="0.22" />

      <Phone x={250} y={26} scale={0.98}>
        <rect x="14" y="22" width="128" height="28" rx="8" fill={C.navy} />
        <circle cx="30" cy="36" r="7" fill={C.sky} />
        <rect x="44" y="30" width="54" height="4" rx="2" fill={C.white} opacity="0.84" />
        <rect x="44" y="38" width="28" height="3" rx="1.5" fill={C.white} opacity="0.45" />

        <rect x="20" y="64" width="116" height="116" rx="12" fill={C.white} stroke={C.navy} strokeWidth="2.5" />
        <rect x="29" y="73" width="28" height="28" rx="4" fill={C.navy} />
        <rect x="35" y="79" width="16" height="16" rx="2" fill={C.white} />
        <rect x="99" y="73" width="28" height="28" rx="4" fill={C.navy} />
        <rect x="105" y="79" width="16" height="16" rx="2" fill={C.white} />
        <rect x="29" y="143" width="28" height="28" rx="4" fill={C.navy} />
        <rect x="35" y="149" width="16" height="16" rx="2" fill={C.white} />
        {[
          [66, 74], [78, 86], [66, 98], [90, 98], [78, 110], [66, 122], [102, 116], [114, 128], [96, 146], [108, 158],
        ].map(([x, y]) => (
          <rect key={`${x}-${y}`} x={x} y={y} width="8" height="8" rx="1.5" fill={C.emerald} opacity="0.8" />
        ))}
        <circle cx="132" cy="174" r="25" fill={C.lime} stroke={C.navy} strokeWidth="2.5" />
        <path d="M 121 174 L 129 182 L 144 165" fill="none" stroke={C.emerald} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />

        <rect x="20" y="198" width="116" height="42" rx="10" fill={C.mint} />
        <circle cx="33" cy="219" r="7" fill={C.emerald} />
        <rect x="46" y="210" width="62" height="4" rx="2" fill={C.emerald} opacity="0.55" />
        <rect x="46" y="220" width="42" height="4" rx="2" fill={C.emerald} opacity="0.28" />
        <rect x="20" y="256" width="116" height="36" rx="10" fill={C.navy} />
        <text x="78" y="279" textAnchor="middle" fontFamily="Figtree, sans-serif" fontSize="13" fontWeight="800" letterSpacing="1.2" fill={C.white}>PAID</text>
      </Phone>

      {/* Card */}
      <g transform="translate(436 228) rotate(-10)">
        <rect width="138" height="86" rx="14" fill={C.emerald} stroke={C.navy} strokeWidth="3" />
        <rect x="14" y="18" width="30" height="22" rx="5" fill={C.peach} stroke={C.navy} strokeWidth="2" />
        <circle cx="96" cy="30" r="14" fill={C.lime} opacity="0.85" />
        <circle cx="114" cy="30" r="14" fill={C.peach} opacity="0.7" />
        <rect x="14" y="58" width="82" height="5" rx="2.5" fill={C.white} opacity="0.55" />
        <rect x="14" y="68" width="54" height="4" rx="2" fill={C.white} opacity="0.3" />
      </g>

      {/* Receipt + coin */}
      <g transform="translate(48 166) rotate(5)">
        <path d="M 0 0 H 134 V 132 L 118 121 L 103 132 L 88 121 L 73 132 L 58 121 L 43 132 L 28 121 L 14 132 L 0 121 Z" fill={C.white} stroke={C.navy} strokeWidth="2.5" strokeLinejoin="round" />
        <circle cx="28" cy="26" r="9" fill={C.lime} />
        <path d="M 23 26 L 27 30 L 34 22" fill="none" stroke={C.emerald} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="44" y="20" width="62" height="5" rx="2.5" fill={C.navy} opacity="0.52" />
        <rect x="20" y="48" width="90" height="4" rx="2" fill={C.navy} opacity="0.18" />
        <rect x="20" y="58" width="70" height="4" rx="2" fill={C.navy} opacity="0.18" />
        <rect x="20" y="78" width="46" height="10" rx="5" fill={C.mint} />
        <rect x="82" y="78" width="34" height="10" rx="5" fill={C.peachSoft} />
      </g>
      <circle cx="455" cy="116" r="31" fill={C.peach} stroke={C.navy} strokeWidth="2.5" />
      <circle cx="455" cy="116" r="21" fill="none" stroke={C.navy} strokeWidth="2" opacity="0.4" />
      <path d="M 448 106 V 126 M 442 111 H 456 M 442 120 H 456" stroke={C.navy} strokeWidth="2.5" strokeLinecap="round" />
      <Spark x={392} y={94} scale={0.9} />
      <Spark x={576} y={272} scale={0.9} fill={C.sky} />
    </Scene>
  );
}

function RiderArt() {
  const id = useId().replace(/:/g, "");
  return (
    <Scene id={id} accent={C.skySoft} secondary={C.mint}>
      <circle cx="508" cy="80" r="70" fill={C.peach} opacity="0.42" />
      <path d="M 34 348 H 606" stroke={C.navy} strokeWidth="4" strokeLinecap="round" />
      <path d="M 34 348 H 606" stroke={C.white} strokeWidth="2.5" strokeDasharray="16 18" opacity="0.8" />

      {/* Neighbourhood */}
      <g opacity="0.35">
        <rect x="40" y="246" width="60" height="102" rx="6" fill={C.mintDeep} />
        <rect x="112" y="222" width="82" height="126" rx="6" fill={C.mint} />
        <rect x="474" y="230" width="66" height="118" rx="6" fill={C.mintDeep} />
        <rect x="552" y="256" width="54" height="92" rx="6" fill={C.mint} />
        <path d="M 56 266 H 82 M 56 282 H 82 M 128 242 H 178 M 128 260 H 178" stroke={C.navy} strokeWidth="2" opacity="0.35" />
      </g>


      {/* Philippine delivery tricycle */}
      <g>
        {/* Sidecar wheel, tucked under the passenger cabin */}
        <circle cx="552" cy="310" r="30" fill={C.white} stroke={C.navy} strokeWidth="7" />
        <circle cx="552" cy="310" r="12" fill={C.navy} />

        {/* Motorcycle wheels */}
        <circle cx="240" cy="304" r="42" fill={C.white} stroke={C.navy} strokeWidth="8" />
        <circle cx="240" cy="304" r="15" fill={C.navy} />
        <circle cx="404" cy="304" r="42" fill={C.white} stroke={C.navy} strokeWidth="8" />
        <circle cx="404" cy="304" r="15" fill={C.navy} />

        {/* Motorcycle chassis */}
        <path d="M 240 304 C 258 270 282 252 316 250 L 360 256 L 404 304" fill="none" stroke={C.navy} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="290" y="266" width="52" height="28" rx="8" fill={C.navy} />
        <path d="M 290 248 H 350 L 370 260 H 285 Z" fill={C.emerald} stroke={C.navy} strokeWidth="3.5" strokeLinejoin="round" />
        <path d="M 265 244 H 320" stroke={C.navy} strokeWidth="12" strokeLinecap="round" />
        <path d="M 404 304 L 426 206 L 452 190" fill="none" stroke={C.navy} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 432 190 H 474" stroke={C.navy} strokeWidth="6" strokeLinecap="round" />
        <circle cx="474" cy="190" r="9" fill={C.peach} stroke={C.navy} strokeWidth="2.5" />
        <path d="M 362 274 C 376 238 432 238 446 274" fill="none" stroke={C.navy} strokeWidth="7" strokeLinecap="round" />
        <path d="M 300 298 H 248 C 236 298 232 304 232 314" fill="none" stroke={C.navy} strokeWidth="5" strokeLinecap="round" />
        <path d="M 258 270 L 240 304" stroke={C.navy} strokeWidth="5" strokeLinecap="round" opacity="0.55" />

        {/* Rider */}
        <circle cx="342" cy="150" r="26" fill={C.peach} stroke={C.navy} strokeWidth="3.5" />
        <path d="M 316 144 C 326 124 360 124 370 144" fill={C.navy} stroke={C.navy} strokeWidth="3" />
        <path d="M 332 176 C 318 194 316 218 326 234" fill="none" stroke={C.emerald} strokeWidth="14" strokeLinecap="round" />
        <path d="M 344 184 L 426 198" fill="none" stroke={C.emerald} strokeWidth="9" strokeLinecap="round" />
        <path d="M 334 226 L 312 262" fill="none" stroke={C.navy} strokeWidth="9" strokeLinecap="round" />
        <path d="M 344 226 L 376 256" fill="none" stroke={C.navy} strokeWidth="9" strokeLinecap="round" />
        <path d="M 300 268 H 336" stroke={C.navy} strokeWidth="4" strokeLinecap="round" opacity="0.3" />

        {/* Parcel on the back of the motorcycle */}
        <rect x="188" y="208" width="72" height="62" rx="10" fill={C.lime} stroke={C.navy} strokeWidth="3" />
        <path d="M 224 208 V 270" stroke={C.emerald} strokeWidth="2.5" opacity="0.5" />
        <rect x="198" y="220" width="52" height="10" rx="3" fill={C.cream} stroke={C.navy} strokeWidth="1.8" />
        <path d="M 206 238 H 242" stroke={C.emerald} strokeWidth="2.5" strokeLinecap="round" opacity="0.55" />

        {/* Sidecar cabin and canopy */}
        <path d="M 360 286 H 450" stroke={C.navy} strokeWidth="7" strokeLinecap="round" />
        <rect x="450" y="232" width="134" height="68" rx="20" fill={C.lime} stroke={C.navy} strokeWidth="3.5" />
        <path d="M 468 246 H 532 V 278 H 468 Z" fill={C.cream} stroke={C.navy} strokeWidth="2" />
        <path d="M 500 246 V 300" stroke={C.emerald} strokeWidth="2" opacity="0.5" />
        <circle cx="566" cy="252" r="6" fill={C.peach} stroke={C.navy} strokeWidth="2" />
        <path d="M 450 300 H 552" stroke={C.navy} strokeWidth="4" strokeLinecap="round" />
        <text x="470" y="290" fontFamily="Figtree, sans-serif" fontSize="8" fontWeight="800" letterSpacing="1" fill={C.emerald}>BAYANGO</text>

        {/* Full tricycle canopy over the rider and sidecar */}
        <path d="M 204 104 C 250 74 570 72 620 104 L 612 122 H 212 Z" fill={C.emerald} stroke={C.navy} strokeWidth="3.5" strokeLinejoin="round" />
        <path d="M 214 122 V 220 M 450 122 V 232 M 606 122 V 232" stroke={C.navy} strokeWidth="3" strokeLinecap="round" />
        <path d="M 226 108 H 598" stroke={C.white} strokeWidth="2" strokeLinecap="round" opacity="0.35" />
      </g>

      <Bubble x={54} y={128} w={112} h={48} tail="right" fill={C.white}>
        <circle cx="18" cy="18" r="6" fill={C.lime} />
        <text x="32" y="23" fontFamily="Figtree, sans-serif" fontSize="12" fontWeight="700" fill={C.navy}>6 min away</text>
        <rect x="14" y="32" width="72" height="3" rx="1.5" fill={C.navy} opacity="0.2" />
      </Bubble>
      <Spark x={578} y={188} scale={1.1} />
      <Spark x={448} y={98} scale={0.8} fill={C.sky} />
    </Scene>
  );
}

function PrintArt() {
  const id = useId().replace(/:/g, "");
  return (
    <Scene id={id} accent={C.peachSoft} secondary={C.mint}>
      <circle cx="512" cy="80" r="74" fill={C.skySoft} opacity="0.8" />
      <path d="M 34 354 H 606" stroke={C.navy} strokeWidth="3" strokeLinecap="round" opacity="0.22" />

      {/* Printed sheet */}
      <g transform="translate(180 58) rotate(-3)">
        <rect width="280" height="132" rx="10" fill={C.white} stroke={C.navy} strokeWidth="2.5" />
        <rect x="18" y="18" width="112" height="10" rx="5" fill={C.navy} opacity="0.55" />
        <rect x="18" y="36" width="76" height="6" rx="3" fill={C.navy} opacity="0.2" />
        <circle cx="212" cy="46" r="24" fill={C.peach} stroke={C.navy} strokeWidth="2" />
        <circle cx="168" cy="94" r="18" fill={C.lime} stroke={C.navy} strokeWidth="2" />
        <rect x="36" y="70" width="98" height="12" rx="6" fill={C.mint} />
        <rect x="36" y="92" width="72" height="8" rx="4" fill={C.peachSoft} />
        <path d="M 150 48 H 176 M 150 60 H 162" stroke={C.navy} strokeWidth="3" strokeLinecap="round" opacity="0.3" />
      </g>

      {/* Printer */}
      <rect x="154" y="174" width="332" height="146" rx="20" fill={C.white} stroke={C.navy} strokeWidth="3" />
      <rect x="176" y="194" width="288" height="16" rx="8" fill={C.emerald} opacity="0.18" />
      <rect x="178" y="220" width="284" height="28" rx="8" fill={C.navy} />
      <rect x="196" y="228" width="72" height="8" rx="4" fill={C.white} opacity="0.3" />
      <circle cx="444" cy="234" r="7" fill={C.lime} />
      <rect x="178" y="260" width="220" height="36" rx="8" fill={C.mint} />
      <path d="M 190 276 H 390" stroke={C.emerald} strokeWidth="3" strokeLinecap="round" opacity="0.3" />

      {/* Sticker sheet and swatches */}
      <g transform="translate(52 252) rotate(-6)">
        <rect width="92" height="74" rx="10" fill={C.white} stroke={C.navy} strokeWidth="2.5" />
        <circle cx="24" cy="22" r="10" fill={C.peach} stroke={C.navy} strokeWidth="1.8" />
        <circle cx="54" cy="22" r="10" fill={C.lime} stroke={C.navy} strokeWidth="1.8" />
        <circle cx="24" cy="50" r="10" fill={C.sky} stroke={C.navy} strokeWidth="1.8" />
        <circle cx="54" cy="50" r="10" fill={C.emerald} stroke={C.navy} strokeWidth="1.8" />
        <circle cx="76" cy="36" r="8" fill={C.coral} stroke={C.navy} strokeWidth="1.8" />
      </g>
      <g transform="translate(506 218)">
        <rect width="34" height="116" rx="8" fill={C.white} stroke={C.navy} strokeWidth="2.5" />
        <rect x="8" y="12" width="18" height="18" rx="4" fill={C.peach} />
        <rect x="8" y="38" width="18" height="18" rx="4" fill={C.lime} />
        <rect x="8" y="64" width="18" height="18" rx="4" fill={C.sky} />
        <rect x="8" y="90" width="18" height="14" rx="4" fill={C.emerald} />
      </g>
      <Cup x={496} y={310} scale={0.65} />
      <Spark x={560} y={150} scale={0.9} />
      <Spark x={118} y={150} scale={0.75} fill={C.peach} />
    </Scene>
  );
}

function PackingArt() {
  const id = useId().replace(/:/g, "");
  return (
    <Scene id={id} accent={C.peachSoft} secondary={C.mint}>
      <circle cx="512" cy="72" r="78" fill={C.mint} opacity="0.75" />
      <path d="M 52 354 H 594" stroke={C.navy} strokeWidth="3" strokeLinecap="round" opacity="0.22" />

      {/* Box back flaps */}
      <path d="M 214 192 L 160 138 H 292 L 330 192 Z" fill={C.sandLight} stroke={C.navy} strokeWidth="3" strokeLinejoin="round" />
      <path d="M 426 192 L 486 138 H 352 L 330 192 Z" fill={C.sandLight} stroke={C.navy} strokeWidth="3" strokeLinejoin="round" />
      <rect x="214" y="188" width="212" height="146" rx="12" fill={C.sand} stroke={C.navy} strokeWidth="3" />
      <path d="M 214 234 H 426" stroke={C.navy} strokeWidth="2" opacity="0.4" />
      <rect x="302" y="188" width="24" height="146" fill={C.cream} opacity="0.8" />
      <rect x="270" y="206" width="92" height="52" rx="6" fill={C.white} stroke={C.navy} strokeWidth="2.2" />
      <circle cx="286" cy="224" r="8" fill={C.lime} />
      <path d="M 281 224 L 285 228 L 292 219" fill="none" stroke={C.emerald} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="300" y="218" width="48" height="4" rx="2" fill={C.navy} opacity="0.52" />
      <rect x="300" y="228" width="34" height="4" rx="2" fill={C.navy} opacity="0.24" />
      <rect x="282" y="242" width="60" height="4" rx="2" fill={C.navy} opacity="0.18" />

      <Cup x={468} y={104} scale={0.95} />
      <Parcel x={66} y={242} w={100} h={78} fill={C.mint} />
      <Spark x={440} y={128} scale={1.1} />
      <Spark x={160} y={178} scale={0.8} fill={C.peach} />
      <path d="M 470 300 C 510 280 540 286 574 310" fill="none" stroke={C.emerald} strokeWidth="3" strokeDasharray="4 9" strokeLinecap="round" opacity="0.5" />
    </Scene>
  );
}

function CounterArt() {
  const id = useId().replace(/:/g, "");
  return (
    <Scene id={id} accent={C.mint} secondary={C.peachSoft}>
      <circle cx="530" cy="76" r="72" fill={C.peach} opacity="0.28" />
      <path d="M 50 350 H 590" stroke={C.navy} strokeWidth="3" strokeLinecap="round" opacity="0.22" />

      {/* Counter */}
      <rect x="74" y="298" width="496" height="20" rx="9" fill={C.navy} opacity="0.88" />
      <rect x="92" y="318" width="460" height="18" rx="7" fill={C.emerald} opacity="0.18" />

      {/* POS tablet */}
      <rect x="188" y="76" width="252" height="186" rx="20" fill={C.navy} />
      <rect x="198" y="86" width="232" height="158" rx="14" fill={C.white} />
      <rect x="210" y="98" width="208" height="36" rx="8" fill={C.emerald} />
      <circle cx="228" cy="116" r="8" fill={C.lime} />
      <rect x="244" y="110" width="66" height="5" rx="2.5" fill={C.white} opacity="0.8" />
      <rect x="244" y="120" width="42" height="4" rx="2" fill={C.white} opacity="0.4" />
      <rect x="210" y="148" width="94" height="40" rx="8" fill={C.mint} />
      <Cup x={220} y={168} scale={0.4} />
      <rect x="314" y="148" width="104" height="40" rx="8" fill={C.peachSoft} />
      <circle cx="332" cy="168" r="10" fill={C.peach} stroke={C.navy} strokeWidth="1.8" />
      <rect x="350" y="160" width="50" height="4" rx="2" fill={C.navy} opacity="0.4" />
      <rect x="350" y="170" width="34" height="4" rx="2" fill={C.navy} opacity="0.2" />
      <rect x="210" y="200" width="208" height="30" rx="8" fill={C.navy} />
      <text x="314" y="220" textAnchor="middle" fontFamily="Figtree, sans-serif" fontSize="12" fontWeight="800" letterSpacing="1.5" fill={C.white}>CHECKOUT</text>
      <rect x="300" y="262" width="28" height="40" rx="5" fill={C.navy} />

      {/* Receipt and card reader */}
      <g transform="translate(430 232) rotate(7)">
        <path d="M 0 0 H 74 V 92 L 64 84 L 54 92 L 44 84 L 34 92 L 24 84 L 14 92 L 0 84 Z" fill={C.white} stroke={C.navy} strokeWidth="2.3" strokeLinejoin="round" />
        <rect x="12" y="14" width="46" height="5" rx="2.5" fill={C.navy} opacity="0.55" />
        <rect x="12" y="28" width="36" height="4" rx="2" fill={C.navy} opacity="0.2" />
        <rect x="12" y="38" width="48" height="4" rx="2" fill={C.navy} opacity="0.2" />
        <circle cx="24" cy="62" r="8" fill={C.lime} />
        <path d="M 19 62 L 23 66 L 30 57" fill="none" stroke={C.emerald} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <g transform="translate(88 244)">
        <rect width="66" height="54" rx="8" fill={C.white} stroke={C.navy} strokeWidth="2.5" />
        <rect x="10" y="10" width="46" height="18" rx="4" fill={C.mint} />
        <circle cx="22" cy="40" r="5" fill={C.navy} opacity="0.6" />
        <circle cx="36" cy="40" r="5" fill={C.navy} opacity="0.35" />
        <circle cx="50" cy="40" r="5" fill={C.navy} opacity="0.2" />
      </g>
      <Cup x={518} y={216} scale={0.7} />
      <Plant x={82} y={198} scale={0.65} />
      <Spark x={156} y={108} scale={0.8} />
    </Scene>
  );
}

function PromoArt() {
  const id = useId().replace(/:/g, "");
  return (
    <Scene id={id} accent={C.peachSoft} secondary={C.mint}>
      <circle cx="520" cy="80" r="78" fill={C.mint} opacity="0.7" />
      <path d="M 34 352 H 606" stroke={C.navy} strokeWidth="3" strokeLinecap="round" opacity="0.22" />

      <Phone x={216} y={26} scale={0.98}>
        <rect x="14" y="22" width="128" height="28" rx="8" fill={C.navy} />
        <circle cx="30" cy="36" r="7" fill={C.peach} />
        <rect x="44" y="30" width="54" height="4" rx="2" fill={C.white} opacity="0.8" />
        <rect x="44" y="38" width="30" height="3" rx="1.5" fill={C.white} opacity="0.4" />

        <rect x="14" y="62" width="128" height="122" rx="12" fill={C.mint} />
        <Cup x={54} y={124} scale={0.9} />
        <circle cx="112" cy="140" r="19" fill={C.lime} />
        <path d="M 106 131 V 149 L 120 140 Z" fill={C.emerald} />
        <rect x="26" y="168" width="72" height="5" rx="2.5" fill={C.navy} opacity="0.4" />
        <rect x="26" y="178" width="50" height="4" rx="2" fill={C.navy} opacity="0.2" />

        <rect x="14" y="196" width="128" height="52" rx="10" fill={C.white} />
        <circle cx="30" cy="214" r="8" fill={C.peach} />
        <rect x="44" y="208" width="58" height="4" rx="2" fill={C.navy} opacity="0.55" />
        <rect x="44" y="218" width="38" height="4" rx="2" fill={C.navy} opacity="0.24" />
        <rect x="22" y="232" width="98" height="4" rx="2" fill={C.navy} opacity="0.14" />
        <rect x="14" y="260" width="128" height="28" rx="14" fill={C.emerald} />
        <text x="78" y="279" textAnchor="middle" fontFamily="Figtree, sans-serif" fontSize="11" fontWeight="800" letterSpacing="1.4" fill={C.white}>PROMOTE</text>
      </Phone>

      {/* Camera lens */}
      <g transform="translate(468 190)">
        <circle r="74" fill={C.navy} />
        <circle r="58" fill={C.white} />
        <circle r="42" fill={C.sky} />
        <circle r="26" fill={C.navy} />
        <circle cx="14" cy="-14" r="8" fill={C.white} opacity="0.55" />
      </g>
      <g transform="translate(448 90)">
        <rect width="80" height="46" rx="9" fill={C.peach} stroke={C.navy} strokeWidth="2.5" />
        <circle cx="18" cy="16" r="7" fill={C.white} opacity="0.55" />
        <rect x="12" y="30" width="48" height="4" rx="2" fill={C.navy} opacity="0.35" />
      </g>
      <Spark x={382} y={88} scale={1.1} />
      <Spark x={586} y={282} scale={0.9} fill={C.peach} />
    </Scene>
  );
}

function StockArt() {
  const id = useId().replace(/:/g, "");
  return (
    <Scene id={id} accent={C.mint} secondary={C.peachSoft}>
      <circle cx="520" cy="74" r="76" fill={C.peach} opacity="0.24" />
      <path d="M 42 354 H 598" stroke={C.navy} strokeWidth="3" strokeLinecap="round" opacity="0.22" />

      {/* Shelving */}
      <rect x="116" y="62" width="376" height="282" rx="16" fill={C.white} stroke={C.navy} strokeWidth="3" />
      <path d="M 126 158 H 482 M 126 246 H 482" stroke={C.navy} strokeWidth="3" opacity="0.6" />
      <path d="M 302 72 V 334" stroke={C.navy} strokeWidth="2" opacity="0.15" />

      <Parcel x={140} y={102} w={72} h={56} fill={C.sandLight} />
      <Cup x={232} y={128} scale={0.66} />
      <rect x="336" y="100" width="52" height="58" rx="7" fill={C.peachSoft} stroke={C.navy} strokeWidth="2.5" />
      <rect x="344" y="110" width="36" height="5" rx="2.5" fill={C.navy} opacity="0.35" />
      <rect x="344" y="120" width="24" height="4" rx="2" fill={C.navy} opacity="0.2" />
      <rect x="408" y="98" width="54" height="60" rx="7" fill={C.mint} stroke={C.navy} strokeWidth="2.5" />
      <circle cx="424" cy="118" r="8" fill={C.emerald} opacity="0.3" />
      <rect x="418" y="134" width="34" height="4" rx="2" fill={C.emerald} opacity="0.3" />

      <Parcel x={140} y={184} w={86} h={62} fill={C.mint} />
      <Cup x={246} y={214} scale={0.6} />
      <rect x="310" y="180" width="46" height="66" rx="7" fill={C.limeSoft} stroke={C.navy} strokeWidth="2.5" />
      <rect x="366" y="180" width="96" height="66" rx="8" fill={C.white} stroke={C.navy} strokeWidth="2.5" />
      <path d="M 378 198 H 446 M 378 210 H 426 M 378 222 H 438" stroke={C.navy} strokeWidth="2.5" strokeLinecap="round" opacity="0.28" />
      <rect x="140" y="272" width="120" height="46" rx="7" fill={C.peachSoft} stroke={C.navy} strokeWidth="2.5" />
      <path d="M 154 286 H 244 M 154 298 H 220" stroke={C.navy} strokeWidth="2.5" strokeLinecap="round" opacity="0.3" />
      <rect x="282" y="272" width="70" height="46" rx="7" fill={C.sandLight} stroke={C.navy} strokeWidth="2.5" />
      <circle cx="300" cy="294" r="8" fill={C.lime} />
      <rect x="316" y="290" width="24" height="4" rx="2" fill={C.navy} opacity="0.3" />

      {/* Clipboard */}
      <g transform="translate(506 236) rotate(5)">
        <rect width="76" height="100" rx="8" fill={C.white} stroke={C.navy} strokeWidth="2.5" />
        <rect x="20" y="-6" width="36" height="14" rx="5" fill={C.navy} />
        <rect x="12" y="24" width="52" height="5" rx="2.5" fill={C.navy} opacity="0.5" />
        <rect x="12" y="38" width="40" height="4" rx="2" fill={C.navy} opacity="0.2" />
        <rect x="12" y="48" width="48" height="4" rx="2" fill={C.navy} opacity="0.2" />
        <circle cx="22" cy="70" r="7" fill={C.lime} />
        <path d="M 18 70 L 21 73 L 27 66" fill="none" stroke={C.emerald} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <Spark x={92} y={112} scale={0.8} fill={C.peach} />
    </Scene>
  );
}

function ClosingArt() {
  const id = useId().replace(/:/g, "");
  return (
    <Scene id={id} bg={C.navy} accent={C.emerald} secondary="#0A1B2E" dot={C.white}>
      <circle cx="514" cy="92" r="64" fill={C.peach} opacity="0.92" />
      <circle cx="536" cy="78" r="58" fill={C.navy} opacity="0.55" />
      <path d="M 32 354 H 608" stroke={C.cream} strokeWidth="2" opacity="0.22" />

      {/* Storefront */}
      <rect x="150" y="176" width="340" height="178" rx="12" fill="#102B45" stroke={C.cream} strokeWidth="2.5" />
      <path d="M 138 176 L 164 122 H 476 L 502 176 Z" fill={C.emerald} stroke={C.cream} strokeWidth="2.5" />
      {Array.from({ length: 5 }).map((_, index) => {
        const x = 168 + index * 68;
        return (
          <path
            key={x}
            d={`M ${x} 124 H ${x + 34} L ${x + 14} 174 H ${x - 20} Z`}
            fill={index % 2 ? C.cream : C.emeraldSoft}
            opacity={index % 2 ? 0.16 : 0.6}
          />
        );
      })}

      {/* Lit windows */}
      <rect x="174" y="198" width="116" height="82" rx="7" fill={C.peach} opacity="0.92" />
      <rect x="181" y="205" width="102" height="68" rx="4" fill={C.peachSoft} />
      <path d="M 186 250 H 278" stroke={C.navy} strokeWidth="2.5" opacity="0.45" />
      <Cup x={196} y={242} scale={0.55} />
      <Cup x={232} y={242} scale={0.55} />
      <rect x="306" y="198" width="62" height="126" rx="6" fill={C.emerald} stroke={C.cream} strokeWidth="2.2" />
      <rect x="316" y="212" width="42" height="42" rx="4" fill={C.peach} opacity="0.85" />
      <circle cx="358" cy="260" r="3.5" fill={C.peach} />
      <rect x="384" y="198" width="80" height="76" rx="7" fill={C.peach} opacity="0.92" />
      <rect x="391" y="205" width="66" height="62" rx="4" fill={C.peachSoft} />
      <Plant x={418} y={256} scale={0.55} />
      <path d="M 150 330 H 490" stroke={C.cream} strokeWidth="2" opacity="0.3" />

      {/* String lights */}
      <path d="M 148 150 Q 250 186 352 150 T 508 150" fill="none" stroke={C.cream} strokeWidth="1.5" opacity="0.4" />
      {[180, 236, 292, 348, 404, 460].map((x, index) => (
        <circle key={x} cx={x} cy={index % 2 ? 170 : 164} r="3" fill={C.peach} opacity="0.9" />
      ))}

      <Plant x={104} y={282} scale={0.9} />
      <Plant x={524} y={282} scale={0.7} />
      <Spark x={112} y={104} scale={0.9} />
      <Spark x={576} y={170} scale={0.7} fill={C.peach} />
      <circle cx="96" cy="70" r="2" fill={C.cream} opacity="0.55" />
      <circle cx="210" cy="52" r="1.6" fill={C.cream} opacity="0.4" />
      <circle cx="390" cy="68" r="1.8" fill={C.cream} opacity="0.5" />
    </Scene>
  );
}

function TaglishArt() {
  return <ChatArt taglish />;
}

const SCENES = {
  chat: ChatArt,
  taglish: TaglishArt,
  shop: ShopArt,
  payment: PaymentArt,
  rider: RiderArt,
  print: PrintArt,
  packing: PackingArt,
  counter: CounterArt,
  promo: PromoArt,
  stock: StockArt,
  closing: ClosingArt,
};

export default function GumaArt({ scene = "shop", className = "" }) {
  const SceneComponent = SCENES[scene] ?? ShopArt;
  return (
    <div className={`relative overflow-hidden bg-[#F7F4EC] ${className}`} aria-hidden="true">
      <SceneComponent />
    </div>
  );
}

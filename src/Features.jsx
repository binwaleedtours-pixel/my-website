import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { Photo, Ridge } from "./shared";
import "./Features.css";

// "photo" is a real trip photo from public/photos
const features = [
  { photo: "img-2673", title: "Quality Hotels & Comfortable Stays", badge: "5 Star Comfort", text: "Enjoy carefully selected accommodations with comfortable rooms and suitable options for families, couples, and groups." },
  { photo: "img-4442", title: "Fresh & Quality Meals", text: "Enjoy fresh, hygienic meals throughout your trip, with selected packages including daily breakfast and dinner." },
  { photo: "img-2904", title: "Comfortable Transport", text: "Travel with comfortable vehicles and experienced drivers familiar with the mountain roads and northern routes." },
  { photo: "img-2926", title: "Complete Tour Experience", badge: "All-Inclusive", text: "Explore iconic attractions, scenic valleys, lakes, viewpoints, and hidden gems through thoughtfully planned itineraries." },
  { photo: "img-6732", title: "Family & Couple Friendly", text: "We create a respectful and comfortable travel environment where families, couples, and groups can enjoy their journey with peace of mind." },
  { photo: "img-4385", title: "Dedicated Tour Support", badge: "24/7 Support", text: "Our experienced tour managers and guides stay connected throughout your trip to help keep your journey smooth and hassle-free." },
];

// 90 stars at fixed "random" places
const STARS = Array.from({ length: 90 }, (_, i) => ({
  left: `${(i * 61.8034) % 100}%`,
  top: `${(i * i * 7.31 + i * 13.7) % 78}%`,
  width: 1 + (i % 5) * 0.45,
  opacity: 0.35 + ((i * 7) % 10) / 15,
}));

// Three mountain ranges, from the furthest to the nearest
const MOUNTAINS = {
  far: "M0 400V190L13 175 21 170 36 166 46 154 66 159 76 154 88 146 97 140 108 138 124 131 151 119 167 110 174 108 183 108 200 110 210 110 218 111 229 110 245 116 257 126 277 129 293 134 301 141 312 152 325 165 332 168 342 187 349 198 359 200 364 208 373 208 380 215 387 205 394 195 407 181 416 159 427 151 438 149 444 134 451 125 469 119 483 113 493 99 503 85 522 75 536 68 550 59 560 60 565 67 572 73 582 86 595 95 602 97 611 105 625 119 637 135 644 148 657 155 667 175 674 186 690 200 700 210 713 218 720 235 740 220 754 202 769 195 781 179 792 163 813 155 821 144 834 141 841 127 853 122 864 110 875 89 879 73 885 64 891 54 900 40 909 57 922 74 948 83 962 93 974 110 984 122 993 128 1002 136 1008 143 1017 156 1033 163 1044 161 1050 176 1059 182 1069 180 1080 185 1087 182 1096 176 1102 164 1111 161 1117 150 1125 137 1134 130 1142 123 1161 115 1171 115 1189 107 1210 103 1216 97 1225 102 1237 92 1250 90 1263 101 1281 104 1295 109 1305 109 1316 118 1327 119 1341 135 1348 146 1359 156 1367 164 1380 165 1397 168 1405 177 1414 187 1427 196 1440 200V400Z",
  mid: "M0 400V120L9 115 17 118 22 123 26 126 37 131 43 129 51 126 62 127 76 129 87 137 103 140 117 148 128 154 135 164 149 179 160 190 166 185 176 173 183 165 192 166 206 166 227 171 237 175 246 170 267 167 279 155 292 149 300 141 308 133 314 123 324 108 330 95 341 108 353 119 364 129 378 133 389 145 402 156 411 164 423 172 437 181 445 189 455 195 463 199 474 200 488 208 502 202 520 205 529 212 534 217 548 215 560 220 576 225 587 226 611 236 625 249 647 250 678 254 695 256 712 252 724 247 732 251 749 246 760 250 771 251 786 247 805 243 832 236 841 230 857 226 866 216 879 210 886 198 896 196 913 189 925 176 933 168 941 162 951 152 960 150 968 159 974 170 990 174 999 182 1006 185 1020 191 1025 188 1033 190 1043 197 1058 200 1078 206 1099 204 1110 213 1121 216 1130 214 1140 215 1150 204 1159 188 1167 180 1175 177 1186 180 1195 174 1202 169 1208 165 1229 151 1241 143 1253 132 1269 113 1275 99 1285 93 1296 85 1310 80 1316 86 1321 87 1328 95 1338 106 1348 106 1360 104 1374 110 1382 116 1392 121 1397 122 1404 118 1416 119 1421 123 1427 127 1434 136 1440 150V400Z",
  near: "M0 300V90L6 92 11 97 15 100 18 104 23 111 32 117 39 120 42 124 45 127 47 128 49 128 53 131 57 130 60 133 66 137 70 137 80 137 90 138 99 140 110 145 118 146 123 146 129 146 139 147 144 148 154 147 163 148 170 147 175 146 181 146 185 147 190 150 196 152 202 152 210 154 223 155 234 151 242 150 248 150 256 150 263 156 269 160 273 161 277 165 280 167 284 171 288 173 291 172 297 175 307 176 311 176 316 174 320 173 325 175 331 174 334 174 342 179 355 181 360 183 367 184 373 183 380 182 392 185 400 185 406 185 415 183 422 184 428 185 432 181 436 178 441 178 444 175 456 177 467 180 476 182 489 183 498 185 504 185 512 183 519 182 526 183 531 183 541 183 550 183 558 184 566 189 575 189 589 191 594 196 598 200 605 201 615 203 623 205 630 206 634 210 640 215 652 213 666 212 673 213 681 211 689 208 694 208 703 208 715 212 722 216 728 217 737 218 747 217 753 215 758 214 764 214 769 214 773 214 779 216 782 213 786 213 790 214 793 213 798 210 801 206 812 207 821 206 827 207 836 209 841 209 851 209 856 207 860 205 865 204 870 204 877 198 888 196 898 193 904 192 912 192 918 189 923 185 925 186 929 182 934 179 940 173 945 169 952 165 960 161 967 160 974 160 978 159 982 158 989 158 993 157 998 155 1007 157 1013 156 1023 156 1028 152 1034 149 1042 150 1048 148 1054 150 1060 150 1065 151 1071 152 1075 149 1080 150 1087 146 1092 142 1097 140 1101 139 1107 136 1111 136 1118 138 1126 138 1135 139 1143 139 1147 139 1155 142 1161 148 1165 151 1175 153 1182 157 1188 157 1193 159 1196 163 1201 167 1206 166 1211 168 1215 167 1218 164 1223 167 1229 168 1234 168 1240 170 1243 165 1247 161 1252 153 1256 147 1262 144 1272 141 1279 139 1285 134 1295 133 1303 131 1307 130 1313 129 1327 129 1335 126 1345 121 1355 117 1361 114 1368 108 1372 103 1376 96 1382 93 1389 90 1394 86 1398 86 1405 82 1412 80 1417 76 1420 74 1425 72 1429 71 1435 72 1440 70V300Z",
};

// The sky behind the reasons starts at night and ends at sunrise.
function Features() {
  const root = useRef(null);

  useGSAP(() => {
    gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
      gsap.timeline({
        defaults: { ease: "none", duration: 1 },
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom bottom", scrub: 0.6 },
      })
        .fromTo(".sky-stars", { opacity: 1 }, { opacity: 0, duration: 0.45 }, 0.5)
        .fromTo(".sky-glow", { opacity: 0 }, { opacity: 1, duration: 0.8 }, 0.2)
        .fromTo(".sky-sun", { y: "0svh" }, { y: "-46svh", duration: 0.36 }, 0.64)
        .fromTo(".sky-far", { yPercent: 0 }, { yPercent: 16 }, 0)
        .fromTo(".sky-mid", { yPercent: 14 }, { yPercent: 4 }, 0)
        .fromTo(".sky-near", { yPercent: 28 }, { yPercent: 0 }, 0);
    });
  }, { scope: root });

  return (
    <section className="dawn" id="why-us" aria-labelledby="why-h" ref={root}>
      <Ridge color="var(--green-deep)" top />
      <div className="sky" aria-hidden="true">
        <div className="sky-stars">
          {STARS.map((style, i) => <i key={i} style={style} />)}
        </div>
        <div className="sky-glow" />
        <div className="sky-sun" />
        {Object.entries(MOUNTAINS).map(([name, path]) => (
          <svg key={name} className={`sky-${name}`} viewBox={`0 0 1440 ${name === "near" ? 300 : 400}`} preserveAspectRatio="none"><path d={path} /></svg>
        ))}
      </div>

      <div className="wrap dawn-in">
        <div className="dawn-head">
          <span className="label" data-show>Travel With Confidence</span>
          <h2 id="why-h" data-show>Why Choose Bin{"\u00a0"}Waleed Tours</h2>
          <p data-show>From planning your trip to reaching your destination, we focus on the details that make your journey comfortable, enjoyable, and memorable.</p>
        </div>
        <ul>
          {features.map((f) => (
            <li key={f.title} className="reason">
              <div className="reason-photo" data-show="photo"><Photo name={f.photo} data-drift="" sizes="(max-width: 700px) 90vw, 460px" /></div>
              <div>
                {f.badge && <span className="reason-badge" data-show>{f.badge}</span>}
                <h3 data-show>{f.title}</h3>
                <p data-show>{f.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
      <Ridge color="var(--sand)" />
    </section>
  );
}

export default Features;

/**
 * MLI — portrait plate generator
 * ------------------------------------------------------------------
 * Produces the twelve linocut-style portrait plates used on Sheet 03
 * ("One language, every voice"). Hand-authored vector art, no
 * external assets, no build step required by the site — run this
 * only when the plates need to change:
 *
 *   node website/tools/generate-portraits.mjs
 *
 * Style contract: warm cream paper, black engraving ink, a single
 * laterite-red accent, a small vanilla-gold detail, an arched plate
 * frame, and a landscape glyph that locates the speaker.
 */

import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const OUT = join(dirname(fileURLToPath(import.meta.url)), "..", "img", "portraits");
mkdirSync(OUT, { recursive: true });

const C = {
  paper: "#F5F0E4",
  paper2: "#EDE7D6",
  ink: "#201C15",
  ink2: "#5C564A",
  night: "#10271D",
  laterite: "#B23B16",
  vanilla: "#D9A441",
  leaf: "#4F8A63",
  cream: "#F5F0E4",
  white: "#EDE6D6",
};

const SKIN = {
  deep: "#4A2E1E",
  warm: "#7A4A2B",
  sienna: "#9C6239",
  tan: "#C08A5A",
  light: "#D6A97C",
};

/* ------------------------------------------------------------------ */
/* shared parts                                                        */
/* ------------------------------------------------------------------ */

const arch = "M 46 556 L 46 210 A 194 194 0 0 1 434 210 L 434 556 Z";

function plateFrame() {
  return `
  <path d="${arch}" fill="${C.paper}"/>
  <g clip-path="url(#plateClip)">
    <g opacity="0.05" stroke="${C.ink}" stroke-width="1">
      ${[90, 150, 210, 270, 330, 390, 450, 510].map((y) => `<line x1="0" y1="${y}" x2="480" y2="${y}"/>`).join("\n      ")}
      ${[90, 150, 210, 270, 330, 390].map((x) => `<line x1="${x}" y1="0" x2="${x}" y2="600"/>`).join("\n      ")}
    </g>`;
}

function plateClose() {
  return `
  </g>
  <path d="${arch}" fill="none" stroke="${C.ink}" stroke-width="2.5"/>
  <path d="${arch}" fill="none" stroke="${C.ink}" stroke-width="0.8" transform="translate(240 210) scale(0.972) translate(-240 -210)"/>
  <g stroke="${C.ink}" stroke-width="2">
    <line x1="46" y1="556" x2="434" y2="556"/>
    <line x1="46" y1="566" x2="434" y2="566"/>
  </g>
  <g fill="${C.ink}">
    ${[76, 140, 204, 268, 332, 396].map((x) => `<rect x="${x}" y="571" width="18" height="2.5"/>`).join("\n    ")}
  </g>`;
}

function sun(cx = 356, cy = 168, r = 62) {
  return `
    <circle cx="${cx}" cy="${cy}" r="${r}" fill="${C.vanilla}" opacity="0.5"/>
    <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${C.ink}" stroke-width="1" opacity="0.25"/>`;
}

function ground(y = 452) {
  return `<line x1="30" y1="${y}" x2="450" y2="${y}" stroke="${C.ink}" stroke-width="1.5" opacity="0.35"/>`;
}

function baobabTree(x, y, s, opacity = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})" opacity="${opacity}" fill="none" stroke="${C.ink}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
    <path d="M 0 0 L 0 -80 C 0 -96 10 -104 20 -108 M 0 -60 C -14 -70 -26 -80 -34 -96 M 0 -48 C 14 -60 28 -72 36 -90 M 0 -80 C -6 -96 -8 -108 -6 -120"/>
    <path d="M -34 -96 C -42 -108 -46 -118 -46 -128 M 36 -90 C 44 -102 48 -112 48 -122 M -6 -120 C -8 -132 -6 -142 -2 -150"/>
  </g>`;
}

function glyphs(kind) {
  const s = `fill="none" stroke="${C.ink}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" opacity="0.42"`;
  const g = {
    /* Lake Alaotra: paddies, reeds, low water lines */
    paddies: `
      <g ${s}>
        <path d="M40 486 C110 476 176 492 244 484 C310 476 386 492 442 482"/>
        <path d="M40 510 C116 500 182 516 250 508 C316 500 390 516 442 506"/>
        <path d="M40 534 C118 524 184 540 252 532 C318 524 392 540 442 530"/>
        <path d="M96 486 L90 456 M104 486 L110 452 M92 470 L104 468"/>
        <path d="M372 486 L366 458 M380 486 L386 454 M368 470 L380 468"/>
      </g>`,
    /* Port of Toamasina: gantry cranes, container stacks, water */
    cranes: `
      <g ${s}>
        <path d="M84 452 L84 300 L172 300 M84 316 L150 316 M150 316 L150 340"/>
        <path d="M110 452 L110 330 M126 452 L126 330"/>
        <path d="M96 300 L96 268 M170 300 L170 286"/>
        <path d="M300 452 L300 336 L356 336 M300 350 L344 350"/>
        <path d="M40 470 C110 462 170 478 240 470 C310 462 380 478 442 470"/>
        <path d="M40 494 C110 486 170 502 240 494 C310 486 380 502 442 494"/>
        <rect x="330" y="404" width="46" height="20"/>
        <rect x="330" y="428" width="46" height="20"/>
      </g>`,
    /* Tolagnaro: Anosy mountains and the sea */
    mountains: `
      <g ${s}>
        <path d="M36 452 L92 372 L138 414 L186 344 L240 420 L292 368 L348 436 L398 386 L444 452"/>
        <path d="M36 472 C110 464 176 480 246 472 C312 464 382 480 444 472"/>
        <path d="M36 496 C110 488 176 504 246 496 C312 488 382 504 444 496"/>
      </g>`,
    /* Antananarivo: hillside houses and roofs */
    city: `
      <g ${s}>
        <path d="M40 452 L40 420 L66 420 L66 396 L96 396 L96 424 L124 424 L124 404 L154 404 L154 432 L184 432 L184 400 L214 400 L214 428 L246 428 L246 392 L276 392 L276 424 L308 424 L308 402 L338 402 L338 430 L368 430 L368 408 L398 408 L398 434 L430 434 L430 452 Z"/>
        <path d="M60 420 L84 406 L108 420 M138 404 L164 390 L190 404 M240 392 L266 376 L292 392 M318 402 L344 388 L370 402"/>
        <path d="M36 472 C110 464 176 480 246 472 C312 464 382 480 444 472"/>
      </g>`,
    /* Fianarantsoa: sculpted rice terraces */
    terraces: `
      <g ${s}>
        <path d="M36 452 L36 430 C96 424 150 436 210 430 C276 424 340 438 444 428"/>
        <path d="M36 474 L36 456 C102 450 158 462 218 456 C284 450 346 464 444 454"/>
        <path d="M36 496 L36 480 C108 474 164 486 224 480 C290 474 352 488 444 478"/>
        <path d="M36 518 L36 502 C114 496 170 508 230 502 C296 496 358 510 444 500"/>
        <path d="M92 430 L92 518 M186 430 L186 518 M286 432 L286 518 M380 430 L380 518"/>
      </g>`,
    /* Antsirabe: workshop doorway, tools, pousse-pousse wheel */
    workshop: `
      <g ${s}>
        <path d="M52 452 L52 344 L148 344 L148 452"/>
        <path d="M60 360 L60 444 L140 444 L140 360"/>
        <path d="M52 344 L100 316 L148 344"/>
        <path d="M330 452 L330 400 L396 400 L396 452"/>
        <circle cx="392" cy="486" r="26"/>
        <path d="M392 460 L392 512 M366 486 L418 486 M374 468 L410 504 M410 468 L374 504"/>
        <path d="M300 452 L300 424 M286 424 L314 424"/>
      </g>`,
    /* Highlands: hills, standing stone, highland path */
    hills: `
      <g ${s}>
        <path d="M36 452 C92 396 132 388 176 430 C204 404 236 396 268 424 C306 380 352 386 444 440"/>
        <path d="M36 472 C110 464 176 480 246 472 C312 464 382 480 444 472"/>
        <path d="M340 452 L348 356 L372 356 L380 452 Z"/>
        <path d="M348 392 L372 392 M348 420 L372 420"/>
      </g>`,
    /* North: baobab and open sky */
    baobab: `
      <g ${s}>
        <path d="M40 452 C110 444 176 460 246 452 C312 444 382 460 444 452"/>
        <path d="M382 452 L382 372 C382 356 392 348 402 344 M382 392 C368 382 356 372 348 356 M382 404 C396 392 410 380 418 362 M382 372 C376 356 374 344 376 332"/>
        <path d="M348 356 C340 344 336 334 336 324 M418 362 C426 350 430 340 430 330 M376 332 C374 320 376 310 380 302"/>
      </g>`,
    /* South-west lagoon: pirogue, lateen sail, reef water */
    lagoon: `
      <g ${s}>
        <path d="M 40 470 C 110 462 170 478 240 470 C 310 462 380 478 442 470"/>
        <path d="M 40 494 C 110 486 170 502 240 494 C 310 486 380 502 442 494"/>
        <path d="M 40 518 C 110 510 170 526 240 518 C 310 510 380 526 442 518"/>
        <path d="M 326 442 C 348 456 400 456 432 436 L 420 428 C 392 440 350 440 334 430 Z"/>
        <path d="M 370 306 L 370 432 M 370 318 L 426 428 L 370 428"/>
        <path d="M 336 450 L 330 466 M 424 444 L 432 458"/>
        <path d="M 54 486 C 64 478 78 478 88 486 C 78 494 64 494 54 486 Z"/>
        <path d="M 88 486 L 98 480 L 98 492 Z"/>
      </g>`,
    /* Androy: spiny Didierea, sisal rosette, thorn scrub */
    thicket: `
      <g ${s}>
        <path d="M 40 452 C 110 444 176 460 246 452 C 312 444 382 460 442 452"/>
        <path d="M 84 452 L 84 356 M 84 386 L 66 370 M 84 408 L 102 392 M 84 430 L 68 416"/>
        <path d="M 92 452 L 92 392 M 92 414 L 106 404"/>
        <path d="M 386 452 L 386 344 M 386 376 L 368 358 M 386 400 L 404 382 M 386 424 L 370 410"/>
        <path d="M 396 452 L 396 384 M 396 406 L 412 392"/>
        <path d="M 120 452 C 128 424 146 414 164 420 C 158 438 144 450 120 452 Z"/>
        <path d="M 128 444 L 146 428 M 138 448 L 154 434"/>
        <g stroke-width="1.6">
          <path d="M 70 386 L 76 380 M 96 398 L 102 392 M 374 372 L 380 366 M 406 396 L 412 390"/>
        </g>
      </g>`,
    /* West coast: the baobab avenue, road, and afternoon light */
    baobabAvenue: `
      <g ${s}>
        <path d="M 40 536 L 220 452 M 440 536 L 260 452"/>
        <path d="M 160 504 L 190 484 M 240 504 L 270 484"/>
        ${baobabTree(96, 470, 0.92, 0.9)}
        ${baobabTree(306, 466, 0.62, 0.8)}
        ${baobabTree(402, 462, 0.42, 0.7)}
        <path d="M 40 470 C 110 462 176 478 246 470 C 312 462 382 478 442 470"/>
      </g>`,
    /* Nosy Be: shophouse, awning, crates, hanging scale */
    shopfront: `
      <g ${s}>
        <path d="M 44 452 L 44 338 L 170 338 L 170 452"/>
        <path d="M 36 338 L 178 338 L 164 318 L 50 318 Z"/>
        <path d="M 56 338 L 56 452 M 74 338 L 74 452 M 92 338 L 92 452 M 110 338 L 110 452 M 128 338 L 128 452 M 146 338 L 146 452 M 164 338 L 164 452" stroke-width="1.2"/>
        <path d="M 82 452 L 82 396 L 132 396 L 132 452"/>
        <path d="M 56 360 L 70 360 L 70 382 L 56 382 Z"/>
        <path d="M 330 452 L 330 410 L 410 410 L 410 452 Z M 330 428 L 410 428 M 370 410 L 370 452"/>
        <path d="M 352 330 L 352 382 M 330 382 L 418 382 M 336 382 L 330 402 L 348 402 Z M 412 382 L 406 402 L 424 402 Z"/>
        <path d="M 40 472 C 110 464 176 480 246 472 C 312 464 382 480 442 472"/>
      </g>`,
  };
  return g[kind] || "";
}

/* head + neck + torso ------------------------------------------------- */

const HEAD = `M 245 118
  C 210 118 184 145 180 182
  C 176 216 186 250 194 274
  C 198 286 202 296 206 306
  C 230 318 262 322 292 316
  C 306 312 314 308 316 302
  C 322 300 328 296 330 291
  C 326 287 323 285 325 282
  C 330 280 333 277 330 274
  C 326 272 324 269 327 267
  C 333 264 335 259 337 255
  C 339 251 343 248 344 244
  C 345 240 341 236 335 234
  C 329 232 327 225 329 219
  C 331 213 327 205 322 200
  C 317 194 315 181 309 169
  C 298 144 272 120 245 118 Z`;

const NECK = `M 216 292 L 216 356
  C 238 366 268 366 288 356
  L 288 292 Z`;

const TORSO = `M 216 344
  C 160 360 104 396 84 444
  C 70 480 62 528 60 600
  L 420 600
  C 418 528 412 476 396 440
  C 370 396 330 366 288 344 Z`;

const LIGHT_SKINS = new Set([SKIN.tan, SKIN.light]);

function figure({ skin, hair, cloth, earring = false }) {
  const feat = LIGHT_SKINS.has(skin) ? C.ink : C.cream;
  return `
  <path d="${TORSO}" fill="${cloth}" stroke="${C.ink}" stroke-width="2.5"/>
  <path d="${NECK}" fill="${skin}" stroke="${C.ink}" stroke-width="2.5"/>
  <path d="${HEAD}" fill="${skin}" stroke="${C.ink}" stroke-width="2.5"/>
  <g fill="none" stroke="${feat}" stroke-linecap="round">
    <path d="M 286 196 C 293 191 304 192 311 198" stroke-width="2.6"/>
    <path d="M 289 209 C 294 204 303 204 309 208 C 304 214 295 215 289 210 Z" fill="${C.paper}" stroke-width="1.8"/>
    <circle cx="303" cy="209" r="2.8" fill="${C.ink}" stroke="none"/>
    <path d="M 289 210 C 295 213 303 213 309 209" stroke-width="1.3" opacity="0.75"/>
    <path d="M 328 249 C 332 248 335 250 334 253" stroke-width="2.2"/>
    <path d="M 333 236 C 337 240 338 245 336 247" stroke-width="1.8" opacity="0.5"/>
    <path d="M 233 213 C 229 219 229 228 233 233" stroke-width="2" opacity="0.85"/>
    <path d="M 316 279 C 321 277 326 278 329 281" stroke-width="2.2"/>
    <path d="M 315 284 C 320 283 324 284 327 286" stroke-width="1.8" opacity="0.55"/>
  </g>
  ${earring ? `<circle cx="233" cy="237" r="5" fill="${C.vanilla}" stroke="${C.ink}" stroke-width="1.6"/>` : ""}`;
}

function hairCrop(color) {
  const texture = color === C.white
    ? `<g fill="none" stroke="#A9A293" stroke-width="1.6" opacity="0.8">
        <path d="M 196 196 C 202 176 216 160 236 152"/>
        <path d="M 190 216 C 196 200 206 186 220 176"/>
        <path d="M 286 160 C 292 172 296 184 298 198"/>
      </g>`
    : "";
  return `<path d="M 309 172
    C 299 145 273 119 245 118
    C 210 118 184 145 180 182
    C 176 210 182 236 188 256
    C 200 254 208 250 212 244
    C 208 224 208 202 213 184
    C 220 157 240 147 259 149
    C 283 151 298 165 302 186 Z"
    fill="${color}" stroke="${C.ink}" stroke-width="2.4" stroke-linejoin="round"/>
    ${texture}`;
}

/* hair & headwear ----------------------------------------------------- */

function hairShort(color, white = false) {
  return `<path d="M 309 172
    C 299 145 273 119 245 118
    C 210 118 184 145 180 182
    C 176 216 186 250 194 274
    C 198 286 202 296 206 306
    C 209 292 211 276 209 258
    C 206 232 205 204 211 184
    C 219 157 239 147 259 149
    C 283 151 298 165 302 186 Z"
    fill="${color}" stroke="${C.ink}" stroke-width="2.4" stroke-linejoin="round"/>`;
}

function hairCoils(color) {
  const dots = [
    [186, 172], [180, 198], [182, 226], [188, 252], [197, 276],
    [207, 140], [226, 126], [250, 120], [274, 126], [293, 142],
    [302, 162],
  ];
  return `
    <path d="M 309 172
      C 299 145 273 119 245 118
      C 210 118 184 145 180 182
      C 176 216 186 250 194 274
      C 198 286 202 296 206 306
      C 209 292 211 276 209 258
      C 206 232 205 204 211 184
      C 219 157 239 147 259 149
      C 283 151 298 165 302 186 Z"
      fill="${color}" stroke="${C.ink}" stroke-width="2.4" stroke-linejoin="round"/>
    ${dots.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="12" fill="${color}" stroke="${C.ink}" stroke-width="2"/>`).join("\n    ")}
    ${[[206, 170], [214, 200], [222, 232], [236, 158], [252, 140], [272, 148]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4" fill="none" stroke="${C.paper}" stroke-width="1.2" opacity="0.3"/>`).join("\n    ")}`;
}

function hairPuffs(color) {
  return `
    ${hairShort(color)}
    <circle cx="214" cy="132" r="30" fill="${color}" stroke="${C.ink}" stroke-width="2.4"/>
    <circle cx="262" cy="112" r="26" fill="${color}" stroke="${C.ink}" stroke-width="2.4"/>
    <circle cx="214" cy="132" r="14" fill="none" stroke="${C.ink}" stroke-width="1.2" opacity="0.45"/>
    <circle cx="262" cy="112" r="12" fill="none" stroke="${C.ink}" stroke-width="1.2" opacity="0.45"/>`;
}

function hairBraids(color) {
  return `
    ${hairShort(color)}
    <g fill="none" stroke="${C.paper}" stroke-width="1.6" opacity="0.28">
      <path d="M 200 150 C 186 186 186 232 198 276"/>
      <path d="M 214 140 C 198 182 198 234 210 282"/>
      <path d="M 232 132 C 216 178 216 236 226 290"/>
    </g>
    <g fill="${color}" stroke="${C.ink}" stroke-width="1.8">
      <circle cx="200" cy="292" r="6"/><circle cx="212" cy="298" r="6"/><circle cx="228" cy="302" r="6"/>
    </g>`;
}

function hairBun(color) {
  return `
    ${hairShort(color)}
    <circle cx="190" cy="146" r="27" fill="${color}" stroke="${C.ink}" stroke-width="2.4"/>
    <path d="M 176 146 C 182 135 199 133 205 144 C 209 153 199 161 189 158" fill="none" stroke="${C.paper}" stroke-width="1.7" opacity="0.3"/>
    <path d="M 205 160 C 214 170 218 182 218 194" fill="none" stroke="${C.paper}" stroke-width="1.6" opacity="0.24"/>`;
}

function headwrap(color) {
  return `
    <path d="M 309 176
      C 300 147 273 120 245 118
      C 209 116 183 145 180 183
      C 177 214 186 246 194 272
      C 198 285 202 296 206 306
      C 209 292 211 276 209 258
      C 206 232 205 204 211 184
      C 219 157 239 147 259 149
      C 283 151 298 165 302 188 Z"
      fill="${color}" stroke="${C.ink}" stroke-width="2.4"/>
    <g fill="none" stroke="${C.cream}" stroke-width="2" opacity="0.85">
      <path d="M 198 156 C 210 168 219 184 224 200"/>
      <path d="M 218 136 C 229 150 238 166 244 184"/>
    </g>
    <circle cx="190" cy="248" r="15" fill="${color}" stroke="${C.ink}" stroke-width="2.4"/>
    <path d="M 182 258 C 172 278 168 300 172 320 C 184 310 192 292 194 272 Z" fill="${color}" stroke="${C.ink}" stroke-width="2.2"/>
    <path d="M 194 260 C 196 284 206 304 220 316 C 224 300 218 280 208 264 Z" fill="${color}" stroke="${C.ink}" stroke-width="2.2"/>`;
}

function strawHat() {
  return `
    <ellipse cx="248" cy="152" rx="120" ry="24" fill="${C.vanilla}" stroke="${C.ink}" stroke-width="2.5"/>
    <path d="M 196 150 C 198 112 218 92 248 92 C 278 92 298 112 300 150 Z" fill="${C.vanilla}" stroke="${C.ink}" stroke-width="2.5"/>
    <path d="M 198 138 C 220 130 276 130 298 138" fill="none" stroke="${C.laterite}" stroke-width="7"/>
    <g stroke="${C.ink}" stroke-width="1" opacity="0.4">
      <path d="M 210 146 L 206 158 M 232 144 L 230 158 M 254 144 L 254 158 M 276 144 L 278 158"/>
    </g>`;
}

function beard() {
  return `
    <path d="M 300 300 C 310 306 314 320 309 332 C 302 342 289 345 281 339 C 287 328 289 313 291 302 Z"
      fill="${C.white}" stroke="${C.ink}" stroke-width="2.2"/>
    <path d="M 312 268 C 318 263 327 265 332 271 C 326 269 320 271 315 275 Z"
      fill="${C.white}" stroke="${C.ink}" stroke-width="1.8"/>
    <path d="M 270 250 C 276 252 280 256 281 261" fill="none" stroke="${C.ink}" stroke-width="1.4" opacity="0.35"/>`;
}

function moustache() {
  return `<path d="M 310 264 C 316 259 325 260 330 266 C 324 265 318 267 314 271 Z" fill="${C.ink}"/>`;
}

function glasses() {
  return `
    <g fill="none" stroke="${C.cream}" stroke-width="2.4" stroke-linecap="round">
      <circle cx="298" cy="204" r="13"/>
      <path d="M 311 203 L 318 200"/>
      <path d="M 285 202 L 259 198"/>
      <path d="M 289 215 L 308 213" stroke-width="1.4" opacity="0.7"/>
    </g>`;
}

/* clothing accents ---------------------------------------------------- */

function lamba() {
  return `
    <g clip-path="url(#torsoClip)">
      <path d="M 216 344 C 250 366 282 396 300 430 L 360 600 L 200 600 L 150 420 Z" fill="${C.laterite}"/>
      <g stroke="${C.cream}" stroke-width="3" opacity="0.9">
        <path d="M 210 380 L 268 600"/>
        <path d="M 240 372 L 300 600"/>
        <path d="M 270 380 L 330 600"/>
      </g>
      <g stroke="${C.ink}" stroke-width="1.2" opacity="0.35">
        <path d="M 180 420 L 240 600"/>
        <path d="M 320 470 L 360 600"/>
      </g>
    </g>`;
}

function collar(shirt) {
  return `
    <path d="M 216 344 C 232 372 268 386 288 344 L 288 356 C 268 400 232 396 216 356 Z" fill="${shirt}" stroke="${C.ink}" stroke-width="2"/>
    <path d="M 216 352 L 252 420 L 236 428 L 206 362 Z" fill="${C.cream}" stroke="${C.ink}" stroke-width="1.8"/>
    <path d="M 288 352 L 254 420 L 268 428 L 298 362 Z" fill="${C.cream}" stroke="${C.ink}" stroke-width="1.8"/>`;
}

function vest() {
  return `
    <g clip-path="url(#torsoClip)">
      <path d="M 84 444 C 110 400 160 368 216 352 L 246 600 L 60 600 Z" fill="${C.vanilla}"/>
      <path d="M 396 440 C 368 398 330 368 288 352 L 258 600 L 420 600 Z" fill="${C.vanilla}"/>
      <g stroke="${C.cream}" stroke-width="10">
        <path d="M 150 380 L 190 600"/>
        <path d="M 350 380 L 320 600"/>
      </g>
      <g stroke="${C.ink}" stroke-width="2" stroke-dasharray="10 10" opacity="0.65">
        <path d="M 150 380 L 190 600"/>
        <path d="M 350 380 L 320 600"/>
      </g>
    </g>`;
}

function apron() {
  return `
    <g clip-path="url(#torsoClip)">
      <path d="M 196 372 L 310 372 L 330 600 L 176 600 Z" fill="${C.laterite}"/>
      <g stroke="${C.cream}" stroke-width="2" opacity="0.7">
        <path d="M 196 400 L 322 400"/>
        <path d="M 220 372 L 206 372"/>
      </g>
      <rect x="240" y="440" width="46" height="36" fill="${C.cream}" stroke="${C.ink}" stroke-width="1.6"/>
      <path d="M 248 458 L 278 458" stroke="${C.ink}" stroke-width="2"/>
    </g>`;
}

function shawl(fill, border) {
  return `
    <g clip-path="url(#torsoClip)">
      <path d="M 216 344 C 250 368 282 404 296 448 L 334 600 L 206 600 L 168 448 Z" fill="${fill}" stroke="${C.ink}" stroke-width="2"/>
      <g stroke="${border}" stroke-width="3" opacity="0.9">
        <path d="M 210 380 L 250 600"/>
        <path d="M 240 372 L 286 600"/>
      </g>
      <path d="M 296 448 L 334 600" stroke="${border}" stroke-width="6"/>
      <path d="M 174 460 L 206 600" stroke="${border}" stroke-width="2" opacity="0.7"/>
    </g>`;
}

function schoolUniform() {
  return `
    <g clip-path="url(#torsoClip)">
      <path d="M 216 344 C 232 372 268 386 288 344 L 288 356 C 268 400 232 396 216 356 Z" fill="${C.cream}" stroke="${C.ink}" stroke-width="2"/>
      <path d="M 238 386 L 252 414 L 266 386 L 258 380 L 246 380 Z" fill="${C.laterite}" stroke="${C.ink}" stroke-width="1.8"/>
      <g stroke="${C.ink}" stroke-width="1" opacity="0.25">
        <path d="M 210 440 L 300 440 M 206 470 L 306 470 M 202 500 L 312 500 M 198 530 L 318 530"/>
      </g>
    </g>`;
}

/* props --------------------------------------------------------------- */

const PROPS = {
  seedlings: `
    <g fill="none" stroke="${C.ink}" stroke-width="2.4" stroke-linecap="round">
      <path d="M 356 600 L 348 500"/>
      <path d="M 350 520 C 336 508 328 494 326 480"/>
      <path d="M 350 540 C 366 528 374 512 376 498"/>
      <path d="M 348 500 C 342 486 342 472 346 460"/>
    </g>
    <g fill="${C.leaf}">
      <path d="M 326 480 C 336 486 346 496 350 508 C 338 504 328 494 326 480 Z"/>
      <path d="M 376 498 C 366 504 356 512 350 522 C 362 520 372 510 376 498 Z"/>
    </g>`,
  radio: `
    <g>
      <rect x="322" y="470" width="58" height="86" rx="8" fill="${C.night}" stroke="${C.ink}" stroke-width="2.5"/>
      <rect x="332" y="482" width="38" height="26" fill="${C.cream}" stroke="${C.ink}" stroke-width="1.5"/>
      <path d="M 340 528 L 354 528 M 340 538 L 362 538" stroke="${C.vanilla}" stroke-width="3"/>
      <path d="M 340 470 L 330 436" stroke="${C.ink}" stroke-width="3"/>
      <circle cx="330" cy="434" r="4" fill="${C.ink}"/>
    </g>`,
  tablet: `
    <g>
      <rect x="308" y="466" width="104" height="76" rx="6" fill="${C.night}" stroke="${C.ink}" stroke-width="2.5" transform="rotate(-6 360 504)"/>
      <g transform="rotate(-6 360 504)" stroke="${C.paper}" stroke-width="2" opacity="0.7">
        <path d="M 320 486 L 396 486 M 320 500 L 380 500 M 320 514 L 390 514 M 320 528 L 366 528"/>
      </g>
      <rect x="348" y="548" width="28" height="4" fill="${C.laterite}" transform="rotate(-6 362 550)"/>
    </g>`,
  phone: `
    <g>
      <rect x="344" y="462" width="46" height="82" rx="7" fill="${C.ink}" stroke="${C.ink}" stroke-width="2"/>
      <rect x="350" y="472" width="34" height="62" fill="${C.cream}"/>
      <circle cx="367" cy="514" r="12" fill="none" stroke="${C.laterite}" stroke-width="3"/>
      <path d="M 361 514 L 365 519 L 374 508" fill="none" stroke="${C.laterite}" stroke-width="2.4"/>
    </g>`,
  notebook: `
    <g>
      <rect x="322" y="470" width="86" height="104" rx="4" fill="${C.cream}" stroke="${C.ink}" stroke-width="2.5" transform="rotate(5 365 522)"/>
      <g transform="rotate(5 365 522)" stroke="${C.ink}" stroke-width="1.6" opacity="0.55">
        <path d="M 336 492 L 394 492 M 336 506 L 384 506 M 336 520 L 392 520 M 336 534 L 374 534"/>
      </g>
      <path d="M 336 480 L 388 476" stroke="${C.laterite}" stroke-width="6" transform="rotate(5 362 478)"/>
    </g>`,
  bowl: `
    <g>
      <path d="M 320 520 C 320 552 338 570 366 570 C 394 570 412 552 412 520 Z" fill="${C.vanilla}" stroke="${C.ink}" stroke-width="2.5"/>
      <ellipse cx="366" cy="520" rx="46" ry="12" fill="${C.cream}" stroke="${C.ink}" stroke-width="2.5"/>
      <path d="M 332 534 C 346 544 386 544 400 534" fill="none" stroke="${C.laterite}" stroke-width="3"/>
    </g>`,
  cane: `
    <g fill="none" stroke="${C.ink}" stroke-width="6" stroke-linecap="round">
      <path d="M 128 600 L 136 452 C 136 428 152 416 172 420"/>
    </g>
    <path d="M 128 600 L 136 452 C 136 428 152 416 172 420" fill="none" stroke="${C.vanilla}" stroke-width="2"/>`,
  laptop: `
    <g>
      <path d="M 246 600 L 258 518 L 362 518 L 376 600 Z" fill="${C.ink}" stroke="${C.ink}" stroke-width="2"/>
      <path d="M 262 528 L 272 592 L 354 592 L 364 528 Z" fill="${C.night}"/>
      <g stroke="${C.vanilla}" stroke-width="2.2" opacity="0.9">
        <path d="M 278 542 L 292 554 L 278 566"/>
        <path d="M 300 542 L 314 554 L 300 566"/>
      </g>
    </g>`,
  net: `
    <g transform="translate(0 -18)" fill="none" stroke="${C.vanilla}" stroke-width="2.6" stroke-linecap="round">
      <path d="M 334 470 C 330 520 350 560 380 574 C 410 560 430 520 426 470"/>
      <path d="M 334 470 L 426 470"/>
      <path d="M 346 486 L 414 486 M 352 504 L 408 504 M 358 522 L 402 522 M 364 540 L 396 540"/>
      <path d="M 346 486 L 358 540 M 366 486 L 370 540 M 386 486 L 382 540 M 406 486 L 394 540" stroke-width="1.2"/>
      <path d="M 362 516 C 372 506 390 506 398 516 C 390 526 372 526 362 516 Z" fill="${C.paper2}" stroke-width="1.8"/>
      <circle cx="342" cy="470" r="5" fill="${C.cream}" stroke-width="1.6"/>
      <circle cx="418" cy="470" r="5" fill="${C.cream}" stroke-width="1.6"/>
      <circle cx="380" cy="574" r="5" fill="${C.laterite}" stroke-width="1.6"/>
    </g>`,
  sisal: `
    <g transform="translate(0 -14)">
      <g fill="${C.leaf}" stroke="${C.ink}" stroke-width="2">
        <path d="M 368 566 C 348 520 340 474 348 440 C 356 470 362 512 372 548 Z"/>
        <path d="M 372 566 C 366 510 370 466 386 432 C 388 472 382 518 378 552 Z"/>
        <path d="M 376 566 C 386 520 402 484 424 462 C 418 500 402 534 384 558 Z"/>
        <path d="M 364 566 C 346 536 330 512 314 500 C 330 520 344 544 356 566 Z"/>
      </g>
      <g fill="none" stroke="${C.cream}" stroke-width="1.3" opacity="0.6">
        <path d="M 356 552 C 357 512 362 482 369 456"/>
        <path d="M 378 552 C 379 512 383 482 392 456"/>
      </g>
      <path d="M 344 556 L 394 556" stroke="${C.laterite}" stroke-width="7"/>
    </g>`,
  fish: `
    <g>
      <path d="M 352 500 C 372 476 408 476 428 500 C 408 524 372 524 352 500 Z" fill="${C.paper2}" stroke="${C.ink}" stroke-width="2.4"/>
      <path d="M 352 500 L 334 486 L 338 500 L 334 514 Z" fill="${C.paper2}" stroke="${C.ink}" stroke-width="2.4"/>
      <circle cx="412" cy="496" r="2.6" fill="${C.ink}"/>
      <path d="M 376 492 C 388 488 400 490 408 496" fill="none" stroke="${C.laterite}" stroke-width="2"/>
    </g>`,
  ledger: `
    <g>
      <rect x="318" y="474" width="92" height="104" rx="4" fill="${C.cream}" stroke="${C.ink}" stroke-width="2.5" transform="rotate(-4 364 526)"/>
      <rect x="318" y="474" width="14" height="104" fill="${C.laterite}" stroke="${C.ink}" stroke-width="2" transform="rotate(-4 364 526)"/>
      <g transform="rotate(-4 364 526)" stroke="${C.ink}" stroke-width="1.4" opacity="0.5">
        <path d="M 344 492 L 398 492 M 344 506 L 386 506 M 344 520 L 396 520 M 344 534 L 374 534"/>
        <path d="M 380 492 L 380 546 M 344 546 L 404 546"/>
      </g>
      <path d="M 344 562 L 400 558" stroke="${C.ink}" stroke-width="3"/>
    </g>`,
};

function wheelchair() {
  return `
    <g fill="none" stroke="${C.ink}" stroke-linecap="round">
      <circle cx="404" cy="548" r="48" stroke-width="6"/>
      <circle cx="404" cy="548" r="38" stroke-width="1.8"/>
      <path d="M 404 500 L 404 596 M 356 548 L 452 548 M 370 514 L 438 582 M 438 514 L 370 582" stroke-width="1.8"/>
    </g>`;
}

const FIGURES = [
  {
    file: "01-farmer-aloatra",
    label: "A farmer · Lake Alaotra",
    skin: SKIN.warm,
    hair: C.ink,
    cloth: C.night,
    hairStyle: "wrap",
    glyph: "paddies",
    props: ["seedlings"],
    extras: "baby",
  },
  {
    file: "02-operator-toamasina",
    label: "A port operator · Toamasina",
    skin: SKIN.sienna,
    hair: C.ink,
    cloth: C.night,
    hairStyle: "coils",
    glyph: "cranes",
    props: ["radio"],
    extras: "hardhat",
  },
  {
    file: "03-engineer-tolagnaro",
    label: "An engineer · Tolagnaro",
    skin: SKIN.tan,
    hair: C.ink,
    cloth: C.paper2,
    hairStyle: "short",
    glyph: "mountains",
    props: ["tablet"],
    extras: "hardhat",
  },
  {
    file: "04-customer-antananarivo",
    label: "A customer · Antananarivo",
    skin: SKIN.light,
    hair: C.ink,
    cloth: C.night,
    hairStyle: "braids",
    glyph: "city",
    props: ["phone"],
    extras: "lamba",
    earring: true,
  },
  {
    file: "05-student-fianarantsoa",
    label: "A student · Fianarantsoa",
    skin: SKIN.deep,
    hair: C.ink,
    cloth: C.night,
    hairStyle: "puffs",
    glyph: "terraces",
    props: ["notebook"],
    extras: "uniform",
  },
  {
    file: "06-maker-antsirabe",
    label: "A maker · Antsirabe",
    skin: SKIN.sienna,
    hair: C.ink,
    cloth: C.paper2,
    hairStyle: "short",
    glyph: "workshop",
    props: ["bowl"],
    extras: "apron",
  },
  {
    file: "07-elder-highlands",
    label: "An elder · the Highlands",
    skin: SKIN.deep,
    hair: C.white,
    cloth: C.night,
    hairStyle: "crop",
    glyph: "hills",
    props: ["cane"],
    extras: "lamba",
  },
  {
    file: "08-developer-north",
    label: "A developer · the North",
    skin: SKIN.warm,
    hair: C.ink,
    cloth: C.laterite,
    hairStyle: "coils",
    glyph: "baobab",
    props: ["laptop"],
    glasses: true,
    earring: true,
  },
  {
    file: "09-fisher-vezo",
    label: "A fisher · the Vezo coast",
    skin: SKIN.deep,
    hair: C.ink,
    cloth: C.night,
    hairStyle: "braids",
    glyph: "lagoon",
    props: ["net"],
    extras: "lamba",
    earring: true,
  },
  {
    file: "10-sisal-androy",
    label: "A sisal worker · the Androy",
    skin: SKIN.sienna,
    hair: C.ink,
    cloth: C.paper2,
    hairStyle: "short",
    glyph: "thicket",
    props: ["sisal"],
    extras: "hat",
  },
  {
    file: "11-trader-mahajanga",
    label: "A fish trader · Mahajanga",
    skin: SKIN.warm,
    hair: C.ink,
    cloth: C.night,
    hairStyle: "bun",
    glyph: "baobabAvenue",
    props: ["fish"],
    extras: "shawl",
    shawlFill: C.vanilla,
    shawlBorder: C.laterite,
    earring: true,
    flip: true,
  },
  {
    file: "12-shopkeeper-nosybe",
    label: "A shopkeeper · Nosy Be",
    skin: SKIN.light,
    hair: C.ink,
    cloth: C.night,
    hairStyle: "bun",
    glyph: "shopfront",
    props: ["ledger"],
    extras: "shawl",
    shawlFill: C.laterite,
    shawlBorder: C.cream,
    glasses: true,
    earring: true,
    flip: true,
  },
];

function hardhat() {
  return `
    <path d="M 176 168 C 178 124 204 96 244 96 C 284 96 310 124 312 168 Z" fill="${C.vanilla}" stroke="${C.ink}" stroke-width="2.5"/>
    <path d="M 168 168 C 168 158 184 152 202 152 L 300 152 C 318 152 332 158 332 168 C 332 178 316 184 300 184 L 202 184 C 184 184 168 178 168 168 Z" fill="${C.vanilla}" stroke="${C.ink}" stroke-width="2.5"/>
    <path d="M 244 96 L 244 152" stroke="${C.ink}" stroke-width="2" opacity="0.5"/>
    <path d="M 196 164 L 304 164" stroke="${C.laterite}" stroke-width="6"/>`;
}

function baby() {
  return `
    <g>
      <path d="M 96 442 C 82 480 92 522 120 544 C 150 540 168 512 168 480 C 168 448 148 422 122 414 Z" fill="${C.laterite}" stroke="${C.ink}" stroke-width="2.5"/>
      <circle cx="136" cy="402" r="27" fill="${SKIN.deep}" stroke="${C.ink}" stroke-width="2.2"/>
      <path d="M 114 392 C 116 372 132 363 146 368 C 160 373 165 387 162 398 C 154 386 138 383 128 390 Z" fill="${C.ink}"/>
      <path d="M 124 404 C 128 401 133 402 135 405" fill="none" stroke="${C.cream}" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M 148 404 C 152 402 156 403 158 406" fill="none" stroke="${C.cream}" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M 130 417 C 138 422 148 421 154 416" fill="none" stroke="${C.cream}" stroke-width="2.4" stroke-linecap="round"/>
      <g stroke="${C.cream}" stroke-width="3" opacity="0.85">
        <path d="M 92 500 L 160 478"/>
        <path d="M 96 518 L 164 496"/>
      </g>
    </g>`;
}

function build(fig) {
  const parts = [];
  parts.push(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 600" width="480" height="600" role="img" aria-label="${fig.label}">
  <defs>
    <clipPath id="plateClip"><path d="${arch}"/></clipPath>
    <clipPath id="headClip"><path d="${HEAD}"/></clipPath>
    <clipPath id="torsoClip"><path d="${TORSO}"/></clipPath>
  </defs>`);

  if (fig.flip) parts.push(`<g transform="translate(480 0) scale(-1 1)">`);

  parts.push(plateFrame());
  parts.push(sun());
  parts.push(ground());
  parts.push(glyphs(fig.glyph));

  parts.push(figure({ skin: fig.skin, hair: fig.hair, cloth: fig.cloth, earring: fig.earring }));

  if (fig.hairStyle === "short") parts.push(hairShort(fig.hair, fig.hair === C.white));
  if (fig.hairStyle === "crop") parts.push(hairCrop(fig.hair));
  if (fig.hairStyle === "coils") parts.push(hairCoils(fig.hair));
  if (fig.hairStyle === "puffs") parts.push(hairPuffs(fig.hair));
  if (fig.hairStyle === "braids") parts.push(hairBraids(fig.hair));
  if (fig.hairStyle === "bun") parts.push(hairBun(fig.hair));
  if (fig.hairStyle === "wrap") parts.push(headwrap(C.laterite));
  if (fig.extras === "hardhat") parts.push(hardhat());
  if (fig.extras === "hat") parts.push(strawHat());

  if (fig.extras === "lamba") parts.push(lamba());
  if (fig.extras === "apron") parts.push(apron());
  if (fig.extras === "uniform") parts.push(schoolUniform());
  if (fig.extras === "shawl") parts.push(shawl(fig.shawlFill || C.vanilla, fig.shawlBorder || C.laterite));
  if (fig.extras === "hardhat" || fig.file.startsWith("02")) parts.push(vest());
  if (fig.extras !== "lamba" && fig.extras !== "apron" && fig.extras !== "uniform" && !fig.file.startsWith("02")) {
    parts.push(collar(fig.cloth));
  }

  if (fig.extras === "baby") parts.push(baby());
  if (fig.hair === C.white) parts.push(beard());
  if (fig.file.startsWith("06")) parts.push(moustache());
  if (fig.glasses) parts.push(glasses());

  for (const p of fig.props) parts.push(PROPS[p]);
  if (fig.file.startsWith("08")) parts.push(wheelchair());

  parts.push(plateClose());
  if (fig.flip) parts.push(`</g>`);
  parts.push(`</svg>`);
  return parts.join("\n");
}

for (const fig of FIGURES) {
  const svg = build(fig);
  writeFileSync(join(OUT, `${fig.file}.svg`), svg, "utf8");
  console.log(`wrote ${fig.file}.svg (${(svg.length / 1024).toFixed(1)} kB)`);
}

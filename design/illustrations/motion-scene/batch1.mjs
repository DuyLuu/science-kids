// SK-195 đợt 1: 6 cảnh Discoverer (nháp AI, chờ Duy duyệt). Mỗi cảnh trả về lớp hình SVG và block theo hợp đồng motion_scene v1 (SK-188).
// Dựng HTML duyệt: node tools/content-cli/scripts/scene-review/draft.mjs   (đọc file này, không cần gói nội dung)
import { W, H, T, C, mix, blob, poly, at, r2, g, P, Ci, R, move, star4, stars, clipTo, sun, sunArc, earthTop, nightHalf, moonTop, moonFace, kidBack, cloudShape, drop, cake, tree, FULL, IMG, LBL, TRK, sampled, rng } from "./kit.mjs";

const tx = (en, vi) => ({ en, vi });
const cue = (key, t, en, vi, altEn, altVi, run_seconds) => ({ key, t: r2(t), ...(run_seconds ? { run_seconds } : {}), say: tx(en, vi), alt: tx(altEn, altVi) });
const opt = (key, en, vi, altEn, altVi, correct) => ({ key, label: tx(en, vi), image: { image: `guess_${key}`, alt: tx(altEn, altVi) }, ...(correct ? { correct: true } : {}) });
const rad = Math.PI / 180;
/** Thẻ câu đoán 100 × 100, tâm (0,0). */
const card = (bg, inner) => ({ w: 100, h: 100, body: g(R(-46, -46, 92, 92, bg, 6), "paperE") + clipTo([-46, -46, 92, 92], inner) });
const full = (body) => ({ body });
const spr = (w, h, body) => ({ w, h, body });
const LEFT = [6, 8, 188, 284], RIGHT = [202, 8, 152, 284], ONE = [6, 8, 348, 284];
// SK-197: bờ đất sẫm ở mép dưới tờ cỏ, để chữ giấy của nhãn đạt >= 4,5:1 (trên cỏ chỉ 3,5:1). Mép trên y ≈ 255: dưới gốc cây, bóng cây và nhà.
const soil = () => g(P(blob([[-12, 255], [80, 253], [190, 256], [290, 253], [372, 255], [372, 312], [-12, 312]]), C.rockDark));

// ========================================================================== 1. NGÀY VÀ ĐÊM (he-mat-troi/01)
// t: 8 nhịp = một vòng quay. Nhìn từ phía bắc, Trái Đất quay ngược chiều kim đồng hồ. t0 = nhà ở mép trên (bình minh), t2 trưa, t4 hoàng hôn, t6 nửa đêm.
// Không dạy: trục, chiều quay, giờ, múi giờ. Bên phải nhìn về phía nam: Mặt Trời từ trái (đông) sang phải (tây).
function dayNight() {
  const E = [120, 150], r = 46;
  const house = (s) => g(R(-7, -9, 14, 11, T.giay, 1), "paperD") + g(P("M-10 -8 L0 -18 L10 -8 Z", T.vang_hoe)) + (s ? "" : "");
  const images = {
    bg_panels: full(g(R(...LEFT, C.space, 6) + R(...RIGHT, C.sky, 6), "paperD") + stars([[26, 60, 5], [170, 30, 5], [64, 34, 4], [178, 232, 5], [28, 236, 4], [222, 40, 5], [262, 26, 4], [332, 52, 5], [306, 84, 4], [232, 96, 4], [286, 128, 4], [338, 140, 4]])),
    sun_arc: full(sunArc(LEFT, E[1], 84, -66)),
    earth_spin: spr(140, 140, move(0, -r + 1, house(), 1.05) + earthTop(r)),
    earth_shade: spr(140, 140, clipTo([-66, -70, 140, 140], g(nightHalf(r + 1), "paperCut") + P(`M0 ${-r - 19} L15 ${-r - 19} L15 ${-r + 1} L0 ${-r} Z M${r - 1} -13 L${r + 20} -13 L${r + 20} 13 L${r - 1} 13 Z M0 ${r} L15 ${r - 1} L15 ${r + 20} L0 ${r + 20} Z`, C.space, ' opacity="0"'))),
    sky_day: full(clipTo(RIGHT, R(...RIGHT, C.day) + g(P("M202 176 Q250 164 300 172 T354 168 L354 292 L202 292 Z", C.dayLow), "paperCut"))),
    sky_dusk: full(clipTo(RIGHT, R(...RIGHT, C.dusk) + g(P("M202 150 Q250 138 300 146 T354 142 L354 292 L202 292 Z", C.duskLow), "paperCut"))),
    sun_sky: spr(44, 44, sun(14, 10)),
    ground: full(clipTo(RIGHT, g(P(blob([[190, 226], [236, 214], [280, 220], [330, 212], [370, 220], [370, 310], [190, 310]]), C.landDark)) + g(P(blob([[190, 248], [250, 238], [310, 244], [370, 236], [370, 310], [190, 310]]), C.ground)) + soil())),
    ground_night: full(clipTo(RIGHT, P(blob([[190, 226], [236, 214], [280, 220], [330, 212], [370, 220], [370, 310], [190, 310]]), C.night))),
    house_big: spr(80, 80, g(R(-20, -8, 40, 34, T.giay, 1)) + g(P("M-27 -6 L0 -32 L27 -6 Z", T.vang_hoe)) + g(R(-14, 6, 11, 20, C.rock, 1) + R(3, 4, 12, 11, mix(C.day, T.cham, 0.5), 1), "paperCut")),
    window_lit: spr(20, 20, g(R(-6, -5.5, 12, 11, T.vang_hoe_light, 1), "paperCut")),
    guess_turn: card(C.space, move(-66, 0, sun(30, 14)) + move(2, 0, earthTop(24) + nightHalf(24.5)) + move(29, 0, g(R(-7, -5, 11, 10, T.giay, 1) + P("M4 -8 L13 0 L4 8 Z", T.vang_hoe), "paperD"))),
    guess_away: card(mix(C.space, T.cham, 0.3), stars([[-30, -30, 5], [-6, -36, 4], [-26, -6, 4]]) + move(42, -8, sun(18, 12)) + g(P(blob([[-60, 20], [-20, 12], [20, 18], [60, 12], [60, 60], [-60, 60]]), C.groundDark), "paperD") + move(-14, 14, g(R(-9, -10, 18, 15, T.giay, 1)) + g(P("M-13 -9 L0 -21 L13 -9 Z", T.vang_hoe)))),
    guess_cloud: card(C.day, move(-6, -8, sun(18, 12)) + move(4, 6, cloudShape(86, 46, mix(T.giay_lom_deep, T.cham, 0.3)))),
  };
  const alt2 = (t) => 180 - 45 * t; // góc Mặt Trời trên trời: 180 = chân trời trái, 90 = trưa, 0 = chân trời phải
  const day = [[0, 0.35], [0.7, 1], [3.3, 1], [4, 0.35], [4.7, 0], [7.3, 0], [8, 0.35]];
  return {
    id: "daynight", topic: tx("The Solar System", "Hệ Mặt Trời"), order: 1, lesson: tx("Earth spins: day and night", "Trái Đất tự quay: ngày và đêm"), path: "he-mat-troi/01-trai-dat-tu-quay-ngay-va-dem", images,
    block: {
      type: "motion_scene", version: 1, min_app_version: "0.5.0", after_group: "explore_ball", title: tx("One spin of Earth", "Trái Đất quay một vòng"), frame: { width: W, height: H },
      axis: { unit: "stage", min: 0, max: 8, label: tx("One full spin", "Một vòng quay") },
      layers: [
        IMG("bg_panels", ...FULL), IMG("sun_arc", ...FULL), IMG("earth_spin", ...E, 140, 140, { rotation: 0 }), IMG("earth_shade", ...E, 140, 140),
        IMG("sky_day", ...FULL, { opacity: 0.35 }), IMG("sky_dusk", ...FULL, { opacity: 0.9 }), IMG("sun_sky", 222, 214, 44, 44),
        IMG("ground", ...FULL), IMG("ground_night", ...FULL, { opacity: 0 }), IMG("house_big", 280, 226, 80, 80), IMG("window_lit", 289, 235.5, 20, 20, { opacity: 0 }),
        LBL("lab_above", 22, 264, "Seen from above", "Nhìn từ trên xuống"), LBL("lab_house", 212, 270, "At the house", "Ở ngôi nhà vàng"),
      ],
      tracks: [
        TRK("earth_spin", "rotation", [[0, 0], [8, -360]]),
        TRK("sky_day", "opacity", day), TRK("sky_dusk", "opacity", [[0, 0.9], [0.8, 0], [3.2, 0], [4, 0.9], [4.8, 0], [7.2, 0], [8, 0.9]]),
        sampled("sun_sky", "x", 0, 8, (t) => 278 - 0 + 54 * Math.cos(alt2(t) * rad), 33), sampled("sun_sky", "y", 0, 8, (t) => 214 - 152 * Math.sin(alt2(t) * rad) * (t > 4 ? 0.4 : 1), 33),
        TRK("sun_sky", "opacity", [[0, 1], [4.4, 1], [4.7, 0], [7.3, 0], [7.6, 1], [8, 1]]),
        TRK("ground_night", "opacity", [[0, 0.35], [0.8, 0], [3.2, 0], [4, 0.35], [4.8, 0.78], [7.2, 0.78], [8, 0.35]]),
        TRK("window_lit", "opacity", [[0, 0], [4, 0], [4.6, 1], [7, 1], [7.4, 0], [8, 0]]),
      ],
      cues: [
        cue("morning", 0, "Watch the yellow house. Morning comes.", "Em nhìn ngôi nhà vàng nhé. Trời đang sáng.", "The house is at the edge of the bright half. The Sun is low.", "Ngôi nhà ở mép nửa sáng. Mặt Trời còn thấp."),
        cue("noon", 2, "The house faces the Sun. It is noon.", "Ngôi nhà quay về phía Mặt Trời. Đang là buổi trưa.", "The house is on the bright half. The Sun is high.", "Ngôi nhà ở giữa nửa sáng. Mặt Trời ở trên cao.", 3.5),
        cue("evening", 4, "Earth keeps spinning. The Sun seems to set.", "Trái Đất vẫn quay. Em thấy Mặt Trời như lặn xuống.", "The house reaches the dark edge. The Sun is low and the sky is orange.", "Ngôi nhà tới mép nửa tối. Mặt Trời thấp, trời màu cam.", 3.5),
        cue("night", 6, "Our half turns away from the Sun. It is night.", "Nửa của mình quay đi khỏi Mặt Trời. Trời tối.", "The house is on the dark half. Stars are out and its window is lit.", "Ngôi nhà ở giữa nửa tối. Trời có sao, cửa sổ sáng đèn.", 3.5),
        cue("morning_again", 8, "One full spin. Morning comes again!", "Quay trọn một vòng rồi. Trời lại sáng!", "The house is back at the edge of the bright half.", "Ngôi nhà trở lại mép nửa sáng.", 3.5),
      ],
      predict: {
        question: tx("Why does night come?", "Vì sao trời tối?"),
        options: [opt("away", "The Sun goes away", "Mặt Trời đi chỗ khác", "The Sun flying off", "Mặt Trời bay đi"), opt("turn", "Our side turns away", "Phía mình quay đi", "The house on the dark half of Earth", "Ngôi nhà ở nửa tối của Trái Đất", true), opt("cloud", "Clouds hide the Sun", "Mây che Mặt Trời", "A cloud over the Sun", "Đám mây che Mặt Trời")],
        explanation_correct: tx("Yes! The Sun stays. Earth spins, and our side turns away from it.", "Đúng rồi! Mặt Trời vẫn ở đó. Trái Đất quay, phía của mình quay đi."),
        explanation_wrong: tx("Not quite, and that is fine. The Sun stays, even behind clouds. Earth spins, and our side turns away.", "Chưa đúng, không sao. Mặt Trời vẫn ở đó, kể cả khi có mây. Trái Đất quay, nên phía của mình quay đi."),
      },
    },
  };
}

// ========================================================================== 2. MỘT NĂM (he-mat-troi/02)
// t: 12 nhịp = 12 tháng. Không dạy: vì sao có mùa, trục nghiêng, trọng lực, tên hành tinh, chiều đi. Tỉ lệ thời gian của hai hành tinh kia đúng thật (0,615 và 1,88 năm).
// Trái Đất tự quay 12 vòng trong hình (thật là khoảng 365): lời không đếm vòng.
function oneYear() {
  const S = [122, 150], rE = 82, sheet = [6, 8, 238, 284], side = [252, 8, 102, 284];
  const ringPath = (r, w) => { const c = (q) => `M${S[0] - q} ${S[1]} A${q} ${q} 0 1 0 ${S[0] + q} ${S[1]} A${q} ${q} 0 1 0 ${S[0] - q} ${S[1]} Z`; return c(r + w / 2) + " " + c(r - w / 2); };
  const wheel = Array.from({ length: 12 }, (_, i) => { const a0 = i * 30 - 90 + 3, a1 = a0 + 24, o = 36, n = 21; const p = [at(0, 0, n, a0), at(0, 0, o, a0), at(0, 0, o, (a0 + a1) / 2), at(0, 0, o, a1), at(0, 0, n, a1)]; return P(poly(p), i % 2 ? T.giay_lom : T.giay); }).join("");
  const images = {
    bg_panels: full(g(R(...sheet, C.space, 6) + R(...side, mix(T.cham, C.space, 0.35), 6), "paperD") + stars([[22, 26, 5], [226, 40, 5], [30, 262, 5], [222, 250, 4], [212, 276, 5], [52, 40, 4]]) + g(P(ringPath(50, 2.4), T.giay_lom, ' fill-rule="evenodd" opacity="0.2"') + P(ringPath(rE, 3.4), T.giay_lom, ' fill-rule="evenodd" opacity="0.42"') + P(ringPath(108, 2.4), T.giay_lom, ' fill-rule="evenodd" opacity="0.2"'), "paperCut")),
    sun_mid: spr(90, 90, sun(27, 14)),
    start_flag: spr(24, 30, g(R(-7, -12, 2.4, 24, T.giay_lom, 1)) + g(P("M-5 -12 L9 -7 L-5 -2 Z", T.do_son))),
    earth_spin: spr(40, 40, earthTop(14)),
    earth_shade: spr(40, 40, g(nightHalf(14.4, 0.78), "paperCut")),
    planet_in: spr(24, 24, g(Ci(0, 0, 7, T.vang_hoe_deep), "paperD") + g(P("M-6 -2 Q0 -5 6 -2 L6 1 Q0 -2 -6 1 Z", T.vang_hoe_light), "paperCut")),
    planet_out: spr(24, 24, g(Ci(0, 0, 6.4, mix(T.do_son, T.nau_dat, 0.35)), "paperD") + g(Ci(-2, -2, 1.8, T.do_son_deep) + Ci(2.5, 2, 1.3, T.do_son_deep), "paperCut")),
    month_wheel: spr(84, 84, g(wheel, "paperD")),
    month_hand: spr(84, 84, g(P("M-2.6 4 L0 -29 L2.6 4 Z", T.do_son), "paperD") + g(Ci(0, 0, 5, T.do_son_deep))),
    cake_one: spr(70, 80, move(0, 10, cake(1))), cake_two: spr(70, 80, move(0, 10, cake(2))),
    guess_day: card(C.day, move(0, -10, sun(20, 12)) + g(P(blob([[-60, 24], [0, 16], [60, 24], [60, 60], [-60, 60]]), C.ground))),
    guess_month: card(C.sky, stars([[-32, -30, 5], [30, -34, 4], [34, 24, 5], [-34, 28, 4]]) + moonFace(24, T.giay, T.giay_lom_deep)),
    guess_year: card(mix(T.vang_hoe_light, T.giay, 0.45), move(0, 8, cake(3), 1.25)),
  };
  const ang = (t) => 30 * t, pos = (t, r, per = 1, a0 = 0) => [S[0] + r * Math.cos((a0 + ang(t) / per) * rad), S[1] - r * Math.sin((a0 + ang(t) / per) * rad)];
  const ORB = (r) => ({ orbit: { cx: S[0], cy: S[1], radius: r } });
  return {
    id: "year", topic: tx("The Solar System", "Hệ Mặt Trời"), order: 2, lesson: tx("Earth goes round the Sun: one year", "Trái Đất quay quanh Mặt Trời: một năm"), path: "he-mat-troi/02-trai-dat-quay-quanh-mat-troi-mot-nam", images,
    block: {
      type: "motion_scene", version: 1, min_app_version: "0.5.0", after_group: "explore_orbit", title: tx("From birthday to birthday", "Từ sinh nhật tới sinh nhật"), frame: { width: W, height: H },
      axis: { unit: "stage", min: 0, max: 12, label: tx("One trip around the Sun", "Một vòng quanh Mặt Trời") },
      layers: [
        IMG("bg_panels", ...FULL), IMG("sun_mid", ...S, 90, 90), IMG("start_flag", S[0] + rE + 7, S[1] - 21, 24, 30),
        IMG("planet_in", ...pos(0, 50, 0.615, 140), 24, 24, { ...ORB(50), orbit_angle: 140 }), IMG("planet_out", ...pos(0, 108, 1.88, 60), 24, 24, { ...ORB(108), orbit_angle: 60 }),
        IMG("earth_spin", ...pos(0, rE), 40, 40, { ...ORB(rE), orbit_angle: 0, rotation: 0 }), IMG("earth_shade", ...pos(0, rE), 40, 40, { ...ORB(rE), orbit_angle: 0, rotation: 0 }),
        IMG("cake_one", 303, 82, 70, 80), IMG("cake_two", 303, 82, 70, 80, { opacity: 0 }), IMG("month_wheel", 303, 196, 84, 84), IMG("month_hand", 303, 196, 84, 84, { rotation: 0 }),
        LBL("lab_birthday", 303, 134, "Birthday", "Sinh nhật", { anchor: "center" }), LBL("lab_months", 303, 254, "Months", "Các tháng", { anchor: "center" }),
      ],
      tracks: [
        TRK("earth_spin", "orbit_angle", [[0, 0], [12, 360]]), TRK("earth_shade", "orbit_angle", [[0, 0], [12, 360]]),
        TRK("earth_spin", "rotation", [[0, 0], [12, -4320]]), TRK("earth_shade", "rotation", [[0, 0], [12, -360]]),
        TRK("planet_in", "orbit_angle", [[0, 140], [12, r2(140 + 360 / 0.615)]]), TRK("planet_out", "orbit_angle", [[0, 60], [12, r2(60 + 360 / 1.88)]]),
        TRK("month_hand", "rotation", [[0, 0], [12, 360]]),
        TRK("cake_one", "opacity", [[0, 1], [1, 1], [1.6, 0.3], [11.6, 0.3], [12, 0]]), TRK("cake_two", "opacity", [[0, 0], [11.6, 0], [12, 1]]),
      ],
      cues: [
        cue("start", 0, "Today is your birthday! Earth starts a new trip.", "Hôm nay sinh nhật em! Trái Đất bắt đầu một vòng mới.", "Earth is at the little flag, to the right of the Sun. A cake has one candle.", "Trái Đất ở chỗ lá cờ nhỏ, bên phải Mặt Trời. Bánh có một ngọn nến."),
        cue("quarter", 3, "Earth goes around the Sun. It spins as it goes.", "Trái Đất đi quanh Mặt Trời, vừa đi vừa tự quay.", "Three months later, Earth is above the Sun in the picture.", "Ba tháng sau, trong hình Trái Đất ở phía trên Mặt Trời.", 4),
        cue("half", 6, "Six months later, it is on the far side.", "Sáu tháng sau, Trái Đất ở phía bên kia.", "Earth is to the left of the Sun, halfway round.", "Trái Đất ở bên trái Mặt Trời, đi được nửa vòng.", 4),
        cue("others", 9, "Other planets go around the Sun too.", "Các hành tinh khác cũng đi quanh Mặt Trời.", "One planet moves inside Earth's path and one outside.", "Một hành tinh đi vòng trong, một hành tinh đi vòng ngoài.", 4),
        cue("again", 12, "Back at the flag! One trip takes one year.", "Về tới lá cờ rồi! Đi hết một vòng là một năm.", "Earth is back at the flag. The cake now has two candles.", "Trái Đất trở lại chỗ lá cờ. Bánh giờ có hai ngọn nến.", 4),
      ],
      predict: {
        question: tx("How long does Earth take to go around the Sun?", "Trái Đất đi hết một vòng quanh Mặt Trời mất bao lâu?"),
        options: [opt("day", "One day", "Một ngày", "The Sun over a field", "Mặt Trời trên cánh đồng"), opt("month", "One month", "Một tháng", "A round Moon", "Vầng trăng tròn"), opt("year", "One year", "Một năm", "A birthday cake", "Chiếc bánh sinh nhật", true)],
        explanation_correct: tx("Yes! Between two birthdays, Earth goes all the way around.", "Đúng rồi! Từ sinh nhật này tới sinh nhật sau, Trái Đất đi trọn một vòng."),
        explanation_wrong: tx("Not quite, and that is fine. One day is one spin. One month is part of the trip. One year is the whole trip.", "Chưa đúng, không sao. Một ngày là một lần tự quay. Một tháng mới đi được một đoạn. Một năm mới đi trọn vòng."),
      },
    },
  };
}

// ========================================================================== 3. NHẬT THỰC, NGUYỆT THỰC (he-mat-troi/08)
// t: 10 nhịp. Trên: nhìn từ trên xuống, nắng từ trái. Trăng đi ngược chiều kim đồng hồ: 150° → 180° (t2, che Mặt Trời) → 360° (t9, vào bóng Trái Đất).
// Dưới: điều em thấy trên trời. Trăng dịch từ phải sang trái (nhìn về phía nam). Không giải thích vì sao không tháng nào cũng có.
function eclipses() {
  const top = [6, 8, 348, 172], cardSun = [6, 188, 170, 104], cardMoon = [184, 188, 170, 104], E = [226, 94], rO = 60;
  // SK-197: Mặt Trời lệch phải và xuống để "Trời ngày" (cả ở 17 u) không chạm vành; trăng hạ cùng cho hai ô ngang hàng.
  // sun_cover xuất phát ở +45 để không lấn ra ngoài ô (ô tới x = 176, đĩa che bán kính 27).
  const daySky = C.day, nightSky = C.sky, sunP = [104, 250], moonP = [272, 250];
  const orb = (q) => `M${E[0] - q} ${E[1]} A${q} ${q} 0 1 0 ${E[0] + q} ${E[1]} A${q} ${q} 0 1 0 ${E[0] - q} ${E[1]} Z`;
  const images = {
    bg_panels: full(g(R(...top, mix(C.space, T.cham, 0.75), 6) + R(...cardMoon, nightSky, 6), "paperD") + clipTo(top, g(P(`M${E[0]} ${E[1] - 19} L366 ${E[1] - 13} L366 ${E[1] + 13} L${E[0]} ${E[1] + 19} Z`, C.night), "paperCut")) + g(P(orb(rO + 1.5) + " " + orb(rO - 1.5), T.giay_lom, ' fill-rule="evenodd" opacity="0.32"'), "paperCut") + sunArc(top, E[1], 84, -62) + stars([[193, 197, 3.5], [340, 206, 5], [336, 276, 4], [201, 284, 3.5]])),
    earth_top: spr(48, 48, earthTop(19) + g(nightHalf(19.4), "paperCut")),
    moon_shadow: full(g(P(`M172 ${E[1] - 8} L${E[0] - 15} ${E[1] - 3} L${E[0] - 15} ${E[1] + 3} L172 ${E[1] + 8} Z`, C.night, ' opacity="0.85"') + `<ellipse cx="${E[0] - 14.5}" cy="${E[1]}" rx="2.6" ry="4.6" fill="${C.night}"/>`, "paperCut")),
    moon_top: spr(26, 26, moonTop(9) + P("M0 -9 A9 9 0 0 1 0 9 Z", C.night) + P("M0 -9.4 A9.4 9.4 0 0 1 0 9.4 L0 8.6 A8.6 8.6 0 0 0 0 -8.6 Z", T.giay_lom, ' opacity="0.55"')),
    moon_top_dark: spr(26, 26, g(Ci(0, 0, 9.2, C.moonRed), "paperD") + g(Ci(-3.6, -2.6, 1.9, mix(C.moonRed, T.than_tre, 0.35)) + Ci(2.6, 3.4, 1.2, mix(C.moonRed, T.than_tre, 0.35)), "paperCut")),
    moon_full: spr(70, 70, moonFace(27, T.giay, T.giay_lom_deep)),
    moon_cover: spr(92, 92, P(`M-24 ${-Math.sqrt(38 * 38 - 24 * 24)} A38 38 0 1 1 -24 ${Math.sqrt(38 * 38 - 24 * 24)} Z`, nightSky)),
    moon_red: spr(70, 70, moonFace(27, C.moonRed, mix(C.moonRed, T.than_tre, 0.35))),
    card_sun: full(g(R(...cardSun, daySky, 6), "paperD") + move(...sunP, Ci(0, 0, 25, T.vang_hoe) + Ci(0, 0, 21, T.vang_hoe_light))),
    sun_cover: spr(62, 62, Ci(0, 0, 27, daySky)),
    sun_total: full(R(...cardSun, C.night, 6) + stars([[28, 206, 4], [156, 212, 4], [150, 274, 5], [30, 270, 4]]) + move(...sunP, g(P(blob(Array.from({ length: 20 }, (_, i) => at(0, 0, i % 2 ? 31 : 37 + (i % 4) * 1.5, i * 18))), T.giay, ' opacity="0.8"'), "paperCut") + g(Ci(0, 0, 26, T.vang_hoe_light), "paperCut") + g(Ci(0, 0, 24.6, C.space)))),
    guess_moon: card(C.night, move(0, 0, g(P(blob(Array.from({ length: 20 }, (_, i) => at(0, 0, i % 2 ? 30 : 37, i * 18))), T.vang_hoe_light), "paperCut") + g(Ci(0, 0, 25, C.space)))),
    guess_shadow: card(C.space, move(-22, 0, earthTop(13)) + move(22, 0, sun(19, 12)) + g(P("M-10 -12 L40 -20 L40 20 L-10 12 Z", C.night, ' opacity="0.72"'), "paperCut")),
    guess_set: card(C.dusk, move(0, 16, sun(18, 12)) + g(P(blob([[-60, 20], [0, 12], [60, 20], [60, 60], [-60, 60]]), C.groundDark))),
  };
  const th = [[0, 150], [2, 180], [3.4, 201], [7.2, 334], [9, 360], [10, 360]];
  return {
    id: "eclipse", topic: tx("The Solar System", "Hệ Mặt Trời"), order: 8, lesson: tx("Solar and lunar eclipses", "Nhật thực và nguyệt thực"), path: "he-mat-troi/08-nhat-thuc-va-nguyet-thuc", images,
    block: {
      type: "motion_scene", version: 1, min_app_version: "0.5.0", after_group: "explore_moon_path", title: tx("Who is in the middle?", "Ai đứng ở giữa?"), frame: { width: W, height: H },
      axis: { unit: "stage", min: 0, max: 9, label: tx("The Moon goes half way round", "Mặt Trăng đi nửa vòng") },
      layers: [
        IMG("bg_panels", ...FULL), IMG("earth_top", ...E, 48, 48), IMG("moon_shadow", ...FULL, { opacity: 0 }), IMG("moon_top", E[0] - 52, E[1] - 30, 26, 26, { orbit: { cx: E[0], cy: E[1], radius: rO }, orbit_angle: 150 }), IMG("moon_top_dark", E[0] + rO, E[1], 26, 26, { opacity: 0 }),
        IMG("moon_full", ...moonP, 70, 70, { opacity: 0 }), IMG("moon_cover", moonP[0] - 64, moonP[1], 92, 92, { opacity: 0 }), IMG("moon_red", ...moonP, 70, 70, { opacity: 0 }),
        IMG("card_sun", ...FULL), IMG("sun_cover", sunP[0] + 45, sunP[1], 62, 62, { opacity: 0 }), IMG("sun_total", ...FULL, { opacity: 0 }),
        LBL("lab_above", 62, 30, "Seen from above", "Nhìn từ trên xuống"), LBL("lab_day", 14, 204, "Day sky", "Trời ngày", { tone: "dark" }), LBL("lab_night", 306, 252, "Night", "Đêm"),
      ],
      tracks: [
        TRK("moon_top", "orbit_angle", th.slice(0, 5)), TRK("moon_shadow", "opacity", [[0, 0], [1.3, 0], [1.9, 1], [2.1, 1], [2.7, 0], [9, 0]]),
        TRK("sun_cover", "x", [[0, sunP[0] + 45], [0.6, sunP[0] + 45], [2, sunP[0]], [3.4, sunP[0] - 50], [9, sunP[0] - 50]]), TRK("sun_cover", "opacity", [[0, 0], [0.5, 0], [0.6, 1], [3.3, 1], [3.4, 0], [9, 0]]),
        TRK("sun_total", "opacity", [[0, 0], [1.75, 0], [1.95, 1], [2.1, 1], [2.35, 0], [9, 0]]),
        TRK("moon_full", "opacity", [[0, 0], [6.3, 0], [6.95, 1], [9, 1]]), TRK("moon_cover", "x", [[0, moonP[0] - 64], [7.2, moonP[0] - 64], [8.7, moonP[0] - 4], [9, moonP[0] - 4]]), TRK("moon_cover", "opacity", [[0, 0], [7.1, 0], [7.2, 1], [9, 1]]),
        TRK("moon_red", "opacity", [[0, 0], [8.4, 0], [8.9, 1], [9, 1]]), TRK("moon_top_dark", "opacity", [[0, 0], [8.75, 0], [9, 1]]), TRK("lab_day", "opacity", [[0, 1], [1.6, 1], [1.75, 0], [2.35, 0], [2.5, 1], [9, 1]]),
      ],
      cues: [
        cue("start", 0, "The Moon goes around Earth, lit by the Sun.", "Mặt Trăng đi quanh Trái Đất, được Mặt Trời chiếu sáng.", "The Moon is to the left of Earth, close to the line to the Sun.", "Mặt Trăng ở bên trái Trái Đất, gần đường thẳng tới Mặt Trời."),
        cue("solar", 2, "The Moon is in the middle. It covers the Sun!", "Mặt Trăng đứng giữa. Nó che mất Mặt Trời!", "Sun, Moon and Earth line up. The day sky is dark, with a bright ring around the Moon.", "Mặt Trời, Mặt Trăng, Trái Đất thẳng hàng. Trời ban ngày tối, quanh Mặt Trăng có vành sáng.", 4),
        cue("light", 3.4, "The Moon moves on. Daylight comes back.", "Mặt Trăng đi tiếp. Trời lại sáng.", "The Moon has moved off the line. The Sun shines again.", "Mặt Trăng đã ra khỏi đường thẳng. Mặt Trời lại sáng.", 2.5),
        cue("full", 7.1, "Now we see a full Moon. Earth's shadow is near.", "Giờ ta thấy trăng tròn. Bóng Trái Đất ở ngay gần.", "The Moon is on the right of Earth, just outside the dark shadow band.", "Mặt Trăng ở bên phải Trái Đất, sát dải bóng tối.", 4),
        cue("lunar", 9, "Earth is in the middle. Its shadow covers the Moon.", "Trái Đất đứng giữa. Bóng của nó phủ lên Mặt Trăng.", "Sun, Earth and Moon line up. The Moon is dark red.", "Mặt Trời, Trái Đất, Mặt Trăng thẳng hàng. Mặt Trăng đỏ sẫm.", 4),
      ],
      predict: {
        question: tx("What can make the Sun go dark at midday?", "Giữa trưa, cái gì làm Mặt Trời tối sầm?"),
        options: [opt("set", "The Sun sets early", "Mặt Trời lặn sớm", "The Sun going down", "Mặt Trời đang lặn"), opt("moon", "The Moon covers it", "Mặt Trăng che mất", "A dark disc in front of the Sun", "Đĩa tối đứng trước Mặt Trời", true), opt("shadow", "Earth's shadow hits it", "Bóng Trái Đất phủ lên", "A dark band across the Sun", "Dải tối phủ lên Mặt Trời")],
        explanation_correct: tx("Yes! The Moon passes in front and blocks the light. It does not happen every month.", "Đúng rồi! Mặt Trăng đi vào giữa ta và Mặt Trời, nên che mất ánh sáng. Không phải tháng nào cũng có đâu."),
        explanation_wrong: tx("Not quite, and that is fine. It is the Moon, not sunset or Earth's shadow. Eclipses are rare.", "Chưa đúng, không sao. Đó là Mặt Trăng che, không phải Mặt Trời lặn hay bóng Trái Đất. Nhật thực rất hiếm."),
      },
    },
  };
}

// ========================================================================== 4. BÓNG ĐỔI TRONG NGÀY (anh-sang-bong-va-cau-vong/06)
// t: 12 nhịp = từ sáng sớm tới lúc Mặt Trời lặn. Chiều dài bóng tính từ đường thẳng Mặt Trời → ngọn cây → mặt đất. Trái là phía đông (nhìn về phía nam).
// Không dạy: bóng đổi theo mùa, theo vĩ độ. Bóng dài ngắn = dải bóng trượt dưới một tờ đất che nửa kia (không cần co giãn một chiều).
function shadowDay() {
  const gx = 180, gy = 246, th = 66, top = gy - th, SL = 176;
  const al = (t) => 20 + (t * 160) / 12, sunAt = (t) => { const a = al(t) * rad; return [gx - 138 * Math.cos(a), 222 - 176 * Math.sin(a)]; };
  const len = (t) => { const [sx, sy] = sunAt(t); const d = top - sy; const L = d <= 1 ? 999 : ((gx - sx) * th) / d; return Math.max(-166, Math.min(166, sy > top - 1 ? Math.sign(gx - sx) * 999 : L)); };
  const groundBody = g(P(blob([[-12, 226], [80, 216], [190, 222], [290, 214], [372, 222], [372, 312], [-12, 312]]), C.landDark)) + g(P(blob([[-12, 238], [100, 230], [220, 235], [372, 230], [372, 312], [-12, 312]]), C.ground));
  const dark = mix(C.groundDark, T.than_tre, 0.35);
  // dải bóng nằm ngang: thân mảnh rồi tán ở đầu (tip ở phía +x), dẹt vì nhìn nghiêng mặt đất
  const strip = (dir) => g(P(`M${dir * -88} -2.2 L${dir * 40} -3 L${dir * 40} 3 L${dir * -88} 2.2 Z`, dark) + P(blob([[36, 0], [42, -7], [56, -9.5], [72, -8], [86, -1], [74, 7], [58, 9], [42, 7]].map(([x, y]) => [dir * x, y])), dark), "paperCut", ' opacity="0.82"');
  const half = (x, w) => ({ body: clipTo(ONE, `<defs><clipPath id="hf${x}"><rect x="${x}" y="205" width="${w}" height="100"/></clipPath></defs><g clip-path="url(#hf${x})">${groundBody}</g>` + soil()) }); // bờ đất vẽ trọn bề ngang, không cắt đôi: cắt ở giữa thì lộ đường nối
  const images = {
    sky_day: full(g(R(...ONE, C.day, 6), "paperD") + clipTo(ONE, g(P("M0 170 Q90 156 180 168 T372 160 L372 300 L0 300 Z", C.dayLow), "paperCut"))),
    sky_dusk: full(clipTo(ONE, R(...ONE, C.dusk) + g(P("M0 170 Q90 156 180 168 T372 160 L372 300 L0 300 Z", C.duskLow), "paperCut"))),
    sun_sky: spr(56, 56, sun(18, 12)),
    ground: full(clipTo(ONE, groundBody + soil())),
    shadow_e: spr(184, 24, strip(1)), shadow_w: spr(184, 24, strip(-1)),
    cover_left: half(0, gx + 0.6), cover_right: half(gx - 0.6, 200),
    base_shade: spr(44, 16, g(`<ellipse cx="0" cy="0" rx="17" ry="5" fill="${dark}" opacity="0.82"/>`, "paperCut")),
    tree: spr(64, 84, move(0, 34, tree(th))),
    dim: full(clipTo(ONE, P(blob([[-12, 226], [80, 216], [190, 222], [290, 214], [372, 222], [372, 312], [-12, 312]]), C.night))),
    guess_low: card(C.dusk, move(-28, 6, sun(12, 10)) + g(P(blob([[-60, 22], [0, 16], [60, 22], [60, 60], [-60, 60]]), C.ground)) + move(16, 26, tree(44), 0.9)),
    guess_high: card(C.day, move(0, -29, sun(10, 10)) + g(P(blob([[-60, 22], [0, 16], [60, 22], [60, 60], [-60, 60]]), C.ground)) + move(0, 30, tree(38), 0.9)),
    guess_late: card(mix(C.dusk, T.do_son, 0.25), move(30, 8, sun(12, 10)) + g(P(blob([[-60, 22], [0, 16], [60, 22], [60, 60], [-60, 60]]), C.groundDark)) + move(-16, 26, tree(44), 0.9)),
  };
  const noon = 5.25, sy = 243;
  const L0 = (t) => Math.max(6, len(t)), L1 = (t) => Math.min(-6, len(t));
  return {
    id: "shadow", topic: tx("Light, shadows and rainbows", "Ánh sáng, bóng và cầu vồng"), order: 6, lesson: tx("Shadows change through the day", "Bóng đổi theo giờ"), path: "anh-sang-bong-va-cau-vong/06-bong-doi-theo-gio", images,
    block: {
      type: "motion_scene", version: 1, min_app_version: "0.5.0", after_group: "explore_path", title: tx("A tree's shadow all day", "Bóng cây suốt một ngày"), frame: { width: W, height: H },
      axis: { unit: "stage", min: 0, max: 12, label: tx("From morning to evening", "Từ sáng tới chiều") },
      layers: [
        IMG("sky_day", ...FULL), IMG("sky_dusk", ...FULL, { opacity: 0.7 }), IMG("sun_sky", ...sunAt(0), 56, 56), IMG("ground", ...FULL),
        IMG("shadow_e", gx + L0(0) - 88, sy, 184, 24), IMG("cover_left", ...FULL), IMG("shadow_w", gx + 88, sy, 184, 24, { opacity: 0 }), IMG("cover_right", ...FULL, { opacity: 0 }),
        IMG("base_shade", gx, sy, 44, 16), IMG("tree", gx, gy - 34, 64, 84), IMG("dim", ...FULL, { opacity: 0 }),
        LBL("lab_east", 16, 274, "East", "Phía đông"), LBL("lab_west", 292, 274, "West", "Phía tây"),
      ],
      tracks: [
        sampled("sun_sky", "x", 0, 12, (t) => sunAt(t)[0], 33), sampled("sun_sky", "y", 0, 12, (t) => sunAt(t)[1], 33),
        TRK("sky_dusk", "opacity", [[0, 0.75], [1.6, 0.1], [2.4, 0], [8.4, 0], [10, 0.5], [12, 1]]),
        TRK("shadow_e", "x", Array.from({ length: 28 }, (_, i) => { const t = (noon * i) / 27; return [t, gx + L0(t) - 88]; }).concat([[12, gx + 6 - 88]])), TRK("shadow_e", "opacity", [[0, 1], [noon, 1], [noon + 0.02, 0], [12, 0]]),
        TRK("cover_left", "opacity", [[0, 1], [noon, 1, "hold"], [noon + 0.03, 0], [12, 0]]), TRK("cover_right", "opacity", [[0, 0], [noon, 0, "hold"], [noon + 0.01, 1], [12, 1]]),
        TRK("shadow_w", "x", [[0, gx - 6 + 88]].concat(Array.from({ length: 36 }, (_, i) => { const t = noon + ((11.6 - noon) * i) / 35; return [t, gx + L1(t) + 88]; }))),
        TRK("shadow_w", "opacity", [[0, 0], [noon, 0, "hold"], [noon + 0.02, 1], [11, 1], [11.7, 0], [12, 0]]),
        TRK("base_shade", "opacity", [[0, 0.5], [2, 1], [9, 1], [11, 0.5], [11.7, 0], [12, 0]]),
        TRK("dim", "opacity", [[0, 0.2], [1.6, 0], [10, 0], [12, 0.5]]),
      ],
      cues: [
        cue("early", 0, "Early morning. The Sun is low. The shadow is long.", "Sáng sớm. Mặt Trời ở thấp. Bóng cây dài.", "The Sun is low on the left. The shadow stretches far to the right.", "Mặt Trời ở thấp bên trái. Bóng cây kéo dài sang phải."),
        cue("climb", 3, "The Sun climbs. The shadow shrinks.", "Mặt Trời lên cao dần. Bóng co lại.", "The Sun is higher. The shadow is about as long as the tree.", "Mặt Trời cao hơn. Bóng dài gần bằng cây.", 4),
        cue("noon", noon, "Noon. The Sun is high. The shadow is short.", "Buổi trưa. Mặt Trời ở trên cao. Bóng ngắn.", "The Sun is high above. Only a small shadow is left under the tree.", "Mặt Trời ở trên cao. Chỉ còn chút bóng dưới gốc cây.", 3.5),
        cue("late", 9.7, "Late afternoon. The shadow is long again, the other way.", "Chiều muộn. Bóng lại dài ra, nhưng ngả về phía kia.", "The Sun is low on the right. The shadow stretches far to the left.", "Mặt Trời ở thấp bên phải. Bóng cây kéo dài sang trái.", 4),
        cue("set", 12, "The Sun sets. The shadow is gone.", "Mặt Trời lặn. Bóng cũng biến mất.", "The Sun is at the ground on the right. There is no shadow.", "Mặt Trời sát mặt đất bên phải. Không còn bóng.", 3),
      ],
      predict: {
        question: tx("When is the tree's shadow the shortest?", "Lúc nào bóng cây ngắn nhất?"),
        options: [opt("low", "Early morning", "Sáng sớm", "A low Sun on the left", "Mặt Trời thấp bên trái"), opt("high", "Noon", "Buổi trưa", "A Sun high above the tree", "Mặt Trời ở cao trên ngọn cây", true), opt("late", "Late afternoon", "Chiều muộn", "A low Sun on the right", "Mặt Trời thấp bên phải")],
        explanation_correct: tx("Yes! The noon Sun is high, so the shadow is short.", "Đúng rồi! Buổi trưa Mặt Trời ở trên cao, nên bóng ngắn."),
        explanation_wrong: tx("Not quite, and that is fine. A low Sun makes a long shadow. The noon Sun is high, so the shadow is short.", "Chưa đúng, không sao. Mặt Trời thấp thì bóng dài. Buổi trưa Mặt Trời lên cao, nên bóng ngắn."),
      },
    },
  };
}

// ========================================================================== 5. VÒNG TUẦN HOÀN CỦA NƯỚC (song-ho-va-vong-tuan-hoan-nuoc/06)
// t: 10 nhịp, theo một giọt nước. Hơi nước không nhìn thấy được: lời nói rõ, hình là chấm mờ. Không dạy: vì sao lên cao thì lạnh, nước từ lá cây, chữ "precipitation".
function waterCycle() {
  const land = blob([[150, 262], [178, 236], [206, 206], [232, 170], [258, 128], [282, 96], [304, 118], [330, 150], [372, 170], [372, 312], [140, 312]]);
  const riverPts = [[278, 150], [262, 172], [268, 192], [240, 212], [226, 230], [196, 244], [168, 254], [128, 258]];
  const river = (w) => { const L = [], Rr = []; riverPts.forEach(([x, y], i) => { const k = w * (0.45 + i * 0.12); L.push([x - k * 0.6, y - k * 0.4]); Rr.push([x + k * 0.6, y + k * 0.4]); }); return blob([...L, ...Rr.reverse()]); };
  const dots = (seed) => { const r = rng(seed); let s = ""; for (let i = 0; i < 13; i++) s += Ci((r() - 0.5) * 74, (r() - 0.5) * 62, 1.8 + r() * 2, T.giay, ' opacity="0.5"'); return g(s, "paperCut"); };
  const rain = (seed) => { const r = rng(seed); let s = ""; for (let i = 0; i < 15; i++) { const x = (r() - 0.5) * 80, y = (r() - 0.5) * 68; s += P(`M${r2(x)} ${r2(y)} l1.5 0 l-2.2 9 l-1.5 0 Z`, mix(C.sea, T.cham, 0.3)); } return g(s, "paperCut"); };
  const images = {
    sky: full(g(R(...ONE, C.day, 6), "paperD") + clipTo(ONE, g(P("M0 190 Q90 178 180 188 T372 180 L372 300 L0 300 Z", C.dayLow), "paperCut"))),
    sun_sky: spr(80, 80, sun(25, 14)),
    sea_back: full(clipTo(ONE, g(P("M-6 234 Q30 228 70 234 T170 236 L260 240 L260 310 L-6 310 Z", C.seaDeep)))),
    vapour: spr(90, 80, dots(5)), vapour_b: spr(90, 80, dots(19)),
    land: full(clipTo(ONE, g(P(land, C.rock)) + g(P(blob([[258, 128], [282, 96], [304, 118], [296, 130], [284, 122], [272, 134]]), T.giay)) + g(P(blob([[150, 264], [190, 230], [214, 214], [250, 206], [300, 210], [372, 196], [372, 312], [140, 312]]), C.landDark)) + g(P(blob([[146, 280], [210, 252], [290, 250], [372, 240], [372, 312], [140, 312]]), C.ground)) + g(P(river(13), C.sea), "paperCut") + g(P(river(5), C.seaLight), "paperCut", ' opacity="0.6"'))),
    cloud: spr(150, 90, cloudShape(128, 70, T.giay)), cloud_dark: spr(150, 90, cloudShape(128, 70, mix(T.cham, T.giay, 0.48), mix(T.cham, T.giay, 0.24))),
    rain_a: spr(96, 90, rain(3)), rain_b: spr(96, 90, rain(11)),
    drop_one: spr(36, 40, g(Ci(0, 1, 15, T.vang_hoe_light, ' opacity="0.55"'), "paperCut") + drop(11)),
    sea_front: full(clipTo(ONE, g(P("M-6 252 Q24 246 52 252 T112 252 Q140 248 160 256 C172 266 176 286 204 312 L-6 312 Z", C.sea)) + g(P("M-6 272 Q30 266 62 272 T138 272 C150 280 158 296 178 312 L-6 312 Z", mix(C.sea, C.seaDeep, 0.5)), "paperCut"))),
    guess_sea: card(C.day, g(P("M-60 6 Q-30 0 0 6 T60 6 L60 60 L-60 60 Z", C.sea)) + g(P("M-60 22 Q-30 16 0 22 T60 22 L60 60 L-60 60 Z", C.seaDeep)) + move(0, -20, sun(13, 10))),
    guess_new: card(mix(C.day, T.cham, 0.25), move(0, -12, cloudShape(74, 42, T.giay)) + g([[-20, 20], [0, 28], [20, 20]].map(([x, y]) => star4(x, y, 8, T.vang_hoe_light)).join(""))),
    guess_smoke: card(C.dayLow, g(P(blob([[-60, 28], [0, 22], [60, 28], [60, 60], [-60, 60]]), C.ground)) + g(Ci(-2, 14, 9, C.ash) + Ci(6, 0, 11, C.ash) + Ci(-4, -13, 12, C.ash) + Ci(8, -28, 14, C.ash)) + g(P("M-14 28 L0 14 L14 28 Z", T.do_son))),
  };
  const px = [[0, 84], [0.8, 84], [2.6, 96], [4.4, 118], [6, 262], [6.5, 270], [7.3, 270], [7.7, 262], [8.1, 266], [8.5, 240], [8.9, 226], [9.3, 196], [9.6, 168], [10, 100]];
  const py = [[0, 242], [0.8, 236], [2.6, 150], [4.4, 74], [6, 62], [6.5, 70], [7.3, 156], [7.7, 172], [8.1, 192], [8.5, 210], [8.9, 226], [9.3, 240], [9.6, 250], [10, 246]];
  return {
    id: "water", topic: tx("Rivers, lakes and the water cycle", "Sông, hồ và vòng tuần hoàn nước"), order: 6, lesson: tx("The water cycle", "Vòng tuần hoàn của nước"), path: "song-ho-va-vong-tuan-hoan-nuoc/06-vong-tuan-hoan-cua-nuoc", images,
    block: {
      type: "motion_scene", version: 1, min_app_version: "0.5.0", after_group: "explore_recall", title: tx("Follow one drop", "Theo một giọt nước"), frame: { width: W, height: H },
      axis: { unit: "stage", min: 0, max: 10, label: tx("One trip of a drop", "Một chuyến đi của giọt nước") },
      layers: [
        IMG("sky", ...FULL), IMG("sun_sky", 58, 62, 80, 80), IMG("sea_back", ...FULL), IMG("vapour", 80, 220, 90, 80, { opacity: 0 }), IMG("vapour_b", 100, 220, 90, 80, { opacity: 0 }),
        IMG("land", ...FULL), IMG("rain_a", 258, 100, 96, 90, { opacity: 0 }), IMG("rain_b", 284, 92, 96, 90, { opacity: 0 }), IMG("cloud", 120, 66, 150, 90, { opacity: 0, scale: 0.3 }), IMG("cloud_dark", 262, 66, 150, 90, { opacity: 0 }),
        IMG("sea_front", ...FULL), IMG("drop_one", px[0][1], py[0][1], 36, 40),
      ],
      tracks: [
        TRK("vapour", "y", [[0, 232], [0.6, 226], [3.6, 92], [10, 92]]), TRK("vapour", "opacity", [[0, 0], [0.6, 0], [1.1, 0.9], [3, 0.9], [3.7, 0], [10, 0]]),
        TRK("vapour_b", "y", [[0, 236], [1.5, 226], [4.5, 86], [10, 86]]), TRK("vapour_b", "opacity", [[0, 0], [1.5, 0], [2, 0.9], [3.9, 0.9], [4.5, 0], [10, 0]]),
        TRK("cloud", "scale", [[0, 0.3], [3, 0.3], [4.4, 1], [10, 1]]), TRK("cloud", "opacity", [[0, 0], [3, 0], [3.5, 1], [5.6, 1], [6.3, 0], [10, 0]]), TRK("cloud", "x", [[0, 120], [4.4, 120, "ease_in_out"], [6, 262], [10, 262]]),
        TRK("cloud_dark", "x", [[0, 120], [4.4, 120, "ease_in_out"], [6, 262], [10, 262]]), TRK("cloud_dark", "opacity", [[0, 0], [5.2, 0], [6, 1], [7.6, 1], [8.8, 0], [10, 0]]),
        TRK("rain_a", "opacity", [[0, 0], [6, 0], [6.4, 1], [7.3, 1], [7.8, 0], [10, 0]]), TRK("rain_a", "y", [[0, 92], [6, 92], [7.8, 138], [10, 138]]), TRK("rain_b", "opacity", [[0, 0], [6.2, 0], [6.6, 1], [7.4, 1], [8, 0], [10, 0]]), TRK("rain_b", "y", [[0, 84], [6.2, 84], [8, 140], [10, 140]]),
        TRK("drop_one", "x", px), TRK("drop_one", "y", py), TRK("drop_one", "opacity", [[0, 1], [0.9, 1], [1.5, 0.35], [3.6, 0.35], [4.4, 1], [10, 1]]), TRK("drop_one", "scale", [[0, 1], [0.9, 1], [1.5, 0.6], [3.6, 0.6], [4.4, 0.7], [5.8, 0.7], [6.5, 1], [10, 1]]),
      ],
      cues: [
        cue("sea", 0, "The Sun warms this drop of sea water. Follow it!", "Nắng làm ấm giọt nước biển này. Em theo nó nhé!", "A drop of water at the top of the sea, under the Sun.", "Một giọt nước trên mặt biển, dưới nắng."),
        cue("vapour", 2.6, "It becomes vapour, shown as dots. Real vapour is invisible.", "Nó thành hơi nước, vẽ bằng chấm. Hơi nước thật, mắt không thấy được.", "Pale dots rise from the sea. They stand for water vapour.", "Những chấm mờ bay lên từ biển, thay cho hơi nước.", 3.5),
        cue("cloud", 4.4, "Up high, it cools. Tiny drops make a cloud.", "Lên cao, nó lạnh đi. Nhiều giọt li ti tụ thành mây.", "A white cloud has formed high above the sea.", "Một đám mây trắng hiện ra trên cao.", 3),
        cue("rain", 7.2, "The drops grow big. They fall as rain.", "Giọt nước to dần, rồi rơi xuống thành mưa.", "A dark cloud rains on the mountain.", "Đám mây xám đổ mưa xuống núi.", 4),
        cue("river", 8.9, "The river carries it back to the sea.", "Dòng sông đưa nó trở về biển.", "The drop runs down the river, toward the sea.", "Giọt nước trôi theo dòng sông, về phía biển.", 3.5),
        cue("again", 10, "Now it can start again. This is the water cycle.", "Giờ nó lại bắt đầu. Đó là vòng tuần hoàn của nước.", "The drop is back in the sea.", "Giọt nước đã về tới biển.", 2.5),
      ],
      predict: {
        question: tx("Where does the water in rain come from?", "Nước mưa từ đâu mà có?"),
        options: [opt("new", "The sky makes new water", "Trời tạo ra nước mới", "A cloud making sparkles", "Đám mây với những ngôi sao nhỏ"), opt("sea", "Seas, rivers and lakes", "Biển, sông và hồ", "The Sun over the sea", "Mặt Trời trên mặt biển", true), opt("smoke", "Smoke from the ground", "Khói bay lên từ mặt đất", "Smoke rising from a fire", "Khói bay lên từ đống lửa")],
        explanation_correct: tx("Yes! It is the same water, going round and round.", "Đúng rồi! Vẫn là nước đó, đi vòng mãi."),
        explanation_wrong: tx("Not quite, and that is fine. Rain is old water from seas and lakes, not smoke.", "Chưa đúng, không sao. Mưa là nước cũ từ biển, sông, hồ, không phải khói."),
      },
    },
  };
}

// ========================================================================== 6. NÚI LỬA (be-mat-trai-dat/04)
// t: 10 nhịp. Núi cắt đôi: hồ mác-ma, ống dẫn. Tờ đá có lỗ khoét; mác-ma trượt lên phía SAU tờ đá. Không nói mảng, không nói lõi; mác-ma không từ giữa Trái Đất.
function volcano() {
  const cx = 180;
  const cone = "M6 178 L84 170 L118 144 L150 96 L164 76 L196 76 L212 98 L244 146 L280 170 L354 176 L354 292 L6 292 Z";
  const pipe = "M171 60 L189 60 L188 120 L192 160 L188 200 L194 236 L166 236 L173 200 L169 160 L173 120 Z";
  const room = blob([[112, 246], [128, 226], [160, 216], [200, 216], [236, 228], [250, 248], [232, 268], [190, 276], [146, 272]]);
  const bubbles = (seed) => { const r = rng(seed); let s = ""; for (let i = 0; i < 9; i++) s += Ci((r() - 0.5) * 90, (r() - 0.5) * 30, 2 + r() * 2.6, T.vang_hoe_light); return g(s, "paperCut"); };
  const flowL = "M168 70 C156 80 156 82 146 95 C134 112 126 128 112 142 C102 152 92 162 80 167 C70 171 60 171 50 172 C58 182 78 182 92 177 C108 170 118 160 128 150 C140 136 150 116 160 104 C166 96 172 92 176 80 Z";
  const flowR = "M192 70 C204 80 206 84 216 96 C228 112 236 130 250 144 C260 154 272 164 286 168 C296 171 306 171 314 173 C306 183 286 182 272 177 C256 170 246 162 236 151 C224 137 214 118 204 106 C196 96 190 92 184 80 Z";
  const images = {
    sky: full(g(R(...ONE, C.day, 6), "paperD") + clipTo(ONE, g(P("M0 150 Q90 138 180 148 T372 140 L372 300 L0 300 Z", C.dayLow), "paperCut"))),
    ash: spr(150, 96, g(P(blob([[-14, 44], [-30, 22], [-58, 18], [-66, -8], [-44, -30], [-14, -26], [6, -42], [36, -32], [62, -18], [60, 8], [34, 20], [16, 24], [12, 44]]), C.ash)) + g(P(blob([[-34, 6], [-20, -12], [4, -10], [22, -20], [40, -6], [26, 8], [0, 6]]), mix(C.ash, T.giay_lom, 0.3)), "paperCut")),
    hollow: full(P(`M165 77 L195 77 L198 236 L162 236 Z`, C.rockDeep) + g(P(blob([[106, 246], [124, 220], [160, 211], [200, 211], [240, 224], [256, 248], [236, 273], [190, 281], [142, 277]]), C.lava), null)),
    magma_rise: spr(100, 200, g(P("M-9 -92 Q0 -100 9 -92 L16 -70 L24 -30 L44 92 L-44 92 L-24 -30 L-16 -70 Z", C.lava), "paperCut") + g(P("M-3.6 -84 L3.6 -84 L5 60 L-5 60 Z", C.lavaHot), "paperCut")),
    bubbles: spr(110, 44, bubbles(7)),
    fountain: spr(90, 70, g(P(blob([[-9, 34], [-14, 8], [-34, -6], [-22, -12], [-8, -6], [-12, -28], [0, -34], [10, -26], [8, -6], [24, -14], [34, -4], [14, 8], [9, 34]]), C.lava)) + g(P(blob([[-4, 34], [-6, 6], [-4, -16], [4, -16], [6, 6], [4, 34]]), C.lavaHot), "paperCut") + g(Ci(-30, -22, 3.4, C.lava) + Ci(28, -26, 3, C.lava) + Ci(16, -32, 2.2, C.lavaHot))),
    rock: full(`<defs><mask id="hole" maskUnits="userSpaceOnUse" x="0" y="0" width="360" height="300"><rect width="360" height="300" fill="#fff"/><path d="${pipe}" fill="#000"/><path d="${room}" fill="#000"/></mask></defs>` + clipTo(ONE, g(`<g mask="url(#hole)">${P(cone, C.rock)}</g>`, "paperD") + g(`<g mask="url(#hole)">${P("M6 214 Q90 204 180 213 T354 212 L354 292 L6 292 Z", C.rockDark)}</g>`, "paperCut") + g(P("M6 180 L84 172 L108 154 L116 156 L92 182 L6 192 Z M354 178 L280 172 L254 154 L246 157 L272 184 L354 190 Z", C.landDark), "paperCut"))),
    flow_near: full(`<defs><clipPath id="near"><rect x="100" y="60" width="160" height="62"/></clipPath></defs>` + g(`<g clip-path="url(#near)">${P(flowL, C.lava) + P(flowR, C.lava)}</g>`)),
    flow_far: full(g(P(flowL, C.lava) + P(flowR, C.lava)) + g(P("M168 80 C158 90 150 102 142 114 C130 130 118 148 98 162 L84 171 C104 168 120 154 132 138 C144 122 156 102 171 86 Z M192 80 C202 92 212 106 220 118 C232 134 244 152 264 165 L280 172 C258 169 242 154 230 139 C218 122 204 104 189 86 Z", C.lavaHot), "paperCut")),
    new_rock: full(g(P(flowL, mix(T.than_tre, T.cham, 0.25)) + P(flowR, mix(T.than_tre, T.cham, 0.25))) + g(P("M150 100 L138 118 L145 120 Z M120 142 L104 158 L116 156 Z M212 102 L224 120 L217 122 Z M242 146 L258 160 L247 159 Z", mix(T.than_tre, T.giay_lom, 0.3)), "paperCut")),
    guess_deep: card(C.rock, g(R(-46, -46, 92, 30, C.day), null) + g(P(blob([[-34, 20], [-14, 8], [12, 8], [34, 20], [22, 36], [-20, 36]]), C.lava)) + g(P("M-5 12 L-4 -16 L4 -16 L5 12 Z", C.lavaHot)) + g(P("M-46 -14 L46 -14 L46 -10 L-46 -10 Z", C.landDark), "paperCut")),
    guess_fire: card(C.dusk, g(P("M-60 60 L-10 -14 L10 -14 L60 60 Z", C.rockDark)) + g(P("M-20 -4 C-26 -20 -8 -24 -10 -40 C6 -32 4 -22 12 -30 C24 -14 20 -6 14 0 Z", T.vang_hoe)) + g(P("M-8 -4 C-12 -14 0 -16 0 -26 C8 -18 10 -10 6 -2 Z", T.do_son), "paperCut")),
    guess_core: card(C.space, move(0, 0, g(Ci(0, 0, 38, C.sea), "paperD") + g(Ci(0, 0, 33, C.rock)) + g(Ci(0, 0, 14, C.lavaHot)) + g(P("M-3 -10 L-4 -38 L4 -38 L3 -10 Z", C.lava)))),
  };
  return {
    id: "volcano", topic: tx("Earth's surface", "Bề mặt Trái Đất"), order: 4, lesson: tx("Volcanoes", "Núi lửa"), path: "be-mat-trai-dat/04-nui-lua", images,
    block: {
      type: "motion_scene", version: 1, min_app_version: "0.5.0", after_group: "explore_erupt", title: tx("Inside a volcano", "Bên trong núi lửa"), frame: { width: W, height: H },
      axis: { unit: "stage", min: 0, max: 10, label: tx("From magma to new rock", "Từ mác-ma tới đá mới") },
      layers: [
        IMG("sky", ...FULL), IMG("ash", cx, 54, 150, 96, { opacity: 0, scale: 0.4 }), IMG("hollow", ...FULL), IMG("magma_rise", cx, 236, 100, 200, { scale: 0.26 }), IMG("bubbles", cx, 262, 110, 44, { opacity: 0 }),
        IMG("fountain", cx, 60, 90, 70, { opacity: 0, scale: 0.4 }), IMG("rock", ...FULL), IMG("flow_near", ...FULL, { opacity: 0 }), IMG("flow_far", ...FULL, { opacity: 0 }), IMG("new_rock", ...FULL, { opacity: 0 }),
        LBL("lab_magma", 262, 246, "Magma", "Mác-ma"), LBL("lab_lava", 270, 130, "Lava", "Dung nham", { tone: "dark", opacity: 0 }), LBL("lab_rock", 44, 130, "New rock", "Đá mới", { tone: "dark", opacity: 0 }),
      ],
      tracks: [
        TRK("magma_rise", "scale", [[0, 0.26], [0.4, 0.26, "ease_in_out"], [3.4, 0.96], [4.6, 1], [8, 0.98], [10, 0.6]]), TRK("magma_rise", "y", [[0, 262 - 26], [0.4, 262 - 26, "ease_in_out"], [3.4, 262 - 96], [4.6, 262 - 100 + 8], [8, 262 - 90], [10, 262 - 60]]),
        TRK("bubbles", "opacity", [[0, 0.9], [3.4, 0.9], [8, 0.6], [10, 0.2]]), TRK("bubbles", "y", [[0, 254], [1.7, 246], [3.4, 254], [5.2, 246], [7, 254], [10, 258]]),
        TRK("fountain", "opacity", [[0, 0], [3.6, 0], [4, 1], [7.4, 1], [8.2, 0], [10, 0]]), TRK("fountain", "scale", [[0, 0.4], [3.6, 0.4], [5, 1], [6, 0.86], [6.8, 0.98], [8.2, 0.5], [10, 0.5]]), TRK("fountain", "y", [[0, 74], [3.6, 74], [5, 46], [6.8, 48], [8.2, 70], [10, 70]]),
        TRK("ash", "opacity", [[0, 0], [3.7, 0], [4.5, 0.95], [7.6, 0.9], [9.2, 0], [10, 0]]), TRK("ash", "scale", [[0, 0.3], [3.7, 0.3], [6.6, 0.88], [10, 0.92]]), TRK("ash", "x", [[0, 180], [4, 180], [10, 232]]),
        TRK("flow_near", "opacity", [[0, 0], [4.6, 0], [5.2, 1], [10, 1]]), TRK("flow_far", "opacity", [[0, 0], [5.6, 0], [6.8, 1], [10, 1]]), TRK("new_rock", "opacity", [[0, 0], [7.8, 0], [9.8, 1], [10, 1]]),
        TRK("lab_lava", "opacity", [[0, 0], [4.6, 0], [5, 1], [7.8, 1], [8.4, 0], [10, 0]]), TRK("lab_rock", "opacity", [[0, 0], [9, 0], [9.6, 1], [10, 1]]),
      ],
      cues: [
        cue("wait", 0, "Deep down, hot melted rock waits. This is magma.", "Sâu dưới đất, đá nóng chảy đang chờ. Đó là mác-ma.", "A volcano cut open. Glowing magma fills a space deep below.", "Núi lửa cắt đôi. Mác-ma đỏ rực nằm ở khoang sâu bên dưới."),
        cue("rise", 3.4, "It pushes up, like toothpaste in a tube.", "Nó đẩy lên, như kem đánh răng trong tuýp.", "Magma has climbed up the pipe, close to the top.", "Mác-ma đã dâng lên trong ống, gần tới miệng núi.", 4),
        cue("burst", 5, "It bursts out! Now we call it lava.", "Nó phun ra ngoài! Giờ ta gọi nó là dung nham.", "Lava shoots out of the top, with a cloud of ash.", "Dung nham phun lên từ miệng núi, kèm đám tro.", 2.5),
        cue("flow", 7.2, "Hot lava flows down the sides.", "Dung nham nóng chảy xuống hai bên sườn núi.", "Two streams of lava run down the mountain.", "Hai dòng dung nham chảy xuống sườn núi.", 3.5),
        cue("rock", 10, "It cools and goes hard. Now it is new rock!", "Nó nguội đi và cứng lại. Thành đá mới rồi!", "The streams are now dark, hard rock. The mountain is bigger.", "Hai dòng chảy giờ là đá cứng, sẫm màu. Núi to hơn một chút.", 4),
      ],
      predict: {
        question: tx("Where does the hot lava come from?", "Dung nham nóng từ đâu mà ra?"),
        options: [opt("fire", "The mountain is on fire", "Ngọn núi đang cháy", "Flames on a mountain", "Lửa cháy trên ngọn núi"), opt("deep", "Under the volcano", "Bên dưới núi lửa", "Melted rock under the ground", "Đá nóng chảy dưới mặt đất", true), opt("core", "The very centre of Earth", "Chính giữa Trái Đất", "A pipe from Earth's centre", "Đường ống từ giữa Trái Đất")],
        explanation_correct: tx("Yes! Hot melted rock waits under the volcano, then pushes up.", "Đúng rồi! Đá nóng chảy chờ bên dưới núi lửa, rồi đẩy lên."),
        explanation_wrong: tx("Not quite, and that is fine. Nothing is burning. Rock melted below the volcano, not at Earth's centre.", "Chưa đúng, không sao. Không có gì cháy cả. Đá nóng chảy nằm dưới núi lửa, không phải ở chính giữa Trái Đất."),
      },
    },
  };
}

/** alt EN/VI của từng lớp (VoiceOver không đọc lớp, chỉ để đăng ký ảnh) và ghi chú `>` trong bài. */
const META = {
  daynight: { alts: {"bg_panels": ["Two panels: space and the sky at the house", "Hai tờ nền: vũ trụ và bầu trời ở ngôi nhà"], "sun_arc": ["The Sun on the left", "Mặt Trời ở bên trái"], "earth_spin": ["Earth from above, with a yellow house", "Trái Đất nhìn từ trên xuống, có ngôi nhà vàng"], "earth_shade": ["The dark half of Earth", "Nửa tối của Trái Đất"], "sky_day": ["A blue day sky", "Bầu trời ban ngày màu xanh"], "sky_dusk": ["An orange sky", "Bầu trời màu cam"], "sun_sky": ["The Sun in the sky", "Mặt Trời trên bầu trời"], "ground": ["Green ground", "Mặt đất xanh"], "ground_night": ["Dark ground", "Mặt đất lúc tối"], "house_big": ["A house with a yellow roof", "Ngôi nhà mái vàng"], "window_lit": ["A lit window", "Ô cửa sổ sáng đèn"]}, notes: ["SK-195 (Duy duyệt bản HTML 23/12, nháp AI): cảnh đứng **sau ô Quả cầu, trước ô Tự quay**: bé đoán vì sao trời tối, xem, rồi mới đọc câu giải thích. Hai góc nhìn chạy cùng lúc: bên trái Trái Đất nhìn từ trên xuống, bên phải bầu trời ở đúng ngôi nhà vàng (cùng ngôi nhà ở ví dụ ba ô Tự quay).", "Giữ luật \"Không dạy\": không trục, không chiều quay, không giờ, không múi giờ. Lời nói Mặt Trời \"như lặn xuống\", không nói Mặt Trời đi.", "[CẦN KIỂM] Nhìn từ phía bắc, Trái Đất quay ngược chiều kim đồng hồ; bầu trời bên phải nhìn về phía nam nên Mặt Trời đi từ trái sang phải."] },
  year: { alts: {"bg_panels": ["Space with three orbits, and a side panel", "Vũ trụ có ba đường đi, và một tờ bên cạnh"], "sun_mid": ["The Sun in the middle", "Mặt Trời ở giữa"], "start_flag": ["A small red flag at the start", "Lá cờ đỏ nhỏ ở chỗ bắt đầu"], "planet_in": ["A yellow planet on the inner path", "Hành tinh màu vàng ở vòng trong"], "planet_out": ["A red planet on the outer path", "Hành tinh màu đỏ ở vòng ngoài"], "earth_spin": ["Earth", "Trái Đất"], "earth_shade": ["The dark half of Earth", "Nửa tối của Trái Đất"], "cake_one": ["A cake with one candle", "Bánh có một ngọn nến"], "cake_two": ["A cake with two candles", "Bánh có hai ngọn nến"], "month_wheel": ["A wheel with twelve parts", "Vòng tròn chia mười hai phần"], "month_hand": ["A red hand on the wheel", "Kim đỏ trên vòng tròn"]}, notes: ["SK-195 (Duy duyệt bản HTML 23/12, nháp AI): cảnh đứng **sau ô Quỹ đạo, trước ô Một năm**: bé đoán đi hết một vòng mất bao lâu rồi xem.", "Giữ luật \"Không dạy\": không trục nghiêng, không vì sao có mùa, không trọng lực, không tên hai hành tinh kia, không chiều đi. Không đúng tỉ lệ: Trái Đất tự quay 12 vòng trong hình (thật khoảng 365), nên lời không đếm vòng."] },
  eclipse: { alts: {"bg_panels": ["Space from above and a night sky", "Vũ trụ nhìn từ trên xuống và trời đêm"], "earth_top": ["Earth from above", "Trái Đất nhìn từ trên xuống"], "moon_shadow": ["The Moon's shadow reaching Earth", "Bóng Mặt Trăng chạm tới Trái Đất"], "moon_top": ["The Moon from above", "Mặt Trăng nhìn từ trên xuống"], "moon_top_dark": ["The Moon inside Earth's shadow", "Mặt Trăng ở trong bóng Trái Đất"], "moon_full": ["A full Moon", "Trăng tròn"], "moon_cover": ["Earth's shadow on the Moon", "Bóng Trái Đất trên Mặt Trăng"], "moon_red": ["A dark red Moon", "Mặt Trăng đỏ sẫm"], "card_sun": ["The Sun in the day sky", "Mặt Trời trên trời ban ngày"], "sun_cover": ["The Moon in front of the Sun", "Mặt Trăng ở trước Mặt Trời"], "sun_total": ["A dark Sun with a bright ring", "Mặt Trời tối, có vành sáng"]}, notes: ["SK-195 (Duy duyệt bản HTML 23/12, nháp AI): cảnh đứng **sau ô Đường đi của Mặt Trăng, trước ô Nhật thực, Nguyệt thực**. Ý duy nhất: ai đứng ở giữa. Lời giải thích nói \"không phải tháng nào cũng có\", không giải thích vì sao; không \"điềm báo\", không chuyện dân gian.", "Hình không đúng tỉ lệ (ví dụ hai ô trước đã nói). Đĩa Mặt Trời ở ô trời ngày không có tia để thấy rõ miếng bị che.", "[CẦN KIỂM] Nhìn về phía nam: Mặt Trăng đi từ phải sang trái qua Mặt Trời; khi nguyệt thực, bóng ăn vào từ mép trái."] },
  shadow: { alts: {"sky_day": ["A blue day sky", "Bầu trời ban ngày"], "sky_dusk": ["An orange sky", "Bầu trời màu cam"], "sun_sky": ["The Sun", "Mặt Trời"], "ground": ["Green ground", "Mặt đất xanh"], "shadow_e": ["The tree's shadow to the right", "Bóng cây ngả sang phải"], "shadow_w": ["The tree's shadow to the left", "Bóng cây ngả sang trái"], "cover_left": ["Ground on the left", "Mặt đất bên trái"], "cover_right": ["Ground on the right", "Mặt đất bên phải"], "base_shade": ["A small shadow under the tree", "Chút bóng dưới gốc cây"], "tree": ["A tree", "Một cái cây"], "dim": ["Ground getting dark", "Mặt đất tối dần"]}, notes: ["SK-195 (Duy duyệt bản HTML 23/12, nháp AI): cảnh đứng **sau ô Đường đi của Mặt Trời, trước ô Mặt Trời thấp, Mặt Trời cao**. Chiều dài bóng tính từ đường thẳng Mặt Trời, ngọn cây, mặt đất, không vẽ áng chừng.", "Giữ luật \"Không dạy\": không mùa, không vĩ độ. Hình câu đoán chỉ cho thấy chỗ Mặt Trời, không vẽ bóng, để không lộ đáp án."] },
  water: { alts: {"sky": ["A blue sky", "Bầu trời xanh"], "sun_sky": ["The Sun", "Mặt Trời"], "sea_back": ["The sea", "Biển"], "vapour": ["Pale dots for water vapour", "Chấm mờ thay cho hơi nước"], "vapour_b": ["Pale dots for water vapour", "Chấm mờ thay cho hơi nước"], "land": ["A mountain with a river to the sea", "Ngọn núi có dòng sông chảy ra biển"], "rain_a": ["Falling rain", "Mưa đang rơi"], "rain_b": ["Falling rain", "Mưa đang rơi"], "cloud": ["A white cloud", "Đám mây trắng"], "cloud_dark": ["A dark rain cloud", "Đám mây mưa màu xám"], "sea_front": ["Waves in front", "Sóng biển phía trước"], "drop_one": ["One drop of water", "Một giọt nước"]}, notes: ["SK-195 (Duy duyệt bản HTML 23/12, nháp AI): cảnh đứng **sau ô Hơi nước và giọt nước, trước các ô từng bước**: bé theo một giọt nước đi trọn vòng rồi mới đọc từng bước.", "Hơi nước không nhìn thấy được: chấm mờ chỉ là hình thay, lời nói rõ. Giữ luật \"Không dạy\": không hơi nước từ lá cây, không vì sao lên cao thì lạnh, không chữ \"precipitation\", không phần trăm."] },
  volcano: { alts: {"sky": ["A blue sky", "Bầu trời xanh"], "ash": ["A cloud of ash", "Đám tro bụi"], "hollow": ["The pipe inside the volcano", "Đường ống trong núi lửa"], "magma_rise": ["Glowing magma", "Mác-ma đỏ rực"], "bubbles": ["Bubbles in the magma", "Bọt trong mác-ma"], "fountain": ["Lava shooting up", "Dung nham phun lên"], "rock": ["A volcano cut open", "Núi lửa cắt đôi"], "flow_near": ["Lava near the top", "Dung nham gần miệng núi"], "flow_far": ["Lava flowing down", "Dung nham chảy xuống"], "new_rock": ["Dark new rock", "Đá mới sẫm màu"]}, notes: ["SK-195 (Duy duyệt bản HTML 23/12, nháp AI): cảnh đứng **sau ô Núi lửa (hỏi \"nó từ đâu ra?\"), trước ô Mác-ma**. \"Kem đánh răng trong tuýp\" là so sánh của chính ô Mác-ma.", "Không nói mảng. Lựa chọn \"Chính giữa Trái Đất\" là ý sai hay gặp, lời giải thích gạt đi. Khoang mác-ma vẽ gần mặt đất hơn thật."] },
};

export const SCENES = [dayNight(), oneYear(), eclipses(), shadowDay(), waterCycle(), volcano()].map((s) => ({ ...s, ...META[s.id] }));

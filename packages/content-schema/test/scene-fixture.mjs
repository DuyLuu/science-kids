// SK-188: a minimal valid motion_scene (the moon of a month), for the schema tests. Not content:
// the real scenes live in content/ (content-editor) and are written in markdown.
const s = (en, vi) => ({ en, vi });
const uuid = (n) => `00000000-0000-4000-8000-${String(n).padStart(12, "0")}`;
const img = (alt) => ({ alt: s(alt, alt), brief: `Ảnh ${alt}` });

/** after_group: key of a group of the lesson's explore_groups (the valid sample has explore_carb). */
export function moonScene(afterGroup = "explore_carb") {
  return {
    id: uuid(900),
    key: "moon_scene",
    type: "motion_scene",
    version: 1,
    after_group: afterGroup,
    title: s("The Moon in a month", "Mặt Trăng trong một tháng"),
    frame: { width: 360, height: 300 },
    axis: { unit: "day", min: 0, max: 29.5, label: s("One trip, about a month", "Một vòng, khoảng một tháng") },
    layers: [
      { key: "sky", kind: "image", image: img("A night sky"), x: 180, y: 150, w: 360, h: 300 },
      { key: "moon", kind: "primitive", shape: "lit_disc", color: "giay", dark_color: "cham_deep", x: 270, y: 150, w: 90, h: 90, angle: 0 },
    ],
    tracks: [{ key: "moon_angle", layer: "moon", prop: "angle", frames: [{ t: 0, v: 0 }, { t: 29.5, v: 360 }] }],
    cues: [
      { key: "c1", t: 0, say: s("We cannot see the Moon.", "Ta không thấy Mặt Trăng."), alt: s("A dark sky.", "Bầu trời tối.") },
      { key: "c2", t: 7.4, say: s("A half Moon shines.", "Nửa Mặt Trăng sáng."), alt: s("A half Moon on the right.", "Nửa vầng trăng ở bên phải.") },
      { key: "c3", t: 14.75, say: s("Now we see it all.", "Giờ ta thấy cả vầng trăng."), alt: s("A round Moon.", "Vầng trăng tròn.") },
    ],
    predict: {
      question: s("What will the Moon look like?", "Mặt Trăng sẽ trông thế nào?"),
      options: [
        { key: "opt_same", label: s("Always round", "Luôn tròn"), image: img("A round Moon") },
        { key: "opt_change", label: s("Its shape changes", "Hình của nó đổi"), image: img("Moon shapes"), correct: true },
      ],
      explanation_correct: s("Yes! We see more or less of its lit side.", "Đúng! Ta thấy nhiều hay ít phần được chiếu sáng."),
      explanation_wrong: s("Not yet, that is fine. We see more or less of its lit side.", "Chưa đúng, không sao. Ta thấy nhiều hay ít phần được chiếu sáng."),
    },
  };
}

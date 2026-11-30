---
topic: audit-mau
slug: nhen-va-oc
order: 3
archived: false
---

## Tiêu đề
en: Spiders and snails
vi: Nhện và ốc

## Ý chính
1.en: Spiders spin silk webs.
1.vi: Nhện giăng tơ thành lưới.
2.en: Snails carry shells on their backs.
2.vi: Ốc mang vỏ trên lưng.
3.en: Bats sleep upside down in caves.
3.vi: Dơi ngủ treo ngược trong hang.

## Khởi động

### w1
format: single_choice
dok: 1
recall_from.kind: lesson
recall_from.lesson: audit-mau/cao-va-soc
prompt.en: Which animal digs a den under a tree?

#### option w1_fox
correct: true
label.en: fox

#### option w1_fish
correct: false
label.en: fish

### w2
format: true_false
dok: 1
recall_from.kind: lesson
recall_from.lesson: audit-mau/cao-va-soc
prompt.en: Deer eat grass.
answer: true

## Học

## Chơi

### tray
type: sort_into_groups
prompt.en: Sort the small animals.

#### group tray_silk
label.en: Spins a silk web

#### group tray_shell
label.en: Spins no web

#### item tray_spider
label.en: Spider
group: tray_silk

#### item tray_garden_spider
label.en: Garden spider
group: tray_silk

#### item tray_snail
label.en: Snail
group: tray_shell

#### item tray_sea_snail
label.en: Sea snail
group: tray_shell

## Quiz

### q1
format: true_false
dok: 1
prompt.en: Spiders spin webs.
answer: true

### q2
format: single_choice
dok: 1
prompt.en: Which animal spins silk?

#### option q2_spider
correct: true
label.en: spider

#### option q2_cow
correct: false
label.en: cow

### q3
format: true_false
dok: 1
prompt.en: Snails carry shells.
answer: true

### q4
format: order_sequence
dok: 2
prompt.en: How does a bat spend its day? Tap in order.
answer: q4_out, q4_hunt, q4_sleep

#### item q4_sleep
label.en: bat sleeps upside down in a cave

#### item q4_out
label.en: bat flies out

#### item q4_hunt
label.en: bat hunts

### q5
format: single_choice
dok: 2
prompt.en: Which animal carries a shell on its back?

#### option q5_snail
correct: true
label.en: snail

#### option q5_spider
correct: false
label.en: spider

#### option q5_bat
correct: false
label.en: bat

### q6
format: single_choice
dok: 2
misconception: spiders_are_insects
prompt.en: Which one spins a silk web?

#### option q6_spider
correct: true
label.en: spider

#### option q6_bee
correct: false
label.en: bee

## Từ vựng

### spider
tier: core
term.en: spider

### snail
tier: core
term.en: snail

## Thưởng

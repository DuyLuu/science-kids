---
topic: audit-mau
slug: cu-va-ong
order: 1
archived: false
---

## Tiêu đề
en: Owls and bees
vi: Cú và ong

## Ý chính
1.en: Owls hunt mice at night.
1.vi: Cú săn chuột vào ban đêm.
2.en: Bees make honey in hives.
2.vi: Ong làm mật trong tổ.
3.en: Frogs croak near ponds.
3.vi: Ếch kêu gần ao.

## Khởi động

### w1
format: single_choice
dok: 1
recall_from.kind: prior_knowledge
prompt.en: Which one can fly?

#### option w1_bird
correct: true
label.en: bird

#### option w1_cow
correct: false
label.en: cow

### w2
format: true_false
dok: 1
recall_from.kind: prior_knowledge
prompt.en: A fish lives in water.
answer: true

## Học

## Quiz

### q1
format: single_choice
dok: 1
prompt.en: Which bird hunts at night?

#### option q1_owl
correct: true
label.en: owl

#### option q1_duck
correct: false
label.en: duck

### q2
format: true_false
dok: 1
prompt.en: Owls hunt mice.
answer: true

### q3
format: single_choice
dok: 1
prompt.en: Where do bees make honey?

#### option q3_hive
correct: true
label.en: in a hive

#### option q3_nest
correct: false
label.en: in a nest

### q4
format: order_sequence
dok: 2
prompt.en: Put the owl's night in order.
answer: q4_wake, q4_hunt, q4_sleep

#### item q4_hunt
label.en: owl hunts mice

#### item q4_sleep
label.en: owl sleeps

#### item q4_wake
label.en: owl wakes up

### q5
format: single_choice
dok: 2
prompt.en: Which insect makes honey in a hive?

#### option q5_bee
correct: true
label.en: bee

#### option q5_ant
correct: false
label.en: ant

### q6
format: true_false
dok: 2
misconception: honey_from_leaves
prompt.en: Bees make honey from leaves.
answer: false

## Từ vựng

### owl
tier: core
term.en: owl

### honey
tier: core
term.en: honey

### hive
tier: extra
term.en: hive

## Thưởng

---
topic: audit-mau
slug: cao-va-soc
order: 2
archived: false
---

## Tiêu đề
en: Foxes and squirrels
vi: Cáo và sóc

## Ý chính
1.en: Foxes dig dens under trees.
1.vi: Cáo đào hang dưới gốc cây.
2.en: Squirrels store nuts for winter.
2.vi: Sóc trữ hạt cho mùa đông.
3.en: Deer eat grass and leaves.
3.vi: Hươu ăn cỏ và lá.

## Khởi động

### w1
format: single_choice
dok: 1
recall_from.kind: lesson
recall_from.lesson: audit-mau/cu-va-ong
prompt.en: Which bird hunts mice at night?

#### option w1_owl
correct: true
label.en: owl

#### option w1_hen
correct: false
label.en: hen

### w2
format: true_false
dok: 1
recall_from.kind: lesson
recall_from.lesson: audit-mau/cu-va-ong
prompt.en: Bees keep honey in a hive.
answer: true

## Học

## Chơi

### tray
type: sort_into_groups
prompt.en: Where does each animal live?

#### group tray_den
label.en: Den

#### group tray_tree
label.en: Tree

#### item tray_fox
label.en: Fox
group: tray_den

#### item tray_rabbit
label.en: Rabbit
group: tray_den

#### item tray_squirrel
label.en: Squirrel
group: tray_tree

#### item tray_owl
label.en: Owl
group: tray_tree

## Quiz

### q1
format: single_choice
dok: 1
prompt.en: Which animal digs a den?

#### option q1_fox
correct: true
label.en: fox

#### option q1_duck
correct: false
label.en: duck

### q2
format: true_false
dok: 1
prompt.en: A fox digs a den under a tree.
answer: true

### q3
format: single_choice
dok: 1
prompt.en: What do deer eat?

#### option q3_grass
correct: true
label.en: grass and leaves

#### option q3_fish
correct: false
label.en: fish

### q4
format: order_sequence
dok: 2
prompt.en: How does a squirrel get ready for winter? Tap in order.
answer: q4_find, q4_store, q4_eat

#### item q4_store
label.en: store nuts

#### item q4_eat
label.en: eat nuts in winter

#### item q4_find
label.en: find nuts

### q5
format: single_choice
dok: 2
prompt.en: Which animal stores nuts for winter?

#### option q5_squirrel
correct: true
label.en: squirrel

#### option q5_deer
correct: false
label.en: deer

### q6
format: true_false
dok: 2
misconception: foxes_live_in_trees
prompt.en: Foxes dig dens in trees.
answer: false

## Từ vựng

### fox
tier: core
term.en: fox

### nut
tier: core
term.en: nut

## Thưởng

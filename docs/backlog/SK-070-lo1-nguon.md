# SK-070 lô 1 · Nguồn của câu `fact` (đã chốt 25/11)

Nháp do AI soạn (content-editor), 25/11. Bản đầu (đề xuất, chưa mở) do content-editor viết; agent có web mở mọi link ngày 25/11, kết quả gốc ở scratchpad của phiên chính (`sk070-lo1-nguon-1.md`, `sk070-lo1-nguon-2.md`). Content-editor chốt dòng `[CẦN KIỂM]` trong bài theo kết quả đó.

Tổng: 62 dòng (60 `fact`, 2 câu khác ở #4). **55 khớp không đổi câu, 1 đỡ một phần không đổi câu (cho cá cảnh, chim cảnh ăn), 6 câu đổi** (thỏ, cá, cua, nhựa vì nguồn; bọt biển, ao cho sát nguồn hơn; câu cua mới vẫn ghi "đỡ một phần"). Không còn dòng "chưa mở".

Cột "Kết quả": khớp · đỡ một phần · đổi câu (câu cũ → câu mới ở SK-070 mục "Chốt nguồn 25/11"). Link ghi ở đây là link **đã mở được**; link đề xuất hỏng hay bị chặn ghi ở cuối file.

## *Sinh vật sống ở đâu?*

| Bài · ô | `fact.en` (chốt) | Kết quả | Link đã mở |
| --- | --- | --- | --- |
| 1 · `explore_people` | You breathe air, even when you sleep. | khớp (ghép hai trang NIH) | https://www.nhlbi.nih.gov/health/lungs/body-controls-breathing · https://www.nichd.nih.gov/health/topics/factsheets/sleep |
| 1 · `explore_animals` | Chicks walk and peck on their first day. | khớp | https://www.vet.cornell.edu/about-us/news/20251027/mother-nature-didnt-put-all-her-eggs-same-basket |
| 1 · `explore_plants` | A thirsty plant droops until it gets water. | khớp | https://gardeningsg.nparks.gov.sg/gardening-resource-library/wilting/ |
| 1 · `explore_things` | A ball bounces, but it never eats. | khớp (ghi chú: không nói bóng tự di chuyển) | https://desertmuseum.org/wbs/docs/Kindergarten_Unit_1_Vocabulary_Cards.pdf · https://www.nps.gov/common/uploads/teachers/lessonplans/3rd%20Lesson%20Plan%20Living,%20Non-Living.pdf |
| 2 · `explore_animals_move` | Egrets can walk in water and fly. | khớp | https://www.audubon.org/field-guide/bird/great-egret |
| 2 · `explore_slow_plants` | Vine tips circle slowly to grab something. | khớp (đổi chữ theo tester lô 1, cùng nguồn) | https://www-archiv.fdm.uni-hamburg.de/b-online/e32/32e.htm |
| 2 · `explore_sensitive` | Its stem hides tiny, sharp thorns. | khớp | https://www.business.qld.gov.au/industries/farms-fishing-forestry/agriculture/land-management/health-pests-weeds-diseases/weeds-diseases/invasive-plants/other/common-sensitive-plant |
| 2 · `explore_not_alive` | Rivers move too, but are not alive. | khớp (ghép ba trang) | NPS Zion PDF (dòng 1 · `explore_things`) · https://water.usgs.gov/edu/watercycle-kids-adv.html · https://education.nationalgeographic.org/resource/resource-library-abiotic-factor/ |
| 3 · `explore_alive` | Leaves turn to face the light. | khớp | https://libanswers.nybg.org/faq/222884 |
| 3 · `explore_dead` | Worms pull dry leaves underground. | khớp | https://mdc.mo.gov/discover-nature/field-guide/earthworms · https://askdruniverse.wsu.edu/2021/05/14/worms-2/ |
| 3 · `explore_never` | Stones get smooth as water rolls them. | khớp | https://www.nps.gov/media/video/view.htm?id=27C873CB-155D-451F-6707380D4C1BBE6B · https://www.nps.gov/grsm/learn/nature/geology.htm |
| 4 · `explore_pond` | Pond plants give tadpoles a place to hide. | đổi câu (frogs → tadpoles, sát nguồn) | https://www.rhs.org.uk/ponds/wildlife-ponds · https://www.nps.gov/keaq/learn/nature/pond-ecosystem.htm |
| 4 · `explore_forest` | Doucs climb tall trees to eat leaves. | khớp | https://animaldiversity.org/accounts/Pygathrix_nemaeus/ |
| 4 · `explore_sea` | Sea turtles swim up to breathe air. | khớp | https://www.fisheries.noaa.gov/species/green-turtle |
| 4 · `explore_mangrove` | Mudskippers can climb up mangrove roots. | khớp | https://www.aquarium.co.za/animals/mudskipper |
| 5 · `explore_pond_plants` | A lotus flower opens in the morning sun. | khớp | https://www.nparks.gov.sg/florafaunaweb/flora/8/4/8471 |
| 5 · `explore_dry_plants` | A cactus keeps water inside, like a bottle. | khớp (nguồn là xương rồng Mỹ) | https://www.nps.gov/orpi/learn/nature/saguaro-cactus.htm · https://www.nps.gov/sagu/learn/nature/saguaro.htm |
| 5 · `explore_salty_plants` | The sea flows in and out every day. | khớp | https://oceanservice.noaa.gov/facts/mangroves.html · https://oceanservice.noaa.gov/facts/tides.html |
| 5 · `explore_shade_plants` | Ferns are older than the dinosaurs. | khớp (mốc năm trong ghi chú sửa thành khoảng 350 triệu năm) | https://www.ga.gov.au/__data/assets/pdf_file/0006/189663/Algae-to-Zooxanthellae-Life-in-the-rock-record-Ferns_26.pdf · https://findanexpert.unimelb.edu.au/news/12942-tree-ferns-are-older-than-dinosaurs.-and-that's-not-even-the-most-interesting-thing-about-them |
| 6 · `explore_stone` | Earthworms have no eyes, but they feel light. | khớp | https://web.extension.illinois.edu/worms/anatomy/anatomy12.html · https://www.woodlandtrust.org.uk/blog/2019/04/do-worms-have-eyes/ |
| 6 · `explore_leaves` | Millipedes curl up tight to stay safe. | khớp | https://mdc.mo.gov/discover-nature/field-guide/millipedes |
| 6 · `explore_trunk` | Ants follow a smell trail to find food. | khớp | https://www.colorado.edu/today/node/54665 |
| 6 · `explore_wall` | Spiders and geckos hide in wall cracks. | khớp (ghép hai trang) | https://nhm.org/community-science-nhm/geckowatch/finding-and-photographing-geckos · https://extension.usu.edu/planthealth/ipm/notes_nuisance/crevice-weaving-spiders |
| 7 · `explore_rubbish` | Plastic can last a very, very long time. | đổi câu (bản cũ chỉ đỡ một phần); link blog NOAA có lúc hết giờ (504), link tutorial NOAA mở được và có câu đỡ | https://oceanservice.noaa.gov/education/tutorial-coastal/marine-debris/md03.html · https://blog.marinedebris.noaa.gov/node/372 |
| 7 · `explore_look` | Worms breathe through their skin. | khớp (bỏ "damp" theo tester lô 1) | https://web.extension.illinois.edu/worms/anatomy/anatomy10.html · https://www.woodlandtrust.org.uk/blog/2019/04/do-worms-have-eyes/ |
| 7 · `explore_wild_corner` | Some little bees make nests in bamboo tubes. | khớp | https://extensionpubs.unl.edu/publication/g2256/html/view · https://content.ces.ncsu.edu/what-is-a-bee-hotel |
| 7 · `explore_flowers` | Butterflies taste with their feet! | khớp | https://carleton.ca/biology/cu-faq/do-butterflies-really-taste-through-their-feet/ |

## *Gọi tên và nhóm động vật*

| Bài · ô | `fact.en` (chốt) | Kết quả | Link đã mở |
| --- | --- | --- | --- |
| 1 · `explore_animals` | A hen clucks to call chicks to food. | khớp | https://poultry.extension.org/articles/poultry-behavior/vocalization-of-chickens-in-small-and-backyard-poultry-flocks/ · https://extension.umd.edu/resource/relationships-between-chicken-vocalizations-and-health-behavior-and-welfare-fs-1177 |
| 1 · `explore_pets` | We feed pet fish and birds, too. | đỡ một phần (phần chim suy từ mục thức ăn) | https://www.rspca.org.uk/adviceandwelfare/pets/fish · https://www.rspca.org.uk/adviceandwelfare/pets/birds · https://www.rspca.org.uk/adviceandwelfare/pets/birds/diet |
| 1 · `explore_farm` | Buffaloes love to cool off in mud. | khớp | https://animaldiversity.org/accounts/Bubalus_bubalis/ |
| 1 · `explore_wild` | A douc finds all its food by itself. | khớp | https://animaldiversity.org/accounts/Pygathrix_nemaeus/ |
| 2 · `explore_fur` | A rabbit has thick fur under its feet. | đổi câu (ria thỏ không có nguồn); nguồn chính thêm 25/11 (lượt 3) vì rabbit.org có lúc hết giờ | https://pmc.ncbi.nlm.nih.gov/articles/PMC7152457 · phụ https://rabbit.org/treating-sore-hocks/ |
| 2 · `explore_milk` | Only a few mammals lay eggs. | khớp (đổi chữ theo tester lô 1: bản cũ chép ví dụ ba) | https://animals.sandiegozoo.org/animals/platypus · https://animaldiversity.org/accounts/Mammalia/ |
| 2 · `explore_big_small` | Baby dolphins drink milk under the water. | khớp (vế "dưới nước" chỉ ở trang SeaWorld) | https://seaworld.org/animals/all-about/bottlenose-dolphin/care-of-young/ · https://www.fisheries.noaa.gov/species/common-bottlenose-dolphin |
| 2 · `explore_people` | Tiny hairs cover almost all of your body. | khớp | https://kidshealth.org/en/kids/hair.html |
| 3 · `explore_birds` | Ducks spread oil on feathers to stay dry. | khớp (lưu ý chuyên môn về cấu tạo lông) | https://mdc.mo.gov/blogs/discover-nature-notes/water-ducks-back |
| 3 · `explore_no_fly` | Its wings work like paddles in water. | khớp | https://seaworld.org/animals/all-about/penguin/physical-characteristics/ · https://oceanservice.noaa.gov/facts/penguinsfly.html · https://www.antarctica.gov.au/about-antarctica/animals/penguins/ |
| 3 · `explore_reptiles` | Crocodiles are reptiles with big, tough scales. | khớp | https://animaldiversity.org/accounts/Crocodylia/ · https://animaldiversity.org/accounts/Crocodylus_siamensis/ |
| 3 · `explore_eggs` | Chicks peck their way out of eggs. | khớp | https://poultry.extension.org/articles/poultry-anatomy/avian-embryology |
| 4 · `explore_fish` | Most fish have no eyelids to close. | đổi câu (bản cũ chỉ đỡ một phần) | https://www.fisheries.noaa.gov/national/outreach-and-education/fun-facts-about-fascinating-fish |
| 4 · `explore_gills` | Water goes in its mouth, out its gills. | khớp | https://www.nps.gov/articles/blue-in-the-face-breathing-underwater.htm |
| 4 · `explore_amphibians` | Frogs lay soft, jelly-like eggs in water. | khớp (trang nói ếch bò Mỹ) | https://www.nps.gov/articles/000/american-bullfrogs-fast-facts.htm |
| 4 · `explore_tadpoles` | Tadpoles grow legs, then lose their tails. | khớp | https://www.houstonzoo.org/blog/metamorphosis-what-is-it/ |
| 5 · `explore_legs` | Snakes slide along with no legs at all. | khớp | https://animals.sandiegozoo.org/animals/snake |
| 5 · `explore_wings` | A bat flies with its hands! | khớp | https://www.nps.gov/subjects/bats/how-bats-fly.htm |
| 5 · `explore_fins` | Dolphins have fins, too, but they are mammals. | khớp | https://oceanservice.noaa.gov/facts/dolphin.html · https://www.fisheries.noaa.gov/species/common-bottlenose-dolphin |
| 5 · `explore_special` | An elephant's trunk smells and grabs food. | khớp | https://kids.nationalgeographic.com/animals/mammals/facts/african-elephant · https://animaldiversity.org/accounts/Elephas_maximus/ |
| 6 · `explore_food` | Hens even swallow tiny stones to grind food. | khớp | https://publications.mgcafe.uky.edu/sites/publications.ca.uky.edu/files/ASC203.pdf |
| 6 · `explore_plants` | Rabbits and elephants eat only plants, too. | khớp | https://nationalzoo.si.edu/animals/asian-elephant · https://animaldiversity.org/accounts/Oryctolagus_cuniculus/ |
| 6 · `explore_meat` | Crocodiles and egrets like to eat fish. | khớp (bỏ "both" theo tester lô 1) | https://virginiazoo.org/animal/siamese-crocodile/ · https://www.audubon.org/field-guide/bird/great-egret |
| 6 · `explore_both` | Bears eat both berries and fish. | khớp | https://www.nps.gov/subjects/bears/brown-bears.htm |
| 7 · `explore_backbone` | A snake's backbone has so many bones! | khớp | https://floridamuseum.ufl.edu/science/anatomy-of-a-burmese-python |
| 7 · `explore_insects` | Grasshoppers hear with ears on their tummies. | khớp | https://genent.cals.ncsu.edu/bug-bytes/senses/mechanoreceptors/ · https://genent.cals.ncsu.edu/insect-identification/order-orthoptera/family-acrididae/ |
| 7 · `explore_spiders` | Its silk web says: look, but never touch. | khớp | https://entomology.mgcafe.uky.edu/ef622 |
| 7 · `explore_crabs` | A crab's claws are not for walking. | đổi câu hai lần (bản hai "It walks on eight legs…" bị tester lô 1 chặn, LC1); khớp | https://animaldiversity.org/accounts/Chionoecetes_opilio/ · https://animaldiversity.org/accounts/Uca_pugilator/ |
| 7 · `explore_millipedes` | A centipede can bite, so never touch it. | khớp (đổi chữ theo tester lô 1) | https://entomology.mgcafe.uky.edu/ef647 |
| 8 · `explore_soft` | An octopus has three hearts. | khớp | https://www.montereybayaquarium.org/animals-the-ocean/animals-a-to-z/day-octopus · https://oceanservice.noaa.gov/news/feb26/undersea-creatures-valentines-day.html |
| 8 · `explore_spiny` | Like starfish, sea urchins walk on tiny feet. | khớp; nguồn thay 25/11 (lượt 3) vì Monterey Bay Aquarium chặn máy (405) | https://askabiologist.asu.edu/explore/sea-urchins-do-research · phụ https://aquarium.co.za/news/microscopic-marvel-a-very-close-look-at-sea-urchins |
| 8 · `explore_sponge` | Sponges have no mouth and no brain. | đổi câu (bỏ "eyes" cho sát nguồn) | https://oceanexplorer.noaa.gov/ocean-fact/what-is-a-carnivorous-sponge/ · https://www.nationalgeographic.com/science/article/simple-sponges-provide-clues-to-origin-of-nervous-system |
| 8 · `explore_jelly` | Keep away from jellyfish on the sand. | khớp (đổi chữ theo tester lô 1, sát câu NPS) | https://www.nps.gov/guis/learn/nature/jellyfish-and-siphonophores.htm · https://oceanservice.noaa.gov/hazards/beach-dangers/ |

## Câu khác (lượt sửa đầu ở #4)

| Bài · chỗ | Câu | Kết quả | Link đã mở |
| --- | --- | --- | --- |
| *Những nơi sống trên Trái Đất* 3 · từ `gibbon` | A gibbon has very long arms. | khớp | https://primate.wisc.edu/primate-info-net/pin-factsheets/pin-factsheet-white-cheeked-gibbon/ |
| *Những nơi sống trên Trái Đất* 2 · q4 (giải thích) | A seal swims with its flippers. | khớp | https://www.fisheries.noaa.gov/seals-sea-lions |

## Link đề xuất hỏng hay bị chặn (không dùng)

- 404: nhlbi …/how-lungs-work · NatGeo Education …/resource/abiotic-factor/ và …/resource/pond/ · neprimateconservancy …/red-shanked-douc.html · nps.gov/sagu/…/saguaro-cactus.htm · animaldiversity …/Lumbricus_terrestris/ · nps.gov/katm/…/bears.htm · extension.psu.edu/centipedes.
- 405: montereybayaquarium.org (purple sea urchin; tester lô 1). Hết giờ có lúc: rabbit.org, blog.marinedebris.noaa.gov (đã có nguồn khác mở được).
- 403 (chặn máy): allaboutbirds.org · fs.usda.gov · si.edu/spotlight/buginfo · xerces.org · loc.gov · nhm.ac.uk · chesapeakebay.net · sheddaquarium.org · australian.museum · espacepourlavie.ca.
- Khác: usgs.gov water-science-school (405) · bbc.co.uk không tải · Gutenberg (503) · extension.illinois.edu/eggs chuyển sang trang 4-H chung · kidshealth kids/lungs chuyển sang trang cho phụ huynh · ucmp.berkeley.edu, web.vims.edu (từ chối kết nối) · ipm.ucanr.edu (reset).

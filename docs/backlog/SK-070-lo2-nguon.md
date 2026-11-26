# SK-070 lô 2 · Nguồn của câu `fact` (đã chốt 26/11)

Nháp do AI soạn (content-editor), 26/11. Bản đầu (đề xuất, chưa mở) do content-editor viết. Ba agent có web mở mọi link ngày 26/11; kết quả gốc ở scratchpad của phiên chính (`sk070-lo2-nguon-1.md` cho #3, `-2.md` cho #5, `-3.md` cho #6). Content-editor chốt dòng `[CẦN KIỂM]` trong bài theo kết quả đó.

Tổng: 66 `fact`. **Khớp không đổi câu: 49. Đổi câu: 13** (nguồn đỡ một phần hoặc chữ lệch nguồn). **Giữ câu, đỡ một phần: 2** (5/5 `explore_tet`, 6/5 `explore_warn`). **Giữ câu, nguồn yếu hoặc là lời khuyên: 2** (3/3 `explore_start` nguồn hơi yếu; 6/4 `explore_taste` là lời khuyên an toàn). Không còn dòng "chưa mở".

**Cập nhật sau tester lô 2 (26/11):**
- Bốn câu đổi tiếp: 3/2 arrow, 5/4 rainy_season, 5/5 tet (chỉ đổi chữ), 6/3 breathe.
- Hai câu cần mở link mới đã được agent web mở (26/11), nay đủ hai nguồn:
  - 5/4 `explore_rainy_season`: thêm Met Office làm nguồn hai;
  - 6/3 `explore_breathe`: chỉ "spongy" có nguồn, "soft" không có, nên đổi câu lần hai thành "Your lungs are spongy, like a kitchen sponge." Nguồn: Cleveland Clinic và NHLBI.
- Sửa tên trang theo tester (Nên sửa 8).
- 5/6 again ghi "đỡ một phần".

Cột "Kết quả":
- khớp: hai trang từ hai tổ chức đỡ đủ ý;
- đỡ một phần: lý do ghi kèm;
- đổi câu: câu cũ → câu mới ở SK-070 mục "Chốt nguồn 26/11".

Link ghi ở đây là link **đã mở được** (URL cuối). Link đề xuất hỏng hoặc chặn máy ghi ở cuối file. Câu trích nguyên văn ở dòng `[CẦN KIỂM]` trong bài.

## #3 *Chuỗi thức ăn*

| id | `fact.en` (chốt) | Kết quả | Link đã mở |
| --- | --- | --- | --- |
| 3/1 `explore_need` | Baby sparrows eat insects to grow. | đổi câu ("caterpillars" → "insects") | https://www.woodlandtrust.org.uk/trees-woods-and-wildlife/animals/birds/tree-sparrow/ · https://gwct.org.uk/farming/big-farmland-bird-count/farmland-birds-to-count/tree-sparrow/ |
| 3/1 `explore_graze` | A buffalo has no top front teeth. | khớp (ADW nói họ Trâu bò, MSU nói bò nhà) | https://animaldiversity.org/accounts/Bovidae/ · https://extension.msstate.edu/sites/default/files/publications/P2779_web.pdf |
| 3/1 `explore_hunt` | Its face helps it hear tiny sounds. | đổi câu (bỏ "round"; nguồn tả mặt hình trái tim). Đỡ một phần nếu ảnh không phải cú lợn | https://www.barnowltrust.org.uk/barn-owl-facts/barn-owl-hearing/ · https://www.audubon.org/magazine/10-fun-facts-about-american-barn-owl |
| 3/1 `explore_fed` | Silkworms need people to look after them. | đổi câu ("bring them leaves" là suy ra) | https://stlzoo.org/animals/invertebrates/silkworm · https://pmc.ncbi.nlm.nih.gov/articles/PMC2770533 |
| 3/2 `explore_plant_food` | Many caterpillars eat their own eggshell first. | khớp | https://www.floridamuseum.ufl.edu/educators/resource/butterfly-life-cycle/ · https://extension.umd.edu/sites/extension.umd.edu/files/publications/Metamorphosis-Life-Stages-Monarch-Butterfly-Milkweed_FS-1144_ada.pdf |
| 3/2 `explore_animal_food` | Egrets wade in fields to eat frogs. | khớp (nguồn nói cò ngàng lớn, ăn cá là chính, ếch là một phần) | https://animaldiversity.org/accounts/Ardea_alba/ · https://www.audubon.org/field-guide/bird/great-egret |
| 3/2 `explore_arrow` | The arrow shows where the food goes. | đổi câu 26/11 theo tester lô 2 (Nên sửa 4: bản cũ gần nguyên văn ví dụ hai); cùng hai nguồn, khớp ("transfer of energy … from the organism being eaten"). Tên trang SLH thật: "Marine food webs" | https://www.sciencelearn.org.nz/resources/143-food-webs · https://k12.libretexts.org/Bookshelves/Science_and_Technology/Life_Science_for_Middle_School_(CK-12)/12%3A_Ecology/12.18%3A_Food_Chain |
| 3/2 `explore_chain` | Grasshoppers jump far with their long back legs. | khớp | https://biokids.umich.edu/critters/Acrididae · https://www.st-andrews.ac.uk/~wjh/jumping/leg-work.html |
| 3/3 `explore_start` | Rice needs lots of sun to grow. | khớp, nguồn hơi yếu (trang một là bản tóm tắt nghiên cứu FAO AGRIS, trang hai nói cây nói chung); tester mở lại | https://agris.fao.org/search/en/records/64746aea425ec3c088f0576a · https://education.nationalgeographic.org/resource/photosynthesis/ · phụ https://www.fao.org/4/y5682e/y5682e0g.htm |
| 3/3 `explore_middle` | Mice can squeeze through tiny holes. | khớp | https://ipm.ucanr.edu/home-and-landscape/house-mouse/ · https://www.cdc.gov/healthy-pets/rodent-control/seal-up.html |
| 3/3 `explore_end` | An owl sees well in the dark. | khớp | https://nationalzoo.si.edu/animals/barred-owl · https://abcbirds.org/news/owl-be-seeing-you-amazing-facts-about-owl-eyes/ |
| 3/3 `explore_whole` | Rice even helps feed the owl! | khớp (nguyên lý chuỗi thức ăn; tên trang SLH thật: "Marine food webs") | https://education.nationalgeographic.org/resource/food-chain/ · https://www.sciencelearn.org.nz/resources/143-food-webs |
| 3/4 `explore_same` | In the sea, chains start with tiny plants. | khớp | https://oceanservice.noaa.gov/facts/phyto.html · https://science.nasa.gov/earth/earth-observatory/what-are-phytoplankton |
| 3/4 `explore_many` | Sparrows come in big groups to eat rice. | khớp (ý "đàn lớn" chỉ ở HKBWS) | https://avifauna.hkbws.org.hk/species/0430/052700 · https://ricetoday.irri.org/dont-scare-away-the-birds/ |
| 3/4 `explore_many_foods` | A frog uses its eyes to help swallow. | đổi câu ("blinks" → "uses its eyes"; nguồn nói rụt mắt) | https://www.mos.org/video/can-frogs-swallow-using-their-eyeballs · https://sicb.org/?p=34751 |
| 3/4 `explore_compare` | Mice are part of lots of food chains. | khớp | https://animaldiversity.org/accounts/Mus_musculus/ · https://mdc.mo.gov/discover-nature/field-guide/deer-mouse |

## #5 *Thời tiết và các mùa*

| id | `fact.en` (chốt) | Kết quả | Link đã mở |
| --- | --- | --- | --- |
| 5/1 `explore_sunny` | Looking at the Sun can hurt your eyes. | khớp | https://science.nasa.gov/eclipses/safety/ · https://my.clevelandclinic.org/health/diseases/solar-retinopathy |
| 5/1 `explore_cloudy` | Clouds are made of tiny water drops. | khớp (bỏ ý tinh thể băng) | https://weather.metoffice.gov.uk/learn-about/weather/types-of-weather/clouds · https://www.nesdis.noaa.gov/about/k-12-education/atmosphere/types-of-clouds |
| 5/1 `explore_rainy` | After rain, the ground has a special smell. | khớp | https://news.mit.edu/2015/rainfall-can-release-aerosols-0114 · https://www.pbs.org/video/whats-that-after-rain-smell-made-of-trvyo8 |
| 5/1 `explore_cold` | A coat keeps your own warmth inside. | khớp | https://www.sciencelearn.org.nz/resources/1006-insulation · https://animations.physics.unsw.edu.au/jw/thermal-radiation.htm |
| 5/2 `explore_seasons` | When we have summer, Australia has winter. | khớp (trang hai là cơ quan du lịch chính phủ Úc) | https://askabiologist.asu.edu/explore/switching-seasons · https://www.australia.com/en/facts-and-planning/when-to-go/australias-seasons.html |
| 5/2 `explore_spring` | Bees come back to the blossoms in spring. | khớp (ong nghệ vùng ôn đới) | https://nestquest.umn.edu/news/spring-queens · https://www.bumblebeeconservation.org/bumblebees-among-the-trees/ |
| 5/2 `explore_buds` | Buds keep baby leaves safe in winter. | khớp (cây ôn đới) | https://www.bbg.org/article/how_do_buds_survive_winter · https://arboretum.harvard.edu/stories/spring-is-the-new-fall |
| 5/2 `explore_summer` | Lotus flowers open in summer, too. | đổi câu (bản cũ ghép ve và sen, mỗi nửa một nguồn) | https://plants.ces.ncsu.edu/plants/nelumbo-nucifera/ · https://www.rhs.org.uk/plants/11438/nelumbo-nucifera/details |
| 5/3 `explore_autumn` | Some leaves turn yellow when their green fades. | khớp (cây ôn đới) | https://www.esf.edu/ecenter/eis/leaves.php · https://harvardforest.fas.harvard.edu/leaf-process |
| 5/3 `explore_winter` | Fog is a cloud that touches the ground. | khớp | https://www.nesdis.noaa.gov/about/k-12-education/atmosphere/whats-the-difference-between-fog-and-clouds · https://weather.metoffice.gov.uk/learn-about/weather/types-of-weather/fog |
| 5/3 `explore_red_leaves` | Cool, sunny days help leaves turn bright red. | đổi câu ("Cold" → "Cool"); đỡ một phần cho cây bàng (nguồn nói cây ôn đới) | https://hort.extension.wisc.edu/articles/leaf-color-change-autumn/ · https://www.pbs.org/newshour/science/why-do-leaves-change-color |
| 5/3 `explore_short_days` | Hens lay fewer eggs on short days. | khớp | https://www.pubs.ext.vt.edu/2902/2902-1097/2902-1097.html · https://extension.psu.edu/artificial-lighting-for-winter-egg-production |
| 5/4 `explore_rainy_season` | Small raindrops are round, like tiny balls. | đổi câu 26/11 theo tester lô 2 (Nên sửa 6: câu cũ "Many warm places have just two seasons." bác thẳng câu q6). **Đỡ đủ** | https://gpm.nasa.gov/science/anatomy-of-a-raindrop (đã mở: "Small raindrops, less than 1 millimeter in size … retain a roughly rounded shape") · https://www.metoffice.gov.uk/research/weather/observations-research/raindrops-and-radar (đã mở: "tiny raindrops – those smaller than a millimetre across – are almost perfect spheres."). Không dùng: USGS (405), GPM shape-of-a-raindrop (chỉ video) |
| 5/4 `explore_dark_clouds` | Dark clouds look dark because they are thick. | khớp | https://www.noaa.gov/node/10326 · https://www.scientificamerican.com/article/why-do-clouds-turn-gray-b/ |
| 5/4 `explore_dry_season` | Some frogs sleep underground until rain comes. | khớp | https://animaldiversity.org/accounts/Litoria_platycephala · https://uluru.gov.au/discover/nature/animals/water-holding-frogs |
| 5/4 `explore_fields` | Unlike most crops, rice can grow in water. | đổi câu ("plants" → "crops"; nguồn so với cây lương thực) | https://plantbiology.ucr.edu/news/2019/09/18/grains-rain · https://www.hort.purdue.edu/NEWCROP/hort_403/readings/Reading_20.pdf |
| 5/5 `explore_months` | The shortest month is February. | khớp (trang hai là trang tham khảo thương mại; ý là quy ước lịch) | https://www.hko.gov.hk/en/education/astronomy-and-time/time-service/00548-Why-is-February-shorter-than-other-months.html · https://www.timeanddate.com/calendar/months/february.html |
| 5/5 `explore_tet` | Yellow apricot blossoms usually have five petals. (đổi chữ 26/11 theo tester lô 2 Nên sửa 3; cùng nguồn) | **đỡ một phần** (chỉ Flora of China là tổ chức; nguồn hai là Wikipedia dẫn Tạp chí ĐH Cần Thơ 2015). Giữ câu, PM chọn | https://www.iplant.cn/foc/pdf/Ochnaceae.pdf · https://en.wikipedia.org/wiki/Ochna_integerrima |
| 5/5 `explore_holiday` | Sand is tiny bits of rocks and shells. | khớp (ý đá ở NOAA, ý vỏ sò ở NPS) | https://oceanservice.noaa.gov/facts/sand.html · https://home.nps.gov/articles/coastal-sediments-parent-material.htm |
| 5/5 `explore_school` | Many birds fly somewhere warm after summer. | khớp | https://www.fws.gov/story/migration-its-risky-journey · https://web.stanford.edu/group/stanfordbirds/text/essays/Migration.html |
| 5/6 `explore_north` | Some winters are colder than a freezer! | khớp (ghép hai trang) | https://www.fda.gov/consumers/consumer-updates/are-you-storing-food-safely · https://www.weather.gov/media/afg/climate/Fairbanks_Rankings_Temp_Jan.pdf |
| 5/6 `explore_south` | Snails like damp, wet places. | đổi câu (bản cũ "come out on rainy days" chỉ đỡ một phần) | https://mdc.mo.gov/discover-nature/field-guide/land-snails-slugs · https://www.sciencefocus.com/nature/why-do-so-many-snails-appear-on-pavements/ |
| 5/6 `explore_clothes` | Light-coloured clothes reflect more sunlight. | đổi câu (bản cũ "White clothes stay cooler" chỉ đỡ một phần) | https://www.weather.gov/safety/heat-during · https://kids.frontiersin.org/articles/10.3389/frym.2023.1113553 |
| 5/6 `explore_again` | Many swallows come back to old nests. | đổi câu (bản cũ "Each spring … return" quá tuyệt đối). **Đỡ một phần** (tester lô 2): trang mở được (Rutgers) nói "nesting sites"; "old nests" chỉ ở FWS, chặn máy | https://extension.rutgers.edu/FS1378/ · https://fws.gov/story/nuisance-swallows |

## #6 *Cơ thể của em*

| id | `fact.en` (chốt) | Kết quả | Link đã mở |
| --- | --- | --- | --- |
| 6/1 `explore_needs` | Frogs can drink water through their skin. | khớp (nguồn nói "absorb") | https://www.pbs.org/wnet/nature/blog/frog-fact-sheet · https://nationalzoo.si.edu/animals/news/how-care-frogs |
| 6/1 `explore_sort` | Only birds have feathers today. | khớp | https://mdc.mo.gov/blogs/discover-nature-notes/bird-feathers · https://www.reconnectwithnature.org/headlines/news/nature-curiosity-why-birds-have-feathers |
| 6/1 `explore_mammals` | Buffaloes have hair, but only a little. | khớp | https://animaldiversity.org/accounts/Bubalus_bubalis/ · https://www.nationalgeographic.com/animals/mammals/w/water-buffalo/ |
| 6/1 `explore_humans` | Bats and whales are mammals, like you! | khớp | https://www.nps.gov/subjects/bats/how-bats-fly.htm · https://www.noaa.gov/resource-collections/marine-mammals |
| 6/2 `explore_hands` | Your thumb can touch your other fingertips. | khớp (hai nguồn uy tín trung bình; tester mở lại) | https://www.medicalnewstoday.com/articles/is-a-thumb-a-finger · https://www.visiblebody.com/blog/a-digital-post-fingers-and-thumbs |
| 6/2 `explore_bend` | Your knees can only bend one way. | khớp | https://kidshealth.org/en/kids/bones.html · https://my.clevelandclinic.org/health/body/24777-knee-joint |
| 6/2 `explore_legs` | Your longest bone is in your leg. | khớp | https://my.clevelandclinic.org/health/body/22503-femur · https://meshb.nlm.nih.gov/record/ui?ui=D005269 |
| 6/2 `explore_together` | Keeping your balance uses many body parts. | đổi câu (không nguồn nào nói "đứng yên") | https://www.nidcd.nih.gov/health/balance-disorders · https://my.clevelandclinic.org/health/body/vestibular-system |
| 6/3 `explore_inside` | Tummy rumbles are food and air moving. | đổi câu (thêm ý thức ăn như nguồn) | https://www.akronchildrens.org/kidshealth/en/kids/word-borborygmus.html · https://www.harvardhealth.org/digestive-health/stomach-growling-and-other-digestive-noise |
| 6/3 `explore_heart` | A mouse's heart beats much faster than yours. | khớp (ghép hai trang; phụ so sánh trực tiếp PMC5801060) | https://www.merckvetmanual.com/multimedia/table/mice-at-a-glance · https://www.heart.org/en/health-topics/high-blood-pressure/the-facts-about-high-blood-pressure/all-about-heart-rate-pulse |
| 6/3 `explore_breathe` | Your lungs are spongy, like a kitchen sponge. | đổi câu 26/11 theo tester lô 2 (Nên sửa 5: câu cũ "Your two lungs are not the same size." trái hình `airway-lungs.jpg`, hai lá vẽ gần bằng nhau). Đổi lần hai sau khi mở nguồn: bỏ "soft" vì không trang nào có. **Đỡ đủ** cho ý "spongy" | https://my.clevelandclinic.org/health/body/8960-lungs (đã mở: "Your lungs are made up of spongy, pinkish-gray tissue (connective tissue).") · https://www.nhlbi.nih.gov/health/lungs (đã mở: "Your lungs are the pair of spongy, pinkish-gray organs in your chest."). Không dùng: KidsHealth (không có chữ), Britannica (403) |
| 6/3 `explore_food` | It stretches in your tummy as you eat. | khớp | https://my.clevelandclinic.org/health/body/21758-stomach · https://curious.science.org.au/node/276 |
| 6/3 `explore_brain` | Your brain floats safely inside your hard skull. | khớp | https://www.uh.edu/class/psychology/dcbn/_docs/children/thefloatingbrain.pdf · https://kidshealth.org/en/kids/brain.html |
| 6/4 `explore_see` | Your eyes need light to see anything. | khớp (RMG và Oak đỡ đủ; NEI phụ, đỡ một phần; Oak đưa vào dòng `[CẦN KIỂM]` theo tester lô 2 Nên sửa 7) | https://www.rmg.co.uk/sites/default/files/KS2%20How%20Do%20We%20See%20Things.pdf · https://www.thenational.academy/teachers/programmes/science-primary-ks2/units/light-and-how-it-travels/lessons/light-enters-our-eyes |
| 6/4 `explore_hear` | Your ears help you keep your balance. | khớp | https://kidshealth.org/en/kids/ears.html · https://www.nidcd.nih.gov/health/balance-disorders |
| 6/4 `explore_smell` | Smells travel through the air to your nose. | khớp | https://kidshealth.org/en/kids/nose.html · https://faculty.washington.edu/chudler/nosek.html |
| 6/4 `explore_taste` | Ask a grown-up, because some things are unsafe. | khớp, nhưng là **lời khuyên an toàn** (giữ, lý do ở ticket) | https://khpi.kidshealth.org/en/parent/2063.html · https://training.mnpoison.org/wp-content/uploads/2025/02/MN-Lesson-4-We-Ask-First.pdf |
| 6/4 `explore_touch` | Your skin sweats to cool you down. | khớp | https://medlineplus.gov/sweat.html · https://kidshealth.org/en/kids/skin.html |
| 6/5 `explore_look` | Bees can see colours that people cannot. | khớp | https://news.ncsu.edu/2024/07/wms-what-bees-see/ · https://askabiologist.asu.edu/honey-bee-communication |
| 6/5 `explore_bread` | Dogs know familiar people by their smell. | đổi câu ("their family" → "familiar people", sát nguồn; nghiên cứu nhỏ) | https://www.sciencedaily.com/releases/2014/03/140318112026.htm · https://www.nationalgeographic.com/animals/article/dogs-animals-pets-science-brains-scents |
| 6/5 `explore_listen` | Two ears tell you where sounds come from. | khớp | https://kids.frontiersin.org/articles/10.3389/frym.2018.00063 · https://annex.exploratorium.edu/listen/activities/dean/localize/lg_dean_localize_more.php |
| 6/5 `explore_warn` | Move away from danger, then tell a grown-up. | **đỡ một phần** (lời khuyên; hai trang chỉ nói khói, lửa). Giữ, PM chọn | https://www.usfa.fema.gov/prevention/home-fires/at-risk-audiences/children/ · https://kidshealth.org/en/kids/fire-safety.html |
| 6/6 `explore_tastes` | Tiny bumps help your tongue taste. | khớp | https://kidshealth.org/en/kids/tongue.html · https://www.nidcd.nih.gov/health/taste-disorders |
| 6/6 `explore_feel` | Jackfruit is the biggest fruit on trees. | khớp | https://www.guinnessworldrecords.com/world-records/503857-largest-tree-bearing-fruit · https://fairchildgarden.org/visit/jackfruit-the-largest-fruit-in-the-world/ |
| 6/6 `explore_mango` | You see, smell, taste and feel it. | khớp (ghép hai trang) | https://extension.psu.edu/programs/betterkidcare/lessons/eat3 · https://www.nidcd.nih.gov/health/taste-disorders |
| 6/6 `explore_ask` | Some things look tasty but are not food. | khớp (sự thật làm lý do cho lời dặn ở câu chính) | https://www.poison.org/articles/is-it-a-pill-or-candy · https://www.ohsu.edu/oregon-poison-center/household-products |

## Link đề xuất hỏng hoặc chặn máy (không dùng)

- Chặn máy (403): allaboutbirds.org (Cornell, mọi trang), Oklahoma State Extension, Smithsonian BugInfo (si.edu), Britannica, fs.usda.gov, bom.gov.au (glossary), smithsonianmag.com, australian.museum, NINDS, HRSA Poison Help, vestibular.org, AMNH, Oklahoma State Breeds of Livestock.
- Không kết nối được: IRRI Rice Knowledge Bank, missouribotanicalgarden.org, ucmp.berkeley.edu, scijinks.gov (DNS).
- 404 hoặc sai trang: Amateur Entomologists' Society (đoán), Florida Museum (URL đoán cũ), Owl Research Institute (đoán), Scientific American (frog, đoán), MDC White-footed Mouse, MDC Differential Grasshopper (mở được, không đỡ), CDC rodents/prevention, ADW *Cyclorana platycephala*, NatGeo Sand, NatGeo Savanna, FAO rice2004 factsheet, NParks (đoán), eFloras (403), Cleveland Clinic thumb và hinge-joint, San Diego Zoo frog, KidsHealth stomach-growl, KidsHealth digestive, Extension Foundation lighting, NPS migration, PBS NOVA dogs (trang trống).
- Mở được nhưng không đỡ ý: ADW *Passer montanus*, ADW *Egretta garzetta* (chỉ phân loại), NatGeo Food Chain (cho mũi tên), NEI keep-your-eyes-healthy, NWS cold-before, ADW Aves, NPS bats index, KidsHealth bones (cho xương dài nhất), American Lung Association, UW bigear.html, KidsHealth ears (cho hai tai định hướng), NIDCD smell, UCAR Clouds, CDC heat-health, BTO Swallow.

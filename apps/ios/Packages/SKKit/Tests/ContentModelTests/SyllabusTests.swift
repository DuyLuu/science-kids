import Foundation
import Testing
@testable import ContentModel

/// SK-030: `content/syllabus.json`, read straight from the repo (`#filePath`, no copy in apps/ios),
/// decodes into `Syllabus` with the counts of the approved syllabus (syllabus.md sections 3–5).
@Suite struct SyllabusTests {
    static let fileURL: URL = {
        var dir = URL(fileURLWithPath: #filePath).deletingLastPathComponent()
        while dir.path != "/" {
            let candidate = dir.appendingPathComponent("content/syllabus.json")
            if FileManager.default.fileExists(atPath: candidate.path) { return candidate }
            dir.deleteLastPathComponent()
        }
        fatalError("content/syllabus.json not found above \(#filePath)")
    }()

    static func syllabus() throws -> Syllabus {
        try Syllabus.decode(from: Data(contentsOf: fileURL))
    }

    /// SK-146: the lessons written in `content/`, read from front matter like `content-cli --all`:
    /// each folder with a `_topic.md` is a topic, each `NN-slug.md` in it a lesson. A lesson is
    /// archived when its front matter or its topic's says `archived: true`.
    struct Written {
        /// The lesson ids under each topic id not archived, archived lessons left out.
        var lessons: [UUID: Set<UUID>] = [:]
        var archived: Set<UUID> = []
    }

    struct FrontMatterError: Error, CustomStringConvertible {
        let path: String
        var description: String { "no `id` in the front matter of \(path)" }
    }

    static func written() throws -> Written {
        let fileManager = FileManager.default
        func children(_ url: URL) -> [URL] {
            ((try? fileManager.contentsOfDirectory(at: url, includingPropertiesForKeys: nil, options: .skipsHiddenFiles)) ?? [])
                .sorted { $0.lastPathComponent < $1.lastPathComponent }
        }
        var written = Written()
        for folder in children(fileURL.deletingLastPathComponent()).flatMap(children) {
            let topicFile = folder.appendingPathComponent("_topic.md")
            guard fileManager.fileExists(atPath: topicFile.path) else { continue }
            let topic = try frontMatter(topicFile)
            for file in children(folder) where file.lastPathComponent.range(of: #"^\d{2}-.+\.md$"#, options: .regularExpression) != nil {
                let lesson = try frontMatter(file)
                if topic.archived || lesson.archived {
                    written.archived.insert(lesson.id)
                } else {
                    written.lessons[topic.id, default: []].insert(lesson.id)
                }
            }
        }
        return written
    }

    /// `id` and `archived` from the top-level `key: value` lines between the two `---`.
    static func frontMatter(_ url: URL) throws -> (id: UUID, archived: Bool) {
        let lines = try String(contentsOf: url, encoding: .utf8).components(separatedBy: .newlines)
        var fields: [String: String] = [:]
        if lines.first == "---" {
            for line in lines.dropFirst() {
                if line == "---" { break }
                guard !line.hasPrefix(" "), let colon = line.firstIndex(of: ":") else { continue }
                fields[String(line[..<colon])] = line[line.index(after: colon)...].trimmingCharacters(in: .whitespaces)
            }
        }
        guard let id = fields["id"].flatMap(UUID.init(uuidString:)) else { throw FrontMatterError(path: url.path) }
        return (id, fields["archived"] == "true")
    }

    @Test func decodesTheApprovedSyllabus() throws {
        let syllabus = try Self.syllabus()
        #expect(syllabus.schemaVersion == 1)
        #expect(!syllabus.syllabusVersion.isEmpty)
        #expect(syllabus.groups.map(\.ageGroup) == [.explorer, .discoverer, .scientist])
        #expect(syllabus.groups.map(\.topics.count) == [10, 14, 9])
        // SK-061 (20/11): Explorer has 64 lessons. SK-062 (Duy 20/11 and 22/11): Discoverer 14
        // topics, 97 lessons (was 17, 155). SK-100 (02/12): Scientist 9 topics, 65 lessons (was 16, 156).
        #expect(syllabus.groups.map { $0.topics.reduce(0) { $0 + $1.lessons.count } } == [64, 97, 67], "content/syllabus.json 02/12 (SK-100b: two microorganism lessons kept)")
        #expect(syllabus.groups.flatMap(\.topics).allSatisfy { $0.strand.isKnown })
    }

    /// Numbers run 1…n in each group and each topic; keys are unique; every title has its English.
    @Test func numbersAndKeys() throws {
        let syllabus = try Self.syllabus()
        let keys = syllabus.groups.flatMap(\.topics).map(\.key)
        #expect(Set(keys).count == keys.count, "duplicate topic keys")
        for group in syllabus.groups {
            #expect(group.topics.map(\.number) == Array(1..<group.topics.count + 1), "\(group.ageGroup.rawValue)")
            for topic in group.topics {
                #expect(!topic.title.en.isEmpty && topic.title.vi?.isEmpty == false, "\(topic.key)")
                #expect(topic.lessons.map(\.number) == Array(1..<topic.lessons.count + 1), "\(topic.key)")
                #expect(topic.lessons.allSatisfy { !$0.title.en.isEmpty }, "\(topic.key)")
            }
        }
    }

    /// SK-034: the Oak year of each topic (`source.year`), `nil` for the topics of our own. It cut
    /// the journey map into stages until SK-064 (stages of 4–5 topics since); kept as data.
    /// Encoding writes it back under `source`.
    @Test func oakYearOfEachTopic() throws {
        let syllabus = try Self.syllabus()
        // SK-062 (Duy 20/11, #9 and #10 swapped 22/11): #6 Đá và đất (Year 3), #7–#8 new, #9 Nước
        // đổi dạng (Year 4), #10 Sông, hồ (new), #11–#12 Year 3, #13–#14 Year 4.
        #expect(syllabus.topics(for: .discoverer).map(\.oakYear) == [nil, nil, nil, nil, nil, 3, nil, nil, 4, nil, 3, 3, 4, 4])
        // Duy 14/11: Explorer #2 "Sinh vật sống ở đâu?" and #3 "Chuỗi thức ăn" (Oak Year 2) move up.
        // SK-048 (Duy 16/11): Explorer #4 "Những nơi sống trên Trái Đất" is a topic of our own (no year).
        // SK-050 (Duy 17/11): the two Oak season topics become #5 "Thời tiết và các mùa", also our own.
        // SK-051 (Duy 18/11): #10 "Trồng cây" (Oak Year 2) merges into #7 "Cây quanh em", 11 topics.
        // SK-057 (Duy 19/11): the two materials topics and "Em khoẻ mạnh" go, "Lớn lên" (Year 2)
        // is #8, three Earth and sky topics of our own are #9–#11.
        // SK-061 (Duy 20/11): "Nước quanh em" goes, "Bầu trời ngày và đêm" is #10; 10 topics.
        #expect(syllabus.topics(for: .explorer).map(\.oakYear) == [1, 2, 2, nil, nil, 1, 1, 2, nil, nil])
        #expect(syllabus.topics(for: .explorer).filter { (3...5).contains($0.number) }.map(\.key) == [
            "introduction-to-food-chains", "new-habitats-around-the-world", "new-weather-and-seasons",
        ])
        // SK-100 (02/12): the Scientist catalogue in learning order. Oak units keep their slug as
        // key (#1 Year 5, #5 Year 5, #6 and #8–#9 Year 6); #2–#4 and #7 are topics of our own.
        let scientist = syllabus.topics(for: .scientist)
        #expect(scientist.map(\.key) == [
            "earth-sun-and-moon", "new-stars-and-the-universe", "new-moving-earth", "new-climates-of-the-world",
            "reproduction-and-life-cycles-animals", "why-we-group-and-classify-living-things", "new-earth-history-and-life",
            "evolution-and-inheritance", "climate-change-and-sustainability-non-statutory",
        ])
        #expect(scientist.map(\.oakYear) == [5, nil, nil, nil, 5, 6, nil, 6, 6])
        #expect(scientist.map(\.lessons.count) == [8, 8, 7, 7, 8, 8, 7, 6, 8], "SK-100b: #8 has 8 lessons")
        #expect(scientist.allSatisfy { $0.topicId != nil }, "every Scientist topic points at its _topic.md id")
        // SK-101: the sample lesson (Scientist #1 lesson 4, *Why do we have seasons?*) keeps its slot.
        let sample = UUID(uuidString: "1ab2572a-882b-4887-aaf0-35ad26c852c4")
        #expect(scientist.first?.lessons.first { $0.number == 4 }?.lessonId == sample, "earth-sun-and-moon lesson 4 is the SK-101 sample")
        // SK-146: "only the sample has an id" (SK-101) held until SK-102 (2180eec, 03/12) wrote more;
        // now each Scientist topic carries the ids of the lessons written in its folder, not archived.
        let written = try Self.written()
        for entry in scientist {
            let inFolder: Set<UUID> = entry.topicId.flatMap { written.lessons[$0] } ?? []
            #expect(Set(entry.lessons.compactMap(\.lessonId)) == inFolder, "\(entry.key): its ids are the lessons written in content/, archived ones left out")
        }
        let topic = try #require(syllabus.topics(for: .discoverer).first { $0.key == "rocks-and-soils" })
        let again = try JSONDecoder().decode(Syllabus.TopicEntry.self, from: JSONEncoder().encode(topic))
        #expect(again == topic)
    }

    /// SK-062: Đá và đất is Discoverer #6 with its topic id, 14 lessons in the new order; the ten
    /// lessons written before keep their ids in their new slots (7 is the merged fossil lesson, the
    /// old 8). SK-063 (22/11) wrote 4 and 12–14: every lesson of Discoverer #1–#6 has its id now
    /// (37 lessons). SK-065 (23/11) wrote #7 *Hệ Mặt Trời*: 8 lessons, all with ids (45 for #1–#7).
    /// SK-066 (23/11) wrote #8 *Đại dương*: 8 lessons, all with ids (53 for #1–#8, 117 in the syllabus).
    /// SK-067 (24/11) wrote #9 *Nước đổi dạng*: 7 lessons, all with ids (60 for #1–#9, 124 in the syllabus).
    /// SK-068 (25/11) wrote #10 *Sông, hồ và vòng tuần hoàn nước*: 7 lessons, all with ids (67 for
    /// #1–#10, 131 in the syllabus; 132 with the SK-101 Scientist sample).
    /// Ăn uống lành mạnh left the syllabus: no slot points at its ids.
    @Test func rocksAndSoilsCarriesTheWrittenLessons() throws {
        let topics = try Self.syllabus().topics(for: .discoverer)
        let topic = try #require(topics.first { $0.key == "rocks-and-soils" })
        #expect(topic.number == 6)
        #expect(topic.topicId == UUID(uuidString: "bbfa4616-d17e-46ae-a035-5043ae608bf7"))
        #expect(topic.title.vi == "Đá và đất")
        #expect(topic.oakYear == 3)
        #expect(topic.lessons.count == 14)
        let ids: [Int: String] = [
            1: "868995c8-879a-4598-b470-de86b4cf4b34", 2: "d2bd55a8-bb56-44ff-b642-5dc3f2f3158c",
            3: "cc0fb575-ea1a-42d3-98a8-e53f184415c4", 5: "9f99a248-732c-41e2-bdb7-0dd41a16b707",
            6: "aa984cc1-6e8a-4450-92ac-be22dc208043", 7: "89838997-a0a7-4e75-a862-a4f2136700df",
            8: "0130d86c-0c2f-4219-b3f8-d8de4fb7a044", 9: "2b319744-2a0f-41e8-9c00-97af95098a9e",
            10: "09e29d9b-d674-4bd6-bdf5-931a49fd24f2", 11: "fb8425d6-7d8b-4c48-9111-464cda4a7b39",
            // SK-063: the four new lessons (rocks are made, under the soil, the crust, the core).
            4: "8601f4fb-4526-41c9-94d7-fca34f359cf3", 12: "ea2d0015-c508-404a-9c7a-15bc908f3352",
            13: "9c71e633-559e-4754-b343-c9ea65a43bd9", 14: "a2e3e8a0-f657-41c9-8a42-6a00f6701535",
        ]
        for (number, id) in ids {
            #expect(topic.lessons.first { $0.number == number }?.lessonId == UUID(uuidString: id), "Đá và đất lesson \(number)")
        }
        // SK-063: no slot of #1–#6 is left unwritten (#3 and #4 have 4 lessons, #5 has 5, #6 has 14).
        let firstSix = topics.prefix(6)
        #expect(firstSix.map(\.lessons.count) == [5, 5, 4, 4, 5, 14])
        #expect(firstSix.allSatisfy { $0.topicId != nil && $0.lessons.allSatisfy { $0.lessonId != nil } }, "every lesson of #1–#6 has its id")
        // SK-065: #7 Hệ Mặt Trời, its topic id and its 8 lesson ids.
        let solar = try #require(topics.first { $0.number == 7 })
        #expect(solar.key == "new-solar-system")
        #expect(solar.topicId == UUID(uuidString: "6fb68f11-315e-4426-b9cf-036e813d3ae3"))
        #expect(solar.title.vi == "Hệ Mặt Trời")
        #expect(solar.lessons.count == 8)
        #expect(solar.lessons.allSatisfy { $0.lessonId != nil }, "every lesson of #7 has its id")
        #expect(solar.lessons.first { $0.number == 7 }?.title.en == "Comets, meteorites and shooting stars")
        #expect(topics.prefix(7).flatMap(\.lessons).compactMap(\.lessonId).count == 45)
        // SK-066: #8 Đại dương, its topic id and its 8 lesson ids.
        let oceans = try #require(topics.first { $0.number == 8 })
        #expect(oceans.key == "new-oceans")
        #expect(oceans.topicId == UUID(uuidString: "00724845-f14f-4b50-b099-a7d205759f65"))
        #expect(oceans.title.vi == "Đại dương")
        #expect(oceans.lessons.count == 8)
        #expect(oceans.lessons.allSatisfy { $0.lessonId != nil }, "every lesson of #8 has its id")
        #expect(oceans.lessons.first { $0.number == 1 }?.lessonId == UUID(uuidString: "ebe16024-eda6-4f58-a605-d68fc5a3241f"))
        #expect(topics.prefix(8).flatMap(\.lessons).compactMap(\.lessonId).count == 53)
        // SK-067: #9 Nước đổi dạng, its topic id and its 7 lesson ids.
        let water = try #require(topics.first { $0.number == 9 })
        #expect(water.key == "introduction-to-states-of-matter-and-changing-states")
        #expect(water.topicId == UUID(uuidString: "34e5a4cd-bb21-403e-8de1-02d784cfc8c4"))
        #expect(water.lessons.count == 7)
        let waterIds = [
            "1b18ff89-402d-4a09-b34e-4f9511d9a643", "e4db198a-ee3b-4a77-8705-a0415c313ae8",
            "cacff4cb-7d8e-465a-bef0-5e8a5837d2de", "6e6f9a4c-4315-4cec-81a7-7ae4b9ebc40e",
            "1f550f2c-c648-49c3-bcc4-f0169128d317", "79d4c1f8-1c91-48ba-99d1-0aef99869e94",
            "1bb31921-1b65-4e56-93a3-edfbc21f55dc",
        ].map { UUID(uuidString: $0) }
        #expect(water.lessons.map(\.lessonId) == waterIds, "every lesson of #9 has its id, in order")
        #expect(water.lessons.first { $0.number == 3 }?.title.en == "Melting and freezing")
        #expect(topics.prefix(9).flatMap(\.lessons).compactMap(\.lessonId).count == 60)
        // SK-068: #10 Sông, hồ và vòng tuần hoàn nước, its topic id and its 7 lesson ids.
        let rivers = try #require(topics.first { $0.number == 10 })
        #expect(rivers.key == "new-rivers-and-lakes")
        #expect(rivers.topicId == UUID(uuidString: "cfa274b0-3f14-4458-8a8b-aa3e2cd45174"))
        #expect(rivers.lessons.count == 7)
        let riverIds = [
            "afd5b77a-1a85-414a-b144-06443c94e30e", "4df3f5b6-98be-40af-ad96-53e74aa46d33",
            "e4cac1dd-b05f-4bcb-ae6d-b76910694791", "7cacdc28-bd25-46e3-be67-71b1748c3766",
            "9feaab59-b6ee-4a5a-88d6-56ee5f360043", "f2afeece-94d7-4d04-a929-b08d99becfa2",
            "ba39c5af-34f2-44c6-b4bc-87dbf94f28c8",
        ].map { UUID(uuidString: $0) }
        #expect(rivers.lessons.map(\.lessonId) == riverIds, "every lesson of #10 has its id, in order")
        #expect(rivers.lessons.first { $0.number == 6 }?.title.en == "The water cycle")
        #expect(topics.prefix(10).flatMap(\.lessons).compactMap(\.lessonId).count == 67)
        // Ăn uống lành mạnh (topic d3a514ef…, lessons 4b11eb40…, 23603940…) is archived (SK-062).
        let gone = ["d3a514ef-02cd-4386-a358-f01e425a10f8", "4b11eb40-9a47-4e5e-b4b5-bea60264ded3", "23603940-87a2-435b-bf7d-c6c18f79e349"]
            .compactMap { UUID(uuidString: $0) }
        let all = try Self.syllabus().groups.flatMap(\.topics)
        #expect(!all.contains { $0.key == "healthy-eating" })
        #expect(all.allSatisfy { topic in
            !gone.contains { $0 == topic.topicId } && topic.lessons.allSatisfy { lesson in !gone.contains { $0 == lesson.lessonId } }
        })
        // SK-146: "#11–#14 not written yet" (SK-068) and 132 ids (SK-101) held until 2180eec (03/12).
        // The rule now, read from content/ rather than counted: every lesson written and not archived
        // has its id in a slot of its own topic (Đá và đất too: its archived lessons keep none).
        let written = try Self.written()
        let slotted = all.flatMap(\.lessons).compactMap(\.lessonId)
        #expect(Set(slotted).count == slotted.count, "a lesson id sits in one slot only")
        #expect(Set(slotted) == Set(written.lessons.values.joined()), "the ids are the lessons written in content/, archived ones left out")
        #expect(written.archived.isDisjoint(with: slotted), "no archived lesson keeps a slot")
        for entry in all {
            guard let topicId = entry.topicId else { continue }
            let inFolder: Set<UUID> = written.lessons[topicId] ?? []
            #expect(Set(entry.lessons.compactMap(\.lessonId)) == inFolder, "\(entry.key): its slots carry the lessons written in its folder")
        }
        // More topics get written over time; a lesson id only ever sits in a topic that has its id.
        #expect(topics.allSatisfy { $0.topicId != nil || $0.lessons.allSatisfy { $0.lessonId == nil } })
    }

    /// The loose parts: `vi: null`, no `level`, no ids, unknown fields and an unknown age group.
    @Test func readsLoosely() throws {
        let json = """
        {"schema_version": 1, "syllabus_version": "2026-11-09", "ai_draft": true, "source": "x",
         "groups": [{"age_group": "future", "oak_years": [7], "topics": [
           {"key": "new-x", "number": 1, "title": {"en": "X", "vi": "Ích"}, "strand": "earth_sky",
            "level": null, "source": {"kind": "new"},
            "lessons": [{"number": 1, "title": {"en": "One", "vi": null}, "oak_lessons": [], "statutory": false}]}
         ]}]}
        """
        let syllabus = try Syllabus.decode(from: Data(json.utf8))
        let topic = try #require(syllabus.topics(for: Topic.AgeGroup(rawValue: "future")).first)
        #expect(topic.level == nil)
        #expect(topic.topicId == nil)
        #expect(topic.lessons.first?.title == Syllabus.Title(en: "One", vi: nil))
        #expect(topic.lessons.first?.sensitive == false)
        #expect(topic.lessons.first?.statutory == false)
        #expect(syllabus.topics(for: .explorer).isEmpty)
    }

    /// A missing required field fails with its JSON pointer, like the content files.
    @Test func badFileSaysWhere() {
        let json = #"{"schema_version": 1, "syllabus_version": "v", "groups": [{"age_group": "explorer", "topics": [{"key": "k", "number": 1, "strand": "materials", "lessons": []}]}]}"#
        #expect(throws: ContentDecodingError(path: "/groups/0/topics/0/title", message: "missing required field")) {
            try Syllabus.decode(from: Data(json.utf8))
        }
    }
}

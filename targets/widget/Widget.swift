import WidgetKit
import SwiftUI

struct Provider: TimelineProvider {
    func placeholder(in context: Context) -> SimpleEntry {
        SimpleEntry(date: Date(), pinnedSubstances: [])
    }

    func getSnapshot(in context: Context, completion: @escaping (SimpleEntry) -> Void) {
        completion(SimpleEntry(date: Date(), pinnedSubstances: SharedStorage.readPinnedSubstances()))
    }

    func getTimeline(in context: Context, completion: @escaping (Timeline<SimpleEntry>) -> Void) {
        let entry = SimpleEntry(date: Date(), pinnedSubstances: SharedStorage.readPinnedSubstances())
        completion(Timeline(entries: [entry], policy: .atEnd))
    }
}

struct SimpleEntry: TimelineEntry {
    let date: Date
    let pinnedSubstances: [PinnedSubstance]
}

struct WeenWidgetEntryView: View {
    var entry: Provider.Entry

    var body: some View {
        if entry.pinnedSubstances.isEmpty {
            Text("No substances pinned yet")
                .font(.caption)
                .multilineTextAlignment(.center)
        } else {
            VStack(alignment: .leading, spacing: 6) {
                ForEach(entry.pinnedSubstances.prefix(3)) { substance in
                    Button(intent: LogIntakeIntent(substanceId: substance.id)) {
                        HStack {
                            Text(substance.name)
                                .font(.caption)
                            Spacer()
                            Image(systemName: "checkmark.circle")
                        }
                    }
                    .buttonStyle(.plain)
                }
            }
        }
    }
}

struct WeenWidget: Widget {
    let kind: String = "WeenWidget"

    var body: some WidgetConfiguration {
        StaticConfiguration(kind: kind, provider: Provider()) { entry in
            WeenWidgetEntryView(entry: entry)
                .containerBackground(.fill.tertiary, for: .widget)
        }
        .configurationDisplayName("Ween")
        .description("Log substance intake without opening the app.")
        .supportedFamilies([.systemSmall, .systemMedium])
    }
}

#Preview(as: .systemSmall) {
    WeenWidget()
} timeline: {
    SimpleEntry(date: .now, pinnedSubstances: [])
    SimpleEntry(date: .now, pinnedSubstances: [
        PinnedSubstance(id: "1", name: "Creatine", lastLoggedAt: nil)
    ])
}

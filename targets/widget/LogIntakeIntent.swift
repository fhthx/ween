import AppIntents
import WidgetKit
import Foundation

struct LogIntakeIntent: AppIntent {
    static var title: LocalizedStringResource { "Log Intake" }
    static var description: IntentDescription { "Logs that a substance was taken, without opening the app." }

    @Parameter(title: "Substance ID")
    var substanceId: String

    init() {
        self.substanceId = ""
    }

    init(substanceId: String) {
        self.substanceId = substanceId
    }

    func perform() async throws -> some IntentResult {
        let log = PendingIntakeLog(id: UUID().uuidString, substanceId: substanceId, loggedAt: Date())
        SharedStorage.appendPendingLog(log)
        WidgetCenter.shared.reloadAllTimelines()
        return .result()
    }
}

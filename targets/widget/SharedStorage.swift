import Foundation

let weenAppGroupId = "group.com.fhthx.ween"

struct PinnedSubstance: Codable, Identifiable {
    var id: String
    var name: String
    var lastLoggedAt: Date?
}

struct PendingIntakeLog: Codable, Identifiable {
    var id: String
    var substanceId: String
    var loggedAt: Date
}

enum SharedStorage {
    private static let defaults = UserDefaults(suiteName: weenAppGroupId)
    private static let snapshotKey = "widgetSnapshot"
    private static let pendingLogsKey = "pendingIntakeLogs"

    /// Written by the app (JS) via @bacons/apple-targets' ExtensionStorage.set(), which stores
    /// arrays/objects as JSON Data under the same App Group UserDefaults suite.
    static func readPinnedSubstances() -> [PinnedSubstance] {
        guard let data = defaults?.data(forKey: snapshotKey),
              let substances = try? JSONDecoder().decode([PinnedSubstance].self, from: data)
        else {
            return []
        }
        return substances
    }

    static func appendPendingLog(_ log: PendingIntakeLog) {
        var pending = readPendingLogs()
        pending.append(log)
        let encoder = JSONEncoder()
        encoder.dateEncodingStrategy = .iso8601
        guard let data = try? encoder.encode(pending) else { return }
        defaults?.set(data, forKey: pendingLogsKey)
    }

    static func readPendingLogs() -> [PendingIntakeLog] {
        let decoder = JSONDecoder()
        decoder.dateDecodingStrategy = .iso8601
        guard let data = defaults?.data(forKey: pendingLogsKey),
              let logs = try? decoder.decode([PendingIntakeLog].self, from: data)
        else {
            return []
        }
        return logs
    }
}

interface ModalProps {
    isHigh: boolean;
    title: string;
    score: string;
    location: string;
    dateRange: string;
    muted: boolean;
    onClose: () => void;
  }
  
  export default function InsightModal({
    isHigh,
    title,
    score,
    location,
    dateRange,
    muted,
    onClose,
  }: ModalProps) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
        <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-lg">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-gray-800">{title}</h2>
            <div className="text-sm text-gray-500">
              {muted ? "🔇 Sound is muted" : "🔊 Sound is on"}
            </div>
          </div>
  
          <div className="mb-2 text-4xl font-bold text-gray-800">{score}</div>
  
          <div className="mb-4 text-sm text-gray-600">
            {location} · {dateRange}
          </div>
  
          <div
            className={`rounded-lg p-3 text-sm font-medium ${
              isHigh
                ? "bg-green-50 text-green-700"
                : "bg-orange-50 text-orange-700"
            }`}
          >
            {isHigh
              ? "This insight shows strong positive demand trends."
              : "This insight indicates lower demand and replacement opportunities."}
          </div>
  
          <div className="mt-6 flex justify-end gap-3">
            <button
              onClick={onClose}
              className="rounded-lg px-4 py-2 text-sm text-gray-600 hover:bg-gray-100"
            >
              Close
            </button>
  
            <button
              className={`rounded-lg px-4 py-2 text-sm font-medium text-white ${
                isHigh ? "bg-green-600" : "bg-orange-600"
              }`}
            >
              Take Action
            </button>
          </div>
        </div>
      </div>
    );
  }
  
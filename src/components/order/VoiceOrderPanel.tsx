import { Icon } from "@/components/common/Icon";
import type { VoiceOrder } from "@/hooks/useVoiceOrder";

/** "AI 음성 주문" 영역: 시작 안내 ↔ 대화 화면 */
export function VoiceOrderPanel({ voiceOrder }: { voiceOrder: VoiceOrder }) {
  const {
    voice,
    listening,
    speaking,
    messages,
    interimTranscript,
    sessionEnabled,
    aiTranscript,
    userTranscript,
    start,
    stop,
  } = voiceOrder;

  const aiMessages = messages.filter((message) => message.role === "ai");
  const userMessages = messages.filter((message) => message.role === "user");

  return (
    <section
      className={`order-conversation ${voice ? "voice-active" : ""}`}
      aria-label="주문 안내"
    >
      <div className="page-title menu-page-title">
        <div className="conversation-title">
          <h1>AI 음성 주문</h1>
        </div>
      </div>

      {voice ? (
        <div
          className={`inline-voice conversation-chat ${speaking ? "is-speaking" : ""}`}
        >
          <div className="conversation-columns">
            <section
              className="conversation-column ai"
              aria-labelledby="ai-column-title"
            >
              <h2 id="ai-column-title">AI</h2>
              <div className="ai-dialogue">
                <span
                  className={`conversation-icon ${listening ? "is-listening" : ""}`}
                >
                  <Icon name="mic" size={32} />
                </span>
                <div
                  className="conversation-text"
                  ref={aiTranscript}
                  role="log"
                  aria-label="AI 응답"
                  aria-live="polite"
                  aria-relevant="additions text"
                >
                  {aiMessages.map((message, index) => (
                    <p className="conversation-entry" key={index}>
                      {message.text}
                    </p>
                  ))}
                </div>
              </div>
            </section>
            <section
              className="conversation-column user"
              aria-labelledby="user-column-title"
            >
              <h2 id="user-column-title">나의 주문</h2>
              <div
                className="conversation-text"
                ref={userTranscript}
                role="log"
                aria-label="사용자 발화"
                aria-live="polite"
                aria-relevant="additions text"
              >
                {userMessages.length === 0 && !interimTranscript && (
                  <p className="conversation-placeholder">
                    주문을 말씀해 주세요.
                  </p>
                )}
                {userMessages.map((message, index) => (
                  <p className="conversation-entry" key={index}>
                    {message.text}
                  </p>
                ))}
                {interimTranscript && (
                  <p className="conversation-entry interim">
                    {interimTranscript}
                    <span className="transcript-cursor" />
                  </p>
                )}
              </div>
            </section>
          </div>
          <div className="conversation-status" role="status">
            <span />
            {speaking
              ? "말씀을 듣고 있어요"
              : listening
                ? "계속 말씀해 주세요"
                : sessionEnabled
                  ? "음성을 연결하고 있어요"
                  : "마이크 연결을 확인해 주세요"}
          </div>
          {voice && (
            <div className="order-title-actions">
              <button
                className="outline voice-exit-button"
                aria-pressed={voice}
                onClick={stop}
              >
                <Icon name="touch" size={21} />
                <span>음성 주문 종료</span>
              </button>
            </div>
          )}
        </div>
      ) : (
        <div className="ai-welcome">
          <span className="ai-welcome-mic">
            <Icon name="mic" size={48} />
          </span>
          <h2>
            주문도 변경도,
            <br />말 한마디로.
          </h2>
          <p>
            “아메리카노 한 잔 주세요”
            <br />
            천천히, 편하게 말씀해 주세요.
          </p>
          <button className="primary voice-start-button" onClick={start}>
            <Icon name="mic" size={26} />
            AI 음성 주문 시작
          </button>
          <div className="voice-capabilities">
            <span>
              <Icon name="check" size={20} /> 메뉴 담기
            </span>
            <span>
              <Icon name="check" size={20} /> 옵션 변경
            </span>
            <span>
              <Icon name="check" size={20} /> 수량 수정
            </span>
          </div>
        </div>
      )}
    </section>
  );
}

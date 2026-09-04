import { useState } from "react";
import { ArrowUp, X } from "lucide-react";

const ChatModal = ({ listing, initialMessages = [], onClose }) => {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState(initialMessages);

  const sendMessage = () => {
    const trimmedMessage = message.trim();
    if (!trimmedMessage) return;
    setMessages((currentMessages) => [
      ...currentMessages,
      {
        id: `local-${Date.now()}`,
        sender_id: "current_user",
        message: trimmedMessage,
        createdAt: new Date().toISOString(),
      },
    ]);
    setMessage("");
  };

  const handleKeyDown = (event) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      sendMessage();
    }
  };

  const sellerName = listing.owner?.name || "Seller";

  return (
    <div className="fixed inset-0 z-[150] flex items-end justify-center bg-slate-950/35 p-4 sm:items-center">
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="chat-title"
        className="flex h-[min(620px,calc(100vh-32px))] w-full max-w-lg flex-col overflow-hidden rounded-xl bg-white shadow-2xl"
      >
        <header className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
          <div className="min-w-0">
            <h2
              id="chat-title"
              className="truncate text-lg font-semibold text-slate-900"
            >
              {listing.username}
            </h2>
            <p className="text-sm text-slate-500">
              Chatting with seller ({sellerName})
            </p>
          </div>
          <button
            onClick={onClose}
            aria-label="Close chat"
            className="rounded-full p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-800"
          >
            <X className="size-5" />
          </button>
        </header>

        <div className="flex-1 overflow-y-auto px-5 py-6">
          {messages.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <p className="text-sm text-slate-500">No messages yet</p>
              <p className="mt-1 text-sm text-slate-400">
                Start the conversation!
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {messages.map((item) => {
                const isMine = item.sender_id === "current_user";
                return (
                  <div
                    key={item.id}
                    className={`flex ${isMine ? "justify-end" : "justify-start"}`}
                  >
                    <p
                      className={`max-w-[78%] rounded-2xl px-4 py-2.5 text-sm ${isMine ? "rounded-br-sm bg-[#5138ee] text-white" : "rounded-bl-sm bg-slate-100 text-slate-700"}`}
                    >
                      {item.message}
                    </p>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <footer className="border-t border-slate-100 px-5 py-4">
          <div className="flex items-end gap-2 rounded-lg border border-slate-200 px-3 py-2 focus-within:border-[#5138ee]">
            <textarea
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Type your message..."
              aria-label="Type your message..."
              rows="1"
              className="max-h-28 min-h-8 flex-1 resize-none bg-transparent py-1 text-sm text-slate-700 outline-none placeholder:text-slate-400"
            />
            <button
              onClick={sendMessage}
              disabled={!message.trim()}
              aria-label="Send message"
              className="rounded-md bg-[#5138ee] p-2 text-white transition enabled:hover:bg-[#432bd7] disabled:cursor-not-allowed disabled:bg-slate-200"
            >
              <ArrowUp className="size-4" />
            </button>
          </div>
          <p className="mt-2 text-center text-xs text-slate-400">
            Press Enter to send, Shift+Enter for new line
          </p>
        </footer>
      </section>
    </div>
  );
};

export default ChatModal;

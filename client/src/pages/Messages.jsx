import { useState } from "react";
import { MessageSquare, Search } from "lucide-react";
import { dummyChats } from "../assets/assets";
import ChatModal from "../components/ChatModal";

const Messages = () => {
  const [selectedChat, setSelectedChat] = useState(null);
  const [search, setSearch] = useState("");
  const visibleChats = dummyChats.filter((chat) => {
    const text =
      `${chat.listing?.title || ""} ${chat.chatUser?.name || ""}`.toLowerCase();
    return text.includes(search.toLowerCase());
  });

  return (
    <main className="max-w-5xl mx-auto px-6 py-10">
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-slate-900">Messages</h1>
        <p className="mt-1 text-slate-500">Keep up with buyers and sellers.</p>
      </div>
      <section className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="border-b border-slate-100 p-4">
          <div className="flex items-center gap-3 rounded-lg border border-slate-200 px-3 py-2 focus-within:border-[#5138ee]">
            <Search className="size-4 text-slate-400" />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search conversations..."
              aria-label="Search conversations"
              className="w-full bg-transparent text-sm outline-none placeholder:text-slate-400"
            />
          </div>
        </div>
        <div>
          {visibleChats.length === 0 ? (
            <div className="px-6 py-16 text-center text-slate-500">
              No conversations found.
            </div>
          ) : (
            visibleChats.map((chat) => {
              const otherUser = chat.chatUser || chat.ownerUser;
              return (
                <button
                  key={chat.id}
                  onClick={() => setSelectedChat(chat)}
                  className="flex w-full items-center gap-4 border-b border-slate-100 px-5 py-4 text-left transition hover:bg-slate-50"
                >
                  <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-purple-600 text-white">
                    {otherUser?.name?.charAt(0) || (
                      <MessageSquare className="size-5" />
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-3">
                      <p className="font-medium text-slate-900">
                        {otherUser?.name || "Conversation"}
                      </p>
                      <span className="text-xs text-slate-400">
                        {chat.active ? "Active" : "Closed"}
                      </span>
                    </div>
                    <p className="truncate text-sm text-slate-500">
                      {chat.listing?.title || "Listing conversation"}
                    </p>
                    <p className="mt-1 truncate text-sm text-slate-400">
                      {chat.lastMessage}
                    </p>
                  </div>
                </button>
              );
            })
          )}
        </div>
      </section>
      {selectedChat && (
        <ChatModal
          listing={selectedChat.listing}
          initialMessages={selectedChat.messages}
          onClose={() => setSelectedChat(null)}
        />
      )}
    </main>
  );
};

export default Messages;

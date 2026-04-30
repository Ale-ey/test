import { useState } from "react";
import type { KeyboardEvent } from "react";
import { Send } from "lucide-react";

export function ChatInput({ onSend }: { onSend: (text: string) => void }) {
  const [text, setText] = useState("");

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && e.ctrlKey) {
      e.preventDefault();
      if (text.trim()) {
        onSend(text);
        setText("");
      }
    }
  };

  return (
    <div className="relative w-full border rounded-xl overflow-hidden bg-tertiary shadow-sm focus-within:ring-2 focus-within:ring-primary focus-within:border-transparent transition-all">
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Type a message... (Ctrl+Enter to send)"
        className="w-full p-4 pr-14 resize-none outline-none max-h-48 min-h-[60px] bg-transparent"
        rows={2}
      />
      <button
        onClick={() => {
          if (text.trim()) {
            onSend(text);
            setText("");
          }
        }}
        className="absolute right-3 bottom-3 p-2 bg-primary text-tertiary rounded-lg hover:opacity-90 transition-opacity"
      >
        <Send size={18} />
      </button>
    </div>
  );
}

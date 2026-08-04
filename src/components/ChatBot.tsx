"use client";

import { useEffect, useRef, useState } from "react";
import { Plant } from "@/lib/types";
import { getBotResponse, SAMPLE_QUESTIONS } from "@/lib/chatbot";

interface ChatMessage {
  id: string;
  role: "user" | "bot";
  text: string;
}

interface ChatBotProps {
  plant: Plant;
}

/**
 * ChatBot — Plant Q&A Assistant scoped to a single plant.
 *
 * Responses are curated keyword-pattern matches via getBotResponse().
 * getBotResponse() is architected so a real LLM API call can be swapped
 * in later without any UI changes here. See src/lib/chatbot.ts for details.
 *
 * Accessibility:
 *  - Message log: role="log" aria-live="polite"
 *  - Widget: role="complementary" aria-label="Plant Q&A Assistant"
 *  - Input: labeled via aria-label
 *  - Send button: aria-label
 *  - Sample question chips: aria-label="Ask: [question]"
 */
export default function ChatBot({ plant }: ChatBotProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "bot",
      text: `Hi! I'm your Plant Q&A Assistant for ${plant.commonName}. Ask me anything about this plant — its origins, growth habit, taxonomy, and more.`,
    },
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const logRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Auto-scroll to the bottom whenever a new message arrives
  useEffect(() => {
    if (logRef.current) {
      logRef.current.scrollTop = logRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  function sendMessage(query: string) {
    const trimmed = query.trim();
    if (!trimmed || isTyping) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      text: trimmed,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputValue("");
    setIsTyping(true);

    // Simulate a brief "typing" delay so the UI feels responsive
    setTimeout(() => {
      const responseText = getBotResponse(trimmed, plant);
      const botMsg: ChatMessage = {
        id: `bot-${Date.now()}`,
        role: "bot",
        text: responseText,
      };
      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);
    }, 600);
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage(inputValue);
    }
  }

  return (
    <section
      className="card flex flex-col"
      role="complementary"
      aria-label="Plant Q&A Assistant"
    >
      {/* Header */}
      <div className="px-5 py-4 border-b border-[#E8E8E8] flex items-center gap-3">
        <div
          className="w-8 h-8 rounded-full bg-[#1B7A43] flex items-center justify-center flex-shrink-0"
          aria-hidden="true"
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M8 14C8 14 8 9 8 6C8 2 3 1 2 4C1 7 4 11 8 14Z"
              fill="white"
              opacity="0.9"
            />
            <path
              d="M8 14C8 14 8 9 8 6C8 2 13 1 14 4C15 7 12 11 8 14Z"
              fill="white"
              opacity="0.6"
            />
          </svg>
        </div>
        <div>
          <h2 className="text-sm font-bold text-[#1A1A1A]">
            Plant Q&amp;A Assistant
          </h2>
          <p className="text-xs text-[#A0A0A0]">
            Responses are curated · AI-powered answers coming soon
          </p>
        </div>
      </div>

      {/* Sample questions */}
      <div className="px-5 pt-3 pb-2 flex flex-wrap gap-2">
        {SAMPLE_QUESTIONS.map((q) => (
          <button
            key={q}
            onClick={() => sendMessage(q)}
            disabled={isTyping}
            aria-label={`Ask: ${q}`}
            className="text-xs font-medium text-[#1B7A43] border border-[#1B7A43] rounded-full px-3 py-1 hover:bg-[#1B7A43] hover:text-white transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B7A43] disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {q}
          </button>
        ))}
      </div>

      {/* Message log */}
      <div
        ref={logRef}
        role="log"
        aria-live="polite"
        aria-label="Chat message history"
        className="chat-scroll flex-1 overflow-y-auto px-5 py-3 flex flex-col gap-3 min-h-[220px] max-h-[320px]"
      >
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex bubble-in ${
              msg.role === "user" ? "justify-end" : "justify-start"
            }`}
          >
            <div
              className={`max-w-[85%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${
                msg.role === "user"
                  ? "bg-[#1B7A43] text-white rounded-br-sm"
                  : "bg-[#F5F5F5] text-[#1A1A1A] rounded-bl-sm"
              }`}
            >
              {msg.text}
            </div>
          </div>
        ))}

        {/* Typing indicator */}
        {isTyping && (
          <div className="flex justify-start bubble-in">
            <div className="bg-[#F5F5F5] rounded-2xl rounded-bl-sm px-4 py-3 flex items-center gap-1.5">
              {[0, 1, 2].map((i) => (
                <span
                  key={i}
                  className="w-1.5 h-1.5 bg-[#A0A0A0] rounded-full"
                  style={{
                    display: "inline-block",
                    animation: `plantpedia-bounce 1.2s ${i * 0.2}s infinite ease-in-out`,
                  }}
                  aria-hidden="true"
                />
              ))}
              <span className="sr-only">Assistant is typing…</span>
            </div>
          </div>
        )}
      </div>

      {/* Input bar */}
      <div className="px-5 py-4 border-t border-[#E8E8E8]">
        <div className="flex items-center gap-3">
          <input
            ref={inputRef}
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask about this plant…"
            aria-label="Type a question about this plant"
            disabled={isTyping}
            className="flex-1 bg-[#F5F5F5] rounded-full px-4 py-2.5 text-sm text-[#1A1A1A] placeholder:text-[#A0A0A0] border border-transparent focus:border-[#1B7A43] focus:bg-white focus:outline-none transition-colors disabled:opacity-60"
          />
          <button
            onClick={() => sendMessage(inputValue)}
            disabled={!inputValue.trim() || isTyping}
            aria-label="Send message"
            className="w-10 h-10 flex-shrink-0 flex items-center justify-center bg-[#1B7A43] hover:bg-[#0F6B34] disabled:bg-[#A0A0A0] text-white rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B7A43] focus-visible:ring-offset-2"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M2 8l12-6-6 12V9L2 8z"
                fill="currentColor"
              />
            </svg>
          </button>
        </div>
      </div>

    </section>
  );
}

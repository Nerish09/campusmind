"use client";

import { FormEvent, useState } from "react";

import { askAssistant } from "../../../lib/api";
import Sidebar from "../components/Sidebar";

const suggestions = [
  "What should I study today?",
  "Which assignment should I prioritize?",
  "Help me plan my study session.",
];

export default function AssistantPage() {
  const [message, setMessage] = useState("");
  const [reply, setReply] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const trimmedMessage = message.trim();

    if (!trimmedMessage) {
      return;
    }

    setLoading(true);
    setError("");
    setReply("");

    try {
      const data = await askAssistant(trimmedMessage);
      setReply(data.reply);
    } catch {
      setError("The assistant is unavailable right now.");
    } finally {
      setLoading(false);
    }
  }

  function handleSuggestion(suggestion: string) {
    setMessage(suggestion);
  }

  return (
    <div className="dashboard-shell">
      <Sidebar />

      <main className="dashboard-main">
        <section className="dashboard-header">
          <div>
            <p className="eyebrow">ASSISTANT</p>
            <h1>Study assistant</h1>
            <p className="dashboard-subtitle">
              Ask questions and get help organizing your academic work.
            </p>
          </div>
        </section>

        <section className="assistant-layout">
          <div className="assistant-chat">
            <div className="assistant-message">
              <p className="card-label">CAMPUSMIND</p>
              <h2>What are we working on?</h2>

              <p>
                I can help you decide what to study, prioritize assignments,
                and organize your coursework.
              </p>
            </div>

            <div className="assistant-suggestions">
              {suggestions.map((suggestion) => (
                <button
                  key={suggestion}
                  type="button"
                  onClick={() => handleSuggestion(suggestion)}
                >
                  {suggestion}
                </button>
              ))}
            </div>

            {reply && (
              <div className="assistant-response">
                <p className="card-label">CAMPUSMIND</p>
                <p>{reply}</p>
              </div>
            )}

            {error && (
              <div className="assistant-response">
                <p className="card-label">ERROR</p>
                <p>{error}</p>
              </div>
            )}

            <form className="assistant-input" onSubmit={handleSubmit}>
              <input
                type="text"
                placeholder="Ask what to study next..."
                value={message}
                onChange={(event) => setMessage(event.target.value)}
              />

              <button type="submit" disabled={loading}>
                {loading ? "Thinking..." : "Send"}
              </button>
            </form>
          </div>

          <aside className="assistant-context">
            <p className="card-label">HOW IT WORKS</p>

            <h2>Based on your data</h2>

            <p className="context-note">
              Answers come from simple rules that check your saved courses,
              assignments, and study sessions. Ask about what to study, what to
              prioritize, or how your courses are going.
            </p>
          </aside>
        </section>
      </main>
    </div>
  );
}
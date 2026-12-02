"use client";

import { useEffect, useState } from "react";

const NAME = process.env.NEXT_PUBLIC_NAME?.trim() || "Alex";
const FROM = "me";

const phrases = [
  "Are you sure?",
  "Really sure?",
  "What if I ask nicely?",
  "Pretty please?",
  "With a cherry on top?",
  "I’ll bring snacks…",
  "Don’t do this to me",
  "I’m going to cry",
  "Okay, last chance",
];
const faces = ["🥺", "😳", "😢", "🥹", "😭", "💔"];

type Stage = "question" | "plans" | "cuisine" | "date" | "confirmed";

export default function Home() {
  const [stage, setStage] = useState<Stage>("question");
  const [noCount, setNoCount] = useState(0);
  const [plan, setPlan] = useState("");
  const [cuisine, setCuisine] = useState("");
  const [selectedDate, setSelectedDate] = useState("");
  const [confirmedTitle, setConfirmedTitle] = useState("");
  const [minDate, setMinDate] = useState("");
  const [emailStatus, setEmailStatus] = useState<"sending" | "sent" | "error" | null>(null);
  const [hearts, setHearts] = useState<{ id: number; symbol: string; left: number; delay: number }[]>([]);

  useEffect(() => {
    const today = new Date();
    const pad = (value: number) => String(value).padStart(2, "0");
    setMinDate(
      `${today.getFullYear()}-${pad(today.getMonth() + 1)}-${pad(today.getDate())}`,
    );
  }, []);

  const launchHearts = () => {
    setHearts(
      Array.from({ length: 24 }, (_, index) => ({
        id: index,
        symbol: ["💖", "💘", "✨", "🌷"][index % 4],
        left: Math.random() * 100,
        delay: Math.random() * 1.2,
      })),
    );
  };

  const handleNo = () => {
    const nextCount = noCount + 1;
    setNoCount(nextCount);
  };

  const handleYes = () => {
    setStage("plans");
    launchHearts();
  };

  const choosePlan = (choice: string) => {
    const cleanChoice = choice.replace(/ \S+$/, "");
    setPlan(cleanChoice);
    if (cleanChoice === "Dinner") setStage("cuisine");
    else setStage("date");
  };

  const chooseCuisine = (choice: string) => {
    setCuisine(choice.replace(/ \S+$/, ""));
    setStage("date");
  };

  const confirmDate = async () => {
    if (!selectedDate) return;
    const date = new Date(selectedDate + "T00:00:00");
    const formattedDate = date.toLocaleDateString(undefined, {
      weekday: "long",
      month: "long",
      day: "numeric",
    });
    const datePlan =
      plan === "Dinner"
        ? cuisine === "Surprise me"
          ? "Surprise dinner"
          : cuisine + " dinner"
        : plan;
    setConfirmedTitle(`${datePlan} on ${formattedDate}.`);
    setStage("confirmed");
    setEmailStatus("sending");
    launchHearts();

    try {
      const response = await fetch("/api/confirmation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: NAME,
          plan: datePlan,
          date: formattedDate,
        }),
      });
      setEmailStatus(response.ok ? "sent" : "error");
    } catch {
      setEmailStatus("error");
    }
  };

  const isQuestion = stage === "question";
  const title =
    stage === "question"
      ? `Hey ${NAME}, will you go out with me?`
      : stage === "plans"
        ? "Yay! Best answer, " + NAME + "."
        : stage === "cuisine"
          ? "What are you craving?"
          : stage === "date"
            ? "Which day works for you?"
            : confirmedTitle;

  const sub =
    stage === "question"
      ? noCount > phrases.length
        ? "Looks like there’s only one button left."
        : "I made you a whole website, so it’s only fair you hear me out."
      : stage === "plans"
        ? "Pick our first date:"
        : stage === "cuisine"
          ? "Pick a cuisine, and I’ll find the spot."
          : stage === "date"
            ? "Pick a date and I’ll clear my schedule."
                : emailStatus === "sending"
                  ? "Sending the confirmation email…"
                  : emailStatus === "sent"
                    ? "It’s official. The confirmation email was sent."
                    : emailStatus === "error"
                      ? "It’s official, but the confirmation email could not be sent."
                      : `It’s official. Screenshot this and send it to ${FROM}.`;

  const emoji =
    stage === "question"
      ? faces[Math.min(noCount, faces.length - 1)]
      : stage === "plans"
        ? "🎉"
        : stage === "cuisine"
          ? "🍽️"
          : stage === "date"
            ? "📅"
            : "💌";

  return (
    <>
      <main className="card">
        <div className="emoji">{emoji}</div>
        <h1>{title}</h1>
        <p>{sub}</p>

        {isQuestion ? (
          <div className="row">
            <button
              id="yes"
              type="button"
              style={{
                fontSize: `${18 + noCount * 7}px`,
                padding: `${14 + noCount * 3}px ${26 + noCount * 6}px`,
              }}
              onClick={handleYes}
            >
              Yes
            </button>
            {noCount <= phrases.length && (
              <button
                id="no"
                type="button"
                style={{ fontSize: `${Math.max(10, 16 - noCount)}px` }}
                onClick={handleNo}
              >
                {noCount === 0 ? "No" : phrases[noCount - 1]}
              </button>
            )}
          </div>
        ) : stage === "plans" ? (
          <div className="row">
            <div className="plans">
              {["Dinner 🍜", "Movie night 🎬", "Coffee and a walk ☕"].map((choice) => (
                <button key={choice} type="button" onClick={() => choosePlan(choice)}>
                  {choice}
                </button>
              ))}
            </div>
          </div>
        ) : stage === "cuisine" ? (
          <div className="row">
            <div className="plans two">
              {["Japanese 🍣", "Italian 🍝", "Chinese 🥟", "Korean 🍲", "Thai 🍜", "Indian 🍛", "Mexican 🌮", "Surprise me 🎲"].map(
                (choice) => (
                  <button key={choice} type="button" onClick={() => chooseCuisine(choice)}>
                    {choice}
                  </button>
                ),
              )}
            </div>
          </div>
        ) : stage === "date" ? (
          <div className="row">
            <div className="plans">
              <input
                type="date"
                aria-label="Date"
                min={minDate}
                value={selectedDate}
                onChange={(event) => setSelectedDate(event.target.value)}
              />
              <button type="button" disabled={!selectedDate} onClick={confirmDate}>
                Lock it in
              </button>
            </div>
          </div>
        ) : null}
      </main>

      {hearts.length > 0 && (
        <div className="hearts" aria-hidden="true">
          {hearts.map((heart) => (
            <span
              key={heart.id}
              style={{ left: `${heart.left}%`, animationDelay: `${heart.delay}s` }}
            >
              {heart.symbol}
            </span>
          ))}
        </div>
      )}
    </>
  );
}

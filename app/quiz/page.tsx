"use client";
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// These are your Flashcards! 
const QUESTIONS = [
  { id: 1, text: "A mysterious portal opens in your room. What do you do?", options: ["Jump in immediately!", "Check it with a drone", "Call your best friend", "Close it and go back to sleep"] },
  { id: 2, text: "What's your secret weapon in a team battle?", options: ["Infinite Strength", "The Power of Friendship", "High-Tech Gadgets", "A dark, hidden curse"] },
  { id: 3, text: "You find a lost kitten. How do you help it?", options: ["Give it your lunch", "Find its owner using logic", "Train it to be a ninja", "Take it home and protect it"] },
];

export default function QuizPage() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  const handleAnswer = async (option: string) => {
    const newAnswers = { ...answers, [QUESTIONS[step].id]: option };
    setAnswers(newAnswers);

    if (step < QUESTIONS.length - 1) {
      setStep(step + 1);
    } else {
      // THE LAST QUESTION IS DONE!
      setLoading(true);
      try {
        // We are sending your answers to the "Postman" (API)
        const response = await fetch('/api/quiz', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ answers: newAnswers }),
        });
        const data = await response.json();
        setResult(data.result);
      } catch (e) {
        setResult("Oops! The AI is taking a nap. Try again later!");
      }
      setLoading(false);
    }
  };

  // 1. The "Loading" Screen (The AI is thinking)
  if (loading) return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center">
      <div className="text-cyan-400 text-3xl font-black animate-bounce">Analyzing your soul...</div>
    </div>
  );

  // 2. The "Result" Screen (The Big Reveal!)
  if (result) return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-6 text-white">
      <div className="bg-slate-900 border-4 border-cyan-400 p-10 rounded-3xl max-w-lg w-full text-center shadow-[0_0_50px_rgba(6,182,212,0.4)]">
        <h2 className="text-4xl font-black mb-6 text-white uppercase tracking-tighter text-glow">Your Match</h2>
        <div className="bg-slate-800 p-6 rounded-2xl mb-8 border border-slate-700">
          <p className="text-xl text-cyan-300 font-medium leading-relaxed italic">"{result}"</p>
        </div>
        <button onClick={() => window.location.href = '/'} className="py-4 px-8 bg-cyan-500 text-black font-bold rounded-full hover:scale-105 transition-all">Back to Home</button>
      </div>
    </div>
  );

  // 3. The "Quiz" Screen (The Flashcards)
  return (
    <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-4">
      {/* Progress Bar at the top */}
      <div className="w-full max-w-md bg-slate-800 h-3 rounded-full mb-12 overflow-hidden">
        <div 
          className="bg-gradient-to-r from-cyan-400 to-blue-600 h-full transition-all duration-500" 
          style={{ width: `${((step + 1) / QUESTIONS.length) * 100}%` }}
        ></div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div 
          key={step}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          className="bg-slate-900 border-2 border-slate-700 p-8 rounded-[40px] max-w-md w-full shadow-2xl"
        >
          <p className="text-cyan-500 font-bold mb-2 uppercase tracking-widest text-sm">Question {step + 1}</p>
          <h2 className="text-2xl font-bold text-white mb-8 leading-tight">{QUESTIONS[step].text}</h2>
          
          <div className="space-y-4">
            {QUESTIONS[step].options.map((opt) => (
              <button
                key={opt}
                onClick={() => handleAnswer(opt)}
                className="w-full py-5 px-6 text-left bg-slate-800 hover:bg-cyan-600/20 hover:border-cyan-400 text-white rounded-2xl border-2 border-slate-700 transition-all font-semibold active:scale-95"
              >
                {opt}
              </button>
            ))}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
import { useState } from "react";

const questions = [
  "Please introduce yourself.",
  "Explain your experience with JavaScript.",
  "What is a REST API?",
  "Explain closures in JavaScript.",
];

const skills = [
  "Node.js", "JavaScript", "Python", "MongoDB", "SQL",
  "Java", "Express.js", "Next.js", "C++",
  "REST API", "Git", "Data Structures",
  "Algorithms", "Postman"
];

const Interview = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [currentAnswer, setCurrentAnswer] = useState("");

  // Load answer when question changes
  const loadAnswer = (index) => {
    setCurrentAnswer(answers[index] || "");
  };

  const handleSaveNext = () => {
    setAnswers((prev) => ({
      ...prev,
      [currentIndex]: currentAnswer,
    }));

    if (currentIndex < questions.length - 1) {
      const nextIndex = currentIndex + 1;
      setCurrentIndex(nextIndex);
      loadAnswer(nextIndex);
    }
  };

  const handleSkip = () => {
    if (currentIndex < questions.length - 1) {
      const nextIndex = currentIndex + 1;
      setCurrentIndex(nextIndex);
      loadAnswer(nextIndex);
    }
  };

  const handlePrevious = () => {
    if (currentIndex > 0) {
      const prevIndex = currentIndex - 1;
      setCurrentIndex(prevIndex);
      loadAnswer(prevIndex);
    }
  };

  return (
    <div className="flex bg-gray-50 min-h-[calc(100vh-72px)] px-6 py-6 gap-6">

      {/* LEFT PANEL */}
      <div className="flex-1 bg-white rounded-lg shadow p-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold">AI Interview</h2>
          <span className="text-gray-500">10:00</span>
        </div>

        <p className="font-medium mb-2">
          {questions[currentIndex]}
        </p>

        <textarea
          className="w-full h-40 border rounded-lg p-4 focus:outline-none focus:ring-2 focus:ring-blue-400"
          placeholder="Your answer will appear here..."
          value={currentAnswer}
          onChange={(e) => setCurrentAnswer(e.target.value)}
        />

        <div className="flex gap-3 mt-4">
          <button
            onClick={handlePrevious}
            disabled={currentIndex === 0}
            className="px-4 py-2 bg-gray-300 rounded disabled:opacity-50"
          >
            Previous
          </button>

          <button
            onClick={handleSkip}
            className="px-4 py-2 bg-yellow-400 rounded"
          >
            Skip
          </button>

          <button
            onClick={handleSaveNext}
            className="px-4 py-2 bg-blue-500 text-white rounded"
          >
            Save & Next
          </button>
        </div>
      </div>

      {/* RIGHT PANEL */}
      <div className="w-72 bg-white rounded-lg shadow p-4">
        <h3 className="font-semibold mb-3">Skills Progress</h3>

        {skills.map((skill) => (
          <div
            key={skill}
            className="bg-gray-200 rounded px-3 py-2 mb-2 text-sm"
          >
            {skill}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Interview;


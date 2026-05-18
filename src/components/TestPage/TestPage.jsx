import "./TestPage.css";
import { useState, useMemo } from "react";
import QuestionCard from "../QuestionsCard/QuestionsCard";

const questions = [
  {
    question: "What is Node.js?",
    options: ["Frontend", "Backend Runtime", "Database", "Library"],
    answer: "Backend Runtime",
  },
  {
    question: "Which is a NoSQL DB?",
    options: ["MySQL", "MongoDB", "Postgres", "Oracle"],
    answer: "MongoDB",
  },

  {
    question: "What does backend development handle?",
    options: ["UI Design", "Server & Database", "CSS Styling", "Animations"],
    answer: "Server & Database",
  },

  {
    question: "Which HTTP method is used to fetch data?",
    options: ["POST", "GET", "DELETE", "PUT"],
    answer: "GET",
  },

  {
    question: "Which is a relational database?",
    options: ["MongoDB", "MySQL", "Redis", "Cassandra"],
    answer: "MySQL",
  },

  {
    question: "What is the default port of HTTP?",
    options: ["80", "3000", "5000", "8080"],
    answer: "80",
  },

  {
    question: "What is JSON used for?",
    options: ["Styling", "Data exchange", "Animations", "Routing"],
    answer: "Data exchange",
  },

  {
    question: "Which status code means success?",
    options: ["404", "200", "500", "403"],
    answer: "200",
  },

  {
    question: "What is middleware?",
    options: [
      "Database",
      "Code between request and response",
      "Frontend tool",
      "Server hardware",
    ],
    answer: "Code between request and response",
  },

  {
    question: "Which is a NoSQL database?",
    options: ["MySQL", "MongoDB", "Postgres", "Oracle"],
    answer: "MongoDB",
  },

  {
    question: "What is REST?",
    options: ["Protocol", "API style", "Database", "Language"],
    answer: "API style",
  },

  {
    question: "Which tool is used for caching?",
    options: ["MySQL", "Redis", "Oracle", "SQLite"],
    answer: "Redis",
  },

  {
    question: "What is JWT used for?",
    options: ["Styling", "Authentication", "Database", "Routing"],
    answer: "Authentication",
  },

  {
    question: "What does CRUD stand for?",
    options: [
      "Create Read Update Delete",
      "Copy Run Update Delete",
      "Create Remove Update Delete",
      "None",
    ],
    answer: "Create Read Update Delete",
  },

  {
    question: "Which HTTP method is used to create data?",
    options: ["GET", "POST", "PUT", "DELETE"],
    answer: "POST",
  },

  {
    question: "Which HTTP method is idempotent?",
    options: ["POST", "PUT", "PATCH", "CONNECT"],
    answer: "PUT",
  },

  {
    question: "What is a server?",
    options: [
      "UI component",
      "Machine handling requests",
      "Database",
      "Browser",
    ],
    answer: "Machine handling requests",
  },

  {
    question: "Which database is document-based?",
    options: ["MySQL", "MongoDB", "Oracle", "Postgres"],
    answer: "MongoDB",
  },

  {
    question: "What is indexing in DB?",
    options: [
      "Delete data",
      "Improve query speed",
      "Backup data",
      "Join tables",
    ],
    answer: "Improve query speed",
  },

  {
    question: "Which is a backend runtime?",
    options: ["React", "Angular", "Node.js", "Vue"],
    answer: "Node.js",
  },

  {
    question: "What is load balancing?",
    options: ["DB scaling", "Distributing traffic", "API design", "Caching"],
    answer: "Distributing traffic",
  },

  {
    question: "What is normalization?",
    options: [
      "Reduce redundancy",
      "Increase redundancy",
      "Delete data",
      "Backup data",
    ],
    answer: "Reduce redundancy",
  },

  {
    question: "Which join returns matching rows only?",
    options: ["LEFT JOIN", "RIGHT JOIN", "INNER JOIN", "FULL JOIN"],
    answer: "INNER JOIN",
  },

  {
    question: "What is Docker?",
    options: [
      "Database",
      "Container platform",
      "Programming language",
      "Framework",
    ],
    answer: "Container platform",
  },

  {
    question: "What is microservices architecture?",
    options: [
      "Single large app",
      "Small independent services",
      "Frontend pattern",
      "Database model",
    ],
    answer: "Small independent services",
  },

  {
    question: "What is rate limiting?",
    options: [
      "Increase API usage",
      "Restrict API requests",
      "Cache data",
      "Delete requests",
    ],
    answer: "Restrict API requests",
  },

  {
    question: "Which is a message broker?",
    options: ["MySQL", "Kafka", "React", "CSS"],
    answer: "Kafka",
  },

  {
    question: "What is ACID in DB?",
    options: ["Database properties", "API method", "Cache system", "Protocol"],
    answer: "Database properties",
  },

  {
    question: "Which is an ACID property?",
    options: ["Speed", "Atomicity", "Memory", "UI"],
    answer: "Atomicity",
  },

  {
    question: "What is horizontal scaling?",
    options: ["Add servers", "Increase RAM", "Increase CPU", "Optimize query"],
    answer: "Add servers",
  },

  {
    question: "What is vertical scaling?",
    options: ["Add servers", "Increase hardware", "Split DB", "Cache data"],
    answer: "Increase hardware",
  },

  {
    question: "What is caching?",
    options: [
      "Store frequently used data",
      "Delete data",
      "Backup system",
      "Routing",
    ],
    answer: "Store frequently used data",
  },
];

export default function TestPage({ onFinish }) {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);

  // shuffle helper
  const shuffleArray = (arr) => {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };

  // pick 30 random questions for this test instance
  const quizQuestions = useMemo(() => {
    const pool = shuffleArray(questions);
    return pool.slice(0, Math.min(30, pool.length));
  }, []);

  const handleAnswer = (option) => {
    if (selected) return;

    setSelected(option);

    if (option === quizQuestions[index].answer) {
      setScore((prev) => prev + 1);
    }

    setTimeout(() => {
      if (index + 1 < quizQuestions.length) {
        setIndex((prev) => prev + 1);
        setSelected(null);
      } else {
        const finalScore =
          option === quizQuestions[index].answer ? score + 1 : score;
        onFinish(finalScore);
      }
    }, 1000);
  };

  return (
    <QuestionCard
      questionData={quizQuestions[index]}
      index={index}
      selectedAnswer={selected}
      onSelect={handleAnswer}
    />
  );
}

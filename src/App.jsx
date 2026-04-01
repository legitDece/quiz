import { useState } from 'react'
import './App.css'

import Header from './components/Header';
import UserForm from './components/UserForm';
import Question from './components/Question';
import Results from './components/Results'
import { UserProvider } from './components/UserContext.jsx';
import { Routes, Route } from 'react-router-dom';


function App() {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState([]);
 // const [userName, setUserName] = useState("");
  const [element, setElement] = useState("");
  const [artwork, setArtwork] = useState(null);



  const questions = [
  {
    question: "What's your favorite color?",
    options: ["Red 🔴", "Blue 🔵", "Green 🟢", "Yellow 🟡"],
  },
  {
    question: "What's your preferred season?",
    options: ["Summer ☀️", "Winter ❄️", "Spring 🌸", "Autumn 🍂"],
  },
  {
    question: "What's your ideal vacation activity?",
    options: ["Adventure sports 🏔️", "Relaxing by the beach 🏖️", "Hiking in nature 🌲", "Exploring cities 🏙️"],
  },
  {
    question: "What's your personality like in a group setting?",
    options: ["Energetic and outgoing 🔥", "Calm and supportive 💧", "Reliable and grounded 🌍", "Creative and free-spirited 💨"],
  },
];
const keywords = {
  Fire: "fire",
  Water: "water",
  Earth: "earth",
  Air: "air",
};

const elements = {
  "Red 🔴": "Fire",
  "Blue 🔵": "Water",
  "Green 🟢": "Earth",
  "Yellow 🟡": "Air",
  "Summer ☀️": "Fire",
  "Winter ❄️": "Water",
  "Spring 🌸": "Earth",
  "Autumn 🍂": "Air",
  "Adventure sports 🏔️": "Fire",
  "Relaxing by the beach 🏖️": "Water",
  "Hiking in nature 🌲": "Earth",
  "Exploring cities 🏙️": "Air",
  "Energetic and outgoing 🔥": "Fire",
  "Calm and supportive 💧": "Water",
  "Reliable and grounded 🌍": "Earth",
  "Creative and free-spirited 💨": "Air",
};

function handleAnswer(answer) {
  const newAnswers = [...answers, answer];
  setAnswers(newAnswers);
  setCurrentQuestionIndex(currentQuestionIndex + 1);

  // If this was the last question, determine element and fetch artwork
  if (currentQuestionIndex + 1 === questions.length) {
    const selectedElement = determineElement(newAnswers);
    setElement(selectedElement);
    fetchArtwork(keywords[selectedElement]);
  }
};

function determineElement(answers) {
  const counts = {};
  answers.forEach(function(answer) {
    const element = elements[answer];
    counts[element] = (counts[element] || 0) + 1;
  });

  // Determine highest count, then select a tie randomly.
  const topCount = Math.max(...Object.values(counts));
  const topElements = Object.keys(counts).filter((key) => counts[key] === topCount);

  return topElements[Math.floor(Math.random() * topElements.length)];
};

// Fetch artwork from The Metropolitan Museum of Art (MET) API based on the determined element
async function fetchArtwork(element) {
  const searchResponse = await fetch(`https://collectionapi.metmuseum.org/public/collection/v1/search?hasImages=true&q=${encodeURIComponent(keywords[element])}`);
  const searchData = await searchResponse.json();

  if (!searchData.objectIDs || searchData.objectIDs.length === 0) {
    setArtwork(null);
    return;
  }

  // Pick a random objectID from the result set to avoid always returning the same artwork.
  const randomIndex = Math.floor(Math.random() * searchData.objectIDs.length);
  const objectID = searchData.objectIDs[randomIndex];

  const objectResponse = await fetch(`https://collectionapi.metmuseum.org/public/collection/v1/objects/${objectID}`);
  const objectData = await objectResponse.json();

  setArtwork({
    title: objectData.title || 'Unknown',
    imageUrl: objectData.primaryImageSmall || objectData.primaryImage || '',
  });
};


  return (
    <div className="App">
      <UserProvider>
        <Header />
        <Routes>
          <Route path="/" element={<UserForm />} />
          <Route
            path="/quiz"
            element={
              currentQuestionIndex < questions.length ? (
                <Question question={questions[currentQuestionIndex].question} options={questions[currentQuestionIndex].options} onAnswer={handleAnswer} />
              ) : (
                <Results element={element} artwork={artwork} />
              )
            }
          />
        </Routes>
      </UserProvider>
    </div>
  )

}

export default App;

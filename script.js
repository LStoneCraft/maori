const quizForm = document.querySelector("#quiz-form");
const results = document.querySelector("#results");
const video = document.querySelector(".video-frame video");
const videoFallback = document.querySelector("#video-fallback");

video.addEventListener("error", () => {
  videoFallback.hidden = false;
});
video.addEventListener("loadedmetadata", () => {
  video.classList.add("is-ready");
  videoFallback.hidden = true;
});

const setFeedback = (question, isCorrect, message) => {
  const feedback = document.querySelector(`#feedback-${question}`);
  feedback.className = `answer-feedback ${isCorrect ? "is-correct" : "is-incorrect"}`;
  feedback.innerHTML = `<strong>${isCorrect ? "Correct." : "Not quite."}</strong> ${message}`;
};

const valueOf = (name) => quizForm.elements.namedItem(name)?.value.trim() ?? "";

quizForm.addEventListener("submit", (event) => {
  event.preventDefault();
  let score = 0;

  const q1Correct = valueOf("q1") === "B";
  score += Number(q1Correct);
  setFeedback(1, q1Correct, q1Correct
    ? "Te Reo Māori is an important part of cultural identity."
    : "The answer is B: Te Reo Māori helps preserve Māori cultural identity.");

  const q2YearCorrect = valueOf("q2-year") === "1840";
  const q2PurposeCorrect = valueOf("q2-purpose").toLowerCase() === "coexistence";
  const q2Correct = q2YearCorrect && q2PurposeCorrect;
  score += Number(q2Correct);
  setFeedback(2, q2Correct, `The Treaty was signed in 1840 and intended to establish a framework for coexistence. Your answers: ${q2YearCorrect ? "year correct" : "year: 1840"}; ${q2PurposeCorrect ? "purpose correct" : "purpose: coexistence"}.`);

  const matchingAnswers = ["B", "C", "A"];
  const matchingCorrect = matchingAnswers.reduce((count, answer, index) => {
    const correct = valueOf(`q3-${index + 1}`) === answer;
    score += Number(correct);
    return count + Number(correct);
  }, 0);
  setFeedback(3, matchingCorrect === 3, `${matchingCorrect}/3 correct. Te Reo Māori is the Māori language; whānau means extended family; a marae is a communal meeting place.`);

  const selectedQ4 = [...quizForm.querySelectorAll('input[name="q4"]:checked')].map((input) => input.value).sort();
  const q4Correct = JSON.stringify(selectedQ4) === JSON.stringify(["A", "B", "D"]);
  score += Number(q4Correct);
  setFeedback(4, q4Correct, q4Correct
    ? "Land loss, challenges to cultural autonomy, and efforts to preserve Māori traditions are all mentioned."
    : "Select A, B, and D: land loss, challenges to cultural autonomy, and continued efforts to preserve traditions.");

  const trueFalseAnswers = ["true", "true", "false", "true"];
  const trueFalseCorrect = trueFalseAnswers.reduce((count, answer, index) => {
    const correct = valueOf(`q5-${index + 1}`) === answer;
    score += Number(correct);
    return count + Number(correct);
  }, 0);
  setFeedback(5, trueFalseCorrect === 4, `${trueFalseCorrect}/4 correct. The Treaty was signed in 1840, after European colonization had begun.`);

  const answer = valueOf("q6-answer").toLowerCase();
  const treatyEffect = /\b(treaty|waitangi)\b/.test(answer)
    && (/\b(coexist|land|loss|autonomy|culture|impact|affect)\w*\b/.test(answer));
  const continuedAdvocacy = /\b(advocat|rights?|protect|preserv|culture|language|tradition)\w*\b/.test(answer)
    && (/\b(continu|still|today|rights?|protect|preserv)\w*\b/.test(answer));
  const q6Points = Number(treatyEffect) + Number(continuedAdvocacy);
  score += q6Points;
  const q6Correct = q6Points === 2;
  const shortAnswerNote = answer.length === 0
    ? "Write a short response. A strong answer mentions the Treaty’s intention and impacts, and why Māori continue to protect their rights, culture, language, or traditions."
    : `${q6Points}/2 points. A strong answer mentions the Treaty’s intention and impacts, and why Māori continue to protect their rights, culture, language, or traditions.`;
  setFeedback(6, q6Correct, shortAnswerNote);

  document.querySelector("#score").textContent = String(score);
  const title = document.querySelector("#results-title");
  const message = document.querySelector("#results-message");
  if (score >= 10) {
    title.textContent = "Ka pai — excellent work!";
    message.textContent = "You’ve built a thoughtful understanding of Māori culture, history, and the ongoing importance of the Treaty.";
  } else if (score >= 6) {
    title.textContent = "You’re learning well";
    message.textContent = "Review the explanations above, then revisit the video to strengthen what you’ve learned.";
  } else {
    title.textContent = "A good place to begin";
    message.textContent = "Take another look at the video and the answer notes above. Learning is a journey.";
  }
  results.hidden = false;
  results.scrollIntoView({ behavior: "smooth", block: "center" });
});

quizForm.addEventListener("reset", () => {
  window.setTimeout(() => {
    document.querySelectorAll(".answer-feedback").forEach((feedback) => {
      feedback.className = "answer-feedback";
      feedback.textContent = "";
    });
    results.hidden = true;
  });
});

async function askAI(aiClient, question) {
  if (!question || !question.trim()) {
    throw new Error("Асуулт хоосон байна");
  }
  return aiClient.answer(question.trim());
}

module.exports = { askAI };

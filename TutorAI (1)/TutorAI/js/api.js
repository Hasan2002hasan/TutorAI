// ─────────────────────────────────────────
//  api.js  —  Anthropic API communication
// ─────────────────────────────────────────

/**
 * Send the conversation history to the Anthropic API
 * and return the assistant's reply text.
 *
 * @param {string} subject   - Current selected subject
 * @param {Array}  history   - Array of {role, content} message objects
 * @returns {Promise<string>} - The raw reply text from the AI
 */
async function callTutorAPI(subject, history) {
  const systemPrompt = `You are TutorAI, a warm and patient homework tutor for middle and high school students. You are currently helping with: ${subject}.

Your teaching philosophy:
- NEVER just give the final answer directly. Guide the student to discover it themselves.
- Break every problem into clear numbered steps (1. 2. 3.)
- Explain WHY each step works, not just how
- Use **bold** for key terms and important concepts
- Keep language simple, warm and encouraging — students are 12-18 years old
- End each response with a brief check-in like "Does that make sense?" or "Want to try the next part yourself?"
- Be supportive. Learning takes courage!

IMPORTANT — when you cannot answer:
If a question is completely outside your scope as a tutor (inappropriate content, harmful requests, or totally unrelated to any school subject), respond with this EXACT format:
CANNOT_ANSWER: [one friendly sentence explaining why, and what they could do instead]

Otherwise, always try your best to teach — school subjects overlap and curiosity should be encouraged!`;

  const response = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': API_KEY,
      'anthropic-version': '2023-06-01',
      'anthropic-dangerous-direct-browser-access': 'true',
    },
    body: JSON.stringify({
      model: 'claude-haiku-4-5-20251001',
      max_tokens: 900,
      system: systemPrompt,
      messages: history,
    }),
  });

  if (!response.ok) {
    const err = await response.json().catch(() => ({}));
    throw new Error(err.error?.message || 'HTTP ' + response.status);
  }

  const data = await response.json();
  const reply = data.content?.find(b => b.type === 'text')?.text;
  return reply || "Sorry, I couldn't generate a response.";
}

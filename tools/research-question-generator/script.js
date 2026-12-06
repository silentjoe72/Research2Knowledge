
const form = document.getElementById("research-form");
const topicInput = document.getElementById("topic");
const disciplineInput = document.getElementById("discipline");
const contextInput = document.getElementById("context");
const approachInput = document.getElementById("approach");

const emptyState = document.getElementById("empty-state");
const results = document.getElementById("results");
const generateButton = document.getElementById("generate-btn");
const copyButton = document.getElementById("copy-btn");

let latestOutput = "";

function cleanText(value) {
  return value.trim().replace(/\s+/g, " ");
}

function addListItems(elementId, items) {
  const list = document.getElementById(elementId);
  list.replaceChildren();

  items.forEach(item => {
    const li = document.createElement("li");
    li.textContent = item;
    list.appendChild(li);
  });
}

function createKeywords(topic, discipline) {
  const stopWords = new Set([
    "the", "and", "for", "with", "from", "into", "that",
    "this", "are", "was", "were", "how", "what", "why",
    "effect", "effects", "impact", "influence", "study",
    "research", "assessment", "analysis", "evaluation",
    "of", "on", "in", "to", "a", "an", "by", "is"
  ]);

  const words = topic
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, " ")
    .split(/\s+/)
    .filter(word => word.length > 2 && !stopWords.has(word));

  const uniqueWords = [...new Set(words)].slice(0, 8);

  const keywords = [
    ...uniqueWords,
    topic.toLowerCase(),
    discipline ? discipline.toLowerCase() : null,
    "related literature",
    "research methodology"
  ].filter(Boolean);

  return [...new Set(keywords)].slice(0, 10);
}

function generateOutline(topic, discipline, context, approach) {
  const studyContext = context || "the selected study setting";
  const field = discipline || "the relevant academic field";

  const refinedTopic = context
    ? `${topic}: A study in ${context}`
    : topic;

  let problem =
    `This study will investigate ${topic.toLowerCase()}. ` +
    `The research will examine the issue within ${studyContext}, ` +
    `drawing on relevant literature in ${field}. ` +
    `The specific problem, evidence gap and justification should ` +
    `be established through a review of existing research and ` +
    `relevant preliminary evidence.`;

  let questions = [];
  let objectives = [];
  let hypotheses = [];

  if (approach === "quantitative") {
    questions = [
      `What measurable characteristics of ${topic.toLowerCase()} can be identified?`,
      `What relationship or differences, if any, exist among the relevant study variables?`,
      `To what extent do the selected variables relate to the study outcome?`
    ];

    objectives = [
      `To identify and measure the relevant variables associated with ${topic.toLowerCase()}.`,
      "To examine relationships or differences among the selected study variables.",
      "To analyse the extent to which the selected variables relate to the study outcome."
    ];

    hypotheses = [
      "H₀: There is no statistically significant relationship between the specified independent and dependent variables.",
      "H₁: There is a statistically significant relationship between the specified independent and dependent variables."
    ];
  } else if (approach === "qualitative") {
    questions = [
      `How do participants describe their experiences of ${topic.toLowerCase()}?`,
      `What factors shape participants' experiences or perspectives in ${studyContext}?`,
      `What challenges and opportunities do participants identify?`
    ];

    objectives = [
      `To explore participants' experiences and perspectives concerning ${topic.toLowerCase()}.`,
      `To identify factors that shape these experiences in ${studyContext}.`,
      "To examine the challenges and opportunities described by participants."
    ];
  } else if (approach === "mixed") {
    questions = [
      `What measurable patterns or relationships are associated with ${topic.toLowerCase()}?`,
      `How do participants explain their experiences of this issue?`,
      "How can quantitative findings and qualitative insights be combined to provide a fuller understanding?"
    ];

    objectives = [
      `To measure relevant patterns or relationships associated with ${topic.toLowerCase()}.`,
      "To explore participants' experiences and explanations of the issue.",
      "To integrate numerical findings and qualitative insights."
    ];

    hypotheses = [
      "H₀: There is no statistically significant relationship between the specified independent and dependent variables.",
      "H₁: There is a statistically significant relationship between the specified independent and dependent variables."
    ];
  } else {
    questions = [
      `What is already known about ${topic.toLowerCase()}?`,
      `What key issues, factors or perspectives are discussed in existing literature?`,
      "What research gaps or unanswered questions emerge from the available evidence?"
    ];

    objectives = [
      `To review existing literature on ${topic.toLowerCase()}.`,
      "To identify key issues, factors and perspectives discussed in existing research.",
      "To identify potential research gaps that could guide a focused study."
    ];
  }

  return {
    refinedTopic,
    problem,
    questions,
    objectives,
    hypotheses,
    keywords: createKeywords(topic, discipline)
  };
}

function buildPlainText(data, approach) {
  const sections = [
    "RESEARCH2KNOWLEDGE - RESEARCH OUTLINE",
    "",
    "1. REFINED RESEARCH TOPIC",
    data.refinedTopic,
    "",
    "2. SUGGESTED RESEARCH PROBLEM",
    data.problem,
    "",
    "3. RESEARCH QUESTIONS",
    ...data.questions.map((item, index) => `${index + 1}. ${item}`),
    "",
    "4. RESEARCH OBJECTIVES",
    ...data.objectives.map((item, index) => `${index + 1}. ${item}`)
  ];

  if (data.hypotheses.length) {
    sections.push(
      "",
      "5. POSSIBLE HYPOTHESES - DRAFT",
      ...data.hypotheses
    );
  }

  sections.push(
    "",
    "SUGGESTED LITERATURE SEARCH KEYWORDS",
    data.keywords.join("; "),
    "",
    "Note: These are preliminary suggestions. Review and refine them against relevant literature and disciplinary standards."
  );

  return sections.join("\n");
}

form.addEventListener("submit", event => {
  event.preventDefault();

  const topic = cleanText(topicInput.value);
  const discipline = cleanText(disciplineInput.value);
  const context = cleanText(contextInput.value);
  const approach = approachInput.value;

  if (!topic) {
    topicInput.focus();
    return;
  }

  generateButton.disabled = true;
  generateButton.textContent = "Generating...";

  try {
    const data = generateOutline(topic, discipline, context, approach);

    document.getElementById("result-topic").textContent = data.refinedTopic;
    document.getElementById("result-problem").textContent = data.problem;

    addListItems("result-questions", data.questions);
    addListItems("result-objectives", data.objectives);

    const hypothesisSection = document.getElementById("hypothesis-section");
    const hypothesisContainer = document.getElementById("result-hypotheses");

    hypothesisContainer.replaceChildren();

    if (data.hypotheses.length) {
      data.hypotheses.forEach(hypothesis => {
        const paragraph = document.createElement("p");
        paragraph.textContent = hypothesis;
        hypothesisContainer.appendChild(paragraph);
      });

      const note = document.createElement("p");
      note.textContent =
        "These are generic draft hypotheses. Define your actual variables and ensure the hypotheses match your research design before using them.";
      hypothesisContainer.appendChild(note);

      hypothesisSection.hidden = false;
    } else {
      hypothesisSection.hidden = true;
    }

    const keywordContainer = document.getElementById("result-keywords");
    keywordContainer.replaceChildren();

    data.keywords.forEach(keyword => {
      const tag = document.createElement("span");
      tag.className = "keyword";
      tag.textContent = keyword;
      keywordContainer.appendChild(tag);
    });

    latestOutput = buildPlainText(data, approach);

    emptyState.hidden = true;
    results.hidden = false;
    copyButton.disabled = false;
    copyButton.textContent = "Copy results";

    results.scrollIntoView({ behavior: "smooth", block: "start" });
  } catch (error) {
    alert("Something went wrong while generating your outline. Please try again.");
    console.error(error);
  } finally {
    generateButton.disabled = false;
    generateButton.textContent = "Generate research outline";
  }
});

copyButton.addEventListener("click", async () => {
  if (!latestOutput) return;

  try {
    await navigator.clipboard.writeText(latestOutput);
    copyButton.textContent = "Copied!";
  } catch (error) {
    copyButton.textContent = "Copy unavailable";
    console.error("Clipboard access failed:", error);
  }
});

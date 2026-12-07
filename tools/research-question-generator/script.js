const form = document.getElementById("research-form");
const topicInput = document.getElementById("topic");
const disciplineInput = document.getElementById("discipline");
const contextInput = document.getElementById("context");
const approachInput = document.getElementById("approach");

const focusInput = document.getElementById("research-focus");
const designInput = document.getElementById("study-design");
const independentInput = document.getElementById("independent-variable");
const dependentInput = document.getElementById("dependent-variable");
const participantsInput = document.getElementById("participants");
const phenomenonInput = document.getElementById("phenomenon");

const quantitativeFields = document.getElementById("quantitative-fields");
const qualitativeFields = document.getElementById("qualitative-fields");
const undecidedFields = document.getElementById("undecided-fields");

const emptyState = document.getElementById("empty-state");
const results = document.getElementById("results");
const generateButton = document.getElementById("generate-btn");
const copyButton = document.getElementById("copy-btn");

let latestOutput = "";

function cleanText(value) {
  return value.trim().replace(/\s+/g, " ");
}

function updateFollowUpFields() {
  const approach = approachInput.value;

  quantitativeFields.hidden =
    approach !== "quantitative" && approach !== "mixed";

  qualitativeFields.hidden =
    approach !== "qualitative" && approach !== "mixed";

  undecidedFields.hidden = approach !== "undecided";
}

approachInput.addEventListener("change", updateFollowUpFields);
updateFollowUpFields();

function addListItems(elementId, items) {
  const list = document.getElementById(elementId);
  list.replaceChildren();

  items.forEach(item => {
    const li = document.createElement("li");
    li.textContent = item;
    list.appendChild(li);
  });
}

function createKeywords(data) {
  const phrases = [data.independent, data.dependent, data.phenomenon,
    data.participants, data.focus, data.topic, data.discipline, data.context];
  return [...new Set(phrases.filter(Boolean).map(p => p.toLowerCase()))];
}

function sentenceCase(value) {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

function withContext(value, context) {
  if (!context || value.toLowerCase().includes(context.toLowerCase())) return value;
  return `${value} (${context})`;
}

function generateOutline(data) {
  const {
    topic,
    discipline,
    context,
    approach,
    focus,
    design,
    independent,
    dependent,
    participants,
    phenomenon
  } = data;

  const subject = focus || topic;
  const setting = context ? ` (${context})` : "";
  const field = discipline || "the relevant academic field";

  const factor = independent || "the selected study factors";
  const outcome = dependent || "the selected study outcome";
  const people = participants || "the selected participants";
  const experience = phenomenon || subject;

  let refinedTopic = focus || topic;

  let problem =
    `Proposed research focus: ${sentenceCase(subject)}${setting}. ` +
    `Relevant literature in ${field} should be reviewed to establish ` +
    `what is already known, identify an evidence-supported research ` +
    `problem and justify the proposed investigation.`;

  let questions = [];
  let objectives = [];
  let hypotheses = [];

  const quantitative =
    approach === "quantitative" || approach === "mixed";

  const qualitative =
    approach === "qualitative" || approach === "mixed";

  if (quantitative) {
    if (design === "comparison") {
      if (independent && dependent) {
        refinedTopic = `Comparison of ${outcome} between groups defined by ${factor}`;
      }

      questions.push(
        `What differences in ${outcome} are observed between groups defined by ${factor}${setting}?`,
        `What patterns in ${outcome} can be observed within the groups defined by ${factor}?`
      );

      objectives.push(
        `To compare ${outcome} between groups defined by ${factor}${setting}.`,
        `To identify patterns in ${outcome} within the groups defined by ${factor}.`
      );

      if (independent && dependent) {
        hypotheses = [
          `H0: There is no difference in ${outcome} between groups defined by ${factor}.`,
          `H1: There is a difference in ${outcome} between groups defined by ${factor}.`
        ];
      }

    } else if (design === "relationship") {
      if (independent && dependent) {
        refinedTopic = `Relationship between ${factor} and ${outcome}`;
      }

      questions.push(
        `What relationship exists between ${factor} and ${outcome}${setting}?`,
        `What are the strength and direction of the relationship between ${factor} and ${outcome}?`
      );

      objectives.push(
        `To examine the relationship between ${factor} and ${outcome}${setting}.`,
        `To determine the strength and direction of the relationship between ${factor} and ${outcome}.`
      );

      if (independent && dependent) {
        hypotheses = [
          `H0: There is no association between ${factor} and ${outcome}.`,
          `H1: There is an association between ${factor} and ${outcome}.`
        ];
      }

    } else if (design === "experimental") {
      if (independent && dependent) {
        refinedTopic = `Effect of ${factor} on ${outcome}`;
      }

      questions.push(
        `What effect does ${factor} have on ${outcome}${setting}?`,
        `How does ${outcome} vary under the selected experimental conditions?`
      );

      objectives.push(
        `To investigate the effect of ${factor} on ${outcome}${setting}.`,
        `To determine how ${outcome} varies under the selected experimental conditions.`
      );

      if (independent && dependent) {
        hypotheses = [
          `H0: ${factor} has no effect on ${outcome}.`,
          `H1: ${factor} has an effect on ${outcome}.`
        ];
      }

      problem +=
        " A causal interpretation requires an appropriate experimental design and adequate control of confounding factors.";

    } else if (design === "descriptive") {
      const characteristic = dependent || subject;

      questions.push(
        `How can ${characteristic} be measured and described${setting}?`,
        `What patterns or distributions can be observed in ${characteristic}?`
      );

      objectives.push(
        `To measure and describe ${characteristic}${setting}.`,
        `To identify patterns or distributions in ${characteristic}.`
      );

    } else {
      questions.push(
        `What measurable characteristics are relevant to ${subject}${setting}?`,
        `Which variables and measurements could support a focused investigation of ${subject}?`
      );

      objectives.push(
        `To identify measurable characteristics relevant to ${subject}${setting}.`,
        `To establish suitable variables and measurements for the proposed investigation.`
      );
    }

    if (independent || dependent) {
      problem +=
        ` The quantitative component should define ${factor} and ${outcome}, ` +
        `where applicable, and establish suitable measurement procedures.`;
    }
  }

  if (qualitative) {
    if (approach === "qualitative" && participants && phenomenon) {
      refinedTopic = `Experiences and perspectives of ${people} concerning ${experience}`;
    }

    questions.push(
      `How do ${people} describe their experiences or perspectives concerning ${experience}${setting}?`,
      `What factors shape the perspectives of ${people} concerning ${experience}?`
    );

    objectives.push(
      `To explore the experiences and perspectives of ${people} concerning ${experience}${setting}.`,
      `To identify factors shaping the perspectives of ${people} concerning ${experience}.`
    );

    problem +=
      ` The qualitative component will explore the perspectives of ${people} concerning ${experience}.`;
  }

  if (approach === "mixed") {
    refinedTopic = focus || topic;

    questions.push(
      `How can quantitative findings and qualitative insights be integrated to improve understanding of ${subject}?`
    );

    objectives.push(
      `To integrate quantitative findings and qualitative insights concerning ${subject}.`
    );

    problem +=
      " The study should justify the use of mixed methods and explain how both forms of evidence will be integrated.";
  }

  if (approach === "undecided") {
    questions = [
      `What is already known about ${subject}${setting}?`,
      `Which aspects of ${subject} require further investigation?`,
      `Which research approach would best address the questions identified through the literature review?`
    ];

    objectives = [
      `To review existing literature concerning ${subject}${setting}.`,
      `To identify evidence-supported areas requiring further investigation.`,
      `To establish a suitable research approach based on the available evidence.`
    ];
  }

  refinedTopic = sentenceCase(withContext(refinedTopic, context));

  return {
    refinedTopic,
    problem,
    questions,
    objectives,
    hypotheses,
    approach,
    keywords: createKeywords(data)
  };
}

function buildPlainText(data) {
  const sections = [
    "RESEARCH2KNOWLEDGE - RESEARCH OUTLINE",
    "Research Question Generator v1.1",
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
      data.approach === "mixed" ? "5. POSSIBLE QUANTITATIVE HYPOTHESES - DRAFT" : "5. POSSIBLE HYPOTHESES - DRAFT",
      ...data.hypotheses,
      "Review these hypotheses against your research design and statistical analysis plan."
    );
  }

  sections.push(
    "",
    "SUGGESTED LITERATURE SEARCH KEYWORDS",
    data.keywords.join("; "),
    "",
    "Note: These are template-based preliminary suggestions, not validated research conclusions. Review and refine them against relevant literature and disciplinary standards."
  );

  return sections.join("\n");
}

form.addEventListener("submit", event => {
  event.preventDefault();

  const approach = approachInput.value;

  const quantitative =
    approach === "quantitative" || approach === "mixed";

  const qualitative =
    approach === "qualitative" || approach === "mixed";

  const input = {
    topic: cleanText(topicInput.value),
    discipline: cleanText(disciplineInput.value),
    context: cleanText(contextInput.value),
    approach,
    focus: cleanText(focusInput.value),
    design: quantitative ? designInput.value : "undecided",
    independent: quantitative && designInput.value !== "descriptive" ? cleanText(independentInput.value) : "",
    dependent: quantitative ? cleanText(dependentInput.value) : "",
    participants: qualitative ? cleanText(participantsInput.value) : "",
    phenomenon: qualitative ? cleanText(phenomenonInput.value) : ""
  };

  if (!input.topic) {
    alert("Please enter a research topic.");
    topicInput.focus();
    return;
  }

  if (["comparison", "relationship", "experimental"].includes(input.design) &&
      input.independent && input.dependent &&
      input.independent.toLowerCase() === input.dependent.toLowerCase()) {
    alert("Please enter distinct research factors and measured outcomes.");
    dependentInput.focus();
    return;
  }

  generateButton.disabled = true;
  generateButton.textContent = "Generating...";

  try {
    const data = generateOutline(input);

    document.getElementById("result-topic").textContent =
      data.refinedTopic;

    document.getElementById("result-problem").textContent =
      data.problem;

    addListItems("result-questions", data.questions);
    addListItems("result-objectives", data.objectives);

    const hypothesisSection =
      document.getElementById("hypothesis-section");

    const hypothesisContainer =
      document.getElementById("result-hypotheses");

    hypothesisContainer.replaceChildren();

    if (data.hypotheses.length) {
      data.hypotheses.forEach(hypothesis => {
        const paragraph = document.createElement("p");
        paragraph.textContent = hypothesis;
        hypothesisContainer.appendChild(paragraph);
      });

      const note = document.createElement("p");

      note.textContent =
        (data.approach === "mixed" ? "These draft hypotheses apply only to the quantitative component. " : "These are draft hypotheses based on your inputs. ") +
        "Confirm that they match your research design and statistical analysis plan.";

      hypothesisContainer.appendChild(note);
      hypothesisSection.hidden = false;

    } else {
      hypothesisSection.hidden = true;
    }

    const keywordContainer =
      document.getElementById("result-keywords");

    keywordContainer.replaceChildren();

    data.keywords.forEach(keyword => {
      const tag = document.createElement("span");
      tag.className = "keyword";
      tag.textContent = keyword;
      keywordContainer.appendChild(tag);
    });

    latestOutput = buildPlainText(data);

    emptyState.hidden = true;
    results.hidden = false;
    copyButton.disabled = false;
    copyButton.textContent = "Copy results";

    results.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });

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

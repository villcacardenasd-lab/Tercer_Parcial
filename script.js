const defaultConfig = {
  poll: {
    question: "Who is your favorite NEW Avenger?",
    options: ["Luke Cage", "Wolverine", "Spider-Man", "Spider-Woman", "Sentry"]
  },
  messages: {
    votePrefix: "Your vote: ",
    chooseAvenger: "Choose an Avenger first.",
    signInUnavailable: "Sign-in is unavailable in this local recreation.",
    zipUnavailable: "Store lookup is unavailable in this local recreation.",
    zipMissing: "Enter your zip code."
  }
};

let marvelConfig = defaultConfig;

try {
  const pageConfig = JSON.parse(document.body.dataset.marvelJson || "{}");
  marvelConfig = {
    ...defaultConfig,
    ...pageConfig,
    poll: { ...defaultConfig.poll, ...pageConfig.poll },
    messages: { ...defaultConfig.messages, ...pageConfig.messages }
  };
} catch (error) {
  console.warn("Marvel page JSON is invalid; using the default settings.", error);
}

const poll = document.querySelector("#poll");
const pollQuestion = document.querySelector("#poll-question");
const pollOptions = document.querySelector("#poll-options");

if (pollQuestion) {
  pollQuestion.textContent = marvelConfig.poll.question;
}

if (pollOptions && Array.isArray(marvelConfig.poll.options)) {
  pollOptions.replaceChildren();

  marvelConfig.poll.options.forEach((option) => {
    const label = document.createElement("label");
    const input = document.createElement("input");

    input.type = "radio";
    input.name = "avenger";
    input.value = option;
    label.append(input, ` ${option}`);
    pollOptions.append(label);
  });
}

poll?.addEventListener("submit", (event) => {
  event.preventDefault();

  const choice = new FormData(poll).get("avenger");
  const result = document.querySelector("#poll-result");
  result.textContent = choice
    ? `${marvelConfig.messages.votePrefix}${choice}`
    : marvelConfig.messages.chooseAvenger;
});

const login = document.querySelector("#login");
login?.addEventListener("submit", (event) => {
  event.preventDefault();
  let notice = login.querySelector(".login-notice");
  if (!notice) {
    notice = document.createElement("span");
    notice.className = "login-notice";
    notice.textContent = marvelConfig.messages.signInUnavailable;
    login.append(notice);
  }
});

const zipForm = document.querySelector("#zip-form");
zipForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  const zip = new FormData(zipForm).get("zip");
  const result = document.querySelector("#zip-result");
  result.textContent = zip
    ? marvelConfig.messages.zipUnavailable
    : marvelConfig.messages.zipMissing;
});

// Examples for the Teaching page. Each one is a piece of text that gets marked
// up with a pen. In `text`, plain strings are left alone and objects are marks:
// - `del` is crossed out, and `ins` is written after it
// - `mark` is underlined, with an optional `ins` written after it
// `id` must be unique. The first example is the one shown when the page loads.
export const examples = [
  {
    id: "standup",
    label: "Tomorrow's standup",
    text: [
      "Yesterday I ",
      { del: "have finished", ins: "finished" },
      " the login page, but I ",
      { del: "am with a doubt", ins: "have a question" },
      " about the API.",
    ],
    note: "“Yesterday” is over, so the verb is too. And in Portuguese you're with a doubt, but in English you just have a question.",
  },
  {
    id: "review",
    label: "A pull request",
    text: [
      {
        del: "Why did you do this? It's wrong.",
        ins: "What was the idea here? I think it breaks when the list is empty.",
      },
    ],
    note: "The grammar was perfect. The problem is that your teammate now hates you. We'd work on saying the same thing and keeping the friend.",
  },
  {
    id: "interview",
    label: "A job interview",
    text: [
      "I ",
      { del: "work", ins: "have worked" },
      " with React ",
      { mark: "since 2018" },
      ", so I ",
      { del: "have facility", ins: "feel at home" },
      " with it.",
    ],
    note: "“Since” starts in the past and is still going, so the verb has to cover the whole stretch. Then you tell me the story behind it, out loud, until it stops sounding rehearsed.",
  },
  {
    id: "novel",
    label: "A novel",
    text: [
      "The sky above the port was the color of television, tuned to a ",
      { mark: "dead channel.", ins: "grey? blue?" },
    ],
    note: "Nothing to correct, it's William Gibson's Neuromancer. In 1984 a dead channel was grey static, but plenty of TVs since then just go blue. So what does the sky over Chiba City look like? Argue your case.",
  },
  {
    id: "record",
    label: "A record",
    text: ["Hail to the ", { mark: "Thief", ins: "Chief" }],
    note: "Radiohead changed one sound in “Hail to the Chief”, the song played for American presidents, and got a protest out of it. I'm writing my thesis on this album, so do stop me at some point.",
  },
];

export const subjects = [
  {
    title: "Work",
    description:
      "For developers, designers and product people. Standups, code reviews, interviews, presentations, and the Slack message you've rewritten four times. I spent over a decade as a developer, so you won't have to explain what a merge conflict is.",
  },
  {
    title: "Talk",
    description:
      "Conversation about whatever you actually care about. You get used to thinking on your feet, being interrupted, and finding another way around the word you forgot.",
  },
  {
    title: "Books, records, films",
    description:
      "British and American literature, lyrics, cinema and pop culture. We read closely, argue a little, and look at what the language is doing.",
  },
];

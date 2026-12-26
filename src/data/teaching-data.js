// Examples for the Teaching page. Each one is a piece of text that gets marked
// up with a pen. In `text`, plain strings are left alone and objects are marks:
// - `del` is crossed out, and `ins` is written after it
// - `mark` is underlined, with an optional `ins` written after it
// The text stays in English on both versions of the site. `label` and `note` are
// translated. `id` must be unique. The first example is the one shown when the page loads.
export const examples = [
  {
    id: "standup",
    label: { en: "Tomorrow's standup", pt: "A daily de amanhã" },
    text: [
      "Yesterday I ",
      { del: "have finished", ins: "finished" },
      " the login page, but I ",
      { del: "am with a doubt", ins: "have a question" },
      " about the API.",
    ],
    note: {
      en: "“Yesterday” is over, so the verb is too. And in Portuguese you're with a doubt, but in English you just have a question.",
      pt: "“Yesterday” já acabou, então o verbo também. E em português a gente está com uma dúvida, mas em inglês você simplesmente tem uma pergunta.",
    },
  },
  {
    id: "review",
    label: { en: "A pull request", pt: "Um pull request" },
    text: [
      {
        del: "Why did you do this? It's wrong.",
        ins: "What was the idea here? I think it breaks when the list is empty.",
      },
    ],
    note: {
      en: "The grammar was perfect. The problem is that your teammate now hates you. We'd work on saying the same thing and keeping the friend.",
      pt: "A gramática estava perfeita. O problema é que agora a pessoa do seu time te odeia. A gente trabalharia em dizer a mesma coisa sem perder a amizade.",
    },
  },
  {
    id: "interview",
    label: { en: "A job interview", pt: "Uma entrevista de emprego" },
    text: [
      "I ",
      { del: "work", ins: "have worked" },
      " with React ",
      { mark: "since 2018" },
      ", so I ",
      { del: "have facility", ins: "feel at home" },
      " with it.",
    ],
    note: {
      en: "“Since” starts in the past and is still going, so the verb has to cover the whole stretch. Then you tell me the story behind it, out loud, until it stops sounding rehearsed.",
      pt: "“Since” começa no passado e continua valendo, então o verbo precisa cobrir o período inteiro. Depois você me conta a história por trás disso, em voz alta, até parar de soar ensaiado.",
    },
  },
  {
    id: "novel",
    label: { en: "A novel", pt: "Um romance" },
    text: [
      "The sky above the port was the color of television, tuned to a ",
      { mark: "dead channel.", ins: "grey? blue?" },
    ],
    note: {
      en: "Nothing to correct, it's William Gibson's Neuromancer. In 1984 a dead channel was grey static, but plenty of TVs since then just go blue. So what does the sky over Chiba City look like? Argue your case.",
      pt: "Nada a corrigir, é Neuromancer, do William Gibson. Em 1984, um canal fora do ar era estática cinza, mas muitas TVs de lá para cá ficam simplesmente azuis. Então como é o céu de Chiba City? Defenda a sua tese.",
    },
  },
  {
    id: "record",
    label: { en: "A record", pt: "Um disco" },
    text: ["Hail to the ", { mark: "Thief", ins: "Chief" }],
    note: {
      en: "Radiohead changed one sound in “Hail to the Chief”, the song played for American presidents, and got a protest out of it. I'm writing my thesis on this album, so do stop me at some point.",
      pt: "O Radiohead trocou um único som em “Hail to the Chief”, a música tocada para os presidentes dos Estados Unidos, e tirou daí um protesto. Meu TCC é sobre esse disco, então pode me interromper em algum momento.",
    },
  },
];

export const subjects = {
  en: [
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
  ],
  pt: [
    {
      title: "Trabalho",
      description:
        "Para quem trabalha com desenvolvimento, design e produto. Dailies, code reviews, entrevistas, apresentações e aquela mensagem no Slack que você já reescreveu quatro vezes. Passei mais de dez anos como desenvolvedor, então você não vai precisar me explicar o que é um merge conflict.",
    },
    {
      title: "Conversa",
      description:
        "Papo sobre o que realmente te interessa. Você se acostuma a pensar rápido, a ser interrompido e a achar outro caminho quando esquece uma palavra.",
    },
    {
      title: "Livros, discos, filmes",
      description:
        "Literatura britânica e americana, letras de música, cinema e cultura pop. A gente lê com atenção, discute um pouco e olha para o que a língua está fazendo.",
    },
  ],
};

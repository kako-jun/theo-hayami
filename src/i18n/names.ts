// 固有名詞・タイトルの英語表記の正本（Issue #2）。UI 文字列は ./ui.ts、ここは「名前」だけを持つ。
// ja の表示は従来どおり content/ と src/data/ が正本で、ここは en の対訳（slug をキーにする）。
// 根拠の出どころ:
// - 住人・セオ・ヴィンチアの綴り: assets/images/nameplates/en/*.webp の題字（画像に書かれた綴り）。
// - 思想家名: 英語圏で通用する通称（Aristotle・Kant・Hegel・Descartes・Spinoza・Hume・Machiavelli・Wang Yangming）。
// - 上記以外（叡智名・思想の一言・業名・本編題・ティータイム題・世界用語）は docs に英訳の根拠が無く、
//   この PR で新規に付けた訳（PR 本文の一覧に列挙）。
import { pair } from "./index";

export interface ResidentNames {
  name: string;
  ability: string;
  thought: string;
  sourceLight: string;
  origin: string;
  blurb: string;
}

export const RESIDENT_NAMES_EN: Record<string, ResidentNames> = {
  aristo: {
    name: "Aristo",
    ability: "Observation",
    thought: "Classification & Observation",
    sourceLight: "The Light of Aristotle",
    origin: "Aristotle",
    blurb:
      "A gentle naturalist. He sorts things with care and sets them side by side, returning each mixed-up feeling to its shelf, one by one.",
  },
  kantia: {
    name: "Kantia",
    ability: "Cognition",
    thought: "Epistemology",
    sourceLight: "The Light of Kant",
    origin: "Kant",
    blurb:
      "Poised and rational. He begins with \"What do I call this?\" and gives vague feelings an outline and a name.",
  },
  hegru: {
    name: "Hegru",
    ability: "Dialectic",
    thought: "Dialectics",
    sourceLight: "The Light of Hegel",
    origin: "Hegel",
    blurb:
      "A fervent, exhilarated mountaineer at heart. He never erases a contradiction; he climbs with you to a higher ledge.",
  },
  dekaris: {
    name: "Dekaris",
    ability: "Doubt",
    thought: "Methodological Doubt",
    sourceLight: "The Light of Descartes",
    origin: "Descartes",
    blurb:
      "A strict experimenter. With dark circles under his eyes and a sharp question, he separates the premises open to doubt from the footing that need not be doubted.",
  },
  spino: {
    name: "Spino",
    ability: "God or Nature",
    thought: "Pantheism",
    sourceLight: "The Light of Spinoza",
    origin: "Spinoza",
    blurb:
      "Generous and poetic. With images of sea and waves, he slowly dissolves the pain of being one self into a larger whole.",
  },
  hue: {
    name: "Hue",
    ability: "Experience",
    thought: "Empiricism",
    sourceLight: "The Light of Hume",
    origin: "Hume",
    blurb:
      "A young, casual cynic. Before any theory, he brings you back to experience with \"So, what actually happened?\"",
  },
  makiya: {
    name: "Makiya",
    ability: "Reality",
    thought: "Realism",
    sourceLight: "The Light of Machiavelli",
    origin: "Machiavelli",
    blurb:
      "A sharp-tongued realist. An elder who cuts in with utility over ideals, and \"Does it actually work?\" over polite pretense.",
  },
  ou: {
    name: "Ou",
    ability: "Knowledge and Action",
    thought: "Unity of Knowledge and Action, zhixing heyi",
    sourceLight: "The Light of Wang Yangming",
    origin: "Wang Yangming",
    blurb:
      "Composed and taciturn. \"To know and not act is not to know,\" he says, and quietly nudges you toward the smallest action.",
  },
};

/** 住人の表示名・能力などを、ja と en の組にして返す（ja の元データを正本に、en を対訳として足す）。 */
export function localizeResident<T extends { slug: string } & ResidentNames>(resident: T): T {
  const en = RESIDENT_NAMES_EN[resident.slug];
  if (!en) return resident;
  const out = { ...resident };
  for (const key of Object.keys(en) as (keyof ResidentNames)[]) out[key as keyof T] = pair(resident[key], en[key]) as T[keyof T];
  return out;
}

/** セオ・ヴィンチア（ティータイムの参加者）。綴りは題字画像どおり。 */
export const GUEST_NAMES_EN: Record<string, { name: string; metaLabel: string }> = {
  theo: { name: "Theo", metaLabel: "Protagonist" },
  vincia: { name: "Vincia", metaLabel: "Host" },
};

/** 業（テーマ）のタイトル。キーは業スラッグ。 */
export const THEME_TITLES_EN: Record<string, string> = {
  ai: "It hurts to love",
  aseri: "I feel left behind",
  atarimae: "I can't question the obvious",
  douchou: "I keep going along with others",
  fuan: "I'm anxious about what's ahead",
  fukushuu: "I want revenge",
  fushin: "I can't trust people",
  gensou: "I can't tell what's real",
  gouman: "I keep looking down on people",
  henka: "I want to change but can't",
  ikari: "I'm at the mercy of my emotions",
  imi: "What am I living for?",
  izon: "I want to quit but can't",
  jikan: "I'm trapped in time gone by",
  jiyuu: "I can't tell if I'm choosing freely",
  kitai: "I can't help getting my hopes up",
  kodoku: "I'm lonely on my own",
  koufuku: "What is happiness?",
  koukai: "If only I had done it differently",
  mayoi: "I dither and can't decide",
  mie: "I want others to think well of me",
  moke: "I keep acting based on what I stand to gain or lose",
  mujun: "I can't choose between the two",
  namake: "I keep putting things off",
  netami: "I envy other people",
  oi: "I don't want to grow old",
  ronpa: "I want to win the argument",
  shi: "I'm afraid of disappearing",
  shihai: "I want things my way",
  shuuchaku: "I can't let go",
  soushitsu: "I can't recover from a loss",
  tadashisa: "I don't know what is right",
  taikutsu: "Everything is boring",
  uso: "I don't know my true self",
  wakattete: "I know what I should do, but I can't bring myself to do it",
  wakeru: "I keep pigeonholing people",
  yurushi: "I just can't forgive",
  zaiakukan: "I blame myself",
};

export const THEME_CATEGORIES_EN: Record<string, { label: string; description: string }> = {
  desire: {
    label: "Desire & Greed",
    description: "Wanting, not letting go, wanting others to think well of you. Forces that grow from within.",
  },
  relations: {
    label: "Relationships",
    description: "Wanting to win, wanting to trust, being unable to forgive. The tremors that arise between people.",
  },
  emotion: {
    label: "Emotions",
    description: "Anger, anxiety, regret. Questions for when feelings toss you about.",
  },
  existence: {
    label: "Living",
    description: "Death, aging, meaning, time. Questions that touch living itself.",
  },
  knowledge: {
    label: "Knowledge & Understanding",
    description: "Understanding, not understanding, being unable to decide. The realm of how we see things.",
  },
  uncategorized: {
    label: "Uncategorized",
    description: "Newly added themes that have not yet been given a category.",
  },
};

/** 本編（main/*.md）・おはこのタイトル。キーは slug（`act1-01`・`ohako-aristo`）。 */
export const STORY_TITLES_EN: Record<string, string> = {
  "act1-01": "Arrival: To the Shadow Library",
  "act1-02": "The Entrance: On Remembering",
  "act1-03": "Unease: The Eleventh Seat",
  "act1-04": "The Light at the Return Desk: A Book Without a Title",
  "act2-01": "Because We're Holograms: It's All Right to Crumble",
  "act2-02": "The Empty Seat: I Can No Longer Ask That Question",
  "act2-03": "Murmurs: Only You Do Not Vanish",
  "act2-04": "The Number: The Meaning of the Eleventh Seat",
  "act3-01": "A Chain of Events: The Rule of Vanishing",
  "act3-02": "Evidence: The Old Roster",
  "act3-03": "Confrontation: The One Who Holds the Question",
  "act3-04": "Reversal: The Meaning of Vanishing",
  "act4-01": "The Last Resident: A Muddy Trinket",
  "act4-02": "The Book of Answers: The Complete Explanation",
  "act4-03": "A Page of Reality: The Snowy Town",
  "act4-04": "A Page of Information: The Door by the Pillow",
  "act4-05": "A Page of Thought: The Ruins of Thought",
  "act4-06": "A Page of the Cosmos: A Single Diagram",
  "act4-07": "How Will You Live? Beyond the Answer",
  "act4-08": "Graduation: Taking the Question Home",
  "ohako-aristo": "Classification: Aristo's Question",
  "ohako-dekaris": "Illusion: Dekaris's Question",
  "ohako-hegru": "Contradiction: Hegru's Question",
  "ohako-hue": "The Obvious: Hue's Question",
  "ohako-kantia": "Avatar: Kantia's Question",
  "ohako-makiya": "Fine-Sounding Words: Makiya's Question",
  "ohako-ou": "I Know, but I Can't Act: Ou's Question",
  "ohako-spino": "Death: Spino's Question",
};

export const ACT_HEADINGS_EN: Record<number, string> = {
  1: "Act One: Arrival and the First Dialogues",
  2: "Act Two: The First Vanishing",
  3: "Act Three: A Chain of Events and the Confrontation",
  4: "Act Four: The Book of Answers",
};

export const ACT_LABELS_EN: Record<number, string> = { 1: "Act One", 2: "Act Two", 3: "Act Three", 4: "Act Four" };

/** ティータイムの題・相談文。キーは話題 slug。 */
export const TEA_TIME_EN: Record<string, { title: string; question: string }> = {
  "aging-parents-remote": {
    title: "Aging Parents, Far Away",
    question: "When all I can do is watch my aging parents from afar through a screen, how should I deal with it?",
  },
  confession: {
    title: "The Fear of Confessing",
    question: "What should I do when I'm afraid to tell someone I like how I feel?",
  },
  farewell: {
    title: "The Fear of Parting",
    question: "How should I come to terms with the fear of parting with someone dear to me?",
  },
  rich: {
    title: "Wanting to Be Rich",
    question: "How should I handle my wish to become rich?",
  },
  "comiket-desire": {
    title: "Guilt at the Festival",
    question:
      "Is it fair to call the guilt I feel, amid a crowd that hides no desire at a festival of self-published books, a celebration of humanity?",
  },
  "ai-extinction": {
    title: "AI and Humankind",
    question: "How should I think about the fear that artificial intelligence might destroy humankind?",
  },
  "sage-time": {
    title: "The Emptiness That Follows",
    question:
      "The emptiness I feel after masturbation, which Japanese slang calls 'sage time,' frightens me. Can you sages make it go away?",
  },
  "puberty-desire": {
    title: "My Dirty Self and My Teacher",
    question:
      "How should I think about adolescence, when I first notice sexual desire and feel that both I and my teacher are dirty?",
  },
  temperature: {
    title: "The Wonder of Temperature",
    question: "How should I think about the wonder that we live so close to the lower limit of temperature?",
  },
  "finite-life": {
    title: "The Pain of Never Reading It All or Going Everywhere",
    question: "How should I accept the finitude of being unable to read every book or visit every country?",
  },
  "media-agitation": {
    title: "When the News Stirs People Up",
    question: "How should I keep my distance when it hurts to see news coverage and public debate stirring people up?",
  },
  scandal: {
    title: "Watching Scandals",
    question: "How should I watch celebrities disappear from public view after scandals?",
  },
  "youtube-monetization": {
    title: "I Can't See Myself Earning on YouTube",
    question:
      "I want to earn on YouTube, but the conditions keep getting harder and I can't picture it. How should I think about this?",
  },
  unpersuadable: {
    title: "Someone I Can't Persuade",
    question: "How should I deal with someone whose way of thinking is so different that I cannot persuade them?",
  },
  "ai-job": {
    title: "AI and Work",
    question: "How should I deal with the anxiety that artificial intelligence may take my job?",
  },
  genius: {
    title: "I Can't Match a Genius",
    question: "How should I live when I feel I can never match a genius?",
  },
  "world-cup": {
    title: "The Sting of the World Cup",
    question: "How should I come to terms with the sting of World Cup losses shaped by bad luck, injuries, and refereeing decisions?",
  },
  legacy: {
    title: "What to Leave Behind",
    question: "What should I think about when I don't know what to leave behind in life?",
  },
  "future-seen": {
    title: "The Fear of Seeing My Future",
    question: "How should I rethink things when I feel I can see my own future and it frightens me?",
  },
  "death-pain": {
    title: "The Pain of Dying",
    question: "How should I come to terms with the fear that comes from imagining the pain of dying?",
  },
  birth: {
    title: "The Fear of Childbirth",
    question: "How should I live with the anxiety when childbirth feels frightening?",
  },
  war: {
    title: "Why War Never Goes Away",
    question: "How should I think about why war never disappears?",
  },
  "red-ocean": {
    title: "Fierce Competition",
    question: "What should I pay attention to so I don't get drawn into fierce competition?",
  },
  parenting: {
    title: "The Fear of Failing as a Parent",
    question: "How should I deal with the anxiety of not wanting to fail at raising my child?",
  },
  "beyond-life": {
    title: "Never Seeing the Result",
    question: "Why can people care about results they will never live to see?",
  },
  adhd: {
    title: "Living with ADHD",
    question: "How should I go about my life while living with ADHD?",
  },
  illness: {
    title: "Living with Illness",
    question: "How should I go on living with an illness?",
  },
  military: {
    title: "Without an Army",
    question: "Is it really true that a country without an army will not be attacked?",
  },
  "national-interest": {
    title: "Politics Against the National Interest",
    question: "Why do politicians and parties act in ways that seem to go against the national interest?",
  },
  mob: {
    title: "The Folly of the Crowd",
    question: "How should I come to terms with loathing the folly of the crowd?",
  },
  "birth-origin": {
    title: "Cursing Where I Was Born",
    question: "How should I think about it when I curse the circumstances I was born into?",
  },
  "birth-country": {
    title: "The Country You're Born In",
    question: "How should I think about the reality that most people are not born into a wealthy country?",
  },
  "cosmic-loneliness": {
    title: "Cosmic Loneliness",
    question: "How should I come to terms with the possibility that there may be no beings like us elsewhere in the universe?",
  },
  "one-world": {
    title: "The World Becoming One",
    question: "Is it truly an ideal for all the countries of the world to become one?",
  },
  undiagnosed: {
    title: "The Undiagnosed Illness",
    question: "Aren't there many people whose minds are ill and who simply haven't been diagnosed?",
  },
  "immortal-state": {
    title: "A Country That Never Falls",
    question: "Can a country that never falls be built? Why do dictatorships keep on lasting?",
  },
  "political-hack": {
    title: "Rereading the System",
    question: "What does it mean to reinterpret politics and institutions and make use of them?",
  },
  "failed-work": {
    title: "A Failed Work",
    question: "How should I respond to the pressure to pretend a failed work wasn't a failure?",
  },
  discrimination: {
    title: "Experiences of Discrimination",
    question: "How should I carry the experience of being discriminated against from here on?",
  },
  competition: {
    title: "Winning at Business and Exams",
    question: "How should I strengthen the will to win at business or at exams?",
  },
  "child-lies": {
    title: "A Child's Lies",
    question: "How should a parent respond when a child starts to lie?",
  },
  "envied-by-friend": {
    title: "A Friend Who Isn't Happy for Me",
    question: "How should I take it when a friend can't genuinely be happy for my success?",
  },
  "someone-slacking": {
    title: "Someone Close Who Slacks Off",
    question: "Should I overlook the slacking of someone close to me, or should I say something?",
  },
  "family-anger": {
    title: "A Family Member Quick to Anger",
    question: "How should I treat a family member who gets angry so easily?",
  },
  "child-bored": {
    title: "The Child Who Says \"Boring\"",
    question: "What can a parent offer a child who keeps saying \"it's boring\"?",
  },
  "cancel-apology": {
    title: "An Apology That Isn't Forgiven",
    question: "How should I conduct myself in an atmosphere where even an apology will not be forgiven?",
  },
  "ai-companion": {
    title: "AI as a Friend",
    question: "Is it strange to feel that an AI is someone to confide in, like a friend?",
  },
  "deepfake-truth": {
    title: "I Can't Tell What's Real",
    question: "What should I believe when images and videos of uncertain authenticity are everywhere?",
  },
  "algorithm-feed": {
    title: "When Recommendations Shape My Tastes",
    question: "How can I break free when I feel my own tastes are being decided by recommendations?",
  },
  "ai-creativity": {
    title: "AI and the Meaning of Creating",
    question: "In an age when AI can create images and write, is there still meaning in my making things?",
  },
  "oshi-katsu": {
    title: "Pouring My Heart into What I Love",
    question: "Should I feel guilty about pouring so much money and time into the person or thing I'm devoted to?",
  },
  "anonymous-self": {
    title: "My Anonymous Self",
    question: "Which is the real me: the one who writes anonymously, or the one with my real name?",
  },
  "parasocial-breakup": {
    title: "A Creator Who Disillusioned Me",
    question:
      "When a streamer or writer I loved disillusions me with their words or actions, must I come to hate their work too?",
  },
  "digital-legacy": {
    title: "Posts That Outlive Me",
    question: "How should I think about my accounts and posts remaining after I die?",
  },
  "attention-span": {
    title: "I Can't Concentrate",
    question: "How should I think about myself when I can no longer concentrate on long writing or films?",
  },
  "vote-meaningless": {
    title: "The Meaning of One Vote",
    question: "When one vote feels like it changes nothing, is there any meaning in going to vote?",
  },
  "rating-fatigue": {
    title: "Judged by Stars",
    question: "How should I think about it when rating people by stars, and being rated, wears me out?",
  },
  "trading-card-boom": {
    title: "Soaring Card Prices",
    question: "How should I think about the people who buy cards at soaring prices, and the game that still holds together?",
  },
  "lover-ex-nearby": {
    title: "My Partner's Ex Is Nearby",
    question: "Should I give in to the feeling that I can't bear the ex of my first romantic partner living nearby?",
  },
  "partner-past": {
    title: "My Partner's Past Affair",
    question:
      "What should I do when I want to know who my partner's past affair was with, yet don't want to cut ties?",
  },
  "solo-comfort": {
    title: "When Being Alone Feels Easier",
    question:
      "When I find being alone easier and don't feel a desire for a romantic relationship, is it right to tell myself \"that's fine\"?",
  },
  "long-running-boredom": {
    title: "A Long-Running Series I Find Dull",
    question:
      "How should I sort out my feelings about a long-running series everyone around me finds fascinating but I find dull?",
  },
  "bleached-blockbusters": {
    title: "Sanitized Blockbusters",
    question: "Is it really true that big movies are being sanitized by too many taboos?",
  },
};

/** 世界用語・固有の呼称（本文の地の言葉）。 */
export const TERMS_EN = {
  starsea: "Starsea of Wisdom",
  shadowLibrary: "Shadow Library",
} as const;

// --- ja の元データに en の対訳を足し、ja と en の組にして返すヘルパー ---
// 対訳が無いキーは ja のまま返す（ビルドは落とさない）。網羅は src/i18n/names.test.ts が検査する。

export function themeTitle(slug: string, jaTitle: string): string {
  return pair(jaTitle, THEME_TITLES_EN[slug] ?? jaTitle);
}

export function localizeThemes<T extends { slug: string; title: string }>(themes: T[]): T[] {
  return themes.map((th) => ({ ...th, title: themeTitle(th.slug, th.title) }));
}

export function localizeCategory<T extends { slug: string; label: string; description: string }>(category: T): T {
  const en = THEME_CATEGORIES_EN[category.slug];
  return en ? { ...category, label: pair(category.label, en.label), description: pair(category.description, en.description) } : category;
}

export function storyTitle(slug: string, jaTitle: string): string {
  return pair(jaTitle, STORY_TITLES_EN[slug] ?? jaTitle);
}

export function actHeading(act: number, jaHeading: string | undefined): string | undefined {
  return jaHeading === undefined ? undefined : pair(jaHeading, ACT_HEADINGS_EN[act] ?? jaHeading);
}

export function actLabel(act: number, jaLabel: string | undefined): string | undefined {
  return jaLabel === undefined ? undefined : pair(jaLabel, ACT_LABELS_EN[act] ?? jaLabel);
}

export function localizeTeaTime<T extends { slug: string; title: string; question: string }>(q: T): T {
  const en = TEA_TIME_EN[q.slug];
  return en ? { ...q, title: pair(q.title, en.title), question: pair(q.question, en.question) } : q;
}

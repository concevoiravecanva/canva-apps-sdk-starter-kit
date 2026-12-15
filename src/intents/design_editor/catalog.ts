import {
  defineMessages,
  type MessageDescriptor,
  type IntlShape,
} from "react-intl";
export const ui = defineMessages({
  cardName: {
    defaultMessage: "{title}, {category}, {age}",
    description: "Accessible name of a challenge button",
  },
  brand: {
    defaultMessage: "Atlas",
    description: "Atlas ui brand",
  },
  tagline: {
    defaultMessage: "Invent games. Explore ideas.",
    description: "Atlas ui tagline",
  },
  age: {
    defaultMessage: "Age",
    description: "Atlas ui age",
  },
  theme: {
    defaultMessage: "Theme",
    description: "Atlas ui theme",
  },
  allAge: {
    defaultMessage: "All ages",
    description: "Atlas ui allAge",
  },
  allTheme: {
    defaultMessage: "All themes",
    description: "Atlas ui allTheme",
  },
  ageLabel: {
    defaultMessage: "Ages {range}",
    description: "Atlas ui ageLabel",
  },
  players: {
    defaultMessage: "{range} players",
    description: "Atlas ui players",
  },
  time: {
    defaultMessage: "About {n, number} min",
    description: "Atlas ui time",
  },
  back: {
    defaultMessage: "All challenges",
    description: "Atlas ui back",
  },
  empty: {
    defaultMessage: "No challenges match. Try another age or theme.",
    description: "Atlas ui empty",
  },
  child: {
    defaultMessage: "Child",
    description: "Atlas ui child",
  },
  adult: {
    defaultMessage: "Adult",
    description: "Atlas ui adult",
  },
  materials: {
    defaultMessage: "Materials",
    description: "Atlas ui materials",
  },
  card: {
    defaultMessage: "Child challenge card",
    description: "Atlas ui card",
  },
  guide: {
    defaultMessage: "Adult guide",
    description: "Atlas ui guide",
  },
  print: {
    defaultMessage: "Printable materials",
    description: "Atlas ui print",
  },
  rules: {
    defaultMessage: "Rules sheet",
    description: "Atlas ui rules",
  },
  add: {
    defaultMessage: "Add to design",
    description: "Atlas ui add",
  },
  busy: {
    defaultMessage: "Adding pages…",
    description: "Atlas ui busy",
  },
  success: {
    defaultMessage: "{n, plural, one {One page added.} other {# pages added.}}",
    description: "Atlas ui success",
  },
  error: {
    defaultMessage:
      "Could not add all pages. Check your design before trying again.",
    description: "Atlas ui error",
  },
  unsupported: {
    defaultMessage:
      "Open a design that supports adding pages, such as an A4 document.",
    description: "Atlas ui unsupported",
  },
  start: {
    defaultMessage: "The situation",
    description: "Atlas ui start",
  },
  task: {
    defaultMessage: "Your challenge",
    description: "Atlas ui task",
  },
  idea: {
    defaultMessage: "What to explore",
    description: "Atlas ui idea",
  },
  help: {
    defaultMessage: "How to help",
    description: "Atlas ui help",
  },
  ask: {
    defaultMessage: "Ask together",
    description: "Atlas ui ask",
  },
  change: {
    defaultMessage: "After the first round",
    description: "Atlas ui change",
  },
  footer: {
    defaultMessage: "Invent. Play. Discuss. Change.",
    description: "Atlas ui footer",
  },
  name: {
    defaultMessage: "Game name",
    description: "Atlas ui name",
  },
  goal: {
    defaultMessage: "Goal",
    description: "Atlas ui goal",
  },
  people: {
    defaultMessage: "Players",
    description: "Atlas ui people",
  },
  actions: {
    defaultMessage: "Actions",
    description: "Atlas ui actions",
  },
  limits: {
    defaultMessage: "Rules",
    description: "Atlas ui limits",
  },
  result: {
    defaultMessage: "What happened?",
    description: "Atlas ui result",
  },
  next: {
    defaultMessage: "What will we change?",
    description: "Atlas ui next",
  },
  choose: {
    defaultMessage: "Choose A4 pages",
    description: "Atlas ui choose",
  },
  source: {
    defaultMessage: "Further reading",
    description: "Atlas ui source",
  },
  range: {
    defaultMessage: "{min, number}–{max, number}",
    description: "Atlas ui range",
  },
  plus: {
    defaultMessage: "{min, number}+",
    description: "Atlas ui plus",
  },
  meta: {
    defaultMessage: "{brand}   /   {id}   /   {theme}",
    description: "Print header with app name, challenge code and theme",
  },
  details: {
    defaultMessage: "{age}  ·  {players}  ·  {time}",
    description: "Atlas ui details",
  },
  Logic: {
    defaultMessage: "Logic",
    description: "Atlas ui Logic",
  },
  Economy: {
    defaultMessage: "Economy",
    description: "Atlas ui Economy",
  },
  Cooperation: {
    defaultMessage: "Cooperation",
    description: "Atlas ui Cooperation",
  },
  Justice: {
    defaultMessage: "Justice",
    description: "Atlas ui Justice",
  },
  Information: {
    defaultMessage: "Information",
    description: "Atlas ui Information",
  },
  Systems: {
    defaultMessage: "Systems",
    description: "Atlas ui Systems",
  },
});
export const parts = defineMessages({
  grid: {
    defaultMessage: "Grid",
    description: "Atlas parts grid",
  },
  tokens: {
    defaultMessage: "Tokens",
    description: "Atlas parts tokens",
  },
  arrows: {
    defaultMessage: "Arrows",
    description: "Atlas parts arrows",
  },
  dice: {
    defaultMessage: "Printable dice nets",
    description: "Atlas parts dice",
  },
  score: {
    defaultMessage: "Score sheet",
    description: "Atlas parts score",
  },
  village: {
    defaultMessage: "Village cards",
    description: "Atlas parts village",
  },
  resources: {
    defaultMessage: "Resource tokens",
    description: "Atlas parts resources",
  },
  lake: {
    defaultMessage: "Lake board",
    description: "Atlas parts lake",
  },
  fish: {
    defaultMessage: "Fish tokens",
    description: "Atlas parts fish",
  },
  player: {
    defaultMessage: "Player cards",
    description: "Atlas parts player",
  },
  ability: {
    defaultMessage: "Ability cards",
    description: "Atlas parts ability",
  },
  blank: {
    defaultMessage: "Blank cards",
    description: "Atlas parts blank",
  },
  promise: {
    defaultMessage: "Promise cards",
    description: "Atlas parts promise",
  },
  characters: {
    defaultMessage: "Giant and mouse tokens",
    description: "Atlas parts characters",
  },
  role: {
    defaultMessage: "Role cards",
    description: "Atlas parts role",
  },
  symbols: {
    defaultMessage: "Symbol cards",
    description: "Atlas parts symbols",
  },
  maps: {
    defaultMessage: "Three complementary maps",
    description: "Atlas parts maps",
  },
  explorers: {
    defaultMessage: "Explorer tokens",
    description: "Atlas parts explorers",
  },
  buildings: {
    defaultMessage: "Building tiles",
    description: "Atlas parts buildings",
  },
  roads: {
    defaultMessage: "Roads",
    description: "Atlas parts roads",
  },
  rule: {
    defaultMessage: "Blank rule cards",
    description: "Atlas parts rule",
  },
});
export const copy = defineMessages({
  LOG001title: {
    defaultMessage: "The impossible piece",
    description: "Atlas copy LOG001title",
  },
  LOG001story: {
    defaultMessage: "One new piece has joined the board. How does it move?",
    description: "Atlas copy LOG001story",
  },
  LOG001task: {
    defaultMessage:
      "Invent a piece that can reach every square on a board, but cannot reach every square in one move.",
    description: "Atlas copy LOG001task",
  },
  LOG001concept: {
    defaultMessage: "Spatial reasoning, reachability and constraints.",
    description: "Atlas copy LOG001concept",
  },
  LOG001idea: {
    defaultMessage:
      "A move links one square to another. Following a chain of moves helps children see how a small limit can change the whole board.",
    description: "Atlas copy LOG001idea",
  },
  LOG001guide: {
    defaultMessage:
      "Invite two players to start in different corners and trace their paths.",
    description: "Atlas copy LOG001guide",
  },
  LOG001question: {
    defaultMessage: "Are there squares the piece can never reach?",
    description: "Atlas copy LOG001question",
  },
  LOG001follow: {
    defaultMessage: "Does the starting square matter?",
    description: "Atlas copy LOG001follow",
  },
  LOG001variation: {
    defaultMessage: "Remove some squares from the board.",
    description: "Atlas copy LOG001variation",
  },
  LOG002title: {
    defaultMessage: "The unfair die",
    description: "Atlas copy LOG002title",
  },
  LOG002story: {
    defaultMessage:
      "Write different numbers on each paper die and tape it together.",
    description: "Atlas copy LOG002story",
  },
  LOG002task: {
    defaultMessage:
      "Players have different dice. Invent rules that give everyone equal chances of winning.",
    description: "Atlas copy LOG002task",
  },
  LOG002concept: {
    defaultMessage: "Probability and fairness.",
    description: "Atlas copy LOG002concept",
  },
  LOG002idea: {
    defaultMessage:
      "A single win tells us little about chance. Comparing many rounds lets players separate a lucky result from an advantage built into the rules.",
    description: "Atlas copy LOG002idea",
  },
  LOG002guide: {
    defaultMessage:
      "Ask everyone to predict the result before rolling. Compare predictions with the record.",
    description: "Atlas copy LOG002guide",
  },
  LOG002question: {
    defaultMessage: "How can you test whether the game is fair?",
    description: "Atlas copy LOG002question",
  },
  LOG002follow: {
    defaultMessage: "How many rounds changed your mind?",
    description: "Atlas copy LOG002follow",
  },
  LOG002variation: {
    defaultMessage: "Change one die after the first game.",
    description: "Atlas copy LOG002variation",
  },
  ECO001title: {
    defaultMessage: "The village without money",
    description: "Atlas copy ECO001title",
  },
  ECO001story: {
    defaultMessage:
      "One village grows food, one makes tools and one collects wood.",
    description: "Atlas copy ECO001story",
  },
  ECO001task: {
    defaultMessage:
      "Three villages produce different resources. Invent a system that lets them exchange resources without money.",
    description: "Atlas copy ECO001task",
  },
  ECO001concept: {
    defaultMessage: "Exchange, interdependence and barter.",
    description: "Atlas copy ECO001concept",
  },
  ECO001idea: {
    defaultMessage:
      "A trade depends on what each side needs. Following one resource around the villages can reveal who depends on whom and when exchange stops.",
    description: "Atlas copy ECO001idea",
  },
  ECO001guide: {
    defaultMessage: "Let each village explain a trade it turned down.",
    description: "Atlas copy ECO001guide",
  },
  ECO001question: {
    defaultMessage: "What happens when a village wants nothing in return?",
    description: "Atlas copy ECO001question",
  },
  ECO001follow: {
    defaultMessage: "Who could wait longest for a trade?",
    description: "Atlas copy ECO001follow",
  },
  ECO001variation: {
    defaultMessage: "A fourth village appears.",
    description: "Atlas copy ECO001variation",
  },
  ECO002title: {
    defaultMessage: "The fishermen's lake",
    description: "Atlas copy ECO002title",
  },
  ECO002story: {
    defaultMessage:
      "You share one lake. Decide how many fish must stay for new fish to appear.",
    description: "Atlas copy ECO002story",
  },
  ECO002task: {
    defaultMessage:
      "Everyone wants to catch fish. Fish reproduce only if enough remain. Invent rules that allow fishing without emptying the lake.",
    description: "Atlas copy ECO002task",
  },
  ECO002concept: {
    defaultMessage: "Common resources and collective action.",
    description: "Atlas copy ECO002concept",
  },
  ECO002idea: {
    defaultMessage:
      "Each catch benefits one person and changes the next round for everyone. Watching the lake over time makes that connection visible.",
    description: "Atlas copy ECO002idea",
  },
  ECO002guide: {
    defaultMessage:
      "Pause between rounds and invite each fisher to describe what changed.",
    description: "Atlas copy ECO002guide",
  },
  ECO002question: {
    defaultMessage:
      "Can a good decision for one player be harmful to everyone?",
    description: "Atlas copy ECO002question",
  },
  ECO002follow: {
    defaultMessage: "Who feels the effect of a large catch first?",
    description: "Atlas copy ECO002follow",
  },
  ECO002variation: {
    defaultMessage: "Fish reproduce more slowly.",
    description: "Atlas copy ECO002variation",
  },
  COO001title: {
    defaultMessage: "All or none",
    description: "Atlas copy COO001title",
  },
  COO001story: {
    defaultMessage:
      "Your team has one task. Each person has a different power.",
    description: "Atlas copy COO001story",
  },
  COO001task: {
    defaultMessage:
      "Invent a game in which every player has an ability that is essential to winning together.",
    description: "Atlas copy COO001task",
  },
  COO001concept: {
    defaultMessage: "Complementarity and interdependence.",
    description: "Atlas copy COO001concept",
  },
  COO001idea: {
    defaultMessage:
      "A group can depend on someone whose contribution is easy to miss. Tracing a win backwards helps children notice those hidden connections.",
    description: "Atlas copy COO001idea",
  },
  COO001guide: {
    defaultMessage:
      "Invite each child to describe a moment when they needed someone else.",
    description: "Atlas copy COO001guide",
  },
  COO001question: {
    defaultMessage: "Can the group win without one participant?",
    description: "Atlas copy COO001question",
  },
  COO001follow: {
    defaultMessage: "Whose power was hardest to use?",
    description: "Atlas copy COO001follow",
  },
  COO001variation: {
    defaultMessage: "One player temporarily loses an ability.",
    description: "Atlas copy COO001variation",
  },
  COO002title: {
    defaultMessage: "The promise",
    description: "Atlas copy COO002title",
  },
  COO002story: {
    defaultMessage: "You can trade things now and promise to trade more later.",
    description: "Atlas copy COO002story",
  },
  COO002task: {
    defaultMessage:
      "Invent a game where players can make promises but are not required to keep them.",
    description: "Atlas copy COO002task",
  },
  COO002concept: {
    defaultMessage: "Trust, reputation and cooperation.",
    description: "Atlas copy COO002concept",
  },
  COO002idea: {
    defaultMessage:
      "An agreement can affect later choices even when nobody enforces it. Players can explore how trust grows or fades across repeated encounters.",
    description: "Atlas copy COO002idea",
  },
  COO002guide: {
    defaultMessage:
      "Ask about decisions in the game. Keep personal judgments out of the conversation.",
    description: "Atlas copy COO002guide",
  },
  COO002question: {
    defaultMessage:
      "Why would someone keep a promise when they could break it?",
    description: "Atlas copy COO002question",
  },
  COO002follow: {
    defaultMessage: "What would make you trust that player again?",
    description: "Atlas copy COO002follow",
  },
  COO002variation: {
    defaultMessage: "Introduce a new player who has no reputation.",
    description: "Atlas copy COO002variation",
  },
  JUS001title: {
    defaultMessage: "The giant and the mouse",
    description: "Atlas copy JUS001title",
  },
  JUS001story: {
    defaultMessage:
      "Two tiny footprints and two huge ones lead to the same board.",
    description: "Atlas copy JUS001story",
  },
  JUS001task: {
    defaultMessage:
      "A giant is ten times stronger than a mouse. Invent rules that give both equal chances of winning.",
    description: "Atlas copy JUS001task",
  },
  JUS001concept: {
    defaultMessage: "Equity and asymmetric balance.",
    description: "Atlas copy JUS001concept",
  },
  JUS001idea: {
    defaultMessage:
      "Giving everyone the same move can preserve an advantage. Comparing play from both sides helps participants decide what an equal chance means to them.",
    description: "Atlas copy JUS001idea",
  },
  JUS001guide: {
    defaultMessage:
      "Let each player describe a turn from the other character’s point of view.",
    description: "Atlas copy JUS001guide",
  },
  JUS001question: {
    defaultMessage: "Can different rules be fair?",
    description: "Atlas copy JUS001question",
  },
  JUS001follow: {
    defaultMessage: "Which move felt most different after swapping?",
    description: "Atlas copy JUS001follow",
  },
  JUS001variation: {
    defaultMessage: "Players exchange characters.",
    description: "Atlas copy JUS001variation",
  },
  JUS002title: {
    defaultMessage: "Before you know your role",
    description: "Atlas copy JUS002title",
  },
  JUS002story: {
    defaultMessage:
      "A new world needs laws. Write different powers on the role cards and turn them over.",
    description: "Atlas copy JUS002story",
  },
  JUS002task: {
    defaultMessage:
      "Invent rules for a world with powerful and weak characters. Assign the characters randomly only after agreeing on the rules.",
    description: "Atlas copy JUS002task",
  },
  JUS002concept: {
    defaultMessage: "Justice and Rawls's veil of ignorance.",
    description: "Atlas copy JUS002concept",
  },
  JUS002idea: {
    defaultMessage:
      "Choosing rules before knowing your position can change which risks you accept. Compare the reasons people give before and after the draw.",
    description: "Atlas copy JUS002idea",
  },
  JUS002guide: {
    defaultMessage:
      "Save the first agreement. Ask each player to revisit one clause after playing.",
    description: "Atlas copy JUS002guide",
  },
  JUS002question: {
    defaultMessage: "Would you choose different rules if you knew your role?",
    description: "Atlas copy JUS002question",
  },
  JUS002follow: {
    defaultMessage: "Which rule would you keep in every role?",
    description: "Atlas copy JUS002follow",
  },
  JUS002variation: {
    defaultMessage: "Introduce a new character with unusual abilities.",
    description: "Atlas copy JUS002variation",
  },
  JUS002reference: {
    defaultMessage: "John Rawls, A Theory of Justice (1971), §24.",
    description: "Atlas copy JUS002reference",
  },
  INF001title: {
    defaultMessage: "The silent world",
    description: "Atlas copy INF001title",
  },
  INF001story: {
    defaultMessage: "Your team has a shared task. The room must stay quiet.",
    description: "Atlas copy INF001story",
  },
  INF001task: {
    defaultMessage:
      "Invent a cooperative game in which nobody is allowed to speak.",
    description: "Atlas copy INF001task",
  },
  INF001concept: {
    defaultMessage: "Communication and shared conventions.",
    description: "Atlas copy INF001concept",
  },
  INF001idea: {
    defaultMessage:
      "A sign can mean different things to different people. Children discover how repeated use and feedback can turn a gesture into a shared signal.",
    description: "Atlas copy INF001idea",
  },
  INF001guide: {
    defaultMessage:
      "After play, ask two people separately what the same sign meant.",
    description: "Atlas copy INF001guide",
  },
  INF001question: {
    defaultMessage: "How can players create a common language?",
    description: "Atlas copy INF001question",
  },
  INF001follow: {
    defaultMessage: "When did a sign surprise you?",
    description: "Atlas copy INF001follow",
  },
  INF001variation: {
    defaultMessage: "Remove one communication method.",
    description: "Atlas copy INF001variation",
  },
  INF002title: {
    defaultMessage: "Three maps",
    description: "Atlas copy INF002title",
  },
  INF002story: {
    defaultMessage:
      "Each explorer has part of a trail. The diamond marks the end.",
    description: "Atlas copy INF002story",
  },
  INF002task: {
    defaultMessage:
      "Three explorers have different, incomplete maps. Invent a way to find their destination together without showing their maps.",
    description: "Atlas copy INF002task",
  },
  INF002concept: {
    defaultMessage: "Distributed knowledge and communication.",
    description: "Atlas copy INF002concept",
  },
  INF002idea: {
    defaultMessage:
      "Each map leaves a gap. Connecting descriptions across maps helps players see what the group can know even when each person sees only a fragment.",
    description: "Atlas copy INF002idea",
  },
  INF002guide: {
    defaultMessage:
      "Ask each explorer which clue from someone else changed their picture.",
    description: "Atlas copy INF002guide",
  },
  INF002question: {
    defaultMessage:
      "How can you combine information that nobody possesses alone?",
    description: "Atlas copy INF002question",
  },
  INF002follow: {
    defaultMessage: "How did you know two paths met?",
    description: "Atlas copy INF002follow",
  },
  INF002variation: {
    defaultMessage: "One piece of information becomes outdated.",
    description: "Atlas copy INF002variation",
  },
  SYS001title: {
    defaultMessage: "The city without an architect",
    description: "Atlas copy SYS001title",
  },
  SYS001story: {
    defaultMessage:
      "Your town starts on an empty board. Take turns adding tiles.",
    description: "Atlas copy SYS001story",
  },
  SYS001task: {
    defaultMessage:
      "Invent three simple construction rules. Each player builds part of a city without deciding its final shape.",
    description: "Atlas copy SYS001task",
  },
  SYS001concept: {
    defaultMessage: "Emergence and self-organization.",
    description: "Atlas copy SYS001concept",
  },
  SYS001idea: {
    defaultMessage:
      "Repeated local decisions can produce a pattern nobody planned. Comparing two towns built with the same rules reveals what depends on the order of play.",
    description: "Atlas copy SYS001idea",
  },
  SYS001guide: {
    defaultMessage:
      "Pause halfway and invite predictions. Return to them when the city is complete.",
    description: "Atlas copy SYS001guide",
  },
  SYS001question: {
    defaultMessage: "Can simple rules create complex results?",
    description: "Atlas copy SYS001question",
  },
  SYS001follow: {
    defaultMessage: "Which pattern appeared without a plan?",
    description: "Atlas copy SYS001follow",
  },
  SYS001variation: {
    defaultMessage: "Give different rules to different players.",
    description: "Atlas copy SYS001variation",
  },
  SYS002title: {
    defaultMessage: "Is it still the same game?",
    description: "Atlas copy SYS002title",
  },
  SYS002story: {
    defaultMessage:
      "Write each starting rule on a separate card. Keep the old cards as you play.",
    description: "Atlas copy SYS002story",
  },
  SYS002task: {
    defaultMessage:
      "Invent a game. Replace one rule after each round until none of the original rules remain.",
    description: "Atlas copy SYS002task",
  },
  SYS002concept: {
    defaultMessage: "Identity, continuity and the Ship of Theseus.",
    description: "Atlas copy SYS002concept",
  },
  SYS002idea: {
    defaultMessage:
      "A small change can feel familiar even when many changes together transform a game. Players can compare different ways of deciding what stayed the same.",
    description: "Atlas copy SYS002idea",
  },
  SYS002guide: {
    defaultMessage:
      "Keep the discarded rules in order. Invite players to mark when the game felt different.",
    description: "Atlas copy SYS002guide",
  },
  SYS002question: {
    defaultMessage: "At what point does a game become a different game?",
    description: "Atlas copy SYS002question",
  },
  SYS002follow: {
    defaultMessage: "Would restoring one rule bring the first game back?",
    description: "Atlas copy SYS002follow",
  },
  SYS002variation: {
    defaultMessage:
      "Let two groups evolve the same initial game independently.",
    description: "Atlas copy SYS002variation",
  },
});

export const colors = {
  Logic: "#416B94",
  Economy: "#A58140",
  Cooperation: "#50856B",
  Justice: "#89699F",
  Information: "#B56B50",
  Systems: "#518C90",
};
export type Theme = keyof typeof colors;
export type Material = keyof typeof parts;
export const ages = ["6–7", "8–9", "10–11", "12–13", "14–15", "16+"] as const;
export type Challenge = {
  id: string;
  theme: Theme;
  age: (typeof ages)[number];
  players: string;
  minutes: number;
  materials: Material[];
  reference?: MessageDescriptor;
} & Record<
  | "title"
  | "story"
  | "task"
  | "concept"
  | "idea"
  | "guide"
  | "question"
  | "follow"
  | "variation",
  MessageDescriptor
>;
export const challenges: Challenge[] = [
  {
    id: "LOG-001",
    theme: "Logic",
    age: "6–7",
    players: "2–4",
    minutes: 20,
    materials: ["grid", "tokens", "arrows"],
    title: copy.LOG001title,
    story: copy.LOG001story,
    task: copy.LOG001task,
    concept: copy.LOG001concept,
    idea: copy.LOG001idea,
    guide: copy.LOG001guide,
    question: copy.LOG001question,
    follow: copy.LOG001follow,
    variation: copy.LOG001variation,
  },
  {
    id: "LOG-002",
    theme: "Logic",
    age: "10–11",
    players: "2–4",
    minutes: 30,
    materials: ["dice", "tokens", "score"],
    title: copy.LOG002title,
    story: copy.LOG002story,
    task: copy.LOG002task,
    concept: copy.LOG002concept,
    idea: copy.LOG002idea,
    guide: copy.LOG002guide,
    question: copy.LOG002question,
    follow: copy.LOG002follow,
    variation: copy.LOG002variation,
  },
  {
    id: "ECO-001",
    theme: "Economy",
    age: "8–9",
    players: "3–6",
    minutes: 25,
    materials: ["village", "resources"],
    title: copy.ECO001title,
    story: copy.ECO001story,
    task: copy.ECO001task,
    concept: copy.ECO001concept,
    idea: copy.ECO001idea,
    guide: copy.ECO001guide,
    question: copy.ECO001question,
    follow: copy.ECO001follow,
    variation: copy.ECO001variation,
  },
  {
    id: "ECO-002",
    theme: "Economy",
    age: "10–11",
    players: "3–6",
    minutes: 30,
    materials: ["lake", "fish", "player"],
    title: copy.ECO002title,
    story: copy.ECO002story,
    task: copy.ECO002task,
    concept: copy.ECO002concept,
    idea: copy.ECO002idea,
    guide: copy.ECO002guide,
    question: copy.ECO002question,
    follow: copy.ECO002follow,
    variation: copy.ECO002variation,
  },
  {
    id: "COO-001",
    theme: "Cooperation",
    age: "6–7",
    players: "3–5",
    minutes: 20,
    materials: ["ability", "tokens", "blank"],
    title: copy.COO001title,
    story: copy.COO001story,
    task: copy.COO001task,
    concept: copy.COO001concept,
    idea: copy.COO001idea,
    guide: copy.COO001guide,
    question: copy.COO001question,
    follow: copy.COO001follow,
    variation: copy.COO001variation,
  },
  {
    id: "COO-002",
    theme: "Cooperation",
    age: "10–11",
    players: "3–6",
    minutes: 30,
    materials: ["promise", "resources"],
    title: copy.COO002title,
    story: copy.COO002story,
    task: copy.COO002task,
    concept: copy.COO002concept,
    idea: copy.COO002idea,
    guide: copy.COO002guide,
    question: copy.COO002question,
    follow: copy.COO002follow,
    variation: copy.COO002variation,
  },
  {
    id: "JUS-001",
    theme: "Justice",
    age: "8–9",
    players: "2–4",
    minutes: 25,
    materials: ["characters", "grid"],
    title: copy.JUS001title,
    story: copy.JUS001story,
    task: copy.JUS001task,
    concept: copy.JUS001concept,
    idea: copy.JUS001idea,
    guide: copy.JUS001guide,
    question: copy.JUS001question,
    follow: copy.JUS001follow,
    variation: copy.JUS001variation,
  },
  {
    id: "JUS-002",
    theme: "Justice",
    age: "12–13",
    players: "3–6",
    minutes: 35,
    materials: ["role", "resources", "blank"],
    title: copy.JUS002title,
    story: copy.JUS002story,
    task: copy.JUS002task,
    concept: copy.JUS002concept,
    idea: copy.JUS002idea,
    guide: copy.JUS002guide,
    question: copy.JUS002question,
    follow: copy.JUS002follow,
    variation: copy.JUS002variation,
    reference: copy.JUS002reference,
  },
  {
    id: "INF-001",
    theme: "Information",
    age: "6–7",
    players: "2–5",
    minutes: 15,
    materials: ["symbols", "arrows", "tokens"],
    title: copy.INF001title,
    story: copy.INF001story,
    task: copy.INF001task,
    concept: copy.INF001concept,
    idea: copy.INF001idea,
    guide: copy.INF001guide,
    question: copy.INF001question,
    follow: copy.INF001follow,
    variation: copy.INF001variation,
  },
  {
    id: "INF-002",
    theme: "Information",
    age: "8–9",
    players: "3",
    minutes: 25,
    materials: ["maps", "explorers"],
    title: copy.INF002title,
    story: copy.INF002story,
    task: copy.INF002task,
    concept: copy.INF002concept,
    idea: copy.INF002idea,
    guide: copy.INF002guide,
    question: copy.INF002question,
    follow: copy.INF002follow,
    variation: copy.INF002variation,
  },
  {
    id: "SYS-001",
    theme: "Systems",
    age: "10–11",
    players: "2–6",
    minutes: 30,
    materials: ["grid", "buildings", "roads"],
    title: copy.SYS001title,
    story: copy.SYS001story,
    task: copy.SYS001task,
    concept: copy.SYS001concept,
    idea: copy.SYS001idea,
    guide: copy.SYS001guide,
    question: copy.SYS001question,
    follow: copy.SYS001follow,
    variation: copy.SYS001variation,
  },
  {
    id: "SYS-002",
    theme: "Systems",
    age: "12–13",
    players: "2–6",
    minutes: 35,
    materials: ["rule", "grid", "tokens"],
    title: copy.SYS002title,
    story: copy.SYS002story,
    task: copy.SYS002task,
    concept: copy.SYS002concept,
    idea: copy.SYS002idea,
    guide: copy.SYS002guide,
    question: copy.SYS002question,
    follow: copy.SYS002follow,
    variation: copy.SYS002variation,
  },
];
export function range(intl: IntlShape, value: string) {
  const [min, max] = value.split("–").map(Number);
  return value.endsWith("+")
    ? intl.formatMessage(ui.plus, { min: parseInt(value, 10) })
    : max
      ? intl.formatMessage(ui.range, { min, max })
      : intl.formatNumber(Number(value));
}
export function info(intl: IntlShape, c: Challenge) {
  const f = intl.formatMessage;
  return {
    age: f(ui.ageLabel, { range: range(intl, c.age) }),
    players: f(ui.players, { range: range(intl, c.players) }),
    time: f(ui.time, { n: c.minutes }),
  };
}
export const sections = (c: Challenge) => [
  [ui.idea, c.concept, c.idea],
  [ui.help, c.guide],
  [ui.ask, c.question, c.follow],
  [ui.change, c.variation],
  ...(c.reference ? [[ui.source, c.reference]] : []),
];

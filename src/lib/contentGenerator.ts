export type Tone = "viral" | "professional" | "casual" | "hormozi";
export type Language = "english" | "hinglish";

export interface GeneratedContent {
  viralHook: string;
  youtubeScript: string;
  longVideoScript: string;
  blogPost: string;
  emailNewsletter: string;
  instagramCaption: string;
  linkedinPost: string;
  twitterThread: string[];
  hashtags: string[];
}

const viralHooks: Record<Tone, string[]> = {
  viral: [
    "Stop scrolling. This {topic} insight changes everything...",
    "Nobody is talking about this {topic} mistake.",
    "I wasted 3 years not knowing this about {topic}.",
    "POV: You just found the {topic} shortcut most people miss.",
  ],
  professional: [
    "After analyzing 100+ case studies on {topic}, here are the findings that matter most.",
    "The data on {topic} tells a story most professionals are missing.",
    "Here's the strategic framework for {topic} that top performers use.",
  ],
  casual: [
    "Okay, I have been deep-diving into {topic} and wow.",
    "Real talk about {topic}: here's what actually works.",
    "You need to hear this about {topic}.",
  ],
  hormozi: [
    "If you're struggling with {topic}, this is probably why.",
    "Most people don't have a {topic} problem. They have a clarity problem.",
    "The fastest way to get better at {topic} is to stop doing this.",
    "{topic} gets easier when you understand this one equation.",
  ],
};

const youtubeTemplates: Record<Tone, Record<Language, string>> = {
  viral: {
    english: `[HOOK - 0-3s]
"Wait... did you know this about {topic}?"

[PROBLEM - 3-10s]
Most people get {topic} completely wrong. They think it is about one thing, but the reality is different.

[SOLUTION - 10-25s]
Here is the truth: {topic} is about understanding the core principles.
- Point 1: The foundation nobody talks about
- Point 2: The strategy that compounds results
- Point 3: The mistake most people make

[CTA - 25-30s]
Follow for more {topic} breakdowns.`,
    hinglish: `[HOOK - 0-3s]
"Bhai ye {topic} ke baare mein kisi ne nahi bataya."

[PROBLEM - 3-10s]
Sabko lagta hai {topic} simple hai, but bahut log galat cheez pe focus karte hain.

[SOLUTION - 10-25s]
Dekho, {topic} ka asli game yeh hai:
- Pehli baat: Foundation strong karo
- Doosri baat: Strategy follow karo
- Teesri baat: Ye galti mat karna

[CTA - 25-30s]
Follow karo agar value mili.`,
  },
  professional: {
    english: `[HOOK - 0-3s]
"The data on {topic} reveals something unexpected."

[CONTEXT - 3-10s]
In our analysis of {topic}, we found patterns that challenge conventional wisdom.

[KEY INSIGHTS - 10-25s]
Three critical takeaways:
1. The primary driver is not what most experts suggest
2. There is a compounding effect when applied consistently
3. The ROI timeline is shorter than expected

[CTA - 25-30s]
Subscribe for weekly insights on {topic} and related strategies.`,
    hinglish: `[HOOK - 0-3s]
"Guys {topic} pe research kiya toh surprising pattern mila."

[CONTEXT - 3-10s]
Bahut log {topic} ko galat samajhte hain. Aaj clear karte hain.

[KEY INSIGHTS - 10-25s]
Teen important baatein:
1. Jo sab kehte hain woh incomplete hai
2. Consistency se compound effect aata hai
3. Results expected se jaldi mil sakte hain

[CTA - 25-30s]
Subscribe karo weekly insights ke liye.`,
  },
  casual: {
    english: `[HOOK - 0-3s]
"Okay, hear me out about {topic}..."

[STORY - 3-10s]
I was looking into {topic} and found something pretty wild.

[THE GOOD STUFF - 10-25s]
Basically:
- This one thing changes everything
- It is simpler than people make it
- Once you get it, everything clicks

[CTA - 25-30s]
Tell me if you knew this already.`,
    hinglish: `[HOOK - 0-3s]
"Yaar {topic} ke baare mein suno..."

[STORY - 3-10s]
Main randomly {topic} check kar raha tha aur kuch crazy mila.

[THE GOOD STUFF - 10-25s]
Basically:
- Ek cheez sab badal deti hai
- Log ise complicated bana dete hain
- Samajh aaye toh sab easy hai

[CTA - 25-30s]
Comment mein batao agar pehle se pata tha.`,
  },
  hormozi: {
    english: `[HOOK - 0-3s]
"If you're not getting results with {topic}, you're probably solving the wrong problem."

[PROBLEM - 3-10s]
Most people add more tactics. More tools. More complexity.
But complexity is usually the tax you pay for unclear thinking.

[SOLUTION - 10-45s]
Use this simple filter:
1. What is the dream outcome?
2. What proof makes it believable?
3. How fast can they see progress?
4. How much effort can you remove?

If {topic} improves all four, people pay attention.
If it does not, they scroll.

[CTA - 45-60s]
Write those four answers for your {topic} today. You will find the bottleneck fast.`,
    hinglish: `[HOOK - 0-3s]
"Agar {topic} mein result nahi aa raha, shayad problem strategy nahi, clarity hai."

[PROBLEM - 3-10s]
Most people aur tactics add karte hain. More tools. More complexity.
Lekin unclear thinking ka price complexity hota hai.

[SOLUTION - 10-45s]
Ye simple filter use karo:
1. Dream outcome kya hai?
2. Proof kya hai ki ye kaam karega?
3. Result kitni jaldi dikh sakta hai?
4. Effort kitna kam ho sakta hai?

{topic} in chaar cheezon ko improve karta hai toh attention milti hai.
Nahi karta toh log scroll kar dete hain.

[CTA - 45-60s]
Aaj {topic} ke liye ye 4 answers likho. Bottleneck fast mil jayega.`,
  },
};

function getInstagramCaption(topic: string, tone: Tone): string {
  const captions: Record<Tone, string> = {
    viral: `The {topic} game-changer nobody saw coming.

Here is what most people get wrong about {topic}, and the simple shift that changes everything.

I spent months figuring this out so you do not have to.

The truth is, {topic} is not complicated. It just needs the right approach.

Save this for later.`,
    professional: `Insights on {topic} that transformed my approach.

After extensive research and practical application, I have distilled {topic} into actionable frameworks.

Key takeaway: Success with {topic} comes from systematic execution, not random effort.

Three principles:
- Data-driven decision making
- Consistent iteration
- Strategic patience

What is your experience with {topic}?`,
    casual: `Can we talk about {topic}?

I have been learning about this and the simple stuff is what actually matters.

Not gatekeeping. Here is what I learned:

- Keep it simple
- Do the basics well
- Stop overthinking

Save this for later.`,
    hormozi: `Most people make {topic} harder than it needs to be.

They ask:
"What tactic should I use?"

Better question:
"What would make this outcome so obvious that people feel silly ignoring it?"

Break {topic} into 4 parts:

1. Dream outcome
What result does someone actually want?

2. Believability
What proof makes them think, "This can work for me"?

3. Speed
How fast can they see a meaningful win?

4. Effort
What can you remove, simplify, or do for them?

The easier the win feels, the more valuable {topic} becomes.

Save this and run your next idea through it before you post.`,
  };

  return captions[tone].replace(/{topic}/g, topic);
}

function getLinkedInPost(topic: string, tone: Tone): string {
  const posts: Record<Tone, string> = {
    viral: `I failed at {topic} for 2 years.

Then everything changed.

When I first started with {topic}, I followed every piece of expert advice. Nothing worked.

Then I discovered 3 principles:

1. Simplicity wins over complexity
2. Consistency beats intensity
3. Feedback loops accelerate growth

Here is what I would tell my younger self:
- Stop overcomplicating it
- Focus on one thing at a time
- Measure what matters

{topic} is not about having all the answers. It is about asking better questions.`,
    professional: `The landscape of {topic} is evolving rapidly.

Having spent considerable time analyzing trends in {topic}, I want to share a few observations:

Key insight 1: The fundamentals remain unchanged, but the execution model has shifted.

Key insight 2: A data-first approach to {topic} outperforms random effort.

Key insight 3: Cross-functional perspective creates compounding returns.

My recommendation: Start with a clear hypothesis, measure rigorously, and iterate quickly.

What trends are you seeing in {topic}?`,
    casual: `Hot take: {topic} is simpler than people make it.

Everyone has opinions about {topic}.

But here is what actually works:

- Keep it simple
- Be consistent
- Learn from mistakes

That is it. No fancy framework needed.

Anyone else feel like we overcomplicate {topic}?`,
    hormozi: `Most people are not bad at {topic}.

They are bad at defining the problem.

So they do what everyone does:

They add more tactics.
They consume more advice.
They rebuild the plan again.

But the bottleneck is usually one of four things:

1. The outcome is not clear enough
2. The promise is not believable enough
3. The path feels too slow
4. The work feels too hard

Fix those and {topic} becomes dramatically easier to explain, sell, or execute.

Simple rule:

If people do not move, you have not made the next step obvious enough.

Start there.`,
  };

  return posts[tone].replace(/{topic}/g, topic);
}

function getTwitterThread(topic: string, tone: Tone): string[] {
  const threads: Record<Tone, string[]> = {
    viral: [
      `THREAD: Everything you need to know about {topic}.\n\nI spent months studying this. Here is the breakdown:`,
      `1/ The biggest misconception about {topic}:\n\nPeople think it is complicated. It is not.\n\nThe problem is that everyone overcomplicates the basics.`,
      `2/ The simple framework:\n\n- Start with why\n- Build the foundation\n- Iterate relentlessly\n- Measure everything\n\nThat is most of {topic} success.`,
      `3/ The secret sauce?\n\nConsistency beats intensity.\n\nFocused effort compounds faster than random bursts of motivation.`,
      `4/ Your action plan for {topic}:\n\n- Define your goal\n- Start with the smallest step\n- Track progress daily\n- Adjust weekly\n- Share what you learn`,
    ],
    professional: [
      `A data-driven perspective on {topic}:\n\nAfter analyzing multiple case studies, here are the key patterns:`,
      `1/ The primary success factor in {topic} is systematic execution.\n\nNot talent. Not luck. Not connections.\n\nDisciplined, consistent execution.`,
      `2/ Three metrics that matter for {topic}:\n\n- Input quality\n- Process efficiency\n- Output measurement\n\nTrack these and you will outperform most practitioners.`,
      `3/ Common pitfalls in {topic}:\n\n- Over-optimization too early\n- Ignoring feedback loops\n- Scaling before validating`,
      `4/ My recommendation:\n\nLearn the fundamentals deeply before chasing advanced tactics.\n\nThe ROI on foundational knowledge compounds over time.`,
    ],
    casual: [
      `Okay, {topic} thread time.\n\nI have been thinking about this a lot lately:`,
      `1/ First things first: {topic} does not have to be scary.\n\nMost people overthink it.`,
      `2/ What actually matters:\n\n- Do the basics well\n- Do not compare yourself to others\n- Enjoy the process`,
      `3/ What I wish someone told me earlier:\n\nIt is okay to be bad at first. Everyone starts somewhere.`,
      `4/ TL;DR on {topic}:\n\n- Start small\n- Stay consistent\n- Be patient\n- Keep going`,
    ],
    hormozi: [
      `Most people do not have a {topic} problem.\n\nThey have a value problem.\n\nHere is the 4-part filter:`,
      `1/ Dream outcome\n\nWhat does the person actually want?\n\nNot the feature. Not the tactic. The result.\n\nIf the outcome is vague, attention drops.`,
      `2/ Believability\n\nPeople do not buy claims. They buy proof.\n\nUse numbers, examples, before/after, or a clear mechanism that makes {topic} feel possible.`,
      `3/ Speed\n\nThe longer the payoff takes, the less people care.\n\nShow the first visible win. Make progress feel close.`,
      `4/ Effort\n\nThe harder it feels, the less likely people act.\n\nRemove steps. Give templates. Make the next move obvious.\n\nThat is how {topic} becomes valuable.`,
    ],
  };

  return threads[tone].map((t) => t.replace(/{topic}/g, topic));
}

function getHashtags(topic: string): string[] {
  const topicTag = topic.replace(/\s+/g, "").toLowerCase();
  return [
    `#${topicTag}`,
    "#contentcreator",
    "#digitalmarketing",
    "#growthhacking",
    "#socialmedia",
    "#viral",
    "#trending",
    "#marketingtips",
    `#${topicTag}tips`,
    "#contentmarketing",
    "#creator",
    "#buildInPublic",
  ];
}

export function generateContent(
  input: string,
  tone: Tone,
  language: Language,
): GeneratedContent {
  const topic = input.trim() || "content creation";

  const hooks = viralHooks[tone];
  const hook = hooks[Math.floor(Math.random() * hooks.length)].replace(
    /{topic}/g,
    topic,
  );

  return {
    viralHook: hook,
    youtubeScript: youtubeTemplates[tone][language].replace(/{topic}/g, topic),
    longVideoScript: "",
    blogPost: "",
    emailNewsletter: "",
    instagramCaption: getInstagramCaption(topic, tone),
    linkedinPost: getLinkedInPost(topic, tone),
    twitterThread: getTwitterThread(topic, tone),
    hashtags: getHashtags(topic),
  };
}

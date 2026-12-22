/* The "Build your Prisme tool in 7 days" track, in American English, for a
   student whose record says `members.langue = 'en'`. Same structure as
   `atelier.js` (French), block for block: keep both in step.

   NO PROMPTS HERE either: the repository is public, prompts live in the
   database (column `en` of workshop_jours / workshop_reglages). */

export const COMMENT_CA_MARCHE_EN = [
  'One prompt a day, in order, without skipping any.',
  'Day 0 creates your Prisme app in Base44, often during your launch call. Every prompt after that goes into the chat of THAT app, never into a new one.',
  'Wait for Base44 to finish before you send anything else.',
  'After each prompt, use your new page right away with a real product, then upload your screenshot to complete the day’s mission.',
  'The next day opens every night, at midnight your time.',
  'One fix per message.',
  'Got a question? Save it for the day’s live session, Monday to Friday. Stuck? Go to “If something isn’t working”, or ask your coach.',
]

/** The shared first steps of every day: paste the day’s prompt. */
const coller = (n) => [
  'Open your Prisme app in Base44, the one you created on Day 0.',
  `Copy the Day ${n} prompt with the button below, paste it into your app’s chat and send it. Wait for Base44 to finish.`,
]

export const JOURS_EN = [
  {
    jour: 0,
    titre: 'Your launch call',
    construit:
      'During your launch call, you create the foundation of your Prisme tool: the menu, the dashboard and the pages, still empty. If you already did it on the call, go straight to Day 1.',
    blocs: [
      {
        type: 'etapes',
        debut: 1,
        items: [
          'Keep your phone close and pick up, even if you don’t know the number: a team member is calling you.',
          'Open Base44 and sign in to your account.',
          'Copy the Day 0 prompt with the button below.',
          'In Base44, paste it into the box for creating a new app, then send it. Wait for Base44 to finish: it takes a few minutes.',
          'If Base44 says it couldn’t set up access by itself: open your app’s settings, then App Visibility, and choose “Workspace”.',
        ],
      },
      {
        type: 'savoir',
        items: [
          'Hold on to this app: its chat is where you’ll paste every prompt that follows.',
          'Empty pages are normal: each one gets built on the day shown on it.',
        ],
      },
      { type: 'prompt', id: 'PROMPT_J0', titre: 'The Day 0 prompt' },
      {
        type: 'reussite',
        items: [
          'When you’re signed out, your app shows a sign-in page.',
          'The menu shows the seven pages: Dashboard, Products, Scoring, Profitability, Product pages, Ad campaigns and Tests in progress.',
          'Your app has a dark theme, and its main button has a purple → magenta gradient.',
          'At the bottom of the menu, you see “Workshop · Day 0 / 7”.',
        ],
      },
    ],
  },
  {
    jour: 1,
    titre: 'Your product list',
    construit:
      'Your Products page: every product you find goes here with its price, photo and your notes, and the AI gives you its take on each one. You also add light mode to your tool.',
    blocs: [
      {
        type: 'etapes',
        debut: 1,
        items: [
          ...coller(1),
          'Open Products and click “+ Add a product”. Fill in the name, the cost price and the supplier, then upload a photo.',
          'On the product card, click “Analyze with AI”.',
          'Add at least five products: you’ll score them tomorrow.',
        ],
      },
      {
        type: 'savoir',
        items: [
          'The Notes field matters: size, material, who it’s for. The more you put in, the better your product page copy will be on Day 4.',
          'The button in the top right switches between dark mode and light mode. Your choice is saved.',
        ],
      },
      { type: 'prompt', id: 'PROMPT_J1', titre: 'The Day 1 prompt' },
      {
        type: 'reussite',
        items: [
          'You reload the page: your products and their photos are still there.',
          'The photo shows on the card, not the product’s initial.',
          'The AI analysis shows, and it’s still there after a reload.',
          'At the bottom of the menu: “Workshop · Day 1 / 7”.',
        ],
      },
    ],
  },
  {
    jour: 2,
    titre: 'Scoring and your coach',
    construit:
      'Your Scoring page: your products rated on six criteria, with a score out of 100 so you know which one to launch first. Then your AI coach, who knows your products and is also on WhatsApp. Today there are 2 prompts.',
    blocs: [
      { type: 'partie', titre: 'Part 1 · Scoring' },
      {
        type: 'etapes',
        debut: 1,
        items: [
          'Copy the “Day 2 · Scoring” prompt, paste it into your app’s chat and send it. Wait for Base44 to finish.',
          'Open Scoring, pick a product on the left, then click “Let the AI score this product”.',
          'Don’t agree with a score? Move the slider: the score updates.',
          'At the bottom of the page, check two to four products and click “Compare with AI”: it tells you which one to launch first.',
        ],
      },
      {
        type: 'savoir',
        items: [
          'A product scored 70 or higher automatically moves to the “To test” status.',
          'A product that was never scored shows “—”: that’s normal, it doesn’t have a score yet.',
        ],
      },
      { type: 'prompt', id: 'PROMPT_J2', titre: 'Day 2 · Scoring' },
      { type: 'partie', titre: 'Part 2 · Your AI coach' },
      {
        type: 'etapes',
        debut: 5,
        items: [
          'Copy the “Day 2 · Your coach” prompt, paste it into the chat of the same app and send it. Wait for Base44 to finish.',
          'Open the coach and write: “What should I do?”. It reads your products and answers you.',
          'To have it on WhatsApp too: click the WhatsApp connect button, then send it the first message. You always write first.',
        ],
      },
      {
        type: 'aide',
        titre: 'If the WhatsApp button doesn’t work',
        debut: 1,
        items: [
          'In Base44, open Agents, then the Coach, then Edit.',
          'Go to WhatsApp, click Send to Chat, then Save.',
          'On your phone, send your coach the first message.',
        ],
      },
      {
        type: 'savoir',
        items: [
          'You can dictate your numbers for the day (“$30 in ads today, 1 sale, $49”): it logs them on the right product.',
          'It never deletes anything unless you say yes.',
        ],
      },
      { type: 'prompt', id: 'PROMPT_J2_COACH', titre: 'Day 2 · Your coach' },
      {
        type: 'reussite',
        items: [
          'The six sliders are set, every score is explained, and the score is still there after a reload.',
          'The comparison answers you in plain text, with no table.',
          'Your coach answers you by naming your products.',
          'At the bottom of the menu: “Workshop · Day 2 / 7”.',
        ],
      },
    ],
  },
  {
    jour: 3,
    titre: 'Profitability',
    construit:
      'Your Profitability page: the calculator that tells you whether a product can really make you money, and the minimum your ads need to bring in.',
    blocs: [
      {
        type: 'etapes',
        debut: 1,
        items: [
          ...coller(3),
          'Open Profitability and pick a product from the list.',
          'Enter the selling price you have in mind: the six numbers are calculated.',
          'Click “Ask the AI”.',
          'Run the numbers again for your highest-scored products.',
        ],
      },
      {
        type: 'savoir',
        items: [
          'Minimum ROAS is what every dollar of ads needs to bring back so you don’t lose money. A ROAS of 2 means $2 in sales for $1 in ads.',
          'Below a 50% margin, it’s too tight: raise your price or change products.',
          'A product with no cost price shows a warning: fill in its details first.',
        ],
      },
      { type: 'prompt', id: 'PROMPT_J3', titre: 'The Day 3 prompt' },
      {
        type: 'reussite',
        items: [
          'Your six numbers are still there after a reload.',
          'The three scenarios (price −20%, your price, price +20%) show three different margins.',
          'The “My selling prices” table lists the products you calculated.',
          'At the bottom of the menu: “Workshop · Day 3 / 7”.',
        ],
      },
    ],
  },
  {
    jour: 4,
    titre: 'Your product page',
    construit:
      'Your Product pages page: the AI writes your product page copy from your product details. Headlines, description, selling points, FAQs, reassurance.',
    blocs: [
      {
        type: 'etapes',
        debut: 1,
        items: [
          ...coller(4),
          'Open Product pages, pick a product, then click “Generate my product page”.',
          'Read every block again. Don’t like a block? Click “Regenerate this block”.',
          'Fill in what’s in square brackets, then click “Copy all” to paste it into your store.',
        ],
      },
      {
        type: 'savoir',
        items: [
          'Anything in square brackets, like [size] or [material], is information the AI doesn’t have. Fill it in yourself rather than making it up.',
          'The more precise your Day 1 notes, the more concrete your page.',
        ],
      },
      { type: 'prompt', id: 'PROMPT_J4', titre: 'The Day 4 prompt' },
      {
        type: 'reussite',
        items: [
          'All the blocks are there, and still there after a reload.',
          '“Regenerate this block” only redoes that block.',
          'Your three headlines take three different angles.',
          'At the bottom of the menu: “Workshop · Day 4 / 7”.',
        ],
      },
    ],
  },
  {
    jour: 5,
    titre: 'Your ad campaigns',
    construit:
      'Your Ad campaigns page: the AI prepares a ready-to-paste campaign with keywords, ads and budget, and tells you the minimum budget for your product.',
    blocs: [
      {
        type: 'etapes',
        debut: 1,
        items: [
          ...coller(5),
          'Open Ad campaigns, pick a product and enter your daily budget.',
          'Generate your campaign.',
          'An orange warning on your budget? Read it: it gives you the minimum for this product.',
          'Follow the launch plan and check off each step as you go.',
        ],
      },
      {
        type: 'savoir',
        items: [
          'Never put the price in a headline or a keyword: that’s on purpose, it costs you the click.',
          'Headlines are 30 characters max and descriptions 90: the counter turns red past that.',
        ],
      },
      { type: 'prompt', id: 'PROMPT_J5', titre: 'The Day 5 prompt' },
      {
        type: 'reussite',
        items: [
          'Your campaign is still there after a reload.',
          'The budget split shows in percentages, and the amounts add up to your daily budget.',
          'The launch plan boxes stay checked after a reload.',
          'At the bottom of the menu: “Workshop · Day 5 / 7”.',
        ],
      },
    ],
  },
  {
    jour: 6,
    titre: 'Tracking your tests',
    construit:
      'Your Tests in progress page, the one you’ll open every evening: you log your numbers in ten seconds, and the tool tells you whether you’re making or losing money.',
    blocs: [
      {
        type: 'etapes',
        debut: 1,
        items: [
          ...coller(6),
          'In Products, set the product you’re launching to the “Testing” status.',
          'Open Tests in progress: enter your spend, your sales and your revenue, then click “Save my day”.',
          'Click “Analyze my results”.',
          'Come back every evening to log your day.',
        ],
      },
      {
        type: 'savoir',
        items: [
          'The verdict is based first on your real profit, not on ROAS: a good ROAS can hide a loss.',
          'Before three days of results, it’s too early to judge.',
          'You can also dictate your numbers to your coach.',
        ],
      },
      { type: 'prompt', id: 'PROMPT_J6', titre: 'The Day 6 prompt' },
      {
        type: 'reussite',
        items: [
          'Your day shows up in the card, the chart and the history, on the right date.',
          'It’s still there after a reload.',
          'A product that’s losing money has a red banner, even with a good ROAS.',
          'At the bottom of the menu: “Workshop · Day 6 / 7”.',
        ],
      },
    ],
  },
  {
    jour: 7,
    titre: 'Your dashboard',
    construit:
      'We connect everything: your dashboard with your numbers for the week and your AI review, plus a Summary page you can export.',
    blocs: [
      {
        type: 'etapes',
        debut: 1,
        items: [
          ...coller(7),
          'Open the dashboard and click “Do my weekly review”.',
          'Look at “To do today”: each line takes you to the right page.',
          'Open Summary and click “Export to CSV”.',
        ],
      },
      {
        type: 'savoir',
        items: [
          'Your best product is the one that brings in the most real profit, not the one with the best ROAS.',
          'Use your tool every day: log your results, ask for your analysis, cut what loses, scale what wins.',
        ],
      },
      { type: 'prompt', id: 'PROMPT_J7', titre: 'The Day 7 prompt' },
      {
        type: 'reussite',
        items: [
          '“To do today” says the same thing as the verdicts in Tests in progress.',
          'Your review is saved and you can look at it again.',
          'Your CSV export opens with special characters intact.',
          'At the bottom of the menu: “Workshop · Day 7 / 7 — complete”.',
        ],
      },
      {
        type: 'fin',
        texte:
          'Your tool is complete. Next: use it every day and only scale what wins. We talk about it during the live sessions, Monday to Friday.',
      },
    ],
  },
]

export const SECOURS_EN = {
  intro:
    'Something wrong in your tool? Pick what matches your problem, copy the instruction and paste it into your Prisme app’s chat. One issue at a time. You can also ask your question during the day’s live session.',
  prompts: [
    { id: 'SOS_BUG', titre: 'A bug on a page', avant: 'Replace what’s in square brackets with your situation before sending.' },
    { id: 'SOS_DESIGN', titre: 'Your tool’s colors changed', avant: null },
    { id: 'SOS_MENU', titre: 'A page disappeared from the menu', avant: null },
    { id: 'SOS_ACCUEIL', titre: 'The workshop progress is wrong', avant: 'Replace the number in square brackets with the last day you completed.' },
    { id: 'SOS_COACH', titre: 'The coach isn’t answering', avant: null },
    { id: 'SOS_EXPERT', titre: 'The coach’s answers are off', avant: null },
  ],
}

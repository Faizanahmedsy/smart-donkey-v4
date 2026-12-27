/**
 * The lessons. Each one is somebody else's video, one small task, and two questions answered in our own words.
 * All videos were checked on 27 Dec 2026: they exist, and their owners let them play on other sites.
 * People's progress is saved by subject id and lesson slug, so never rename those.
 */
const varsity = { by: "Zerodha Varsity", channel: "https://www.youtube.com/@varsitybyzerodha" };
const ted = { by: "TED", channel: "https://www.youtube.com/@TED" };
const tedx = { by: "TEDx Talks", channel: "https://www.youtube.com/@TEDx" };
const teded = { by: "TED-Ed", channel: "https://www.youtube.com/@TEDEd" };

export const SUBJECTS = [
  {
    id: "personal-finance", name: "Personal finance", icon: "wallet", ground: "blue",
    title: "Personal finance for beginners: 8 free video lessons",
    description: "Learn budgeting, saving, emergency funds, debt, insurance and investing in the right order. 8 short free videos made for India, with one small task after each.",
    intro: "Where your money goes, how to keep some of it, and what to do with it after that. In that order.",
    fine: "This is general education, not advice about your own money.",
    more: { text: "Read Varsity's full personal finance module", href: "https://zerodha.com/varsity/module/personalfinance/" },
    lessons: [
      {
        slug: "how-to-make-a-budget", title: "How to make a budget", id: "5uaXq-xDp2g", min: 22, by: "warikoo", channel: "https://www.youtube.com/@warikoo", lang: "Hindi",
        task: "Write down what you spent today",
        qa: [
          ["What is the 50/30/20 rule?", "It splits your monthly income after tax into three parts: about 50% for needs such as rent and food, 30% for things you want, and 20% for saving. It is a starting point. If rent alone takes half your salary, change the numbers and keep the habit."],
          ["How do I start a budget if I have never made one?", "Track before you plan. Write down every expense for one month without trying to change anything. Most people find one or two places where money leaks, and that is the first thing to fix."],
        ],
      },
      {
        slug: "why-start-saving-early", title: "Why you should start saving early", id: "NVBCKPNqH8o", min: 6, ...varsity,
        task: "Move a small amount to savings today, even ₹50",
        qa: [
          ["Why does starting early matter so much?", "Because of compounding: your returns start earning returns of their own. Someone who saves a small amount for 30 years can end up with more than someone who saves twice as much for 15, since time does most of the work."],
          ["How much should I save every month?", "Pick an amount so small that you cannot fail, then raise it with every salary increase. Saving on the day the salary arrives works better than saving what is left at the end."],
        ],
      },
      {
        slug: "how-to-build-an-emergency-fund", title: "How to build an emergency fund", id: "vO2KGm8NM8E", min: 8, ...varsity,
        task: "Work out what one month of your life costs",
        qa: [
          ["What is an emergency fund?", "Money kept aside only for things you could not see coming, such as losing a job or a hospital bill. It keeps one bad month from turning into years of debt."],
          ["How big should an emergency fund be?", "A common target is 3 to 6 months of necessary expenses, and more if your income is irregular or others depend on it. Keep it where you can take it out within a day or two, not in shares."],
        ],
      },
      {
        slug: "how-to-stay-out-of-a-debt-trap", title: "How to stay out of a debt trap", id: "fG4Y_lw9qZw", min: 7, ...varsity,
        task: "List every loan and EMI with its interest rate",
        qa: [
          ["What is a debt trap?", "It is when you borrow again to repay what you already owe. Interest grows faster than you can pay it, so the debt gets bigger although you pay every month."],
          ["Which debt should I pay first?", "Paying the highest interest rate first costs you the least overall. That is usually a credit card. Pay its full bill every month, because the minimum payment keeps the interest running."],
        ],
      },
      {
        slug: "how-to-buy-life-and-health-insurance", title: "How to buy life and health insurance", id: "FTipNuw9q5U", min: 9, ...varsity,
        task: "Find out which insurance your family has",
        qa: [
          ["Do I need life insurance?", "Mainly if someone depends on your income. Term insurance is the simplest kind: it pays your family if you die during the term, and it costs far less than plans that mix insurance with investment."],
          ["Is the health insurance from my job enough?", "It usually ends when the job ends, and the cover may be small. A policy of your own stays with you, and it is easier to buy while you are young and healthy. Tell the insurer about every illness you have had, or a claim can be refused."],
        ],
      },
      {
        slug: "how-to-build-wealth", title: "How to build wealth slowly", id: "7n09a37zA9M", min: 7, ...varsity,
        task: "Write one money goal with an amount and a year",
        qa: [
          ["What does building wealth mean?", "Owning things that grow in value or pay you, and giving them years to do it. A high salary alone is not wealth if all of it is spent."],
          ["Why not keep everything in a savings account?", "Prices rise every year. If your money earns less than inflation, the number in the account grows while the things it can buy shrink. Money you need soon still belongs somewhere safe."],
        ],
      },
      {
        slug: "what-is-asset-allocation", title: "What is asset allocation?", id: "LTe0xl8LZuA", min: 6, ...varsity,
        task: "Write down where your money sits: bank, gold, funds, cash",
        qa: [
          ["What is asset allocation in simple words?", "Deciding how much of your money goes into each kind of thing, such as shares, fixed deposits, gold and property. They do not all fall at the same time, so a mix makes the bad years easier to survive."],
          ["How do I choose my mix?", "Look at when you need the money. For something within about three years, stay with safe options. For something ten or more years away, you have time to wait out the falls that come with shares."],
        ],
      },
      {
        slug: "personal-finance-mistakes", title: "Personal finance mistakes that cost the most", id: "XrLT8c8rxkE", min: 8, ...varsity,
        task: "Cancel one subscription you do not use",
        qa: [
          ["What is the most common money mistake?", "Letting spending rise with every raise. When income goes up and savings stay the same, a bigger salary changes nothing. Decide where a raise goes before it arrives."],
          ["How do I avoid money scams?", "Nobody honest needs your OTP or PIN, and you never enter a PIN to receive money. Guaranteed high returns are a warning sign. In India, report online fraud quickly on 1930."],
        ],
      },
    ],
  },
  {
    id: "communication", name: "Communication", icon: "chat", ground: "orchid",
    title: "Communication skills: 8 free video lessons",
    description: "Learn to listen, talk, give feedback, speak up and speak in public. 8 free talks from TED and TED-Ed in the right order, with one small task after each.",
    intro: "Listening first, then talking, then talking in front of people.",
    lessons: [
      {
        slug: "why-people-misunderstand-each-other", title: "Why people misunderstand each other", id: "gCfzeONu3Mo", min: 5, ...teded,
        task: "Ask one person: did I explain that clearly?",
        qa: [
          ["Why does miscommunication happen?", "You know what you meant, and the other person only hears what you said. They fill the gaps with their own past, mood and assumptions, so the same sentence can arrive as two different messages."],
          ["How can I be understood better?", "Say the main point first, then the details. Ask the other person to tell you what they understood. If it differs from what you meant, you have found the problem while it is still small."],
        ],
      },
      {
        slug: "how-to-have-a-better-conversation", title: "How to have a better conversation", id: "R1vskiVDwl4", min: 12, ...ted,
        task: "Have one conversation without touching your phone",
        qa: [
          ["What makes someone good to talk to?", "They are curious. They ask questions that cannot be answered with yes or no, and they do not turn every story back to themselves."],
          ["How do I keep a conversation going?", "Ask about the last thing the person said, not the next thing on your list. Who, what, when, where, why and how do most of the work."],
        ],
      },
      {
        slug: "how-to-listen", title: "How to listen properly", id: "saXfavo1OQo", min: 16, ...tedx,
        task: "Let someone finish, then wait two seconds before you reply",
        qa: [
          ["What is active listening?", "Listening to understand instead of waiting for your turn. You put your own reply away, notice the feeling behind the words, and say back what you heard to check it."],
          ["How does listening help in an argument?", "People rarely change their mind until they feel heard. Repeat the other side fairly before giving your own, and the conversation usually gets calmer."],
        ],
      },
      {
        slug: "how-to-speak-so-people-listen", title: "How to speak so that people listen", id: "eIho2S0ZahI", min: 10, ...ted,
        task: "Go one day without gossip or complaining",
        qa: [
          ["Why do people stop listening to me?", "Often it is habits such as gossip, judging, complaining or stating opinions as facts. Speed and a flat voice matter too. The words can be right and still not land."],
          ["How can I improve my voice?", "Slow down, breathe from your belly and leave short silences. Record yourself for a minute and listen once. It is uncomfortable and it shows you what to fix."],
        ],
      },
      {
        slug: "how-to-give-feedback", title: "How to give feedback people can use", id: "wtl5UrrgU8c", min: 5, ...ted,
        task: "Tell someone one exact thing they did well",
        qa: [
          ["How do I give negative feedback kindly?", "Ask first whether it is a good moment. Describe what happened and what it caused, not what kind of person they are. \"The report came two days late, so the client waited\" is useful. \"You are careless\" is not."],
          ["Should I mix criticism with praise?", "Praise that only hides criticism teaches people to distrust praise. Give each one plainly, and give the good kind more often."],
        ],
      },
      {
        slug: "how-to-speak-up-for-yourself", title: "How to speak up for yourself", id: "MEDgtjpycYg", min: 15, ...ted,
        task: "Ask for one small thing you usually would not ask for",
        qa: [
          ["Why is it hard to speak up?", "Everyone has a range of behaviour that others accept from them, and it feels narrower when you have less power. Staying silent can feel safe, and it also keeps the range small."],
          ["How do I say no without being rude?", "Keep it short, give one honest reason and offer something you can do. \"I can't take this today. I can look at it on Thursday.\" A long apology invites a debate."],
        ],
      },
      {
        slug: "how-to-look-and-sound-confident", title: "How to look and sound confident", id: "on1L_jblaw8", min: 16, ...ted,
        task: "Keep your head still and your voice steady in one talk today",
        qa: [
          ["Can confidence be learned?", "The visible part can. Standing evenly, keeping eye contact and finishing sentences without letting them fade are habits, and habits get easier with practice even when you still feel nervous."],
          ["How do I stop sounding unsure?", "Drop fillers such as \"I just think maybe\". End statements with a falling tone, because a rising one sounds like a question. Pause where you would normally say \"um\"."],
        ],
      },
      {
        slug: "how-to-speak-in-public", title: "How to speak in public", id: "-FOCpMAww28", min: 8, ...ted,
        task: "Explain one idea to a friend in two minutes",
        qa: [
          ["What makes a good speech?", "One idea. Build everything around it, use words your audience already knows and give them a reason to care before you explain."],
          ["How do I get over stage fear?", "It rarely goes away completely, and it does not have to. Know your first two sentences by heart, practise aloud on your feet, and look at one friendly face at a time."],
        ],
      },
    ],
  },
  {
    id: "physical-health", name: "Physical health", icon: "gym", ground: "cyan",
    title: "Physical health basics: 8 free video lessons",
    description: "Learn what walking, sitting, posture, sleep, water, food, strength and stress do to your body. 8 short free videos, with one small task after each.",
    intro: "Move, sleep, drink, eat. The boring things, and why they work.",
    fine: "This is general information. For a health problem, see a doctor.",
    lessons: [
      {
        slug: "why-walking-is-good-for-you", title: "Why 30 minutes of walking helps so much", id: "aUaInS6HIGo", min: 9, by: "DocMikeEvans", channel: "https://www.youtube.com/@DocMikeEvans",
        task: "Walk for 10 minutes",
        qa: [
          ["How much exercise do I need in a week?", "The World Health Organization advises adults to get at least 150 minutes of moderate movement a week, such as brisk walking, plus strength exercise on two days. Less than that still helps."],
          ["Does walking count as exercise?", "Yes, when it is fast enough that you can talk but not sing. It needs no equipment, and three walks of 10 minutes count as much as one of 30."],
        ],
      },
      {
        slug: "why-sitting-all-day-is-bad", title: "Why sitting all day is bad for you", id: "wUEl8KrMz14", min: 5, ...teded,
        task: "Stand up once every hour",
        qa: [
          ["What does sitting for long do to the body?", "Large muscles stay switched off, blood flows more slowly, and your back and neck hold one position for hours. A workout in the evening helps, but it does not fully replace moving during the day."],
          ["How often should I get up?", "A simple rule is once every 30 to 60 minutes, even for a minute. Refill your bottle, take calls standing, or walk to someone instead of sending a message."],
        ],
      },
      {
        slug: "how-to-improve-your-posture", title: "How to improve your posture", id: "OyK0oE5rwFY", min: 4, ...teded,
        task: "Raise your screen to eye level",
        qa: [
          ["What is good posture?", "From the side, your ears, shoulders and hips sit roughly in one line, and your back keeps its natural curves. It should feel balanced, not stiff like a soldier."],
          ["How should I sit at a desk?", "Feet flat, lower back supported, elbows near 90 degrees and the top of the screen at about eye level. Then change position often, because no posture is good for eight hours."],
        ],
      },
      {
        slug: "why-sleep-matters", title: "Why a good night's sleep matters", id: "gedoSfZvBgE", min: 6, ...teded,
        task: "Put the phone away 30 minutes before bed",
        qa: [
          ["How many hours of sleep do adults need?", "At least 7 hours a night for most adults. Teenagers need more, about 8 to 10. Your brain uses the time to store what you learned during the day."],
          ["How can I fall asleep faster?", "Wake up at the same time every day, weekends too. Keep the room dark and cool, and stop tea and coffee by the afternoon. If bad sleep lasts for weeks, talk to a doctor."],
        ],
      },
      {
        slug: "how-much-water-to-drink", title: "How much water should you drink?", id: "9iMGFqMmUFs", min: 5, ...teded,
        task: "Drink a glass of water before your morning tea",
        qa: [
          ["Do I really need 8 glasses a day?", "There is no single number for everyone. It depends on your size, the heat and how much you move, and food gives you water too. Pale yellow urine usually means you are drinking enough."],
          ["When should I drink more than usual?", "In hot weather, when you sweat, and when you have fever, vomiting or diarrhoea. People with heart or kidney disease may have a limit from their doctor and should follow it."],
        ],
      },
      {
        slug: "how-food-affects-your-brain", title: "How food affects your brain", id: "xyQY8a-ng6g", min: 5, ...teded,
        task: "Add one fruit or vegetable to a meal",
        qa: [
          ["What should I eat for better focus?", "Meals that release energy slowly: dal, whole grains, vegetables, nuts, curd or eggs. Mostly sugar gives a quick lift and then a slump."],
          ["Do I need a special diet?", "Most people do well with ordinary home food, more vegetables and pulses, and fewer packaged snacks and sweet drinks. If you have a medical condition, ask a doctor or dietitian first."],
        ],
      },
      {
        slug: "how-muscles-grow", title: "How muscles grow", id: "2tM1LFFxeKg", min: 4, ...teded,
        task: "Do 10 slow squats",
        qa: [
          ["How do muscles get bigger?", "Training them harder than usual causes tiny damage and tension. While you rest, the body repairs the fibres and makes them stronger. It needs three things: effort, protein and sleep."],
          ["Can I build strength without a gym?", "Yes. Squats, push-ups against a wall or floor, and lunges use your own weight. Two sessions a week is a good start. Add a few repetitions when it gets easy."],
        ],
      },
      {
        slug: "how-stress-affects-your-body", title: "How stress affects your body", id: "v-t1Z5-oPtU", min: 5, ...teded,
        task: "Take 10 slow breaths before you open your phone",
        qa: [
          ["What does long stress do to the body?", "Short stress prepares you to act. When it never stops, it can disturb sleep and digestion, raise blood pressure and make you ill more often."],
          ["What helps quickly when I am stressed?", "Breathe out for longer than you breathe in, for a minute or two. Moving helps too. If stress stops you from living normally, talk to someone you trust or a doctor. In India, Tele-MANAS on 14416 is free."],
        ],
      },
    ],
  },
];

export const subjectOf = (id) => SUBJECTS.find((s) => s.id === id);
export const lessonOf = (s, slug) => s?.lessons.find((l) => l.slug === slug);
export const linkTo = (s, l) => (l ? `/learn/${s.id}/${l.slug}` : `/learn/${s.id}`);

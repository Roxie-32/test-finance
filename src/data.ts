import { LearningTopic, DailyTip, AssessmentQuestion, Flashcard } from "./types";

export const learningTopics: LearningTopic[] = [
  {
    id: "budgeting",
    title: "The Warm & Simple Budget",
    category: "budgeting",
    shortDescription: "Mastering your money flow with empathy, room to breathe, and simple category buckets.",
    iconName: "Wallet",
    colorClass: "bg-amber-50 text-amber-900 border-amber-200 hover:bg-amber-100",
    longContent: {
      overview: "Budgeting is not about restriction; it's about freedom. It's simply choosing where your money goes before it has a chance to slip away. By using modern, flexible rules, you can feel entirely in control while still leaving plenty of space to enjoy your life today.",
      keyPoints: [
        "The 50/30/20 Rule: Allocate 50% for Needs (rent, food), 30% for Wants (hobbies, dining out), and 20% for Savings or Debt Paydown.",
        "Give Every Dollar a Job: When money has a specific purpose, you stop worrying about whether it's okay to spend it.",
        "Keep a Buffer: Always leave $100-$200 in your checking account untouched to absorb minor, unexpected bumps."
      ],
      commonMyth: "A budget means I can't spend money on coffee or dining out.",
      mythFact: "In truth, a budget tells you *exactly* when and how much you can spend on coffee completely guilt-free, because that money is already accounted for!",
      proTip: "Try the 'envelope' method digitally. Create separate virtual accounts or 'vaults' in your bank app for different wants to prevent accidental overspending."
    }
  },
  {
    id: "investing",
    title: "Gentle Investing Basics",
    category: "investing",
    shortDescription: "Growing your future comfort using low-cost index funds and the incredible power of compound interest.",
    iconName: "TrendingUp",
    colorClass: "bg-emerald-50 text-emerald-900 border-emerald-200 hover:bg-emerald-100",
    longContent: {
      overview: "Investing feels intimidating because the media portrays it as high-stakes trading. Real, successful investing is boring, slow, and automated. It's about letting the global economy work for you over decades.",
      keyPoints: [
        "Compound Interest: The money your money earns starts earning its own money. Over 20 or 30 years, this effect is massive.",
        "Index Funds & ETFs: Instead of buying one stock, buy a tiny slice of hundreds of the world's top companies to instantly diversify.",
        "Dollar-Cost Averaging: Invest a fixed amount of money every month, regardless of whether the market is up or down. You buy more when prices are low!"
      ],
      commonMyth: "You need thousands of dollars to start investing.",
      mythFact: "Most major modern platforms let you start with as little as $1 to buy fractional shares. Starting early with $10 a week is far better than waiting years to start with $10,000.",
      proTip: "Make it invisible! Set up an automatic transfer from your paycheck directly into your retirement or brokerage account the day after you get paid."
    }
  },
  {
    id: "taxes",
    title: "Friendly Tax Strategies",
    category: "taxes",
    shortDescription: "Understanding deductions, credits, and how to keep more of your hard-earned income.",
    iconName: "FileText",
    colorClass: "bg-rose-50 text-rose-900 border-rose-200 hover:bg-rose-100",
    longContent: {
      overview: "Taxes are one of your biggest lifetime expenses, yet they are rarely taught. By understanding the tax landscape, you can make smarter decisions about how you save and invest.",
      keyPoints: [
        "Tax-Advantaged Accounts: Traditional IRAs and 401(k)s lower your taxable income today, while Roth IRAs let your money grow completely tax-free for the future.",
        "Deductions vs. Credits: Deductions lower your taxable income; tax credits are even better because they directly reduce your tax bill dollar-for-dollar.",
        "The Marginal Bracket: You are only taxed at higher rates on the portion of your income that falls into those specific higher brackets, not your whole income."
      ],
      commonMyth: "Getting a raise that puts me in a higher tax bracket could make me take home less money.",
      mythFact: "Because our system is progressive, only the dollars earned *above* the bracket threshold are taxed at the higher rate. A raise always means more take-home pay!",
      proTip: "Keep a digital folder throughout the year to drop receipts for charitable donations, medical expenses, or business costs. No more tax-season scrambles!"
    }
  },
  {
    id: "loans",
    title: "Smart Debt & Loan Navigation",
    category: "loans",
    shortDescription: "Navigating student loans, mortgages, and credit cards without fear or stress.",
    iconName: "CreditCard",
    colorClass: "bg-cyan-50 text-cyan-900 border-cyan-200 hover:bg-cyan-100",
    longContent: {
      overview: "Debt isn't a moral failure; it is a financial tool. The goal is to minimize high-interest debt (like credit cards) and strategically manage low-interest debt (like student loans or mortgages) so they don't hold you back.",
      keyPoints: [
        "The Golden Rule: Never carry a balance on a credit card. Pay it off in full every single month to avoid high double-digit interest fees.",
        "Debt Avalanche vs. Snowball: Avalanche pays off highest interest rates first to save money. Snowball pays off smallest balances first for quick psychological wins.",
        "Refinancing: If interest rates drop or your credit score improves, you can replace a high-interest loan with a lower-interest one."
      ],
      commonMyth: "Carrying a small balance on your credit card helps build your credit score.",
      mythFact: "This is a costly myth! You do NOT need to pay interest to build credit. Paying your credit card balance in full every month keeps your history perfect and your wallet happy.",
      proTip: "Set your credit cards to auto-pay the 'statement balance' or 'minimum payment' so you never miss a due date and protect your score from late marks."
    }
  },
  {
    id: "savings",
    title: "Building a Peace-of-Mind Fund",
    category: "savings",
    shortDescription: "Crafting a secure emergency reserve that acts as a financial shock absorber.",
    iconName: "Shield",
    colorClass: "bg-indigo-50 text-indigo-900 border-indigo-200 hover:bg-indigo-100",
    longContent: {
      overview: "An emergency fund isn't about return on investment; it's buying insurance for your life. Having 3 to 6 months of expenses in a safe place turns a major emergency into a minor inconvenience.",
      keyPoints: [
        "High-Yield Savings Accounts (HYSA): Standard banks pay almost 0% interest. HYSAs pay much more while keeping your money 100% safe and fully accessible.",
        "The Peace-of-Mind Tier: Start with a micro-goal of $1,000. This covers most basic car repairs or medical deductibles.",
        "Define an 'Emergency': It must be urgent, unexpected, and necessary. A sale on flights to Europe is not an emergency!"
      ],
      commonMyth: "I should invest all my extra cash because savings accounts don't beat inflation.",
      mythFact: "While true for long-term money, your emergency fund needs to be liquid and safe. If the stock market drops 30% at the same time you lose your job, you don't want to sell your investments at a loss.",
      proTip: "Name your high-yield savings account 'Peace of Mind' or 'In Case of Rain' rather than 'Savings'—it adds a psychological barrier to spending it!"
    }
  },
  {
    id: "banking",
    title: "Banking Basics & Hidden Fees",
    category: "banking",
    shortDescription: "Unlocking the best bank accounts, avoiding predatory fees, and streamlining your system.",
    iconName: "Building",
    colorClass: "bg-teal-50 text-teal-900 border-teal-200 hover:bg-teal-100",
    longContent: {
      overview: "Banks make billions of dollars on fees that you shouldn't be paying. By setting up a modern, fee-free banking pipeline, you keep more money and spend less time managing it.",
      keyPoints: [
        "No-Fee Accounts: Never pay monthly maintenance fees. Many online-first banks and local credit unions offer entirely free checking and savings with no minimums.",
        "Overdraft Protection: Turn off automatic overdraft coverage. If you don't have the money, your card will simply decline, rather than hitting you with a $35 fee.",
        "ATM Reimbursements: Some premier accounts refund all ATM fees worldwide, giving you ultimate cash freedom."
      ],
      commonMyth: "Large national banks are always safer than local credit unions or online-only banks.",
      mythFact: "As long as a bank is FDIC insured (or NCUA insured for credit unions), your money is federally backed up to $250,000. Your local credit union is just as safe as a mega-bank, and often far friendlier!",
      proTip: "Link your checking and savings at different institutions if you find yourself dipping into savings too easily. That 1-day transfer delay can cure impulse buying!"
    }
  }
];

export const dailyTips: DailyTip[] = [
  {
    id: "t1",
    title: "The 24-Hour Pause",
    category: "Mindful Spending",
    summary: "Wait exactly 24 hours before making any non-essential purchase over $50. This small delay halts impulse buying completely.",
  },
  {
    id: "t2",
    title: "The Subscription Audit",
    category: "Budgeting",
    summary: "Set a calendar reminder every 3 months to scan your bank statements. We average 3 forgotten subscriptions costing over $360 a year.",
  },
  {
    id: "t3",
    title: "Check Your Interest Rates",
    category: "Debt",
    summary: "If you carry credit card debt, call your card issuer and ask for a lower rate. Many will reduce it by 3-5% just because you asked politely.",
  },
  {
    id: "t4",
    title: "Automated Micro-savings",
    category: "Savings",
    summary: "Set up a weekly $5 automatic transfer to a separate account. It feels too small to miss, but grows to $260 over a year of effortless growth.",
  },
  {
    id: "t5",
    title: "The Index Fund Secret",
    category: "Investing",
    summary: "Over 90% of professional mutual fund managers fail to beat the average stock market index. Keep it simple and buy the entire market."
  }
];

export const assessmentQuestions: AssessmentQuestion[] = [
  // Spending Habits (2 Qs)
  {
    id: "spend_q1",
    category: "spending",
    text: "When you receive your monthly income, how do you handle your spending plan?",
    options: [
      { text: "I budget intentionally: I pay myself first into savings, and allocate the rest into specific categories.", score: 12.5, feedback: "Excellent! You are driving your finances with intent." },
      { text: "I keep a mental budget: I pay my bills, try to save a little, and spend whatever happens to be left over.", score: 8, feedback: "A good start, but a mental budget easily lets small expenses leak through the cracks." },
      { text: "I spend freely as long as there is money in my account, occasionally checking my balances with anxiety.", score: 4, feedback: "This reactive approach often leads to stress. A visual or automated plan will bring immediate relief." }
    ]
  },
  {
    id: "spend_q2",
    category: "spending",
    text: "How often do you buy non-essential items on impulse or due to social media temptations?",
    options: [
      { text: "Almost never. I wait at least 24-48 hours before purchasing wants to make sure I truly desire them.", score: 12.5, feedback: "Perfect emotional boundary. This keeps your space and wallet free of clutter." },
      { text: "Occasionally. I buy things on a whim sometimes, but usually regret it or find I don't use them much.", score: 8, feedback: "Very common! Applying a simple cooling-off rule for non-essential buys will work wonders." },
      { text: "Frequently. I enjoy the instant rush of buying, and struggle to resist targeted ads or sales.", score: 3, feedback: "Retail therapy is real, but it's an expensive coping mechanism. Let's redirect that energy into automated goals." }
    ]
  },
  // Savings (2 Qs)
  {
    id: "save_q1",
    category: "savings",
    text: "If you had an unexpected emergency costing $1,000 tomorrow (e.g., car breakdown), how would you pay for it?",
    options: [
      { text: "I have a dedicated High-Yield Savings Account with cash earmarked specifically for emergencies.", score: 12.5, feedback: "Spectacular! This is the ultimate shield protecting you from debt stress." },
      { text: "I would take it out of my general savings, but it would leave my regular goals or checking thin.", score: 8, feedback: "Good that you have savings, but splitting a dedicated peace-of-mind fund prevents goals from stalling." },
      { text: "I would have to put it on a credit card, borrow from family, or sell something valuable.", score: 2, feedback: "You are living on a thin wire. Building even a tiny $500 emergency buffer is your absolute priority." }
    ]
  },
  {
    id: "save_q2",
    category: "savings",
    text: "Where is your short-to-medium term savings cash currently stored?",
    options: [
      { text: "In a High-Yield Savings Account (HYSA) earning competitive interest (4%+).", score: 12.5, feedback: "Smart money! You are letting your idle cash work for you securely." },
      { text: "In a traditional, standard savings account at a brick-and-mortar bank earning almost 0%.", score: 7, feedback: "You're leaving free money on the table! Moving this to an HYSA takes 10 minutes and boosts interest by 100x." },
      { text: "I don't have active savings, or I keep all extra cash in my daily checking account.", score: 3, feedback: "Checking accounts make savings too easy to spend. Let's create a separate home for your future goals." }
    ]
  },
  // Debt (2 Qs)
  {
    id: "debt_q1",
    category: "debt",
    text: "How do you manage your monthly credit card payments?",
    options: [
      { text: "I don't carry any credit card debt; I pay the full statement balance every month on time.", score: 12.5, feedback: "Flawless! You're using credit cards correctly as a secure payment tool, not a loan." },
      { text: "I carry a balance occasionally, but I always pay more than the minimum to pay it down.", score: 7, feedback: "You're paying high interest fees unnecessarily. Let's work on clearing that balance permanently." },
      { text: "I carry high credit card debt and only make the minimum payment each month.", score: 2, feedback: "High-interest credit cards are a wealth anchor. We must prioritize a debt payoff strategy immediately." }
    ]
  },
  {
    id: "debt_q2",
    category: "debt",
    text: "How clear is your strategy for handling student loans, auto loans, or other personal debts?",
    options: [
      { text: "Clear and optimized. I know my interest rates and have automated payments to pay them off efficiently.", score: 12.5, feedback: "Outstanding tracking. You're in complete control of your obligations." },
      { text: "I make my payments on time, but I don't really have a plan to accelerate them or optimize rates.", score: 8, feedback: "Solid, but checking if you can refinance or target higher-interest rates first can save thousands." },
      { text: "I avoid looking at my loan portals due to anxiety and just hope they somehow resolve.", score: 3, feedback: "Avoidance only feeds anxiety. Bringing these numbers into the light with a gentle plan is the cure." }
    ]
  },
  // Future Planning (2 Qs)
  {
    id: "future_q1",
    category: "future",
    text: "What is your relationship with retirement saving or long-term investing?",
    options: [
      { text: "I regularly contribute to an employer plan (like a 401k match) or an IRA automatically.", score: 12.5, feedback: "Incredible! Your future self is smiling and thanking you." },
      { text: "I want to invest, but feel overwhelmed by choices, so I'm waiting for the perfect time.", score: 7, feedback: "Perfect is the enemy of done. A simple, automatic index fund contribution is all you need to start." },
      { text: "I don't invest or save for the future at all right now; I am purely focused on today.", score: 2, feedback: "While today is important, compound interest requires time. Even $5 a week today has enormous future power." }
    ]
  },
  {
    id: "future_q2",
    category: "future",
    text: "How confident do you feel about your basic understanding of financial topics (taxes, investing, insurance)?",
    options: [
      { text: "Quite confident. I understand the essentials and feel empowered making financial decisions.", score: 12.5, feedback: "Fantastic self-advocacy! Your financial literacy is a massive asset." },
      { text: "Somewhat confident, but I often feel like everyone else knows a secret manual that I missed.", score: 8, feedback: "You are not alone! Finance is intentionally made complex. You're in the right place to decode it." },
      { text: "Not confident at all. I feel completely lost and overwhelmed when these topics come up.", score: 4, feedback: "Take a deep breath. No one is born knowing this. We'll take small, warm steps together." }
    ]
  }
];

export const flashcards: { [key: string]: Flashcard[] } = {
  budgeting: [
    {
      id: "b1",
      question: "What is the recommended category breakdown in the popular 50/30/20 budget rule?",
      options: [
        "50% Savings, 30% Wants, 20% Needs",
        "50% Needs, 30% Wants, 20% Savings/Debt",
        "50% Wants, 30% Savings, 20% Needs",
        "50% Needs, 30% Savings, 20% Wants"
      ],
      correctAnswer: "50% Needs, 30% Wants, 20% Savings/Debt",
      explanation: "The 50/30/20 rule is a friendly guideline: 50% for your vital Needs (rent, utilities, groceries), 30% for your fun Wants (dining out, hobbies), and 20% for your future Savings or paying off debt."
    },
    {
      id: "b2",
      question: "Which of the following is considered a 'Need' rather than a 'Want' in a standard budget?",
      options: [
        "A premium gym membership",
        "Unlimited high-speed home internet (basic is needed, premium is a want)",
        "Minimum payment on a required student loan",
        "Dining out with friends on Friday"
      ],
      correctAnswer: "Minimum payment on a required student loan",
      explanation: "Minimum debt payments are mandatory legal obligations, making them high-priority 'Needs'. Dining out and premium memberships are flexible and fall under 'Wants'."
    },
    {
      id: "b3",
      question: "What is the primary benefit of the 'Pay Yourself First' budgeting strategy?",
      options: [
        "You spend all your money on clothes first",
        "You automate saving a portion of your income before you can spend it",
        "You get a tax refund immediately",
        "You never have to pay bills"
      ],
      correctAnswer: "You automate saving a portion of your income before you can spend it",
      explanation: "By setting up savings to transfer automatically on payday ('paying yourself first'), you adapt your spending to whatever remains, ensuring you save consistently without reliance on willpower."
    },
    {
      id: "b4",
      question: "What does it mean to 'Give Every Dollar a Job' in zero-based budgeting?",
      options: [
        "Every dollar must be spent on items so your checking balance is exactly $0",
        "Your total income minus all expenses, savings, and investments equals zero",
        "You must work two jobs to double your cash",
        "Your bank account is locked at the end of the month"
      ],
      correctAnswer: "Your total income minus all expenses, savings, and investments equals zero",
      explanation: "Zero-based budgeting means every dollar you earn is assigned to a category (including savings or future investments) so that your income minus assignments equals exactly zero. No dollar is left floating to be spent mindlessly."
    },
    {
      id: "b5",
      question: "Which of these is the most effective way to curb impulse buying?",
      options: [
        "Deleting your banking app",
        "Implementing a 24-hour cooling off period for unexpected purchases",
        "Only buying items when they are on sale",
        "Borrowing money so you don't use your cash"
      ],
      correctAnswer: "Implementing a 24-hour cooling off period for unexpected purchases",
      explanation: "Waiting 24 to 48 hours breaks the instant-gratification loop. Often, you will realize you didn't actually need or even want the item that much."
    },
    {
      id: "b6",
      question: "Why should you keep a small cash buffer in your checking account?",
      options: [
        "To impress the bank teller",
        "To avoid overdraft fees from small, unexpected automated charges",
        "To earn maximum interest",
        "To double your credit score"
      ],
      correctAnswer: "To avoid overdraft fees from small, unexpected automated charges",
      explanation: "An intentional buffer of $100-$200 acts as a safety cushion for overlapping payments, preventing stress and high overdraft bank fees."
    },
    {
      id: "b7",
      question: "What is the main purpose of tracking your expenses for a month?",
      options: [
        "To feel guilty about past purchases",
        "To gather realistic data on where your money actually goes",
        "To calculate your exact tax rate",
        "To report it to the credit bureaus"
      ],
      correctAnswer: "To gather realistic data on where your money actually goes",
      explanation: "Tracking isn't about punishment; it's about awareness. We almost always underestimate what we spend on food, transport, and convenience."
    },
    {
      id: "b8",
      question: "In budgeting, what is a 'sinking fund'?",
      options: [
        "A fund to pay for a sinking boat",
        "An account for high-risk speculative investments",
        "Saving bit-by-bit for a known, future non-monthly expense (like a holiday or annual insurance)",
        "A cash buffer that slowly decreases over time"
      ],
      correctAnswer: "Saving bit-by-bit for a known, future non-monthly expense (like a holiday or annual insurance)",
      explanation: "Sinking funds let you save $50 a month for a yearly $600 expense, turning a scary annual bill into a pre-paid, stress-free event."
    },
    {
      id: "b9",
      question: "Which is a hallmark of a healthy, sustainable budget?",
      options: [
        "It is so strict that you have no money left for social activities",
        "It is realistic, flexible, and has room for enjoyment and errors",
        "It never changes from year to year",
        "It requires complex calculus to maintain"
      ],
      correctAnswer: "It is realistic, flexible, and has room for enjoyment and errors",
      explanation: "If a budget is too restrictive, you will abandon it. A sustainable budget adapts to real life, allowing for treats and dynamic changes."
    },
    {
      id: "b10",
      question: "How does automating your savings help your budgeting mindset?",
      options: [
        "It removes decision fatigue and makes savings the default option",
        "It increases your monthly salary automatically",
        "It blocks you from accessing your checking account",
        "It eliminates the need to pay taxes"
      ],
      correctAnswer: "It removes decision fatigue and makes savings the default option",
      explanation: "When savings happen automatically, you don't have to 'make the choice' to save every month. You simply budget with what is left, reducing friction."
    }
  ],
  investing: [
    {
      id: "i1",
      question: "What is compound interest?",
      options: [
        "Interest that is calculated only once a year on your initial principal",
        "Interest earned on your initial principal AND on the previous interest you accumulated",
        "A penalty fee for investing in more than one stock",
        "The tax you pay on stock sales"
      ],
      correctAnswer: "Interest earned on your initial principal AND on the previous interest you accumulated",
      explanation: "Compound interest is interest earning interest. Over time, it creates an exponential curve that turns small regular savings into massive nests."
    },
    {
      id: "i2",
      question: "What is an index fund?",
      options: [
        "A list of stocks printed in the newspaper index",
        "An investment that buys a small share of all the companies in a specific market index (like the S&P 500)",
        "A high-risk fund that only invests in tech startups",
        "A savings account that requires an index finger scan"
      ],
      correctAnswer: "An investment that buys a small share of all the companies in a specific market index (like the S&P 500)",
      explanation: "Instead of trying to find one winning stock, an index fund buys them all. This gives you instant diversification, low fees, and matches the general growth of the market."
    },
    {
      id: "i3",
      question: "Which of these represents a key difference between stocks and bonds?",
      options: [
        "Stocks represent company ownership; bonds are loans you make to a company or government",
        "Bonds are traded on a secret exchange that regular people can't access",
        "Stocks guarantee a fixed payout; bonds are highly speculative",
        "There is no difference"
      ],
      correctAnswer: "Stocks represent company ownership; bonds are loans you make to a company or government",
      explanation: "Stocks make you a part-owner of a business, giving you high growth potential but more volatility. Bonds are loans with a fixed interest return, generally offering stability and lower risk."
    },
    {
      id: "i4",
      question: "What is 'dollar-cost averaging'?",
      options: [
        "Calculating the average value of a US dollar worldwide",
        "Investing a fixed amount of money at regular intervals, regardless of market prices",
        "Only buying stocks when they cost exactly one dollar",
        "Selling investments to keep your cash balance average"
      ],
      correctAnswer: "Investing a fixed amount of money at regular intervals, regardless of market prices",
      explanation: "By investing $100 every month, you automatically buy more shares when prices are low/on sale, and fewer shares when prices are high. This removes emotional timing mistakes."
    },
    {
      id: "i5",
      question: "What does 'diversification' do for an investment portfolio?",
      options: [
        "Guarantees that you will make a 50% profit in one month",
        "Spreads risk across different assets to reduce the impact of any single investment failing",
        "Focuses all your money on the single best-performing stock",
        "Converts your stocks into physical gold"
      ],
      correctAnswer: "Spreads risk across different assets to reduce the impact of any single investment failing",
      explanation: "'Don't put all your eggs in one basket.' If you own 500 companies' stocks and one goes bankrupt, your overall portfolio barely notices it."
    },
    {
      id: "i6",
      question: "What is the historical average annual return of the US stock market (inflation-unadjusted) over the long term?",
      options: [
        "Around 1% to 2%",
        "Around 8% to 10%",
        "Around 25% to 30%",
        "It has a negative average return"
      ],
      correctAnswer: "Around 8% to 10%",
      explanation: "Historically, the broad stock market (like the S&P 500) has returned an average of about 8-10% annually over long periods (30+ years), though individual years can fluctuate wildly."
    },
    {
      id: "i7",
      question: "What is a Roth IRA?",
      options: [
        "A retirement account where you invest pre-tax money and pay tax when you withdraw",
        "A retirement account where you invest after-tax money, and withdrawals in retirement are 100% tax-free",
        "An insurance plan for high-income earners",
        "A stock market index tracking German companies"
      ],
      correctAnswer: "A retirement account where you invest after-tax money, and withdrawals in retirement are 100% tax-free",
      explanation: "A Roth IRA is a brilliant tool: you pay tax on the money now, but all the growth and future withdrawals in retirement are completely tax-free!"
    },
    {
      id: "i8",
      question: "What is an employer match in a 401(k) plan?",
      options: [
        "Your boss matching your work hours to your savings",
        "Free money where your company contributes to your retirement to match your contributions up to a limit",
        "A competition between employees for the highest savings",
        "A tax penalty for high savings rates"
      ],
      correctAnswer: "Free money where your company contributes to your retirement to match your contributions up to a limit",
      explanation: "If your employer offers a 401(k) match, they are giving you a 100% instant return on your matched contribution. It is the closest thing to 'free money' in finance!"
    },
    {
      id: "i9",
      question: "What is a 'bear market'?",
      options: [
        "A physical market in Alaska",
        "A period when stock prices are falling, typically by 20% or more from recent highs",
        "A market dominated by animal agricultural stocks",
        "A period of extreme stock price growth"
      ],
      correctAnswer: "A period when stock prices are falling, typically by 20% or more from recent highs",
      explanation: "A bear market is a downturn. It can be scary, but historically, every single bear market has eventually been followed by a bull market (recovery and expansion) to new highs."
    },
    {
      id: "i10",
      question: "Why does inflation affect your cash savings?",
      options: [
        "It causes the physical cash bills to shrink in size",
        "It erodes the purchasing power of your money over time as prices rise",
        "It forces banks to lock savings accounts",
        "It increases the tax rate on standard savings accounts"
      ],
      correctAnswer: "It erodes the purchasing power of your money over time as prices rise",
      explanation: "If inflation is 3% and your bank pays 0.01% interest, your cash is losing purchasing power. Investing long-term funds is how you outpace inflation."
    }
  ],
  debt: [
    {
      id: "d1",
      question: "What is the Debt Avalanche payoff strategy?",
      options: [
        "Paying off the smallest debt balances first for quick psychological wins",
        "Paying off the debts with the highest interest rates first to save the most money",
        "Filing for bankruptcy immediately",
        "Waiting for a government bailout"
      ],
      correctAnswer: "Paying off the debts with the highest interest rates first to save the most money",
      explanation: "The Avalanche method targets interest mathematically: by paying off high-interest balances first, you minimize total interest paid and clear your debt faster overall."
    },
    {
      id: "d2",
      question: "What is the Debt Snowball payoff strategy?",
      options: [
        "Paying off the smallest debt balances first to build momentum with fast victories",
        "Paying off debts only during the winter season",
        "Refusing to make payments to freeze your accounts",
        "Paying off highest interest rates first"
      ],
      correctAnswer: "Paying off the smallest debt balances first to build momentum with fast victories",
      explanation: "The Snowball method focuses on psychology: clearing small balances quickly gives you satisfying wins that keep you motivated to tackle larger debts."
    },
    {
      id: "d3",
      question: "Which component has the biggest impact on your credit score?",
      options: [
        "The amount of cash in your checking account",
        "Your payment history (paying bills on time)",
        "The number of times you check your credit score",
        "Your annual salary or income level"
      ],
      correctAnswer: "Your payment history (paying bills on time)",
      explanation: "Payment history accounts for 35% of your FICO score. Just one single 30-day late payment can severely drop an otherwise perfect score."
    },
    {
      id: "d4",
      question: "What is a credit utilization ratio?",
      options: [
        "The percentage of your total credit card limits that you are currently borrowing",
        "How often you swipe your credit card in a month",
        "The interest rate charged on your personal loans",
        "The fee for opening a new credit line"
      ],
      correctAnswer: "The percentage of your total credit card limits that you are currently borrowing",
      explanation: "Utilization is how much of your limit you use. Keeping this under 30% (ideally under 10%) shows lenders you aren't overextended and boosts your credit score."
    },
    {
      id: "d5",
      question: "What is the danger of paying only the 'minimum payment' on a high-interest credit card?",
      options: [
        "Your card will be immediately deactivated",
        "The bank will fine you a late fee",
        "Most of your payment goes to interest, meaning you could carry that debt for decades",
        "Your credit score will immediately drop to zero"
      ],
      correctAnswer: "Most of your payment goes to interest, meaning you could carry that debt for decades",
      explanation: "Minimum payments are designed by banks to keep you in debt. At 20% interest, paying only the minimum on a $5,000 balance can take over 20 years and cost double the principal in interest."
    },
    {
      id: "d6",
      question: "Which of the following describes a 'secured' loan?",
      options: [
        "A loan backed by collateral (like a house or car) that the lender can take if you don't pay",
        "A loan that is encrypted with advanced security software",
        "A loan that requires no credit check",
        "A loan that you are guaranteed to receive"
      ],
      correctAnswer: "A loan backed by collateral (like a house or car) that the lender can take if you don't pay",
      explanation: "Secured loans (mortgages, auto loans) are lower-risk for banks because they can seize the asset if you default. Hence, they have much lower interest rates than unsecured loans (credit cards)."
    },
    {
      id: "d7",
      question: "What does it mean to co-sign a loan?",
      options: [
        "You witness someone signing a document as a legal notary",
        "You legally promise to pay back the entire loan if the primary borrower fails to do so",
        "You split the loan money 50/50 with the other person",
        "You get paid a fee by the bank for participating"
      ],
      correctAnswer: "You legally promise to pay back the entire loan if the primary borrower fails to do so",
      explanation: "Co-signing is highly risky. You are fully responsible for the debt, and if the other person misses payments, your credit score is damaged equally."
    },
    {
      id: "d8",
      question: "What is an APR?",
      options: [
        "Annual Percentage Rate, representing the total yearly cost of borrowing including fees",
        "Average Payment Ratio, representing how much you pay monthly",
        "Automatic Payment Refund, a cashback program",
        "Allocated Premium Return, an investing metric"
      ],
      correctAnswer: "Annual Percentage Rate, representing the total yearly cost of borrowing including fees",
      explanation: "APR includes the base interest rate plus any mandatory fees charged by the lender, giving you a true picture of the loan's cost."
    },
    {
      id: "d9",
      question: "How can you check your official credit reports for free?",
      options: [
        "By paying a credit repair agency",
        "Using AnnualCreditReport.com, the federally mandated free official site",
        "You can't; checking your reports always costs money",
        "By calling the IRS"
      ],
      correctAnswer: "Using AnnualCreditReport.com, the federally mandated free official site",
      explanation: "Under federal law, you can get free credit reports from the three major bureaus (Equifax, Experian, TransUnion) via AnnualCreditReport.com. It is 100% free."
    },
    {
      id: "d10",
      question: "Why is a mortgage usually considered 'good' or strategic debt?",
      options: [
        "It carries no interest charges at all",
        "It is backed by an asset (real estate) that historically appreciates in value, and rates are usually low",
        "The government pays it off for you after 10 years",
        "It doesn't affect your debt-to-income ratio"
      ],
      correctAnswer: "It is backed by an asset (real estate) that historically appreciates in value, and rates are usually low",
      explanation: "A mortgage is backed by land/housing, which generally grows in value, and offers low rates. This is distinct from high-interest debt used to buy things that lose value immediately."
    }
  ],
  banking: [
    {
      id: "ba1",
      question: "What does FDIC insurance do for bank depositors?",
      options: [
        "Guarantees a 5% return on standard checking accounts",
        "Federally protects your bank deposits up to $250,000 in case the bank fails",
        "Protects your credit score from credit card defaults",
        "Insures your vehicle against accidents on bank property"
      ],
      correctAnswer: "Federally protects your bank deposits up to $250,000 in case the bank fails",
      explanation: "FDIC insurance guarantees that even if your bank goes bankrupt, the US government will reimburse you for your deposits up to $250,000 per person, per bank."
    },
    {
      id: "ba2",
      question: "What is a major advantage of a High-Yield Savings Account (HYSA)?",
      options: [
        "It pays an interest rate that is often 10 to 100 times higher than traditional savings accounts",
        "It allows you to make unlimited ATM withdrawals daily without a card",
        "It is exempt from all federal income taxes",
        "It is a high-risk stock market fund"
      ],
      correctAnswer: "It pays an interest rate that is often 10 to 100 times higher than traditional savings accounts",
      explanation: "HYSAs are offered mostly by online banks with lower overhead costs. They are FDIC-insured just like big banks, but pass the savings to you in the form of excellent interest rates."
    },
    {
      id: "ba3",
      question: "What is a credit union?",
      options: [
        "A private club for people with credit scores above 750",
        "A member-owned, non-profit financial cooperative that often offers better rates and lower fees than traditional banks",
        "A credit card processing network like Visa or Mastercard",
        "A state agency that regulates payday lenders"
      ],
      correctAnswer: "A member-owned, non-profit financial cooperative that often offers better rates and lower fees than traditional banks",
      explanation: "Unlike commercial banks, credit unions exist to serve their members, not shareholders. This usually translates to friendlier customer service, lower fees, and better loan rates."
    },
    {
      id: "ba4",
      question: "What happens if you turn off 'overdraft protection' on your checking account?",
      options: [
        "Your bank will charge you a $35 fee every day",
        "Transactions that exceed your balance will simply decline, avoiding high fees",
        "Your account is immediately locked for fraud",
        "The bank will sue you"
      ],
      correctAnswer: "Transactions that exceed your balance will simply decline, avoiding high fees",
      explanation: "Banks market 'overdraft protection' as a benefit, but it actually allows them to cover a transaction and hit you with a $35 fee. Declining the charge is free and keeps you from overspending."
    },
    {
      id: "ba5",
      question: "What is a Certificate of Deposit (CD)?",
      options: [
        "A physical disc containing your financial data",
        "A savings account where you agree to leave your money locked for a set term in exchange for a fixed interest rate",
        "A document showing that you have cleared all your debts",
        "A tax credit for buying green products"
      ],
      correctAnswer: "A savings account where you agree to leave your money locked for a set term in exchange for a fixed interest rate",
      explanation: "CDs lock your cash for a few months or years. If you withdraw early, you pay an interest penalty, but in return, they offer a guaranteed, secure rate that won't drop if interest rates fall."
    },
    {
      id: "ba6",
      question: "What are the numbers at the bottom of a paper check used for?",
      options: [
        "The check print order number",
        "Your routing transit number (bank ID) and your unique account number",
        "The phone number of the credit reporting agency",
        "An encrypted password for online banking"
      ],
      correctAnswer: "Your routing transit number (bank ID) and your unique account number",
      explanation: "The first set of numbers is the 9-digit Routing Number (which identifies your bank). The second set is your specific Account Number."
    },
    {
      id: "ba7",
      question: "Which of these is generally a bad place to store your long-term savings?",
      options: [
        "A high-yield savings account",
        "A standard checking account (due to zero interest and easy spending access)",
        "A certificate of deposit",
        "A tax-advantaged retirement account"
      ],
      correctAnswer: "A standard checking account (due to zero interest and easy spending access)",
      explanation: "Keeping excess cash in checking is risky: you earn no interest to beat inflation, and it is tempting to spend because it's linked directly to your debit card."
    },
    {
      id: "ba8",
      question: "What is a liquid asset?",
      options: [
        "Gold bars melted into liquid form",
        "Cash or an asset that can be quickly and easily converted to cash without losing value",
        "An investment in drink or beverage corporations",
        "A loan that has a floating interest rate"
      ],
      correctAnswer: "Cash or an asset that can be quickly and easily converted to cash without losing value",
      explanation: "Checking/savings accounts are highly liquid—you can get the cash instantly. Real estate is illiquid—it takes months of work and selling costs to convert a house to cash."
    },
    {
      id: "ba9",
      question: "How do banks make a profit on standard savings account deposits?",
      options: [
        "By charging users to open accounts",
        "By lending your deposited money to other customers for mortgages/loans at higher rates than they pay you in interest",
        "They don't; banks are funded entirely by government subsidies",
        "By trading stocks behind the scenes using high-risk leverage"
      ],
      correctAnswer: "By lending your deposited money to other customers for mortgages/loans at higher rates than they pay you in interest",
      explanation: "This is 'fractional reserve banking'. If they pay you 0.1% interest but charge a homebuyer 6.5% interest on a mortgage using your funds, they pocket the difference."
    },
    {
      id: "ba10",
      question: "Which fee is almost always avoidable with smart account selection?",
      options: [
        "State sales taxes on groceries",
        "Monthly account maintenance fees",
        "Capital gains taxes on stock investments",
        "Mortgage recording fees"
      ],
      correctAnswer: "Monthly account maintenance fees",
      explanation: "Many excellent banks and credit unions offer accounts with zero monthly fees and no minimum balance. Never pay a bank a monthly fee just to hold your money!"
    }
  ]
};

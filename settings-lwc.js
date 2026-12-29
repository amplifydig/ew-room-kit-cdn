/* ROOM KIT SETTINGS : Long Wealth Capital / Darold Trinh / AI Value Investing Workshop
   This is the only file you edit for this room. Every line is explained right here. */
window.ROOM_KIT_SETTINGS = {
  id: 'lwc-ai-value-investing',
  enabled: true,
  motion: 'always',
  assets: '',                                   // web address of the hosted "dist" folder, ending in /. Empty = the folder room-kit.min.js loads from

  /* ============ SWAP THESE FOR EVERY PROJECT ============ */
  attendee: {
    firstName: function () {
      return (typeof window.__ZM_GET_VIEWER_NAME === 'function' && window.__ZM_GET_VIEWER_NAME()) || '{NAME}';
    }
  },
  program: 'AI Trading Academy',                // 2. program name
  workshop: 'AI Value Investing Workshop',      // 3. workshop name
  host: {
    name: 'Darold Trinh',                       // 4. host name on the direct messages
    photo: 'assets/client/long-wealth-capital/host.webp' // 5. host image. Square, 200 x 200 or bigger
  },
  link: 'https://longwealthcapital.com/go',     // 6. buy link behind every button
  offer: {
    stackImage: 'assets/client/long-wealth-capital/offer-stack.webp', // 7. offer stack image. See-through background, about 900 wide
    discount: '$5,000 OFF',                     // 8. amount off
    guaranteeDays: 90,                          // 9. guarantee days
    bonuses: ['$500 Profit Match', 'Compounding Multiplier Masterclass', '$127,943 Hidden Whale Trade Vault', "The Winner's Circle", 'VIP Mastermind Tickets', 'Keep What You Earn Tax Secrets Call'],
                                                // 10. bonus names in order. The panels number them 1, 2, 3 by themselves
    gift: { type: 'ticket', name: 'Golden Ticket' }, // 11. 'box' + 'Mystery Box'  or  'ticket' + 'Golden Ticket'. Swaps every gift piece
    spots: 50,  // 12. REAL number of spots. 0 = the spots pieces never show
    spotsLeft: 22,  // 13. REAL number left. You can also type it in the tag: [TOP-RIGHT-SPOTS-1 #33]
    spotsColors: ['#3a3d4a', '#12141d', '#000000'], // the big number on TOP-RIGHT-SPOTS-1: top, middle, bottom color
    priceWords: 'just',  // 14. the words before today's price. 'just' when there is one price
    priceNow: '$995',  // 15. today's price
    priceFull: '$6,000',  // 16. the price after the workshop
    goneLater: '',  // 17. one more thing they lose if they wait, like 'The guarantee is gone'. Must be true
    bonusValue: '$6,091',  // 18. what all bonuses are worth together, like '$7,088'. Empty = no value is shown
    codes: [{ what: '$5,000 off', code: 'DAROLDDISCOUNT' }, { what: '6 bonuses', code: '6xBONUSES' }, { what: 'Golden Ticket', code: 'GOLDENTICKET' }],  // 19. codes on the order page, up to 3: { what: '$1,000 off', code: 'SAVE1000' }.
    showCodeNames: false,                       // the 3 codes banner says Applied next to each one. true = it shows the code names instead
    linkText: '',  // 20. how the link reads on the pieces. Empty = the buy link without https
    /* 21. NEW IN 3.2. The words on the content pieces. Every line has to be true for this program */
    words: {
      steps: [['Find', 'An undervalued', 'stock with AI'], ['Automate', 'AI does about 90%', 'of the work'], ['Compound', 'Small wins', 'stack up'], ['Repeat', 'Rinse and', 'repeat']],   // the 3 steps: name, line 1, line 2. The 4th is only the last stop on the steps banner
      noNeed: [['A big account', 'i_prod'], ['Hours of time', 'i_exp'], ['To pick the stock', 'i_plan'], ['Tech skills', 'i_tech'], ['A prediction', 'i_ads']],   // 5 things they don't need, each with its picture
      allYouNeed: 'You + AI',
      time: ['Just minutes', 'a week'],
      ai: ['AI does about', '90% of the work'],
      includes: ['7 video modules', 'MarketDash for 6 months', 'Weekly coaching calls', '6 free bonuses', '90-day guarantee']   // 5 things they get
    }
  },

  /* COLORS (optional) */
  brand: {
    name: 'LONG WEALTH CAPITAL',
    colors: { main: '#17938c', dark: '#070d13', light: '#cbef90' },
    button: { light: '#ffe566', main: '#ffb400', dark: '#9a5f00', text: '#1a1200' }
  },

  /* THE CLOCK. Times are minutes into the webinar video */
  clock: {
    open: '1:14:12',
    close: '2:19:10',
    timerEnd: '2:19:04',
    showUnder: '60:00',
    read: function () {
      if (typeof window.__ZM_VIDEO_SEC === 'function') return window.__ZM_VIDEO_SEC();
      var l = document.querySelectorAll('video');
      for (var i = 0; i < l.length; i++) {
        var v = l[i];
        if (!v.closest('.rk') && isFinite(v.currentTime) && (v.readyState > 0 || v.currentTime > 0)) return v.currentTime;
      }
      return null;
    }
  },

  /* showUnder: no countdown shows while there is more time left than this. So a countdown piece never goes in before that.
     maxUp: nothing but the top row and the offer card stays longer than this, even if an end time is typed wrong. */
  maxUp: 0,

  /* WHERE THINGS GO. CSS selectors in the real room. Run RoomKit.check() to test them */
  room: {
    top: '#zm-top',                             // top row
    topBefore: '#zm-onair',                     // place top tag/button before the ON AIR badge
    main: '#zm-stage',                          // box around the video
    video: '#zm-vslot',                         // exact 16:9 docked video slot
    side: '#zm-side',                           // whole right column. MUST be set
    chat: '#zm-cscr',                           // scrolling list of chat messages
    leave: '#zm-bleave'                         // Leave button, for the exit pop
  },

  /* MESSAGE TEXT */
  messages: {
    'TOP-RIGHT-MESSAGE-1': { from: 'Workshop Team', text: 'Welcome in! Put your questions in the Q&A.' }
  },

  /* WHAT SHOWS WHEN. The full plan for this room, with every line break (\n) in the messages.
     The times match the ones entered in EverWebinar. Change one there? Change it here too. */
  schedule: [
    {
      "code": "BOTTOM-RIGHT-DM-HELLO-1",
      "at": "0:00:16",
      "until": "0:00:41",
      "text": "Welcome {NAME}! 👋 I'm so glad you're here.\nAudio on, other tabs closed, a pen and some water ready ✍️\nThis is going to be a good one."
    },
    {
      "code": "RIGHT-PANEL-WELCOME-1",
      "at": "0:00:50",
      "stay": 20,
      "until": "0:01:10"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "0:01:25",
      "until": "0:01:49",
      "text": "Welcome to the AI Value Investing Workshop with Darold Trinh! 🎉\nQuick sound check 🔊\nCan you hear him OK, {NAME}? Type YES in the Q&A!"
    },
    {
      "code": "BOTTOM-RIGHT-DM-HELLO-1",
      "at": "0:02:30",
      "until": "0:02:54",
      "text": "$500 to over $1 MILLION 📈\nThat's my real brokerage account. I built it on nights and weekends while I worked full time. (Not typical.)"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "0:03:03",
      "until": "0:03:28",
      "text": "A screenshot is easy to fake these days, {NAME} 👀\nSo Darold opens the actual software on his screen in a few minutes. You'll watch it work."
    },
    {
      "code": "BOTTOM-RIGHT-DM-HELLO-1",
      "at": "0:03:34",
      "until": "0:03:56",
      "text": "Gabriella made $13,000 on ONE trade 🤯\nShe's just one of the people you'll hear about today. (Not typical.)"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "0:04:31",
      "until": "0:04:48",
      "text": "3 questions get answered today ✍️\n1) Does it work?\n2) Could YOU do it?\n3) Is it even worth doing?"
    },
    {
      "code": "BOTTOM-RIGHT-DM-HELLO-1",
      "at": "0:04:50",
      "until": "0:05:10",
      "text": "Are you excited, {NAME}? Type YES in the Q&A and let's get into it 🙌"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "0:05:28",
      "until": "0:05:51",
      "text": "❤️ Just for showing up today, a meal is being donated to someone in need on YOUR behalf.\nThank you for being here."
    },
    {
      "code": "RIGHT-PANEL-STAY-2",
      "at": "0:06:02",
      "stay": 20,
      "until": "0:06:22"
    },
    {
      "code": "TOP-TAG-STAY-2",
      "at": "0:06:14",
      "until": "1:13:50"
    },
    {
      "code": "BOTTOM-RIGHT-DM-HELLO-1",
      "at": "0:06:35",
      "until": "0:07:00",
      "text": "{NAME}, there are 2 gifts inside, and every ticket is a WINNER 🎟️\nStay with me to the very end and I activate yours.\nStaying? Type YES in the Q&A!"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "0:07:22",
      "until": "0:07:45",
      "text": "AI does about 90% of the work 🤖\nYou make the final call on every move. And your money never leaves your hands."
    },
    {
      "code": "BOTTOM-RIGHT-DM-HELLO-1",
      "at": "0:08:09",
      "until": "0:08:31",
      "text": "Start as small as you want, {NAME} 🌱\nEven in practice mode with $0. Minutes a week, from anywhere on earth."
    },
    {
      "code": "RIGHT-PANEL-NO-NEED-1",
      "at": "0:08:36",
      "stay": 21,
      "until": "0:08:57"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "0:09:20",
      "until": "0:09:40",
      "text": "{NAME}, want to see how $500 became over $1 million? Type YES in the Q&A! 👀"
    },
    {
      "code": "BOTTOM-RIGHT-DM-HELLO-1",
      "at": "0:10:02",
      "until": "0:10:25",
      "text": "Real people. Real numbers. But the work is yours 🤝\nNobody can promise you a result. I can show you what's possible."
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "0:10:52",
      "until": "0:11:13",
      "text": "Pretty crazy to see it all play out, right? 📈\nNow hear how it REALLY started."
    },
    {
      "code": "BOTTOM-RIGHT-DM-HELLO-1",
      "at": "0:11:42",
      "until": "0:12:08",
      "text": "One piece of chicken left on the table.. and my mom gave it to me. She hadn't eaten 💛\nThat night I decided my family would have a different future."
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "0:12:21",
      "until": "0:12:46",
      "text": "Over $100,000 gone in ONE week 😳\nYears of savings from night shifts as a PA.\nEver had a loss that really hurt, {NAME}? Type ME in the Q&A."
    },
    {
      "code": "BOTTOM-RIGHT-DM-HELLO-1",
      "at": "0:13:04",
      "until": "0:13:18",
      "text": "The market wasn't the problem. I had the wrong playbook 💡\nEverything changed when I studied how the wealthy actually invest."
    },
    {
      "code": "RIGHT-PANEL-NEW-WAY-1",
      "at": "0:13:20",
      "stay": 14,
      "until": "0:13:34"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "0:13:39",
      "until": "0:14:01",
      "text": "2 markets ✍️\n1) The LOUD one: day trading, options, crypto\n2) The QUIET one: great companies, on sale\nDarold went quiet."
    },
    {
      "code": "BOTTOM-RIGHT-DM-HELLO-1",
      "at": "0:14:34",
      "until": "0:14:58",
      "text": "{NAME}, the biggest firms on Wall Street pour billions into this kind of AI 🤖\nSo I built one regular people can use. It's called MarketDash."
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "0:15:25",
      "until": "0:15:46",
      "text": "Thousands of members from all over the world 🌎\nEveryday people. Every age. Every starting point."
    },
    {
      "code": "BOTTOM-RIGHT-DM-HELLO-1",
      "at": "0:15:56",
      "until": "0:16:21",
      "text": "I didn't want to show you just the BEST results 📊\nWe asked 309 members and 35 answered. Their average: 4.29% a MONTH. (Self-reported, not typical.)"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "0:16:44",
      "until": "0:17:05",
      "text": "$1,800 on one trade. $1,107 on one trade 👏\nSame boring way every time. (Not typical.)"
    },
    {
      "code": "BOTTOM-RIGHT-DM-HELLO-1",
      "at": "0:17:17",
      "until": "0:17:41",
      "text": "What's YOUR why, {NAME}? 💭\nMore time with your kids? Paying off debt? A retirement that isn't stretched thin?\nType it in the Q&A."
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "0:17:50",
      "until": "0:18:10",
      "text": "3 simple steps ✍️\n1) FIND\n2) AUTOMATE\n3) COMPOUND\nThat's the whole method."
    },
    {
      "code": "RIGHT-PANEL-STEP-1",
      "at": "0:18:16",
      "stay": 18,
      "until": "0:18:34"
    },
    {
      "code": "BOTTOM-RIGHT-DM-HELLO-1",
      "at": "0:19:31",
      "until": "0:19:45",
      "text": "Rule #1 ✍️\nOnly household names. Apple. Nike. Companies you already use. No penny stocks. No crypto."
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "0:19:47",
      "until": "0:20:09",
      "text": "Rule #2 ✍️\nOnly when it's ON SALE. About 20 to 30% below what the company is really worth."
    },
    {
      "code": "BOTTOM-RIGHT-DM-HELLO-1",
      "at": "0:20:24",
      "until": "0:20:47",
      "text": "A dollar of a world-class business for 70 cents 🏷️\nWould you take that deal, {NAME}? Type YES in the Q&A!"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "0:21:00",
      "until": "0:21:21",
      "text": "Rule #3 ✍️\nBuy when others are fearful. When everybody panics, great companies go on sale."
    },
    {
      "code": "BOTTOM-RIGHT-DM-HELLO-1",
      "at": "0:21:42",
      "until": "0:22:04",
      "text": "Hours buried in reports.. or AI that scans thousands of companies in SECONDS 🤖\nThat's the new way."
    },
    {
      "code": "TOP-RIGHT-TOO-LATE-1",
      "at": "0:22:14",
      "until": "0:22:33"
    },
    {
      "code": "BOTTOM-RIGHT-DM-HELLO-1",
      "at": "0:23:07",
      "until": "0:23:27",
      "text": "{NAME}, want to watch AI find an undervalued stock?\nType YES in the Q&A! 👀"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "0:23:30",
      "until": "0:23:50",
      "text": "MarketDash is open on his screen 👀\nWatch for the names you already know."
    },
    {
      "code": "BOTTOM-RIGHT-DM-HELLO-1",
      "at": "0:24:30",
      "until": "0:24:52",
      "text": "Trading around $118. Worth about $250 😮\nThat gap is exactly what we look for. (An example, not advice.)"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "0:25:24",
      "until": "0:25:43",
      "text": "✅ Household name\n✅ Undervalued\n✅ Wall Street analysts agree\nThat's the whole check."
    },
    {
      "code": "BOTTOM-RIGHT-DM-HELLO-1",
      "at": "0:26:11",
      "until": "0:26:31",
      "text": "{NAME}, hours of research.. done in a couple of minutes ☕ That was Step #1."
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "0:26:46",
      "until": "0:27:08",
      "text": "\"It changed my whole way of thinking. It changed my life.\" 💛\nReal members, in their own words. (Not typical.)"
    },
    {
      "code": "BOTTOM-RIGHT-DM-HELLO-1",
      "at": "0:27:56",
      "until": "0:28:20",
      "text": "{NAME}, question #1.. does it work?\n✅ 100 years of value investing\n✅ My account\n✅ Real people having success with it\nAgree? Type YES in the Q&A!"
    },
    {
      "code": "RIGHT-PANEL-STEP-2",
      "at": "0:28:22",
      "stay": 18,
      "until": "0:28:40"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "0:28:52",
      "until": "0:29:15",
      "text": "Buy in the shaded area. Sell when you're up 2 to 5% 🎯\nMarketDash draws it on the chart for you."
    },
    {
      "code": "BOTTOM-RIGHT-DM-HELLO-1",
      "at": "0:29:26",
      "until": "0:29:45",
      "text": "You approve every move, {NAME} 🔒 The AI never touches your money."
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "0:29:58",
      "until": "0:30:19",
      "text": "Want to see it automated in real time? Type a big YES in the Q&A! 🤖"
    },
    {
      "code": "BOTTOM-RIGHT-DM-HELLO-1",
      "at": "0:31:23",
      "until": "0:31:44",
      "text": "Wait for the price to reach the shaded area. Take your profit. Rinse and repeat 🔁\nIt's really that simple."
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "0:31:46",
      "until": "0:32:05",
      "text": "Pretty easy, right? 🙌 Type EASY in the Q&A if you agree!"
    },
    {
      "code": "TOP-BANNER-STEPS-1",
      "at": "0:32:00",
      "until": "0:32:34"
    },
    {
      "code": "BOTTOM-RIGHT-DM-HELLO-1",
      "at": "0:32:35",
      "until": "0:32:58",
      "text": "{NAME}, never bought a stock in your life?\nThis was built for you FIRST 💛"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "0:33:21",
      "until": "0:33:41",
      "text": "Want to hear from somebody who started from scratch?\nType YES in the Q&A! 🎤"
    },
    {
      "code": "BOTTOM-RIGHT-DM-HELLO-1",
      "at": "0:33:54",
      "until": "0:34:15",
      "text": "ZERO experience. No finance background. This is Wendy 🎤\nListen for the part that sounds like you, {NAME}."
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "0:34:56",
      "until": "0:35:17",
      "text": "\"I knew nothing about trading. And now I know how to identify signals.\" 👏 That's Wendy."
    },
    {
      "code": "BOTTOM-RIGHT-DM-HELLO-1",
      "at": "0:35:30",
      "until": "0:35:51",
      "text": "Start with paper trading, {NAME} 📝\nZero risk while you learn. That's how Wendy built her confidence."
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "0:36:28",
      "until": "0:36:48",
      "text": "Her very first win took just 2 days 😮\nA couple hundred dollars. (Not typical.)"
    },
    {
      "code": "BOTTOM-RIGHT-DM-HELLO-1",
      "at": "0:37:28",
      "until": "0:37:51",
      "text": "\"Will the AI make the trade for me?\"\nNo. YOU are in full control of your money 🔒 Wendy said it perfectly."
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "0:38:24",
      "until": "0:38:39",
      "text": "Thank you, Wendy! 💛\nNo finance degree. No head start. She followed the steps."
    },
    {
      "code": "RIGHT-PANEL-EXCUSES-1",
      "at": "0:38:41",
      "stay": 17,
      "until": "0:38:58"
    },
    {
      "code": "BOTTOM-RIGHT-DM-HELLO-1",
      "at": "0:39:13",
      "until": "0:39:34",
      "text": "{NAME}, question #2.. could YOU do it?\n✅ Any age\n✅ Any country\n✅ AI does about 90% of the work\nAgree? Type YES in the Q&A!"
    },
    {
      "code": "RIGHT-PANEL-STEP-3",
      "at": "0:39:36",
      "stay": 18,
      "until": "0:39:54"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "0:40:13",
      "until": "0:40:35",
      "text": "Compound rule #1 ✍️\nTake the small win. 2 to 5%, then do it again. Boring beats greedy."
    },
    {
      "code": "BOTTOM-RIGHT-DM-HELLO-1",
      "at": "0:40:38",
      "until": "0:41:00",
      "text": "Apple didn't forget how to make phones because the market had a bad day 😄\nRed days are SALE days."
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "0:41:51",
      "until": "0:42:10",
      "text": "You have a money tree with 10 apples, {NAME} 🍎\nDo you eat them.. or plant them? Watch what happens by year 3."
    },
    {
      "code": "BOTTOM-RIGHT-DM-HELLO-1",
      "at": "0:42:12",
      "until": "0:42:34",
      "text": "10 apples a year.. or 1,210 🍎\nSame tree. The only difference is what you do with them."
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "0:42:52",
      "until": "0:43:14",
      "text": "From $50 to $10,000 🌱\nJake took the small wins and kept putting them back in. (Not typical.)"
    },
    {
      "code": "BOTTOM-RIGHT-DM-HELLO-1",
      "at": "0:43:32",
      "until": "0:43:54",
      "text": "2 minutes on the clock ⏱️\nGot a question of your own, {NAME}? Type it in the Q&A."
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "0:44:45",
      "until": "0:45:05",
      "text": "If you remember only ONE thing today ✍️\nWorld-class companies, at a discount. That's it."
    },
    {
      "code": "BOTTOM-RIGHT-DM-HELLO-1",
      "at": "0:45:12",
      "until": "0:45:35",
      "text": "What's your dream number, {NAME}? 💰\n$5K a month? $10K?\nType the REAL one in the Q&A, not the safe one."
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "0:46:11",
      "until": "0:46:31",
      "text": "77 years old. Retired. Finished the year up 40% 👏\nThat's Ken. (Not typical.)"
    },
    {
      "code": "BOTTOM-RIGHT-DM-HELLO-1",
      "at": "0:47:24",
      "until": "0:47:45",
      "text": "Waiting 6 months cost me about $690,000 ⏳\nThe real risk was never losing. It was WAITING."
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "0:48:04",
      "until": "0:48:18",
      "text": "Find. Automate. Compound ✍️\nThat's how $500 became 7 figures for Darold. (Not typical.)"
    },
    {
      "code": "BOTTOM-RIGHT-DM-HELLO-1",
      "at": "0:48:20",
      "until": "0:48:42",
      "text": "{NAME}, want to hear from somebody who took these same 3 steps and scaled it? 🎤\nType YES in the Q&A!"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "0:49:02",
      "until": "0:49:22",
      "text": "Mike always felt like he'd LOSE money in the stock market 😬\nSound familiar?"
    },
    {
      "code": "BOTTOM-RIGHT-DM-HELLO-1",
      "at": "0:50:26",
      "until": "0:50:46",
      "text": "You don't have to be gifted, {NAME}. You just need a SYSTEM 🔑 That's Mike."
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "0:51:14",
      "until": "0:51:37",
      "text": "Working 40 to 50 hours a week.. and this still fits 🙌\nCould you find a few minutes? Type YES in the Q&A!"
    },
    {
      "code": "BOTTOM-RIGHT-DM-HELLO-1",
      "at": "0:52:08",
      "until": "0:52:29",
      "text": "Roughly $50,000 in profit in about a year 🤯\n96 trades. ONE loss. That's Mike. (Not typical.)"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "0:53:32",
      "until": "0:53:48",
      "text": "Thank you, Mike! 👏 A completely different person. The same 3 steps."
    },
    {
      "code": "RIGHT-PANEL-FREEDOM-1",
      "at": "0:53:50",
      "stay": 18,
      "until": "0:54:08"
    },
    {
      "code": "BOTTOM-RIGHT-DM-HELLO-1",
      "at": "0:54:22",
      "until": "0:54:44",
      "text": "3 for 3, {NAME}! 🙌\n✅ It works\n✅ You could do it\n✅ It's worth doing\nAgree? Type YES in the Q&A!"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "0:55:02",
      "until": "0:55:23",
      "text": "Don't take it from Darold 🎧\nThese are real members, in their own words. (Not typical.)"
    },
    {
      "code": "TOP-BANNER-NEXT-1",
      "at": "0:56:06",
      "until": "0:56:37"
    },
    {
      "code": "BOTTOM-RIGHT-DM-HELLO-1",
      "at": "0:56:24",
      "until": "0:56:48",
      "text": "You're holding a treasure map right now, {NAME} 🗺️\nBut a map is not a shovel. I'm about to show you where to get one."
    },
    {
      "code": "RIGHT-PANEL-DONT-GO-1",
      "at": "0:56:50",
      "stay": 18,
      "until": "0:57:08"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "0:57:19",
      "until": "0:57:42",
      "text": "Golden Ticket gift #1 🎟️\nMoney toward your first REAL trade when you join. Stay to the end and nobody leaves empty handed."
    },
    {
      "code": "BOTTOM-RIGHT-DM-HELLO-1",
      "at": "0:57:54",
      "until": "0:58:14",
      "text": "{NAME}, this is what every member you saw today has 🔥\nThe AI Trading Academy."
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "0:58:40",
      "until": "0:59:02",
      "text": "7 video modules, click by click 🎬\nNever bought a stock? You start with the basics and practice with $0."
    },
    {
      "code": "BOTTOM-RIGHT-DM-HELLO-1",
      "at": "0:59:26",
      "until": "0:59:46",
      "text": "{NAME}, the AI you watched me use today.. FREE for 6 months when you join 🤖"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "1:00:06",
      "until": "1:00:28",
      "text": "A fresh watch list, picked by hand, every single week 📋\nYou never start with a blank screen."
    },
    {
      "code": "BOTTOM-RIGHT-DM-HELLO-1",
      "at": "1:00:46",
      "until": "1:01:09",
      "text": "Your first 7 days, {NAME}, built by a real person just for you 🗓️\nOur team has time set aside TOMORROW to make yours."
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "1:01:26",
      "until": "1:01:47",
      "text": "Sunday night? 6 in the morning? 💬\nReal people answer your questions 24/7, 365 days a year."
    },
    {
      "code": "BOTTOM-RIGHT-DM-HELLO-1",
      "at": "1:02:08",
      "until": "1:02:31",
      "text": "Stuck on a stock, {NAME}? Bring it to the call 🤝\nOur top coaches look at it with you, twice a week."
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "1:02:46",
      "until": "1:03:09",
      "text": "The moment you join, 100 meals go to people in need ❤️\nYour first win is a win for somebody else."
    },
    {
      "code": "BOTTOM-RIGHT-DM-HELLO-1",
      "at": "1:04:11",
      "until": "1:04:32",
      "text": "{NAME}, would $12,000 be worth it if it made you back $100,000? 🤔\n(A question, not a promise.)\nType YES in the Q&A!"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "1:04:37",
      "until": "1:04:55",
      "text": "$12,279 in total value.. and you're not paying anywhere NEAR that 👀"
    },
    {
      "code": "BOTTOM-RIGHT-DM-HELLO-1",
      "at": "1:05:18",
      "until": "1:05:38",
      "text": "$5,000 OFF, {NAME} 🎉\nIt's $6,000 on our website. You get everything for $995."
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "1:05:56",
      "until": "1:06:18",
      "text": "That's as low as $2.72 a day over a year 💡\nNeed more time? There's a financing option too."
    },
    {
      "code": "RIGHT-PANEL-GUARANTEE-1",
      "at": "1:06:28",
      "stay": 18,
      "until": "1:06:46"
    },
    {
      "code": "BOTTOM-RIGHT-DM-HELLO-1",
      "at": "1:06:54",
      "until": "1:07:18",
      "text": "One trade a month for 3 months, {NAME} 🛡️\nIf it still hasn't worked for you, you get 100% back. The risk is on me."
    },
    {
      "code": "RIGHT-PANEL-BONUS-1",
      "at": "1:07:24",
      "stay": 18,
      "until": "1:07:42"
    },
    {
      "code": "RIGHT-PANEL-BONUS-2",
      "at": "1:08:06",
      "stay": 18,
      "until": "1:08:24"
    },
    {
      "code": "RIGHT-PANEL-BONUS-3",
      "at": "1:08:30",
      "stay": 18,
      "until": "1:08:48"
    },
    {
      "code": "RIGHT-PANEL-BONUS-4",
      "at": "1:09:02",
      "stay": 18,
      "until": "1:09:20"
    },
    {
      "code": "RIGHT-PANEL-BONUS-5",
      "at": "1:09:30",
      "stay": 18,
      "until": "1:09:48"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "1:10:11",
      "until": "1:10:31",
      "text": "Up next: members write down their OWN profits since joining ✍️ (Not typical.)"
    },
    {
      "code": "BOTTOM-RIGHT-DM-HELLO-1",
      "at": "1:11:02",
      "until": "1:11:16",
      "text": "They wrote it down themselves 👏 I hope you're next, {NAME}."
    },
    {
      "code": "RIGHT-PANEL-BONUS-6",
      "at": "1:11:18",
      "stay": 18,
      "until": "1:11:36"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "1:11:54",
      "until": "1:12:14",
      "text": "6 Fast-Action Bonuses worth $6,091 🎁\nYours FREE when you join before this session ends."
    },
    {
      "code": "BOTTOM-RIGHT-DM-HELLO-1",
      "at": "1:12:53",
      "until": "1:13:16",
      "text": "Over $23,370 in total value, {NAME} 🤯\nYours for $995. Your link is about a minute and a half away. Stay right here."
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "1:13:52",
      "until": "1:14:10",
      "text": "🎟️ Your Golden Ticket is officially ACTIVATED, {NAME}!\nJoin today and it upgrades to the PREMIUM prize."
    },
    {
      "code": "RIGHT-PANEL-OPEN-1",
      "at": "1:14:12",
      "stay": 30,
      "until": "1:14:42",
      "catchUp": true
    },
    {
      "code": "TOP-BUTTON-1",
      "at": "1:14:12",
      "until": "close"
    },
    {
      "code": "TOP-BANNER-OPEN-1",
      "at": "1:14:46",
      "until": "1:15:46"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "1:15:12",
      "until": "1:15:51",
      "text": "{NAME}, is the page loading for you?\nType 1 in the Q&A 👇\n>> https://longwealthcapital.com/go"
    },
    {
      "code": "OFFER-CARD-1",
      "at": "1:15:20",
      "until": "1:17:26"
    },
    {
      "code": "BOTTOM-RIGHT-DM-LINK-2",
      "at": "1:16:00",
      "until": "1:16:20",
      "text": "See your 3 codes already applied?\n✅ DAROLDDISCOUNT ($5,000 off)\n✅ 6xBONUSES\n✅ GOLDENTICKET\nType 2 in the Q&A! And here's the page:\n>> https://longwealthcapital.com/go"
    },
    {
      "code": "TOP-BANNER-CODES-1",
      "at": "1:16:04",
      "until": "1:16:48"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "1:16:22",
      "until": "1:16:57",
      "text": "Type 3 in the Q&A if you understand: all 6 Fast-Action Bonuses go away when this session ends ⏰\n>> https://longwealthcapital.com/go"
    },
    {
      "code": "RIGHT-PANEL-SPOTS-1",
      "at": "1:17:02",
      "stay": 27,
      "until": "1:17:29",
      "count": 50
    },
    {
      "code": "BOTTOM-RIGHT-DM-LINK-1",
      "at": "1:17:34",
      "until": "1:18:10"
    },
    {
      "code": "OFFER-CARD-2",
      "at": "1:18:04",
      "until": "1:22:40"
    },
    {
      "code": "TOP-RIGHT-PRICE-1",
      "at": "1:18:36",
      "until": "1:19:10"
    },
    {
      "code": "TOP-BANNER-BONUSES-1",
      "at": "1:19:19",
      "until": "1:20:15"
    },
    {
      "code": "RIGHT-PANEL-DISCOUNT-1",
      "at": "1:19:36",
      "stay": 34,
      "until": "1:20:10"
    },
    {
      "code": "BOTTOM-RIGHT-DM-LINK-2",
      "at": "1:20:38",
      "until": "1:21:14",
      "text": "🎉 Congratulations Susan in Pennsylvania, Sheldon in Canada, Cheryl in Georgia, Perry in Mississippi, Nadia in Florida, Hassan in Oregon, Mary in Washington and Ryo!\nJoin them:\n>> https://longwealthcapital.com/go"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "1:21:40",
      "until": "1:22:14",
      "text": "Zero experience, {NAME}? That's actually BETTER 💡\nYou have no bad habits to unlearn.\nStart here\n>> https://longwealthcapital.com/go"
    },
    {
      "code": "RIGHT-PANEL-JOIN-1",
      "at": "1:22:32",
      "stay": 33,
      "until": "1:23:05"
    },
    {
      "code": "TOP-BANNER-SPOTS-1",
      "at": "1:23:14",
      "until": "1:24:18",
      "count": 46
    },
    {
      "code": "BOTTOM-RIGHT-DM-LINK-2",
      "at": "1:23:34",
      "until": "1:24:08",
      "text": "{NAME}, listen to what they keep coming back to 🤝\nThe calls. The coaches. The community.\nI want that for you too:\n>> https://longwealthcapital.com/go"
    },
    {
      "code": "OFFER-CARD-2",
      "at": "1:23:40",
      "until": "1:27:50"
    },
    {
      "code": "RIGHT-PANEL-REASONS-1",
      "at": "1:24:34",
      "stay": 35,
      "until": "1:25:09"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "1:25:14",
      "until": "1:25:48",
      "text": "🎉 Lenora, Brandon, Claudia, Christopher, Kimberly and Dennis are IN! Welcome to the family.\nJoin them here\n>> https://longwealthcapital.com/go"
    },
    {
      "code": "TOP-BANNER-MESSAGE-1",
      "at": "1:25:57",
      "until": "1:26:52",
      "text": "{NAME}, we'd love to work with you. | Your $5,000 off is on. Come join us."
    },
    {
      "code": "BOTTOM-RIGHT-DM-LINK-2",
      "at": "1:26:12",
      "until": "1:26:42",
      "text": "32 years at a very stressful job 🎤\nSue just wanted a way to add to her income. Listen to how it went.\nReady now? Here's your link:\n>> https://longwealthcapital.com/go"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "1:26:56",
      "until": "1:27:17",
      "text": "Over $53,000 in about 5 months 🤯\nThat's Sue. No finance background. (Not typical.)\nLearn what she learned\n>> https://longwealthcapital.com/go"
    },
    {
      "code": "BOTTOM-RIGHT-DM-JOIN-1",
      "at": "1:27:19",
      "until": "1:28:03"
    },
    {
      "code": "TOP-RIGHT-SPOTS-1",
      "at": "1:28:08",
      "until": "1:28:53",
      "count": 43
    },
    {
      "code": "OFFER-CARD-2",
      "at": "1:28:40",
      "until": "1:33:10"
    },
    {
      "code": "RIGHT-PANEL-SEAT-1",
      "at": "1:28:58",
      "stay": 39,
      "until": "1:29:37"
    },
    {
      "code": "BOTTOM-RIGHT-DM-LINK-2",
      "at": "1:29:42",
      "until": "1:30:16",
      "text": "Sue is retiring EARLY this year 👏\nShe started out hoping for $3,000 a month. (Not typical.)\nWhat are you hoping for, {NAME}?\n>> https://longwealthcapital.com/go"
    },
    {
      "code": "TOP-BANNER-DISCOUNT-2",
      "at": "1:30:07",
      "until": "1:30:51"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "1:30:44",
      "until": "1:31:32",
      "text": "57 years old. Not tech savvy. No finance training 🙌\nSue says if she can learn it, anybody can.\nYour turn\n>> https://longwealthcapital.com/go"
    },
    {
      "code": "BOTTOM-RIGHT-SPOTS-2",
      "at": "1:31:37",
      "until": "1:32:04",
      "count": 39
    },
    {
      "code": "RIGHT-PANEL-OFFER-1",
      "at": "1:32:09",
      "stay": 26,
      "until": "1:32:35"
    },
    {
      "code": "BOTTOM-RIGHT-DM-LINK-2",
      "at": "1:32:40",
      "until": "1:33:26",
      "text": "✅ Lifetime access to the training\n✅ One-time fee\n✅ Start as early as today\nGet started here:\n>> https://longwealthcapital.com/go"
    },
    {
      "code": "TOP-BANNER-LINK-1",
      "at": "1:33:22",
      "until": "1:34:13"
    },
    {
      "code": "RIGHT-PANEL-SPOTS-5",
      "at": "1:33:31",
      "stay": 26,
      "until": "1:33:57",
      "count": 37
    },
    {
      "code": "OFFER-CARD-1",
      "at": "1:33:51",
      "until": "1:38:20"
    },
    {
      "code": "BOTTOM-RIGHT-COMPARE-1",
      "at": "1:34:02",
      "until": "1:34:29"
    },
    {
      "code": "TOP-TAG-DEADLINE-1",
      "at": "1:34:12",
      "until": "2:04:12",
      "timer": "45"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "1:34:34",
      "until": "1:35:18",
      "text": "{NAME}, your custom 7-day plan gets built TOMORROW 🗓️\nJoin today so the team can start on yours\n>> https://longwealthcapital.com/go"
    },
    {
      "code": "BOTTOM-RIGHT-DM-DEADLINE-2",
      "at": "1:35:23",
      "until": "1:35:50",
      "timer": "43:49"
    },
    {
      "code": "TOP-RIGHT-AI-1",
      "at": "1:35:55",
      "until": "1:36:22"
    },
    {
      "code": "RIGHT-PANEL-DEADLINE-4",
      "at": "1:36:27",
      "stay": 36,
      "until": "1:37:03",
      "timer": "42:45"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "1:37:08",
      "until": "1:37:37",
      "text": "They once sat on a workshop just like this one 👀\nSame questions. Same doubts. Hear how it went. (Not typical.)\nJoin them here\n>> https://longwealthcapital.com/go"
    },
    {
      "code": "TOP-BANNER-BONUSES-2",
      "at": "1:37:33",
      "until": "1:38:32"
    },
    {
      "code": "RIGHT-PANEL-DEADLINE-6",
      "at": "1:37:42",
      "stay": 26,
      "until": "1:38:08",
      "timer": "41:30"
    },
    {
      "code": "BOTTOM-RIGHT-DM-LINK-2",
      "at": "1:38:42",
      "until": "1:39:10",
      "text": "Take that leap and invest in yourself 💛\nThat's what one of our members just said.\nCome join us, {NAME}:\n>> https://longwealthcapital.com/go"
    },
    {
      "code": "RIGHT-PANEL-NEW-MEMBERS-1",
      "at": "1:39:12",
      "stay": 37,
      "until": "1:39:49"
    },
    {
      "code": "OFFER-CARD-2",
      "at": "1:39:18",
      "until": "1:43:30"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "1:39:54",
      "until": "1:40:30",
      "text": "🎉 Nicole in Texas, Paul in Canada, Darryl in North Dakota, Angela in California, Tamara in Ontario, Emily, Carlito and Judith are IN!\nJoin them here\n>> https://longwealthcapital.com/go"
    },
    {
      "code": "RIGHT-PANEL-SPOTS-2",
      "at": "1:40:56",
      "stay": 45,
      "until": "1:41:41",
      "count": 35
    },
    {
      "code": "BOTTOM-RIGHT-DM-LINK-2",
      "at": "1:41:46",
      "until": "1:42:20",
      "text": "\"It's a one-stop shop and I love that.\" 🤖\nThat's Doug on MarketDash.\nIt's FREE for 6 months when you join:\n>> https://longwealthcapital.com/go"
    },
    {
      "code": "TOP-BANNER-CHECKS-1",
      "at": "1:42:29",
      "until": "1:43:31"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "1:42:46",
      "until": "1:43:13",
      "text": "{NAME}, bring ANY stock you're curious about to the call 📈\nA coach looks at the chart with you.\nGet them in your corner\n>> https://longwealthcapital.com/go"
    },
    {
      "code": "BOTTOM-RIGHT-SPOTS-4",
      "at": "1:43:18",
      "until": "1:43:45",
      "count": 31
    },
    {
      "code": "TOP-RIGHT-DEADLINE-2",
      "at": "1:43:50",
      "until": "1:44:37",
      "timer": "35:22"
    },
    {
      "code": "OFFER-CARD-2",
      "at": "1:44:20",
      "until": "1:48:50"
    },
    {
      "code": "BOTTOM-RIGHT-DM-LINK-2",
      "at": "1:45:16",
      "until": "1:45:30",
      "text": "Sitting on a fence starts to hurt after a while, {NAME} 😄\nLet's get you off of it:\n>> https://longwealthcapital.com/go"
    },
    {
      "code": "TOP-RIGHT-NOTES-1",
      "at": "1:45:32",
      "until": "1:45:55"
    },
    {
      "code": "RIGHT-PANEL-DEADLINE-2",
      "at": "1:45:57",
      "stay": 32,
      "until": "1:46:29",
      "timer": "33:15"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "1:46:40",
      "until": "1:47:25",
      "text": "🎉 Dominic, Tracy, Harold, Mary Ann, Juan, Dave and Wendel are IN! Sandra, Corey and Rebecca too.\nWho's next?\n>> https://longwealthcapital.com/go"
    },
    {
      "code": "TOP-BANNER-DEADLINE-2",
      "at": "1:47:15",
      "until": "1:47:59",
      "timer": "31:57"
    },
    {
      "code": "BOTTOM-RIGHT-DM-LINK-2",
      "at": "1:48:20",
      "until": "1:48:44",
      "text": "{NAME}, here are 6 reasons to say YES today 👇\n1) $5,000 off\n2) 6 bonuses\n3) Your Golden Ticket\n4) My 90-day guarantee\n5) Your 7-day plan\n6) Waiting has a price\nHere's your link:\n>> https://longwealthcapital.com/go"
    },
    {
      "code": "TOP-RIGHT-DEADLINE-1",
      "at": "1:48:46",
      "until": "1:49:06",
      "timer": "30:26"
    },
    {
      "code": "BOTTOM-RIGHT-SPOTS-1",
      "at": "1:49:08",
      "until": "1:49:28",
      "count": 28
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "1:49:30",
      "until": "1:50:04",
      "text": "One payment of $995 or a financing option 💳\nYou get everything right away, either way.\nChoose yours here\n>> https://longwealthcapital.com/go"
    },
    {
      "code": "OFFER-CARD-DEADLINE-1",
      "at": "1:49:40",
      "until": "1:54:06",
      "timer": "29:32"
    },
    {
      "code": "BOTTOM-RIGHT-DM-LINK-2",
      "at": "1:50:50",
      "until": "1:51:25",
      "text": "\"This has been the best investment I've ever made.\" 💛\nThat's Brian M. (Not typical.)\nOne day soon I'd love to read YOUR words:\n>> https://longwealthcapital.com/go"
    },
    {
      "code": "TOP-BANNER-DEADLINE-3",
      "at": "1:51:10",
      "until": "1:52:19",
      "timer": "28:02"
    },
    {
      "code": "RIGHT-PANEL-DEADLINE-3",
      "at": "1:51:28",
      "stay": 41,
      "until": "1:52:09",
      "timer": "27:44"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "1:52:14",
      "until": "1:52:41",
      "text": "The next 10 years are coming either way ⏳\nWhat gets built in them is up to you.\nStart here\n>> https://longwealthcapital.com/go"
    },
    {
      "code": "BOTTOM-RIGHT-DM-LINK-2",
      "at": "1:52:46",
      "until": "1:53:13",
      "text": "What's the ONE thing holding you back, {NAME}? 💬\nType it in the Q&A. Somebody in our program already thought of it.\n>> https://longwealthcapital.com/go"
    },
    {
      "code": "TOP-RIGHT-SPOTS-3",
      "at": "1:53:18",
      "until": "1:53:45",
      "count": 26
    },
    {
      "code": "BOTTOM-RIGHT-DM-LINK-3",
      "at": "1:53:50",
      "until": "1:54:17",
      "timer": "25:22"
    },
    {
      "code": "RIGHT-PANEL-SPOTS-3",
      "at": "1:54:22",
      "stay": 33,
      "until": "1:54:55",
      "count": 22
    },
    {
      "code": "OFFER-CARD-2",
      "at": "1:54:46",
      "until": "1:59:10"
    },
    {
      "code": "BOTTOM-RIGHT-DM-LINK-2",
      "at": "1:55:00",
      "until": "1:55:34",
      "text": "3 options, {NAME} 👇\n1) Do nothing\n2) Go at it alone\n3) Do it with US\nOption #3 is one link away:\n>> https://longwealthcapital.com/go"
    },
    {
      "code": "TOP-BANNER-DEADLINE-4",
      "at": "1:55:43",
      "until": "1:56:32",
      "timer": "23:29"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "1:55:56",
      "until": "1:56:23",
      "text": "3 ways you're never doing this alone 🤝\n✅ A 24/7 concierge\n✅ Coaching calls, twice a week\n✅ A community of thousands\n>> https://longwealthcapital.com/go"
    },
    {
      "code": "BOTTOM-RIGHT-DM-DEADLINE-1",
      "at": "1:56:28",
      "until": "1:56:55",
      "timer": "22:44"
    },
    {
      "code": "RIGHT-PANEL-NEW-MEMBERS-2",
      "at": "1:57:00",
      "stay": 35,
      "until": "1:57:35"
    },
    {
      "code": "BOTTOM-RIGHT-DM-LINK-2",
      "at": "1:57:40",
      "until": "1:58:11",
      "text": "🎉 Kristen in California, Alan in Michigan, Duncan in Massachusetts and Deborah in Maryland are IN! Welcome.\nJoin them, {NAME}:\n>> https://longwealthcapital.com/go"
    },
    {
      "code": "RIGHT-PANEL-SPOTS-4",
      "at": "1:58:16",
      "stay": 27,
      "until": "1:58:43",
      "count": 20
    },
    {
      "code": "TOP-RIGHT-NOTICE-1",
      "at": "1:58:48",
      "until": "1:59:27"
    },
    {
      "code": "BOTTOM-RIGHT-DM-PRICE-1",
      "at": "1:59:32",
      "until": "1:59:59",
      "timer": "19:40"
    },
    {
      "code": "OFFER-CARD-2",
      "at": "1:59:53",
      "until": "2:04:20"
    },
    {
      "code": "TOP-RIGHT-DEADLINE-3",
      "at": "2:00:04",
      "until": "2:00:33",
      "timer": "19:08"
    },
    {
      "code": "TOP-BANNER-DEADLINE-1",
      "at": "2:00:27",
      "until": "2:01:00",
      "timer": "18:45"
    },
    {
      "code": "BOTTOM-RIGHT-SPOTS-5",
      "at": "2:00:38",
      "until": "2:01:05",
      "count": 18
    },
    {
      "code": "RIGHT-PANEL-DEADLINE-1",
      "at": "2:01:10",
      "stay": 26,
      "until": "2:01:36",
      "timer": "18:02"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "2:01:41",
      "until": "2:02:23",
      "text": "🎉 Shahid, Uma, Henri and Graciela are IN! The clock is ticking, {NAME} ⏰\nWho's next?\n>> https://longwealthcapital.com/go"
    },
    {
      "code": "BOTTOM-RIGHT-DM-WAIT-1",
      "at": "2:02:28",
      "until": "2:03:03",
      "timer": "16:44"
    },
    {
      "code": "TOP-RIGHT-SPOTS-2",
      "at": "2:03:08",
      "until": "2:03:35",
      "count": 16
    },
    {
      "code": "RIGHT-PANEL-DEADLINE-5",
      "at": "2:03:40",
      "stay": 33,
      "until": "2:04:13",
      "timer": "15:32"
    },
    {
      "code": "TOP-TAG-DEADLINE-2",
      "at": "2:04:12",
      "until": "2:19:10",
      "timer": "15"
    },
    {
      "code": "BOTTOM-RIGHT-DM-LINK-2",
      "at": "2:05:04",
      "until": "2:05:38",
      "text": "Remember your WHY, {NAME}? 💛\nYou typed it in at the very start.\nThis is how you go get it:\n>> https://longwealthcapital.com/go"
    },
    {
      "code": "OFFER-CARD-1",
      "at": "2:05:10",
      "until": "2:09:30"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "2:06:28",
      "until": "2:07:02",
      "text": "🎉 Roberto, Alexandra, Mark, Bridgette and Kevin are IN! About 12 MINUTES to go.\nJoin them here\n>> https://longwealthcapital.com/go"
    },
    {
      "code": "BOTTOM-RIGHT-DM-LINK-2",
      "at": "2:07:34",
      "until": "2:08:08",
      "text": "You don't need a finance degree, {NAME}. I started with $500 🌱\nYou can start in practice mode with $0:\n>> https://longwealthcapital.com/go"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "2:08:42",
      "until": "2:09:16",
      "text": "WORKSHOP CLOSING IN 10 MINUTES 👇\n✅ $5,000 OFF\n✅ Darold's 90-Day Guarantee\n✅ All 6 Fast-Action Bonuses\n✅ Your Golden Ticket upgrade\n>> https://longwealthcapital.com/go"
    },
    {
      "code": "BOTTOM-RIGHT-SPOTS-3",
      "at": "2:09:52",
      "until": "2:10:41",
      "count": 9
    },
    {
      "code": "OFFER-CARD-2",
      "at": "2:10:16",
      "until": "2:14:40"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "2:10:46",
      "until": "2:11:20",
      "text": "100 meals go to people in need the moment you join ❤️\nYour first win helps somebody else\n>> https://longwealthcapital.com/go"
    },
    {
      "code": "BOTTOM-RIGHT-DM-LINK-2",
      "at": "2:11:54",
      "until": "2:12:29",
      "text": "One trade a month for 3 months, {NAME} 🛡️\nIf it still hasn't worked for you, you get every penny back.\nCome join us:\n>> https://longwealthcapital.com/go"
    },
    {
      "code": "BOTTOM-RIGHT-DM-DEADLINE-3",
      "at": "2:13:04",
      "until": "2:13:38",
      "timer": "06:08",
      "text": "Final call! All 6 Fast-Action Bonuses go away when this timer hits zero:"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "2:14:14",
      "until": "2:14:48",
      "text": "LESS THAN 5 MINUTES LEFT ⌛\nAll 6 Fast-Action Bonuses go away at 00:00.\nGet in with everybody who joined today\n>> https://longwealthcapital.com/go"
    },
    {
      "code": "BELOW-BANNER-DEADLINE-1",
      "at": "2:14:56",
      "until": "close",
      "timer": "04:16"
    },
    {
      "code": "BOTTOM-RIGHT-DM-LINK-2",
      "at": "2:15:26",
      "until": "2:16:00",
      "text": "You don't have to be brave today, {NAME} 💛\nYou just have to say YES.\nI'd love to welcome you in:\n>> https://longwealthcapital.com/go"
    },
    {
      "code": "OFFER-CARD-2",
      "at": "2:15:32",
      "until": "2:19:08"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "2:16:34",
      "until": "2:17:10",
      "text": "WORKSHOP CLOSING, {NAME}! Here's everything you get for $995 🎁\n✅ The full AI Trading Academy\n✅ The 90-Day Guarantee\n✅ All 6 Fast-Action Bonuses ($6,091 in value, FREE)\n✅ Your Golden Ticket upgrade\n>> https://longwealthcapital.com/go"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "2:17:46",
      "until": "2:18:20",
      "text": "LAST CALL, {NAME}! Thank you for spending today with us ❤️\nWe really hope you join us. Here's your link\n>> https://longwealthcapital.com/go"
    }
  ],

  /* LEAVING. Starts once the price, the guarantee and all 6 bonuses have been shown */
  exitPop: {
    from: '1:11:52',
    until: 'close',
    every: '5:00',
    onLeave: function () {
      if (typeof window.__ZM_PERFORM_LEAVE === 'function') window.__ZM_PERFORM_LEAVE();
    }
  },

  /* JOINED POP on real chats. Put the tag at the end of the chat text in EverWebinar. The tag is never seen */
  joins: { off: true, tag: '[IN]', wait: 3, name: '', text: '' }
};
/* SMALL AND VERY TALL SCREENS. On short phones, when a banner and a message or card show together, the Q&A title and the empty chat space step aside so the message reads in full. They come back by themselves */
(function () {
  if (document.getElementById('rk-short-phone')) return;
  var s = document.createElement('style'), on = ':is(.rk-above,.rk-below):not([hidden]):not(.rk-gone)', up = ':is(.rk-dm,.rk-pin):not([hidden]):not(.rk-gone)';
  s.id = 'rk-short-phone';
  s.textContent = '@media (max-width:699px) and (max-height:760px) and (orientation:portrait){' +
    '#zm-app:has(' + on + '):has(' + up + ') #zm-side>div:has(>#zm-shdr-r,>.zm-shdr-r){display:none}' +
    '#zm-app:has(' + on + '):has(' + up + ') #zm-cscr{min-height:0!important;padding-top:0;padding-bottom:0}' +
    '#zm-app:has(' + on + '):has(' + up + ') #zm-cscr>div:only-child:not(:has(*)){display:none}}' +
    '@media (min-width:1000px) and (min-height:1150px){.rk-panel .bdg .x{transform:scale(.74)!important}}'; // very tall screens: the name on the seat badge stays inside the panel
  (document.head || document.documentElement).appendChild(s);
})();
if (window.RoomKit && window.RoomKit.init) window.RoomKit.init(window.ROOM_KIT_SETTINGS);

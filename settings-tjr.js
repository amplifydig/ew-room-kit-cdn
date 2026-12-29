/* ROOM KIT SETTINGS : TJR Trades / Profit Sniper Training
   This is the only file you edit for this room. Every line is explained right here. */
window.ROOM_KIT_SETTINGS = {
  id: 'tjr-profit-sniper',
  enabled: true,
  motion: 'always',
  assets: '',                                   // web address of the hosted "dist" folder, ending in /. Empty = the folder room-kit.min.js loads from

  /* ============ SWAP THESE FOR EVERY PROJECT ============ */
  attendee: {
    firstName: function () {
      return (typeof window.__ZM_GET_VIEWER_NAME === 'function' && window.__ZM_GET_VIEWER_NAME()) || '{NAME}';
    }
  },
  program: 'TJR Trading Academy',               // 2. program name
  workshop: 'Profit Sniper Training',           // 3. workshop name
  host: {
    name: 'TJR',                                // 4. host name on the direct messages
    photo: 'assets/client/tjr-trades/host.webp' // 5. host image. Square, 200 x 200 or bigger
  },
  link: 'https://www.tjrtrades.com/save',       // 6. buy link behind every button
  offer: {
    stackImage: 'assets/client/tjr-trades/offer-stack.webp', // 7. offer stack image. See-through background, about 900 wide
    discount: '$1,000 OFF',                     // 8. amount off
    guaranteeDays: 180,                         // 9. guarantee days. TJR's 6-month guarantee, so it reads 180-Day on the pieces
    bonuses: ['1st Or Next Funded On TJR', '$500 First Payout Match', 'Clone Your Trade Playbook', 'Case Study Vault', '90-Minute Workday Walkthrough', 'TJR Winners Club'],
                                                // 10. bonus names in order. The panels number them 1, 2, 3 by themselves
    gift: { type: 'box', name: 'Free Gift', tagSub: '1st or Next Funded on TJR' }, // 11. TJR's stay to the end gift is your 1st or next funded on him. The chat next to it says it in full
    spots: 50,  // 12. REAL number of spots. 0 = the spots pieces never show
    spotsLeft: 22,  // 13. REAL number left. You can also type it in the tag: [TOP-RIGHT-SPOTS-1 #33]
    spotsColors: ['#3a3d4a', '#12141d', '#000000'], // the big number on TOP-RIGHT-SPOTS-1: top, middle, bottom color
    priceWords: 'just',  // 14. the words before today's price. 'just' when there is one price
    priceNow: '$997',  // 15. today's price
    priceFull: '$2,000',  // 16. the price after the workshop
    goneLater: '',  // 17. one more thing they lose if they wait, like 'The guarantee is gone'. Must be true
    bonusValue: '$4,491',  // 18. what all bonuses are worth together, like '$7,088'. Empty = no value is shown
    codes: [{ what: '$1,000 off', code: 'TJRDISCOUNT' }, { what: '6 bonuses', code: '6xBONUSES' }, { what: '180-Day Guarantee', code: 'PAYOUTGUARANTEE' }],  // 19. codes on the order page, up to 3: { what: '$1,000 off', code: 'SAVE1000' }.
    showCodeNames: false,                       // the 3 codes banner says Applied next to each one. true = it shows the code names instead
    linkText: '',  // 20. how the link reads on the pieces. Empty = the buy link without https
    /* 21. NEW IN 3.2. The words on the content pieces. Every line has to be true for this program */
    words: {
      steps: [['Fund', 'Pass a small', 'tryout'], ['Trade', 'One pattern:', 'trap, flip, go'], ['Payout', 'Get paid, then', 'scale it'], ['Scale', 'Add accounts,', 'not risk']],   // the 3 steps: name, line 1, line 2. The 4th is only the last stop on the steps banner
      noNeed: [['$50,000 saved', 'i_prod'], ['Experience', 'i_exp'], ['A finance degree', 'i_plan'], ['To quit your job', 'i_tech'], ['Charts all day', 'i_ads']],   // 5 things they don't need, each with its picture
      allYouNeed: 'You + 1 pattern',
      time: ['About an hour', 'a morning'],
      ai: ['Indicators mark', 'the chart for you'],
      includes: ['The full A-Z system', 'Top 10 indicators', 'Private Discord', '6 free bonuses', '180-day guarantee']   // 5 things they get
    }
  },

  /* COLORS (optional) */
  brand: {
    name: 'TJR TRADES',
    colors: { main: '#1ba3a3', dark: '#040607', light: '#a9e7e0' },
    button: { light: '#ffe566', main: '#ffb400', dark: '#9a5f00', text: '#1a1200' }
  },

  /* THE CLOCK. Times are minutes into the webinar video */
  clock: {
    open: '1:22:26',
    close: '2:24:21',
    timerEnd: '2:24:18',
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
      "at": "0:00:12",
      "until": "0:00:38",
      "text": "Yo {NAME}, welcome to the Profit Sniper Training! 🎯\nClose the other tabs, put the second phone down and grab a pen, okay? ✍️ You're gonna want notes for this one."
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "0:01:46",
      "until": "0:02:09",
      "text": "Welcome to the Profit Sniper Training with TJR! 🔥\nQuick sound check 🔊\nCan you hear him OK, {NAME}? Type YES in the Q&A!"
    },
    {
      "code": "RIGHT-PANEL-WELCOME-1",
      "at": "0:02:28",
      "stay": 20,
      "until": "0:02:48"
    },
    {
      "code": "BOTTOM-RIGHT-DM-HELLO-1",
      "at": "0:03:32",
      "until": "0:03:54",
      "text": "{NAME}, found the Q&A box yet? Spam some W's in there so I know you guys are locked in 🔒"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "0:04:27",
      "until": "0:04:43",
      "text": "$2,650,000 in trading profit in 18 months 🤯\nAnd it's all public. TJR logs into the real account on screen in a few minutes. (Not typical.)"
    },
    {
      "code": "BOTTOM-RIGHT-DM-HELLO-1",
      "at": "0:04:45",
      "until": "0:05:08",
      "text": "First I show you guys it's real. Then we jump on a real chart 📈\nYou'll see the exact pattern I trade, how it works and how YOU can do it."
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "0:05:35",
      "until": "0:05:58",
      "text": "Zero experience. Full-time jobs. 60-hour weeks 👀\nEvery student on this screen started in the exact seat you're in right now. (Not typical.)"
    },
    {
      "code": "BOTTOM-RIGHT-DM-HELLO-1",
      "at": "0:06:11",
      "until": "0:06:32",
      "text": "{NAME}, here's what we're answering today. 3 questions ✍️\n1) Does it work?\n2) Can YOU do it?\n3) Is it even worth doing?"
    },
    {
      "code": "RIGHT-PANEL-STAY-1",
      "at": "0:06:34",
      "stay": 20,
      "until": "0:06:54"
    },
    {
      "code": "TOP-TAG-STAY-1",
      "at": "0:06:44",
      "until": "1:22:04"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "0:06:59",
      "until": "0:07:24",
      "text": "Your 1st or next funded.. on TJR 🎁\nStay to the very END and he shows you how.\nStaying with us? Spam YES in the Q&A!"
    },
    {
      "code": "BOTTOM-RIGHT-DM-HELLO-1",
      "at": "0:07:42",
      "until": "0:08:05",
      "text": "We lock in. We wait for our shot. We take it. Simple as that 🎯\nThat's why it's called the Profit Sniper Method."
    },
    {
      "code": "RIGHT-PANEL-NO-NEED-1",
      "at": "0:08:12",
      "stay": 21,
      "until": "0:08:33"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "0:08:58",
      "until": "0:09:22",
      "text": "About an hour a morning, from anywhere with WiFi 🌎\nYou keep your job. You run this on the side. That's the whole point."
    },
    {
      "code": "BOTTOM-RIGHT-DM-HELLO-1",
      "at": "0:09:31",
      "until": "0:09:57",
      "text": "{NAME}, don't just take my word for it. I'm about to log in and show you guys it's real 👀\nWant to see it? Type YES in the Q&A!"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "0:10:28",
      "until": "0:10:50",
      "text": "TJR's real account is on the screen 👀\nCan you see it OK? Type YES in the Q&A! (Not typical.)"
    },
    {
      "code": "BOTTOM-RIGHT-DM-HELLO-1",
      "at": "0:11:57",
      "until": "0:12:24",
      "text": "My win rate is around 62%. Do I still take losses? Yep ✍️\nBut I win more often than I lose.. and I win BIGGER than I lose.\nWrite that down. That's the whole game."
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "0:12:26",
      "until": "0:12:47",
      "text": "$491,000 in ONE month 🤯\nAnd he shows you the losing days too. Nothing hidden. (Not typical.)"
    },
    {
      "code": "BOTTOM-RIGHT-DM-HELLO-1",
      "at": "0:13:04",
      "until": "0:13:26",
      "text": "Now you're probably saying, \"Bro, that's a trade journal.. show us the broker.\"\nOK 😂 Here's the broker."
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "0:13:40",
      "until": "0:14:03",
      "text": "Over $2.6 MILLION in total P&L, straight from his broker 🤯 (Not typical.)\nType W in the Q&A if you saw both commas!"
    },
    {
      "code": "BOTTOM-RIGHT-DM-HELLO-1",
      "at": "0:14:25",
      "until": "0:14:48",
      "text": "Flipping Yeezys. Supreme drops. Literally whatever it took 👟\nI was just a kid trying to make some money. Sound familiar?"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "0:15:10",
      "until": "0:15:35",
      "text": "Negative $2,000 in the bank. DoorDashing. Donating plasma 😮‍💨\nThat was TJR before any of this.\nEver been stuck like that, {NAME}? Type YES in the Q&A."
    },
    {
      "code": "BOTTOM-RIGHT-DM-HELLO-1",
      "at": "0:16:08",
      "until": "0:16:35",
      "text": "It took me 2 days to turn $10,000 into $112,000.. and I lost ALL of it the very next day 😳\nI knew the charts. So what was missing? A SYSTEM."
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "0:17:04",
      "until": "0:17:27",
      "text": "What changed? Not his charts. His RULES 🔑\nHe built one system, stuck to it.. and that's when it finally started working."
    },
    {
      "code": "BOTTOM-RIGHT-DM-HELLO-1",
      "at": "0:18:21",
      "until": "0:18:46",
      "text": "2 million followers on Instagram. 2 million on YouTube 🙏\nBut I wanted to PROVE the system works. So what did I do? I called up Tim.."
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "0:19:27",
      "until": "0:19:41",
      "text": "Meet Tim, aka the \"worst trader on earth\" 😂\n2 whole years. ZERO payouts. Then he moved in with TJR for 30 days.."
    },
    {
      "code": "BOTTOM-RIGHT-DM-HELLO-1",
      "at": "0:19:43",
      "until": "0:20:10",
      "text": "30 days. The same system you guys are about to see.\nAnd Tim was able to get his FIRST payout ever 🏆 (Not typical.)\nIf he could, {NAME}, why can't you?"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "0:20:27",
      "until": "0:20:48",
      "text": "Want to see more students running the exact same system?\nType YES in the Q&A! 👀"
    },
    {
      "code": "BOTTOM-RIGHT-DM-HELLO-1",
      "at": "0:21:02",
      "until": "0:21:24",
      "text": "Getting funded is just the FIRST step 💸\nWatch what they were able to do after that. (Not typical.)"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "0:21:58",
      "until": "0:22:21",
      "text": "What's YOUR why, {NAME}? 💭\nRetire your parents? Travel wherever you want? Finally get the dream car?\nPut it in the Q&A!"
    },
    {
      "code": "BOTTOM-RIGHT-DM-HELLO-1",
      "at": "0:22:42",
      "until": "0:23:04",
      "text": "3 simple steps 🎯\n1) FUND\n2) TRADE\n3) PAYOUT\nThat's literally it. That's the whole Profit Sniper Method."
    },
    {
      "code": "RIGHT-PANEL-STEP-1",
      "at": "0:23:11",
      "stay": 18,
      "until": "0:23:29"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "0:23:58",
      "until": "0:24:21",
      "text": "{NAME}, you trade the prop firm's money, not yours 💰\nPass the small tryout and you keep 80 to 90% of the profit you make."
    },
    {
      "code": "BOTTOM-RIGHT-DM-HELLO-1",
      "at": "0:24:27",
      "until": "0:24:50",
      "text": "Fail the tryout? Do you owe them anything else? Nope 🙌\nThe small challenge fee is the most you can ever lose."
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "0:24:56",
      "until": "0:25:18",
      "text": "$700 MILLION paid out to traders in 2025 🤯\nAnd prop firms are on pace for a BILLION in 2026."
    },
    {
      "code": "BOTTOM-RIGHT-DM-HELLO-1",
      "at": "0:26:06",
      "until": "0:26:30",
      "text": "{NAME}, you're probably thinking, \"why would they give me that chance?\" 🤔\nSimple math. Most people fail the tryout. Your only job is to be one of the few who pass."
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "0:26:32",
      "until": "0:26:54",
      "text": "The ones who get paid didn't guess 🎯\nThey know what they're doing. That's exactly what you're learning right now."
    },
    {
      "code": "RIGHT-PANEL-NEW-WAY-1",
      "at": "0:27:30",
      "stay": 17,
      "until": "0:27:47"
    },
    {
      "code": "BOTTOM-RIGHT-DM-HELLO-1",
      "at": "0:28:08",
      "until": "0:28:33",
      "text": "Old way: put in $50,000 of your OWN money.\nNew way: usually around 100 bucks for the tryout 🤯\nAnd every loss is their capital, not yours."
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "0:29:02",
      "until": "0:29:16",
      "text": "No stocks. No crypto. ONE chart 📈\nThe Nasdaq or the S&P 500 makes a move every single morning.. and that's the one you trade."
    },
    {
      "code": "BOTTOM-RIGHT-DM-HELLO-1",
      "at": "0:29:18",
      "until": "0:29:40",
      "text": "Start on a demo account, {NAME} 📝\nIt's just like the gym. Put in the reps until it clicks. Not one dollar at risk."
    },
    {
      "code": "TOP-RIGHT-TOO-LATE-1",
      "at": "0:29:42",
      "until": "0:30:01"
    },
    {
      "code": "BOTTOM-RIGHT-DM-HELLO-1",
      "at": "0:30:08",
      "until": "0:30:31",
      "text": "Cooper sat exactly where you guys are sitting right now 🪑 Same method.\nWant to hear his story? Type YES in the Q&A!"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "0:30:50",
      "until": "0:31:12",
      "text": "ZERO experience with trading. Found TJR on YouTube 🎤\nThat's how Cooper started. Listen to what happened next."
    },
    {
      "code": "BOTTOM-RIGHT-DM-HELLO-1",
      "at": "0:31:58",
      "until": "0:32:22",
      "text": "Ask a question.. get an answer the same day 💬\nCooper says having somebody in his corner sped the whole thing up. That's huge."
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "0:32:34",
      "until": "0:32:55",
      "text": "One $1,500 payout became 5 accounts 🔥\nThen his first $10,000 day. That's Cooper. (Not typical.)"
    },
    {
      "code": "BOTTOM-RIGHT-DM-HELLO-1",
      "at": "0:34:00",
      "until": "0:34:14",
      "text": "Would Cooper tell his own friends to do this? 👀\nYep.. IF you want to work for yourself and you're willing to put in the time."
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "0:34:16",
      "until": "0:34:38",
      "text": "Spam W's for Cooper! 🏆\nAnd get used to that horn 📯 It comes back every time somebody wins."
    },
    {
      "code": "BOTTOM-RIGHT-DM-HELLO-1",
      "at": "0:34:52",
      "until": "0:35:15",
      "text": "{NAME}, so again, question #1.. does it work?\n✅ My account\n✅ My broker\n✅ Tim\n✅ Cooper\nSay it with me in the Q&A: YES!"
    },
    {
      "code": "RIGHT-PANEL-STEP-2",
      "at": "0:35:26",
      "stay": 18,
      "until": "0:35:44"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "0:36:09",
      "until": "0:36:33",
      "text": "The TRAP. The FLIP. The GO ✍️ That's the whole pattern.\nWant to see it on a real chart, {NAME}? Spam YES in the Q&A!"
    },
    {
      "code": "TOP-BANNER-STEPS-1",
      "at": "0:36:30",
      "until": "0:37:04"
    },
    {
      "code": "BOTTOM-RIGHT-DM-HELLO-1",
      "at": "0:36:55",
      "until": "0:37:18",
      "text": "9:30 a.m. Eastern. The market opens and price makes its first move 🔔\nEverybody else jumps in. What do we do? We wait."
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "0:37:52",
      "until": "0:38:13",
      "text": "See that big move up? 📈\nThat's the FLIP. The TRAP already caught everybody who sold."
    },
    {
      "code": "BOTTOM-RIGHT-DM-HELLO-1",
      "at": "0:38:56",
      "until": "0:39:19",
      "text": "{NAME}, this one is on a demo account, okay? Zero risk 📝\nThat's exactly how I want you to practice it."
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "0:39:53",
      "until": "0:40:16",
      "text": "✅ Trap\n✅ Flip\n✅ Go\nAnd there it is.. $1,880 on the demo account.\nStill locked in? Spam W's in the Q&A!"
    },
    {
      "code": "BOTTOM-RIGHT-DM-HELLO-1",
      "at": "0:40:26",
      "until": "0:40:48",
      "text": "Do you have to be smart for this, {NAME}? Nope. Trust me 😂\nDiscipline beats intelligence every single time."
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "0:41:22",
      "until": "0:41:44",
      "text": "8 payouts for around $10,000.. and he started with little to no experience 👏\nKeep listening. (Not typical.)"
    },
    {
      "code": "BOTTOM-RIGHT-DM-HELLO-1",
      "at": "0:42:21",
      "until": "0:42:47",
      "text": "When somebody stops me in the street and says I was able to change their life.. that makes my whole day 🙏 I want that to be you, {NAME}."
    },
    {
      "code": "TOP-RIGHT-AI-1",
      "at": "0:43:06",
      "until": "0:43:26"
    },
    {
      "code": "BOTTOM-RIGHT-DM-HELLO-1",
      "at": "0:43:58",
      "until": "0:44:25",
      "text": "Did that chart feel like a LOT, {NAME}? 😅\nI get it. My brand new indicators mark it all out for you guys.\nWant to see it? Type YES in the Q&A!"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "0:45:13",
      "until": "0:45:35",
      "text": "✅ Green line? That's your FLIP\n✅ Green box? That's your GO\nNo guessing. No drawing lines by hand."
    },
    {
      "code": "BOTTOM-RIGHT-DM-HELLO-1",
      "at": "0:46:00",
      "until": "0:46:24",
      "text": "Click a couple buttons, {NAME}, and boom, it's all there 👀\nIf I had this when I was a beginner, it would've changed my life."
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "0:46:53",
      "until": "0:47:16",
      "text": "When the setup is valid, it tells you. When it isn't, it tells you that too 🎯\nAnd these are BRAND NEW."
    },
    {
      "code": "BOTTOM-RIGHT-DM-HELLO-1",
      "at": "0:47:28",
      "until": "0:47:42",
      "text": "Trade well. Manage your risk. Don't treat it like a casino ✍️\nThat's how you pass."
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "0:47:44",
      "until": "0:48:03",
      "text": "$2,000. $3,000. Their very FIRST payouts 💸\nReal students. (Not typical.)"
    },
    {
      "code": "BOTTOM-RIGHT-DM-HELLO-1",
      "at": "0:48:18",
      "until": "0:48:41",
      "text": "{NAME}, question #2.. can YOU do it?\n✅ Tim was able to\n✅ I was able to\nSo why not you? Type WHY NOT ME in the Q&A!"
    },
    {
      "code": "RIGHT-PANEL-STEP-3",
      "at": "0:48:46",
      "stay": 18,
      "until": "0:49:04"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "0:49:29",
      "until": "0:49:51",
      "text": "Don't add risk. Add ACCOUNTS 🔁\nYou take one trade.. and it's copied across all of them with one click."
    },
    {
      "code": "BOTTOM-RIGHT-DM-HELLO-1",
      "at": "0:50:16",
      "until": "0:50:32",
      "text": "1 account or 5.. it's the SAME one trade. Simple as that 🤝\nNobody showed me that math when I started."
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "0:50:34",
      "until": "0:50:57",
      "text": "Rapid-fire round ⏱️\nGot a question of your own, {NAME}? Drop it in the Q&A and the team will get right to you."
    },
    {
      "code": "BOTTOM-RIGHT-DM-HELLO-1",
      "at": "0:51:28",
      "until": "0:51:50",
      "text": "One clean shot in the morning 🎯\nThat's the whole job. And then from there, the accounts do the scaling."
    },
    {
      "code": "RIGHT-PANEL-FREEDOM-1",
      "at": "0:51:56",
      "stay": 17,
      "until": "0:52:13"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "0:52:18",
      "until": "0:52:40",
      "text": "What should you remember from today? Trading can be SIMPLE.. as long as you let it be ✍️"
    },
    {
      "code": "BOTTOM-RIGHT-DM-HELLO-1",
      "at": "0:53:10",
      "until": "0:53:35",
      "text": "What's your dream number, {NAME}? 💰\n2K a month? 5K? 10K? Be honest with me.\nPut the REAL one in the Q&A, not the safe one."
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "0:54:14",
      "until": "0:54:36",
      "text": "Hold onto that number 📝\nEveryone on this screen scaled the same way.. by adding accounts, not risk. (Not typical.)"
    },
    {
      "code": "BOTTOM-RIGHT-DM-HELLO-1",
      "at": "0:54:54",
      "until": "0:55:08",
      "text": "If I had this on day one, I could've skipped 2 YEARS of losing 😤\nI made all of those mistakes so you guys don't have to."
    },
    {
      "code": "RIGHT-PANEL-EXCUSES-1",
      "at": "0:55:10",
      "stay": 21,
      "until": "0:55:31"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "0:55:44",
      "until": "0:56:06",
      "text": "3 for 3, {NAME}! 🙌\n✅ It works\n✅ You can do it\n✅ It's worth doing\nAgree? Spam those yeses in the Q&A!"
    },
    {
      "code": "BOTTOM-RIGHT-DM-HELLO-1",
      "at": "0:56:18",
      "until": "0:56:39",
      "text": "And again, you don't have to take it from me 🎧\nListen to the students. (Not typical.)"
    },
    {
      "code": "TOP-BANNER-NEXT-1",
      "at": "0:56:32",
      "until": "0:56:58"
    },
    {
      "code": "RIGHT-PANEL-DONT-GO-1",
      "at": "0:57:02",
      "stay": 18,
      "until": "0:57:20"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "0:57:44",
      "until": "0:58:05",
      "text": "Want to see the EXACT system every student today used? 👇\nType YES in the Q&A!"
    },
    {
      "code": "BOTTOM-RIGHT-DM-HELLO-1",
      "at": "0:58:08",
      "until": "0:58:31",
      "text": "This is it, {NAME} 🔥\nThe brand new TJR Trading Academy. Literally everything I wish I had when I was losing."
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "0:58:56",
      "until": "0:59:20",
      "text": "Don't know what a candlestick is? You start at A 📚\nAlready advanced? There are strategies in here TJR has never shown on YouTube."
    },
    {
      "code": "BOTTOM-RIGHT-DM-HELLO-1",
      "at": "0:59:42",
      "until": "1:00:05",
      "text": "I'm about to give you guys a deal I've never given anybody. Ever 🤝\nStay with me to the end, okay?"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "1:00:22",
      "until": "1:00:44",
      "text": "Remember the indicators from the chart, {NAME}? 🎯\nYou get them. All brand new and built on this exact system."
    },
    {
      "code": "BOTTOM-RIGHT-DM-HELLO-1",
      "at": "1:01:16",
      "until": "1:01:38",
      "text": "Which prop firm? Which account? How do you pass? 🗺️\nThe full walkthrough answers every single one of those."
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "1:02:24",
      "until": "1:02:48",
      "text": "Backtesting late at night and stuck on something? 🌙\nAsk TJR AI. It's trained on his coaching sessions and videos, and it's there 24/7."
    },
    {
      "code": "BOTTOM-RIGHT-DM-HELLO-1",
      "at": "1:03:10",
      "until": "1:03:34",
      "text": "Take a bad trade, {NAME}? Awesome. Post it 💬\nA coach tells you exactly what went wrong. No YouTube video can do that for you."
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "1:04:08",
      "until": "1:04:33",
      "text": "Trading alone gets lonely 🤝\nThis is a room full of people chasing the same thing you are.\nWho wants in? Type YES in the Q&A!"
    },
    {
      "code": "BOTTOM-RIGHT-DM-HELLO-1",
      "at": "1:05:25",
      "until": "1:05:47",
      "text": "$8,285 in total value, {NAME}. Is that what you're paying today? Nope 👀\nYour real price is coming up."
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "1:06:44",
      "until": "1:07:02",
      "text": "Remember your dream number, {NAME}? 💭\nTJR lost $112,000 learning this the hard way. What would it be worth to skip that part?"
    },
    {
      "code": "BOTTOM-RIGHT-DM-HELLO-1",
      "at": "1:07:04",
      "until": "1:07:29",
      "text": "I went through 2 years of losing to figure this out.\nWould it be worth it to skip those 2 years? Type YES in the Q&A!"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "1:07:54",
      "until": "1:08:16",
      "text": "TJR remembers having NEGATIVE $2,000 in the bank 💛\nSo listen to what he does with this price."
    },
    {
      "code": "BOTTOM-RIGHT-DM-HELLO-1",
      "at": "1:09:06",
      "until": "1:09:20",
      "text": "You're not a stranger anymore, {NAME} 🤝\nIt's $2,000 on the website. So what do you get? $1,000 OFF, and it's applied for you at checkout."
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "1:09:22",
      "until": "1:09:43",
      "text": "$1,000 OFF, just for staying with him today 🔥\nFired up? Spam W's in the Q&A!"
    },
    {
      "code": "RIGHT-PANEL-GUARANTEE-1",
      "at": "1:10:14",
      "stay": 18,
      "until": "1:10:32"
    },
    {
      "code": "BOTTOM-RIGHT-DM-HELLO-1",
      "at": "1:11:00",
      "until": "1:11:19",
      "text": "No first payout in 6 months? 🛡️\nWe keep working with you for FREE until you get one.. or you get your money back. All I'm asking is that you do the work."
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "1:11:21",
      "until": "1:11:43",
      "text": "Is that fair, {NAME}? Type YES in the Q&A! 🛡️\nThe risk is on TJR's side of the table, not yours."
    },
    {
      "code": "BOTTOM-RIGHT-DM-HELLO-1",
      "at": "1:12:24",
      "until": "1:12:39",
      "text": "6 Fast-Action Bonuses 🎁\nYours FREE when you guys join during this session. When it ends, they're gone."
    },
    {
      "code": "RIGHT-PANEL-BONUS-1",
      "at": "1:12:41",
      "stay": 18,
      "until": "1:12:59"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "1:13:01",
      "until": "1:13:23",
      "text": "Record an honest video about your experience and TJR covers that challenge fee, up to $100 🎁\nFirst account or your next one."
    },
    {
      "code": "RIGHT-PANEL-BONUS-2",
      "at": "1:13:42",
      "stay": 18,
      "until": "1:14:00"
    },
    {
      "code": "BOTTOM-RIGHT-DM-HELLO-1",
      "at": "1:14:30",
      "until": "1:14:54",
      "text": "You take a $500 payout, {NAME}. You hop on a quick interview with me.\nAnd guess what? I give you ANOTHER $500 💸 That's the match."
    },
    {
      "code": "RIGHT-PANEL-BONUS-3",
      "at": "1:15:06",
      "stay": 18,
      "until": "1:15:24"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "1:15:58",
      "until": "1:16:12",
      "text": "One trade, copied across every account 🔁\nThey show you how to set up the trade copier, step by step."
    },
    {
      "code": "RIGHT-PANEL-BONUS-4",
      "at": "1:16:14",
      "stay": 18,
      "until": "1:16:32"
    },
    {
      "code": "RIGHT-PANEL-BONUS-5",
      "at": "1:16:40",
      "stay": 18,
      "until": "1:16:58"
    },
    {
      "code": "BOTTOM-RIGHT-DM-HELLO-1",
      "at": "1:17:16",
      "until": "1:17:40",
      "text": "So what do I do before the market opens? ☕\nYou get my whole morning, start to finish. Then you go do the same thing."
    },
    {
      "code": "RIGHT-PANEL-BONUS-6",
      "at": "1:17:58",
      "stay": 18,
      "until": "1:18:16"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "1:18:30",
      "until": "1:18:53",
      "text": "Pass an account or take a payout, {NAME}, and you could end up on TJR's story 📸\nIn front of over 2 MILLION followers."
    },
    {
      "code": "BOTTOM-RIGHT-DM-HELLO-1",
      "at": "1:19:57",
      "until": "1:20:19",
      "text": "All 6 bonuses, {NAME}. $4,491 in value.\nYours FREE when you guys join during this session ⚡ Money loves speed."
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "1:20:51",
      "until": "1:21:13",
      "text": "$13,776 in total value for ONE payment of $997 🤯\nYour link is about 2 minutes away. Don't go anywhere!"
    },
    {
      "code": "BOTTOM-RIGHT-DM-HELLO-1",
      "at": "1:21:27",
      "until": "1:21:49",
      "text": "The system is here. The coaches are here. The proof is here.\nSo what's missing? YOU, {NAME} 🎯"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "1:22:05",
      "until": "1:22:24",
      "text": "Ready to get started? Spam YES in the Q&A! 🙌\nYour link is coming RIGHT now."
    },
    {
      "code": "RIGHT-PANEL-OPEN-1",
      "at": "1:22:26",
      "stay": 30,
      "until": "1:22:56",
      "catchUp": true
    },
    {
      "code": "TOP-BUTTON-1",
      "at": "1:22:26",
      "until": "close"
    },
    {
      "code": "TOP-BANNER-OPEN-1",
      "at": "1:23:05",
      "until": "1:23:49"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "1:23:58",
      "until": "1:24:14",
      "text": "{NAME}, is the page loading for you?\nPut a 1 in the Q&A 👇\n>> https://www.tjrtrades.com/save"
    },
    {
      "code": "OFFER-CARD-1",
      "at": "1:24:00",
      "until": "1:25:50"
    },
    {
      "code": "RIGHT-PANEL-SPOTS-1",
      "at": "1:24:16",
      "stay": 26,
      "until": "1:24:42",
      "count": 50
    },
    {
      "code": "BOTTOM-RIGHT-DM-LINK-2",
      "at": "1:24:56",
      "until": "1:25:18",
      "text": "So do you guys see your 3 codes already applied?\n✅ TJRDISCOUNT ($1,000 off)\n✅ 6xBONUSES\n✅ PAYOUTGUARANTEE\nAwesome. Put a 2 in the Q&A! And here's the page:\n>> https://www.tjrtrades.com/save"
    },
    {
      "code": "TOP-BANNER-CODES-1",
      "at": "1:25:00",
      "until": "1:25:44"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "1:25:20",
      "until": "1:25:51",
      "text": "Put a 3 in the Q&A if you understand: all 6 Fast-Action Bonuses go away when this session ends ⏰\n>> https://www.tjrtrades.com/save"
    },
    {
      "code": "RIGHT-PANEL-DISCOUNT-1",
      "at": "1:25:56",
      "stay": 34,
      "until": "1:26:30"
    },
    {
      "code": "OFFER-CARD-2",
      "at": "1:26:24",
      "until": "1:31:04"
    },
    {
      "code": "BOTTOM-RIGHT-DM-LINK-1",
      "at": "1:26:58",
      "until": "1:27:34"
    },
    {
      "code": "TOP-BANNER-BONUSES-1",
      "at": "1:27:43",
      "until": "1:28:47"
    },
    {
      "code": "RIGHT-PANEL-JOIN-1",
      "at": "1:28:00",
      "stay": 33,
      "until": "1:28:33"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "1:29:38",
      "until": "1:30:12",
      "text": "🎉 Caleb in North Dakota, Drew, Grant, Isaac, Camilo, Sean, Steven, Maria, Tony, Vincent and William are IN!\nJoin them here, {NAME}\n>> https://www.tjrtrades.com/save"
    },
    {
      "code": "RIGHT-PANEL-REASONS-1",
      "at": "1:30:14",
      "stay": 33,
      "until": "1:30:47"
    },
    {
      "code": "TOP-RIGHT-PRICE-1",
      "at": "1:31:14",
      "until": "1:31:48",
      "timer": "53:07"
    },
    {
      "code": "TOP-BANNER-SPOTS-1",
      "at": "1:31:41",
      "until": "1:32:25",
      "count": 46
    },
    {
      "code": "OFFER-CARD-2",
      "at": "1:31:42",
      "until": "1:36:20"
    },
    {
      "code": "BOTTOM-RIGHT-DM-LINK-2",
      "at": "1:32:36",
      "until": "1:33:12",
      "text": "Connor tried pretty much everything before he found this 🎤\nNow he trades prop firm accounts.\nWant to hear from him, {NAME}? Type YES in the Q&A!\n>> https://www.tjrtrades.com/save"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "1:34:03",
      "until": "1:34:18",
      "text": "Ecom. Agencies. Even selling video game sheets 😂\nConnor tried it all. Trading is what worked.\nStart where he started\n>> https://www.tjrtrades.com/save"
    },
    {
      "code": "BOTTOM-RIGHT-DM-JOIN-1",
      "at": "1:34:20",
      "until": "1:34:42"
    },
    {
      "code": "RIGHT-PANEL-SEAT-1",
      "at": "1:34:44",
      "stay": 14,
      "until": "1:34:58"
    },
    {
      "code": "TOP-BANNER-MESSAGE-1",
      "at": "1:35:02",
      "until": "1:36:06",
      "text": "{NAME}, we'd love to work with you. | Your $1,000 off is on. Come join us."
    },
    {
      "code": "BOTTOM-RIGHT-DM-LINK-2",
      "at": "1:35:16",
      "until": "1:35:52",
      "text": "Around $20,000 a month on average 🤯 And Connor calls $5,000 a BAD month 😂 (Not typical.)\nGuess what? He's one of the coaches in your corner now:\n>> https://www.tjrtrades.com/save"
    },
    {
      "code": "TOP-RIGHT-SPOTS-1",
      "at": "1:36:18",
      "until": "1:36:52",
      "count": 43
    },
    {
      "code": "OFFER-CARD-2",
      "at": "1:36:46",
      "until": "1:41:10"
    },
    {
      "code": "BOTTOM-RIGHT-DM-LINK-2",
      "at": "1:37:14",
      "until": "1:37:49",
      "text": "Have a question before you join, {NAME}? 💬\nType it in the Q&A. I'm going through the big ones right now.. racing the clock.\n>> https://www.tjrtrades.com/save"
    },
    {
      "code": "TOP-BANNER-DISCOUNT-2",
      "at": "1:38:10",
      "until": "1:39:24"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "1:38:17",
      "until": "1:38:44",
      "text": "$956. $450. $1,148. $1,200 💸 All FIRST payouts. (Not typical.)\nAnd the First Payout Match adds up to $500 on top of yours.\nGet yours started\n>> https://www.tjrtrades.com/save"
    },
    {
      "code": "RIGHT-PANEL-SPOTS-4",
      "at": "1:38:49",
      "stay": 26,
      "until": "1:39:15",
      "count": 40
    },
    {
      "code": "TOP-RIGHT-NOTES-1",
      "at": "1:39:20",
      "until": "1:39:56"
    },
    {
      "code": "TOP-TAG-DEADLINE-1",
      "at": "1:39:21",
      "until": "2:09:21",
      "timer": "45"
    },
    {
      "code": "BOTTOM-RIGHT-DM-LINK-2",
      "at": "1:40:20",
      "until": "1:40:56",
      "text": "Blown accounts before, {NAME}? Same here 😤\nAnd that's good. You already have the lessons.\nNow learn from coaches who've blown a lot more than you have:\n>> https://www.tjrtrades.com/save"
    },
    {
      "code": "RIGHT-PANEL-DEADLINE-4",
      "at": "1:41:20",
      "stay": 33,
      "until": "1:41:53",
      "timer": "43:01"
    },
    {
      "code": "TOP-BANNER-LINK-1",
      "at": "1:42:02",
      "until": "1:42:48"
    },
    {
      "code": "BOTTOM-RIGHT-DM-LINK-2",
      "at": "1:42:26",
      "until": "1:42:53",
      "text": "{NAME}, nobody was there for me when I was struggling 💔\nThat's literally the whole reason I built this.\nI want to be there for YOU:\n>> https://www.tjrtrades.com/save"
    },
    {
      "code": "OFFER-CARD-1",
      "at": "1:42:32",
      "until": "1:46:56"
    },
    {
      "code": "RIGHT-PANEL-DEADLINE-6",
      "at": "1:42:58",
      "stay": 26,
      "until": "1:43:24",
      "timer": "41:23"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "1:43:38",
      "until": "1:44:12",
      "text": "Coaches in your corner. Traders on the same road as you 🤝\nYou don't have to do this alone anymore.\nCome join us\n>> https://www.tjrtrades.com/save"
    },
    {
      "code": "TOP-BANNER-BONUSES-2",
      "at": "1:43:46",
      "until": "1:44:22"
    },
    {
      "code": "RIGHT-PANEL-SPOTS-2",
      "at": "1:44:28",
      "stay": 40,
      "until": "1:45:08",
      "count": 37
    },
    {
      "code": "BOTTOM-RIGHT-COMPARE-1",
      "at": "1:45:30",
      "until": "1:46:18"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "1:46:23",
      "until": "1:46:50",
      "text": "Water break 💧 Hear it from the members in their own words.\nAlready know this is for you, {NAME}? You don't have to wait for TJR\n>> https://www.tjrtrades.com/save"
    },
    {
      "code": "BOTTOM-RIGHT-SPOTS-2",
      "at": "1:46:55",
      "until": "1:47:22",
      "count": 33
    },
    {
      "code": "TOP-RIGHT-DEADLINE-2",
      "at": "1:47:27",
      "until": "1:48:01",
      "timer": "36:54"
    },
    {
      "code": "OFFER-CARD-2",
      "at": "1:47:33",
      "until": "1:51:56"
    },
    {
      "code": "RIGHT-PANEL-NEW-MEMBERS-1",
      "at": "1:48:28",
      "stay": 37,
      "until": "1:49:05"
    },
    {
      "code": "BOTTOM-RIGHT-DM-LINK-2",
      "at": "1:49:10",
      "until": "1:49:45",
      "text": "🎉 Jace, Hayden in Canada, Aiden, Chandler, Derek and Pedro in the UK are IN! Awesome. That blow horn is your sign, {NAME} 📯\nJoin them:\n>> https://www.tjrtrades.com/save"
    },
    {
      "code": "TOP-BANNER-CHECKS-1",
      "at": "1:49:40",
      "until": "1:50:48"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "1:50:12",
      "until": "1:50:39",
      "text": "Somebody asked if he's really taking those trades 😂\nNot one.. TWO commas, straight from the broker. (Not typical.)\nLearn it from him\n>> https://www.tjrtrades.com/save"
    },
    {
      "code": "BOTTOM-RIGHT-SPOTS-5",
      "at": "1:50:44",
      "until": "1:51:11",
      "count": 30
    },
    {
      "code": "RIGHT-PANEL-DEADLINE-2",
      "at": "1:51:16",
      "stay": 43,
      "until": "1:51:59",
      "timer": "33:05"
    },
    {
      "code": "BOTTOM-RIGHT-DM-LINK-2",
      "at": "1:52:36",
      "until": "1:52:58",
      "text": "✅ The training, {NAME}? You keep it for LIFE\n✅ Your access? The second you're in\n✅ The time? About an hour a morning\nSimple as that. Get started here:\n>> https://www.tjrtrades.com/save"
    },
    {
      "code": "OFFER-CARD-2",
      "at": "1:52:40",
      "until": "1:56:50"
    },
    {
      "code": "TOP-RIGHT-NOTICE-1",
      "at": "1:53:00",
      "until": "1:53:37"
    },
    {
      "code": "TOP-BANNER-DEADLINE-2",
      "at": "1:53:33",
      "until": "1:54:18",
      "timer": "30:48"
    },
    {
      "code": "BOTTOM-RIGHT-SPOTS-1",
      "at": "1:53:42",
      "until": "1:54:09",
      "count": 28
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "1:54:14",
      "until": "1:54:41",
      "text": "\"Can't I just watch him on Kick?\" 🤔\nA video can't tell you why YOUR trade went wrong. The coaches can.\nGet them in your corner\n>> https://www.tjrtrades.com/save"
    },
    {
      "code": "BOTTOM-RIGHT-DM-DEADLINE-2",
      "at": "1:54:46",
      "until": "1:55:13",
      "timer": "29:35"
    },
    {
      "code": "RIGHT-PANEL-DEADLINE-3",
      "at": "1:55:18",
      "stay": 26,
      "until": "1:55:44",
      "timer": "29:03"
    },
    {
      "code": "BOTTOM-RIGHT-DM-LINK-2",
      "at": "1:55:49",
      "until": "1:56:16",
      "text": "Indicators that mark the chart. TJR AI 24/7. Your 1st or next funded on me 🔥\nWho else is doing that for you, {NAME}? Come join us:\n>> https://www.tjrtrades.com/save"
    },
    {
      "code": "TOP-RIGHT-SPOTS-3",
      "at": "1:56:21",
      "until": "1:56:48",
      "count": 26
    },
    {
      "code": "BOTTOM-RIGHT-DM-PRICE-1",
      "at": "1:56:53",
      "until": "1:57:41",
      "timer": "27:28"
    },
    {
      "code": "TOP-BANNER-DEADLINE-3",
      "at": "1:57:33",
      "until": "1:58:22",
      "timer": "26:48"
    },
    {
      "code": "OFFER-CARD-DEADLINE-1",
      "at": "1:57:34",
      "until": "2:02:00",
      "timer": "26:47"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "1:58:00",
      "until": "1:58:16",
      "text": "\"It feels like a gold rush\" 🔥\nThat's Coach Mark, one of the coaches you get. He made a little over $300K this year. (Not typical.)\nLearn from him\n>> https://www.tjrtrades.com/save"
    },
    {
      "code": "BOTTOM-RIGHT-DM-LINK-3",
      "at": "1:58:18",
      "until": "1:58:45",
      "timer": "26:03"
    },
    {
      "code": "RIGHT-PANEL-SPOTS-3",
      "at": "1:58:50",
      "stay": 43,
      "until": "1:59:33",
      "count": 24
    },
    {
      "code": "BOTTOM-RIGHT-DM-LINK-2",
      "at": "1:59:50",
      "until": "2:00:13",
      "text": "The videos. The backtesting. The tryout. The payout 🤝\nMy coaches walk you through every single step, {NAME}, okay? Come join us:\n>> https://www.tjrtrades.com/save"
    },
    {
      "code": "RIGHT-PANEL-OFFER-1",
      "at": "2:00:15",
      "stay": 26,
      "until": "2:00:41"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "2:01:02",
      "until": "2:01:17",
      "text": "Everything you get for $997 👇\n✅ The full A-Z training\n✅ Top 10 indicators\n✅ Prop firm walkthrough\n✅ TJR AI\n✅ The private Discord\n✅ All 6 bonuses\n>> https://www.tjrtrades.com/save"
    },
    {
      "code": "BOTTOM-RIGHT-SPOTS-4",
      "at": "2:01:20",
      "until": "2:01:46",
      "count": 22
    },
    {
      "code": "RIGHT-PANEL-NEW-MEMBERS-2",
      "at": "2:01:50",
      "stay": 31,
      "until": "2:02:21"
    },
    {
      "code": "BOTTOM-RIGHT-DM-LINK-2",
      "at": "2:02:26",
      "until": "2:03:03",
      "text": "📯 Joseph, Joshua, Jack, Corey, Logan, Alex, Colin and Liam are IN!\nIn the middle of joining, {NAME}? Tell us in the Q&A so we can help you out.\n>> https://www.tjrtrades.com/save"
    },
    {
      "code": "TOP-BANNER-DEADLINE-4",
      "at": "2:02:31",
      "until": "2:03:32",
      "timer": "21:50"
    },
    {
      "code": "OFFER-CARD-2",
      "at": "2:02:40",
      "until": "2:07:10"
    },
    {
      "code": "TOP-RIGHT-DEADLINE-1",
      "at": "2:03:28",
      "until": "2:04:02",
      "timer": "20:53"
    },
    {
      "code": "BOTTOM-RIGHT-DM-LINK-2",
      "at": "2:04:29",
      "until": "2:04:56",
      "text": "So what's actually holding you back, {NAME}? 💬\nBe honest. Type it in the Q&A right now. I want to see it.\n>> https://www.tjrtrades.com/save"
    },
    {
      "code": "TOP-RIGHT-SPOTS-2",
      "at": "2:05:01",
      "until": "2:05:28",
      "count": 19
    },
    {
      "code": "BOTTOM-RIGHT-DM-DEADLINE-1",
      "at": "2:05:33",
      "until": "2:06:00",
      "timer": "18:48"
    },
    {
      "code": "TOP-RIGHT-DEADLINE-3",
      "at": "2:06:05",
      "until": "2:06:34",
      "timer": "18:16"
    },
    {
      "code": "RIGHT-PANEL-DEADLINE-1",
      "at": "2:06:39",
      "stay": 26,
      "until": "2:07:05",
      "timer": "17:42"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "2:07:21",
      "until": "2:07:40",
      "text": "What would YOU tell yourself 5 years from now, {NAME}? ⏳ \"Start today.\"\nThe best time was yesterday.\nThe second best time is right here\n>> https://www.tjrtrades.com/save"
    },
    {
      "code": "TOP-BANNER-DEADLINE-1",
      "at": "2:07:33",
      "until": "2:08:17",
      "timer": "16:48"
    },
    {
      "code": "RIGHT-PANEL-SPOTS-5",
      "at": "2:07:42",
      "stay": 26,
      "until": "2:08:08",
      "count": 15
    },
    {
      "code": "OFFER-CARD-2",
      "at": "2:07:48",
      "until": "2:12:06"
    },
    {
      "code": "BOTTOM-RIGHT-DM-WAIT-1",
      "at": "2:08:13",
      "until": "2:08:40",
      "timer": "16:08"
    },
    {
      "code": "RIGHT-PANEL-DEADLINE-5",
      "at": "2:08:45",
      "stay": 33,
      "until": "2:09:18",
      "timer": "15:36"
    },
    {
      "code": "TOP-TAG-DEADLINE-2",
      "at": "2:09:21",
      "until": "2:24:21",
      "timer": "15"
    },
    {
      "code": "BOTTOM-RIGHT-DM-LINK-2",
      "at": "2:09:58",
      "until": "2:10:36",
      "text": "So really, {NAME}, you've got 3 options 👇\n1) Do nothing\n2) Do it alone\n3) Do it with US in your corner\nI know which one I wish I had:\n>> https://www.tjrtrades.com/save"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "2:11:06",
      "until": "2:11:40",
      "text": "🎉 Julie, Ethan, Ryan, Austin and Nathan are IN!\nAbout 13 MINUTES to go.. who's next?\n>> https://www.tjrtrades.com/save"
    },
    {
      "code": "BOTTOM-RIGHT-DM-LINK-2",
      "at": "2:12:10",
      "until": "2:12:44",
      "text": "You showed up today when most people never do, {NAME} 👏\nIf you see that in yourself, trust me, don't stop here:\n>> https://www.tjrtrades.com/save"
    },
    {
      "code": "OFFER-CARD-1",
      "at": "2:12:38",
      "until": "2:17:00"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "2:13:22",
      "until": "2:13:56",
      "text": "If they could, why can't YOU? 🔥\nTim did. TJR did. The students you saw today did. (Not typical.)\nYour turn\n>> https://www.tjrtrades.com/save"
    },
    {
      "code": "BOTTOM-RIGHT-DM-LINK-2",
      "at": "2:14:21",
      "until": "2:14:57",
      "text": "About 10 MINUTES to go ❤️\nI built this for the version of me who was losing every single day.\nLet me help you get started, {NAME}:\n>> https://www.tjrtrades.com/save"
    },
    {
      "code": "BOTTOM-RIGHT-SPOTS-3",
      "at": "2:15:28",
      "until": "2:16:17",
      "count": 9
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "2:16:22",
      "until": "2:16:56",
      "text": "WORKSHOP CLOSING IN 8 MINUTES 👇\n✅ $1,000 OFF\n✅ TJR's 6-Month Guarantee\n✅ All 6 Fast-Action Bonuses\n>> https://www.tjrtrades.com/save"
    },
    {
      "code": "BOTTOM-RIGHT-DM-LINK-2",
      "at": "2:17:28",
      "until": "2:18:06",
      "text": "Still on the fence, {NAME}? 🛡️ Put in the work.\nIf you don't have your first payout in 6 months, we keep working with you for free or you get your money back:\n>> https://www.tjrtrades.com/save"
    },
    {
      "code": "OFFER-CARD-2",
      "at": "2:17:40",
      "until": "2:21:06"
    },
    {
      "code": "BOTTOM-RIGHT-DM-DEADLINE-3",
      "at": "2:18:34",
      "until": "2:19:08",
      "timer": "05:47",
      "text": "Final call! All 6 Fast-Action Bonuses go away when this timer hits zero:"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "2:19:40",
      "until": "2:20:14",
      "text": "LESS THAN 5 MINUTES LEFT ⌛\nAll 6 Fast-Action Bonuses go away at 00:00.\nGet in with everybody who joined today\n>> https://www.tjrtrades.com/save"
    },
    {
      "code": "BELOW-BANNER-DEADLINE-1",
      "at": "2:20:18",
      "until": "close",
      "timer": "04:03"
    },
    {
      "code": "BOTTOM-RIGHT-DM-LINK-2",
      "at": "2:20:48",
      "until": "2:21:25",
      "text": "I love and appreciate you guys ❤️\nIf trading is what you want, {NAME}, don't let another day slip away. I'd love to have you with us.\nHere's your link:\n>> https://www.tjrtrades.com/save"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "2:21:52",
      "until": "2:22:26",
      "text": "WORKSHOP CLOSING, {NAME}! Here's everything you get for $997 🎁\n✅ The full TJR Trading Academy\n✅ The 6-Month Guarantee\n✅ All 6 Fast-Action Bonuses ($4,491 in value, FREE)\n>> https://www.tjrtrades.com/save"
    },
    {
      "code": "OFFER-CARD-2",
      "at": "2:21:58",
      "until": "2:24:17"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "2:23:00",
      "until": "2:23:34",
      "text": "LAST CALL, {NAME}! Thank you for locking in with us today ❤️\nWe really hope you join us. Here's your link\n>> https://www.tjrtrades.com/save"
    }
  ],

  /* LEAVING. Starts once the price, the guarantee and all 6 bonuses have been shown */
  exitPop: {
    from: '1:19:56',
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

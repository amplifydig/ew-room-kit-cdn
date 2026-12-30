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
    gift: { type: 'box', name: 'Free Gift', noStayTag: true }, // 11. TJR's stay to the end gift is your 1st or next funded on him. The chat next to it says it in full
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
      ai: ['One pattern:', 'trap, flip, go'],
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
      "until": "1:22:04",
      "off": true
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
      "text": "Did that chart feel like a LOT, {NAME}? 😅\nI get it. Watch.. the chart is about to mark itself up for you guys.\nWant to see it? Type YES in the Q&A!"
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
      "text": "When the setup is valid, it tells you. When it isn't, it tells you that too 🎯\nNo more guessing."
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

/* ============ TJR'S OWN DESIGNS. ONLY TJR'S ROOM LOADS THIS FILE ============
   Each code below draws TJR's own version of that piece. The times, tags, links and everything else stay the same.
   The room code calls it only when the room id is tjr-profit-sniper. */
(function () {
var DIR = 'assets/client/tjr-trades/panels/';
var CSS = `*{box-sizing:border-box}
:host{all:initial}.p{position:absolute;inset:0;overflow:hidden;isolation:isolate;background:#030506;color:#fff;font-family:RKArchivo;transition:transform .5s ease-in,opacity .5s;animation:pin .6s cubic-bezier(.16,1,.3,1) both}
@keyframes pin{from{transform:translateX(100%)}}@keyframes pinm{from{transform:translateY(100%)}}.p.m{animation-name:pinm}.p.out{transform:translateX(105%);opacity:0}.p.m.out{transform:translateY(105%)}
.c{position:absolute;left:50%;top:50%;width:360px;display:flex;flex-direction:column;align-items:center;gap:var(--g,34px);padding:0 24px;transform-origin:50% 50%;z-index:3}
.m .c{width:390px;--g:15px}.c>*{position:relative;z-index:3}.rain{position:absolute;inset:0;z-index:1}
.still *{animation:none!important}.still .rg,.still .rain{display:none}
a{color:inherit;text-decoration:none}
.bg{position:absolute!important;inset:0;z-index:0!important}
.bg i{position:absolute;inset:0}
.crowd{background:url(@@crowd.webp) 50% 42%/auto 128%;animation:slow 9s ease-in-out infinite alternate}
.shade{background:linear-gradient(180deg,rgba(2,5,6,.5),rgba(2,5,6,.12) 40%,rgba(2,5,6,.72) 76%,#020405)}
.beam{background:conic-gradient(from 160deg at 12% -4%,transparent 0 8deg,var(--c1) 17deg,transparent 28deg),conic-gradient(from 172deg at 88% -4%,transparent 0 0deg,var(--c1) 11deg,transparent 22deg);-webkit-mask:linear-gradient(#000,transparent 72%);opacity:.5;mix-blend-mode:screen;filter:blur(9px);animation:beam 4s ease-in-out infinite alternate}
.glow{background:radial-gradient(78% 31% at 50% 53%,color-mix(in srgb,var(--c1) 74%,#000),color-mix(in srgb,var(--c1) 26%,transparent) 52%,transparent 86%),linear-gradient(180deg,var(--c0),color-mix(in srgb,var(--c1) 11%,#030405) 52%,#020304)}
.floor{background:linear-gradient(180deg,transparent 60%,color-mix(in srgb,var(--c1) 34%,transparent) 71%,transparent 84%);filter:blur(16px)}
.t{display:flex;flex-direction:column;align-items:center;gap:var(--lg,10px);width:100%}
.m .t{--lg:6px}
.f{font-family:RKArchivo;font-weight:900;white-space:nowrap;line-height:.76;letter-spacing:-.02em;text-transform:uppercase;padding:.02em 0;display:block;text-shadow:0 4px 22px rgba(0,0,0,.65);animation:slam .5s cubic-bezier(.2,1.5,.4,1) both}
.chr{background:linear-gradient(180deg,#fff 8%,#cfd8dc 38%,#6d7a80 52%,#eef6f8 62%,#fff 92%);-webkit-background-clip:text;color:transparent;text-shadow:none;filter:drop-shadow(0 4px 12px rgba(0,0,0,.7))}
.tl{background:linear-gradient(180deg,#fff 12%,var(--c2) 92%);-webkit-background-clip:text;color:transparent;text-shadow:none;filter:drop-shadow(0 4px 12px rgba(0,0,0,.6))}
.lm{color:#cbff00}
.eb{font:700 17px/1 TJRMono;letter-spacing:.09em;text-transform:uppercase;color:#fff;border:1.5px solid color-mix(in srgb,var(--c2) 80%,transparent);background:rgba(0,0,0,.45);padding:11px 14px;border-radius:7px;animation:up .5s both;white-space:nowrap}
.m .eb{font-size:14px;padding:8px 12px}
.mk{position:relative;display:grid;place-items:center;height:84px;width:312px;transform:rotate(-3.5deg);animation:mk .5s .75s cubic-bezier(.3,1,.4,1) both}
.m .mk{height:60px}
.mk svg{position:absolute;inset:0;width:100%;height:100%}
.mk span{font-family:TJRHand;color:#070a02;-webkit-text-stroke:1.7px #070a02;white-space:nowrap;line-height:1;position:relative;display:block}
.art{position:relative;display:grid;place-items:center;flex:none}
.art img{display:block;max-width:none}
.sh{filter:drop-shadow(0 24px 28px rgba(0,0,0,.65))}
.btn{width:312px;height:84px;border-radius:15px;background:linear-gradient(180deg,#ffe566,#ffb400);box-shadow:0 6px 0 #9a5f00,0 16px 30px rgba(0,0,0,.5);color:#1a1200;display:flex;align-items:center;justify-content:center;gap:16px;font:900 27px/1 RKArchivo;animation:up .5s .9s both,pulse 1.8s 2s infinite}
.m .btn{height:60px;font-size:22px;width:342px}
.btn small:empty{display:none}.btn small{display:block;font:650 16px/1 RKArchivo;text-align:center;margin-top:7px;white-space:nowrap}.btn>div{text-align:center}.btn b{font-stretch:112%;white-space:nowrap}
.btn u{width:40px;height:40px;border-radius:50%;background:#1a1200;display:grid;place-items:center;text-decoration:none}
@keyframes slam{from{opacity:0;transform:scale(1.7)}}@keyframes up{from{opacity:0;transform:translateY(24px)}}
@keyframes mk{from{opacity:0;clip-path:inset(-10% 100% -10% 0)}to{clip-path:inset(-10% -4% -10% 0)}}
@keyframes slow{to{transform:scale(1.07)}}@keyframes beam{from{opacity:.3;transform:translateX(-14px)}to{opacity:.72;transform:translateX(14px)}}
@keyframes pulse{50%{transform:scale(1.035)}}
@keyframes bob{50%{transform:translateY(-12px)}}
@keyframes flick{0%,100%{transform:scale(1,1) skewX(0)}20%{transform:scale(.97,1.05) skewX(2deg)}45%{transform:scale(1.03,.97) skewX(-2.5deg)}70%{transform:scale(.98,1.06) skewX(1.5deg)}}
@keyframes ring{from{opacity:.95;transform:scale(.45)}to{opacity:0;transform:scale(1.7)}}
@keyframes spin{to{transform:rotate(360deg)}}
`;
function make(mob, N, LINK) {

const R=(s)=>{let x=Math.sin(s*99.7)*1e4;return x-Math.floor(x)};
const W=mob?342:312;
const F=(t,c='',d=0,h=0)=>`<span class="f ${c}" data-h="${h||(mob?46:78)}" style="animation-delay:${.12+d*.13}s">${t}</span>`;
const T=(...l)=>`<div class="t">${l.filter(x=>!Array.isArray(x)||x[0]).map((x,i)=>Array.isArray(x)?F(x[0],x[1]||'',i,x[mob?3:2]):x).join('')}</div>`;
const MK=(t,col='#cbff00')=>`<div class="mk"><svg viewBox="0 0 312 84" preserveAspectRatio="none"><path d="M14 13 L60 9 L128 12 L214 6 L296 9 L292 20 L300 33 L295 47 L16 52 L20 38 L11 28Z" fill="${col}" opacity=".78"/><path d="M5 34 L92 30 L186 33 L304 27 L300 44 L308 58 L302 73 L196 71 L110 77 L8 79 L12 64 L3 52Z" fill="${col}"/></svg><span data-mk>${t}</span></div>`;
const BG=(c,k='glow')=>`<div class="bg" style="">${k=='crowd'?'<i class="crowd"></i><i class="shade"></i>':'<i class="glow"></i><i class="floor"></i>'}<i class="beam"></i></div>`;
const BT=`<a class="btn" href="${LINK}" target="_blank" rel="noopener"><div><b>CLICK HERE</b><small>TO JOIN NOW</small></div><u><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#ffd23c" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h16M13 5l7 7-7 7"/></svg></u></a>`;
const EB=t=>`<div class="eb">${t}</div>`;
const S={teal:'--c0:#020506;--c1:#138f8c;--c2:#8df0ea',purple:'--c0:#050309;--c1:#6a3df0;--c2:#cdbcff',blue:'--c0:#02040c;--c1:#1c5dff;--c2:#a9c8ff',ice:'--c0:#05080b;--c1:#6f97b3;--c2:#d6f0ff',mag:'--c0:#0a0208;--c1:#a3129a;--c2:#f3bdf0',org:'--c0:#0a0402;--c1:#c9480f;--c2:#ffd0b0',red:'--c0:#0a0203;--c1:#b3101f;--c2:#ffb3b3'};
const z=(d,m)=>mob?m:d;
const IMG=(n,w,st='',c='sh')=>`<img class="${c}" src="@@${n}.webp" style="width:${w}px;${st}">`;
const CARD=(w,h)=>`<div class="art" style="perspective:1000px"><style>@keyframes card{0%{transform:rotateY(-95deg) rotateX(20deg) scale(.6);opacity:0}18%{transform:rotateY(12deg) rotateX(8deg) rotateZ(-3deg);opacity:1}58%{transform:rotateY(-15deg) rotateX(8deg) rotateZ(-3deg) translateY(-8px)}100%{transform:rotateY(12deg) rotateX(8deg) rotateZ(-3deg)}}@keyframes swc{0%,30%{left:-60%}70%,100%{left:130%}}</style><div style="width:${w}px;height:${h}px;border-radius:19px;position:relative;overflow:hidden;background:repeating-linear-gradient(92deg,rgba(255,255,255,.028) 0 1px,transparent 1px 3px),linear-gradient(130deg,#2c3335,#0b0d0e 42%,#1a2122 78%,#050606);box-shadow:inset 0 0 0 1.5px rgba(214,240,238,.55),inset 0 2px 5px rgba(255,255,255,.35),0 34px 46px rgba(0,0,0,.7),0 0 60px rgba(40,190,184,.3);animation:card 6s both"><div style="position:absolute;top:-20%;width:34%;height:140%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.32),transparent);transform:skewX(-18deg);animation:swc 4.4s infinite"></div><div style="position:absolute;left:${z(22,18)}px;top:${z(22,17)}px;font:700 ${z(13,11)}px/1 TJRMono;letter-spacing:.14em;color:#b7d6d3">FUNDED ACCOUNT</div><img src="@@sig.webp" style="position:absolute;right:${z(20,16)}px;top:${z(18,14)}px;width:${z(86,70)}px"><div style="position:absolute;left:${z(22,18)}px;top:43%;width:${z(46,38)}px;height:${z(35,29)}px;border-radius:7px;background:linear-gradient(135deg,#f2f6f7,#8d999d 50%,#dbe4e6);box-shadow:inset 0 0 0 1px rgba(0,0,0,.35)"><i style="position:absolute;inset:32% 0;border:solid rgba(0,0,0,.35);border-width:1px 0"></i><i style="position:absolute;inset:0 34%;border:solid rgba(0,0,0,.35);border-width:0 1px"></i></div><span class="chr" style="position:absolute;left:${z(22,18)}px;bottom:${z(21,16)}px;font:850 ${z(27,22)}px/.8 RKArchivo;font-stretch:112%;letter-spacing:.02em;white-space:nowrap" data-nm>${N||'YOUR NAME'}</span></div></div>`;
/* pieces */
const L=[];const add=(...a)=>L.push(a);
{const w=z(276,186);add('WELCOME','teal',BG('','crowd')+T([N?'WELCOME,':'WELCOME'],[N,'tl'])+
`<div class="art" style="width:${w}px;height:${w*1.36}px"><style>@keyframes lk1{0%,34%{opacity:1}35%,100%{opacity:0}}@keyframes lk2{0%,34%{opacity:0}35%,100%{opacity:1}}@keyframes lkb{0%{transform:translateY(-60px) scale(.6);opacity:0}12%{transform:none;opacity:1}30%{transform:rotate(-7deg)}35%{transform:scale(1.18,.86)}39%{transform:scale(.94,1.08) rotate(4deg)}43%{transform:rotate(-3deg)}47%,100%{transform:none}}@keyframes lr{0%,34%{opacity:0;transform:scale(.4)}35%{opacity:1;transform:scale(.6)}60%,100%{opacity:0;transform:scale(2)}}</style>
<div style="position:absolute;width:${w}px;height:${w}px;border-radius:50%;border:9px solid #cbff00;opacity:0;animation:lr 4.4s both"></div><div style="position:absolute;width:${w}px;height:${w}px;border-radius:50%;border:4px solid #8df0ea;opacity:0;animation:lr 4.4s .12s both"></div>
<div style="position:relative;width:${w}px;height:${w*1.36}px;animation:lkb 4.4s both" class="sh">${IMG('unlock',w,'position:absolute;animation:lk1 4.4s both','')}${IMG('lock',w,'position:absolute;animation:lk2 4.4s both','')}</div></div>`+MK('Time to lock in'),30)}
{const w=z(316,262),h=w*.62;add('STAY','teal',BG('','crowd')+EB('Stay to the end')+T([N&&N+',','tl',44,28],['YOUR 1ST OR NEXT','',42,28],['FUNDED','chr',88,56])+
CARD(w,h)+
MK('I’ll show you how'),36)}
{const X=['EXPERIENCE','A FINANCE DEGREE','TO QUIT YOUR JOB','CHARTS ALL DAY'];add('NO-NEED','red',`<div class="bg"><i style="background:radial-gradient(100% 44% at 50% 46%,#3c0610,transparent 82%),linear-gradient(#040203,#0d0305 50%,#030405)"></i><i class="beam" style="opacity:.25"></i></div>`+T(['YOU DON’T NEED'],['ANY OF THIS','',58,40])+
`<style>@keyframes st{from{clip-path:inset(-60% 100% -60% 0)}to{clip-path:inset(-60% -4% -60% 0)}}@keyframes dim{to{color:#8f8587}}</style><div class="t" style="--lg:${z(30,15)}px">${X.map((x,i)=>`<div style="position:relative;width:${W}px;display:grid;place-items:center"><span class="f" data-h="${z(44,30)}" style="animation:up .4s ${.5+i*.12}s both,dim .3s ${1.2+i*.35}s forwards">${x}</span><svg viewBox="0 0 312 26" preserveAspectRatio="none" style="position:absolute;width:104%;height:${z(26,18)}px;animation:st .22s ${1.15+i*.35}s both"><path d="M2 ${15+i%2*4} L90 ${9+i%3*3} L210 ${14-i%2*4} L310 6 L308 14 L200 22 L88 17 L4 25Z" fill="#ff2438"/></svg></div>`).join('')}</div>`+T(['ALL YOU NEED:','',34,24])+MK('you + 1 pattern'),40)}
const STEP=(n,w,art,mk,s,bg)=>add('STEP-'+n,s,(bg||BG(''))+`<div class="t" style="--lg:${z(16,8)}px"><div class="eb">Step ${n} of 3</div>${F(w,'chr',1,z(92,58))}</div>`+art+MK(mk),40);
STEP(1,'FUND',`<div class="art"><style>@keyframes k1{0%{transform:translateY(-300px) rotate(-60deg);opacity:0}16%{transform:none;opacity:1}30%{transform:rotate(-14deg)}40%{transform:rotate(26deg)}48%,100%{transform:rotate(20deg)}}@keyframes kr{0%,38%{opacity:0;transform:scale(.4)}40%{opacity:1}75%,100%{opacity:0;transform:scale(1.9)}}</style><div style="position:absolute;width:260px;height:260px;border:6px solid #cbff00;border-radius:50%;animation:kr 4s both"></div>${IMG('key',z(290,205),'animation:k1 4s both')}</div>`,'pass a small tryout','teal');
{const s=z(1,.58),C=[[0,176,201,498],[181,178,104,525],[374,186,0,546]];STEP(2,'TRADE',`<div class="art" style="width:${561*s*.58/.58*(z(.56,.56))}px;height:${700*s*.56}px"><style>@keyframes cd{0%{transform:translateY(120%);opacity:0}18%{transform:none;opacity:1}45%{transform:translateY(-26px)}70%{transform:translateY(14px)}100%{transform:none}}@keyframes ch{0%,20%{opacity:0;transform:scale(2.6) rotate(40deg)}32%,100%{opacity:1;transform:none}}</style>${C.map((c,i)=>`<div style="position:absolute;left:${c[0]*s*.56}px;top:${c[2]*s*.56}px;width:${c[1]*s*.56}px;height:${c[3]*s*.56}px;background:url(@@candles.webp) -${c[0]*s*.56}px -${c[2]*s*.56}px/${561*s*.56}px auto;animation:cd 4s ${i*.14}s both" class="sh"></div>`).join('')}<svg viewBox="0 0 100 100" fill="none" stroke="#cbff00" stroke-width="3.4" style="position:absolute;right:${-14*s}px;top:${-16*s}px;width:${168*s}px;filter:drop-shadow(0 0 10px rgba(203,255,0,.6));animation:ch 4s both"><circle cx="50" cy="50" r="30"/><path d="M50 6v28M50 66v28M6 50h28M66 50h28"/></svg></div>`,'trap, flip, go','blue')}
STEP(3,'PAYOUT',`<div class="art"><style>@keyframes d1{0%{transform:perspective(800px) rotateY(-180deg) scale(.3);opacity:0}28%{transform:perspective(800px) rotateY(24deg);opacity:1}62%{transform:perspective(800px) rotateY(-24deg)}100%{transform:perspective(800px) rotateY(24deg)}}</style>${IMG('dollar',z(230,158),'animation:d1 5s both')}</div>`,'get paid, then scale','purple');
add('NEW-WAY','teal',BG('')+`<div class="t" style="--lg:${z(16,8)}px">${EB('The old way')}<div style="position:relative;display:grid;place-items:center">${F('YOUR MONEY','',0,z(58,38)).replace('style="','style="opacity:.6;')}<svg viewBox="0 0 312 26" preserveAspectRatio="none" style="position:absolute;width:104%;height:26px;animation:st .25s .9s both"><path d="M2 17 L90 9 L210 14 L310 5 L308 14 L200 22 L88 17 L4 25Z" fill="#ff2438"/></svg></div></div>`+
`<div class="art"><style>@keyframes fl{0%{transform:perspective(800px) rotateX(70deg) translateY(80px);opacity:0}25%{transform:perspective(800px) rotateX(0);opacity:1}100%{transform:none}}@keyframes sw{0%,40%{left:-60%}75%,100%{left:130%}}</style><div style="width:${z(312,250)}px;height:${z(196,130)}px;border-radius:22px;background:linear-gradient(135deg,#1c2a2d,#07090a 45%,#122a2b);box-shadow:inset 0 0 0 1.5px rgba(200,255,250,.5),0 30px 50px rgba(0,0,0,.6);position:relative;overflow:hidden;animation:fl 4s both;display:flex;flex-direction:column;justify-content:center;align-items:center;gap:${z(16,9)}px"><div style="position:absolute;top:-20%;width:40%;height:140%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.35),transparent);transform:skewX(-18deg);animation:sw 4s infinite"></div><span style="font:700 ${z(16,13)}px/1 TJRMono;letter-spacing:.1em;color:#9deee8">FUNDED ACCOUNT</span><span class="chr" style="font:900 ${z(58,42)}px/.8 RKArchivo;font-stretch:118%;letter-spacing:-.02em">$50,000</span></div></div>`+
`<div class="t" style="--lg:${z(16,8)}px">${EB('The new way')}${F('THEIR CAPITAL','tl',2,z(60,40))}</div>`+MK('you keep 80 to 90%'),34);
{const w=z(270,170);add('FREEDOM','blue',BG('')+T(['TRADE FROM'],['ANYWHERE','chr',70,48])+`<div class="art" style="width:${w}px;height:${w}px"><style>@keyframes gl{0%{transform:scale(.3) rotate(-60deg);opacity:0}18%{transform:rotate(0);opacity:1}60%{transform:rotate(9deg)}100%{transform:rotate(-5deg)}}@keyframes orb{to{transform:rotateX(72deg) rotateZ(360deg)}}</style>${IMG('globe',w,'animation:gl 6s both')}<div style="position:absolute;inset:-14%;perspective:700px"><div style="width:100%;height:100%;border-radius:50%;border:5px solid transparent;border-top-color:#cbff00;border-right-color:rgba(203,255,0,.35);transform:rotateX(72deg);animation:orb 2.4s linear infinite;filter:drop-shadow(0 0 8px #cbff00)"></div></div></div>`+MK('an hour a morning'),46)}
{const e=z(148,112);const eye=`<div style="width:${e}px;height:${e*1.36}px;border-radius:50%;background:radial-gradient(circle at 38% 24%,#fff 30%,#dfe8ea 68%,#9fb2b6);box-shadow:inset -8px -14px 26px rgba(20,60,64,.45),0 24px 30px rgba(0,0,0,.6);position:relative;overflow:hidden;animation:bl 4.4s infinite"><div style="position:absolute;left:23%;top:26%;width:54%;height:50%;border-radius:50%;background:radial-gradient(circle at 40% 30%,#3a4448,#050708 60%);animation:look 4.4s infinite"><i style="position:absolute;left:20%;top:14%;width:30%;height:28%;border-radius:50%;background:#fff"></i></div></div>`;add('DONT-GO','teal',BG('','crowd')+T(['DON’T GO'],['ANYWHERE'])+`<style>@keyframes look{0%,14%{transform:none}20%,36%{transform:translate(-34%,6%)}42%,60%{transform:translate(36%,6%)}68%,100%{transform:translate(0,22%)}}@keyframes bl{0%,62%,66%,100%{transform:none}64%{transform:scaleY(.12)}}</style><div class="art" style="grid-auto-flow:column;gap:12px">${eye+eye}</div>`+T(['THE EXACT SYSTEM','',36,26])+MK('is coming next'),40)}
add('GUARANTEE','ice',BG('')+T(['180-DAY','chr',88,58],['GUARANTEE','',52,40])+`<div class="art"><style>@keyframes stp{0%{transform:scale(3.2) rotate(-30deg);opacity:0}12%{transform:scale(.94);opacity:1}18%,100%{transform:none}}@keyframes sh2{0%,20%{left:-70%}55%,100%{left:140%}}</style><div style="position:relative;animation:stp 4s both">${IMG('seal',z(300,190))}<div style="position:absolute;inset:0;border-radius:50%;overflow:hidden;mix-blend-mode:screen"><div style="position:absolute;top:0;height:100%;width:40%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.9),transparent);transform:skewX(-20deg);animation:sh2 4s infinite"></div></div></div></div>`+MK('you’re covered'),42);
/* bonuses: one world each */
const BN=(n,s,h,art,mk,bg)=>add('BONUS-'+n,s,(bg||BG(''))+`<div class="t" style="--lg:${z(18,8)}px"><div class="eb" style="background:#fff;color:#050608;border:0;font-weight:800">Fast-action bonus #${n}</div>${h}</div>`+art+(mk?MK(mk):''),36);
BN(1,'teal',F('1ST OR NEXT','',0,z(52,36))+F('FUNDED','chr',1,z(84,54)),CARD(z(320,236),z(320,236)*.62),'on me');
BN(2,'mag',F('$500','chr',0,z(108,66))+F('PAYOUT MATCH','',1,z(46,32)),`<div class="art" style="perspective:900px"><style>@keyframes cu{0%{transform:rotateY(-120deg) scale(.4);opacity:0}20%{transform:rotateY(14deg) rotateZ(-3deg);opacity:1}55%{transform:rotateY(-16deg) rotateZ(3deg) translateY(-14px)}100%{transform:rotateY(14deg) rotateZ(-3deg)}}</style>${IMG('match',z(300,190),'animation:cu 5s both;filter:drop-shadow(0 0 40px rgba(255,60,220,.55))')}</div>`,'your first payout');
{const w=z(230,150);BN(3,'blue',F('CLONE','chr',0,z(86,56))+F('YOUR TRADE','',1,z(54,36)),`<div class="art" style="width:${z(320,300)}px;height:${z(300,150)}px"><style>${[-1,1,-1,1].map((d,i)=>`@keyframes c${i}{0%,${14+i*7}%{transform:none;opacity:0}${26+i*7}%,88%{transform:translate(${d*(i<2?46:78)*z(1,1.1)}px,${(i<2?-40:-78)*z(1,.4)}px) scale(${i<2?.86:.72});opacity:${i<2?.85:.55}}100%{opacity:0}}`).join('')}@keyframes cp{0%{transform:scale(.5);opacity:0}12%{transform:none;opacity:1}}</style>${[3,2,1,0].map(i=>IMG('clone',w,`position:absolute;bottom:${z(34,2)}px;animation:c${i} 4.6s infinite`)).join('')}${IMG('clone',w,`position:absolute;bottom:${z(34,2)}px;animation:cp 4.6s both`)}</div><div style="display:flex;gap:10px;font:900 ${z(34,24)}px/1 RKArchivo;font-stretch:115%">${['1','5','10','20'].map((x,i)=>`<span style="min-width:${z(66,60)}px;padding:${z(12,7)}px 0;text-align:center;border-radius:10px;background:${i?'rgba(20,60,190,.55)':'#fff'};color:${i?'#fff':'#0a1440'};box-shadow:inset 0 0 0 1.5px rgba(170,200,255,.6);animation:slam .4s ${.6+i*.4}s both">${x}</span>`).join('')}</div>`,'')}
BN(4,'ice',F('CASE STUDY','',0,z(54,36))+F('VAULT','chr',1,z(100,62)),`<div class="art"><style>@keyframes vd{0%{transform:scale(.5) rotate(-90deg);opacity:0}18%{transform:none;opacity:1}60%{transform:rotate(120deg)}100%{transform:rotate(120deg)}}@keyframes vg{0%,45%{opacity:.25;transform:scale(.9)}62%{opacity:1;transform:scale(1.16)}100%{opacity:.7;transform:scale(1.08)}}</style><div style="position:absolute;width:${z(350,230)}px;height:${z(350,230)}px;border-radius:50%;background:radial-gradient(circle,rgba(190,235,255,.95) 52%,rgba(90,170,220,.4) 64%,transparent 72%);animation:vg 4.6s both"></div>${IMG('door',z(306,190),'animation:vd 4.6s cubic-bezier(.6,0,.2,1) both')}</div>`,'trade by trade');
BN(5,'org',F('90-MINUTE','chr',0,z(66,44))+F('WORKDAY','',1,z(76,50)),`<div class="art" style="width:${z(290,175)}px;height:${z(290,175)}px"><style>@property --tjr-dial{syntax:'<number>';inherits:true;initial-value:0}@keyframes dl{from{--tjr-dial:0}to{--tjr-dial:1}}@keyframes hd{from{transform:rotate(-120deg)}to{transform:rotate(180deg)}}</style><div style="position:absolute;inset:0;border-radius:50%;background:conic-gradient(#ffb27a calc(var(--tjr-dial)*90%),rgba(255,255,255,.09) 0);-webkit-mask:radial-gradient(circle,transparent 62%,#000 63%);animation:dl 4s .3s cubic-bezier(.5,0,.3,1) both;filter:drop-shadow(0 0 16px #ff6a1f)"></div><div style="position:absolute;inset:17%;border-radius:50%;background:radial-gradient(circle at 40% 25%,#3b3531,#0b0807 70%);box-shadow:inset 0 0 0 2px rgba(255,220,190,.45),0 20px 40px rgba(0,0,0,.6)">${Array.from({length:12},(_,i)=>`<i style="position:absolute;left:calc(50% - 2px);top:5%;width:4px;height:9%;background:#fff;border-radius:2px;transform-origin:50% 500%;transform:rotate(${i*30}deg)"></i>`).join('')}<i style="position:absolute;left:calc(50% - 4px);top:18%;width:8px;height:32%;border-radius:4px;background:#fff;transform-origin:50% 100%;transform:rotate(-65deg)"></i><i style="position:absolute;left:calc(50% - 3px);top:10%;width:6px;height:40%;border-radius:3px;background:#ff7a2a;transform-origin:50% 100%;animation:hd 4s .3s cubic-bezier(.5,0,.3,1) both"></i><i style="position:absolute;left:calc(50% - 9px);top:calc(50% - 9px);width:18px;height:18px;border-radius:50%;background:#fff"></i></div></div>`,'my whole morning');
BN(6,'purple',F('TJR WINNERS','',0,z(50,34))+F('CLUB','chr',1,z(110,66)),`<div class="art" style="width:${z(320,220)}px;height:${z(300,150)}px"><style>@keyframes cr{0%{transform:translateY(-260px) rotate(-24deg);opacity:0}16%{transform:none;opacity:1}21%{transform:scale(1.08,.9)}26%,100%{transform:none}}@keyframes fs{0%,100%{opacity:0;transform:scale(.2)}50%{opacity:1;transform:scale(1)}}</style>${Array.from({length:9},(_,i)=>`<i style="position:absolute;left:${R(i+1)*88+2}%;top:${R(i+5)*80}%;width:${z(70,44)}px;height:${z(70,44)}px;background:radial-gradient(circle,#fff 6%,rgba(214,196,255,.7) 16%,transparent 60%);animation:fs .5s ${.9+R(i+9)*2.6}s 3 both;z-index:4"></i>`).join('')}${IMG('crown',z(300,190),'animation:cr 4.6s both')}</div>`,'get featured');
const WR=Array.from({length:22},(_,i)=>`<i style="position:absolute;left:${R(i+2)*94}%;top:-12%;font:900 ${18+R(i+3)*34}px/1 RKArchivo;font-stretch:125%;color:${i%3?'#cbff00':'#fff'};opacity:${.35+R(i+4)*.5};animation:wr ${2.4+R(i+7)*2}s ${.5+R(i+8)*2.6}s linear infinite both;font-style:normal">W</i>`).join('');
add('CONGRATS','teal',BG('','crowd')+`<style>@keyframes wr{from{transform:translateY(0) rotate(-20deg)}to{transform:translateY(1080px) rotate(40deg)}}@keyframes wb{0%{transform:scale(4) rotate(-20deg);opacity:0}11%{transform:scale(.9);opacity:1}16%{transform:scale(1.05)}20%{transform:none}60%{transform:scale(1.05) rotate(-3deg)}100%{transform:none}}</style><div class="rain">${WR}</div>`+T(['CONGRATS','chr',70,46],['NEW MEMBERS','',44,34])+`<div class="art">${IMG('W',z(326,190),'animation:wb 4.4s both')}</div>`+MK('spam the W’s')+BT,34);
add('WELCOME-NEW','org',`<div class="bg"><i class="crowd" style="filter:hue-rotate(205deg) saturate(1.3) brightness(.8)"></i><i class="shade"></i><i class="beam"></i></div>`+T(['WELCOME','chr',72,46],['NEW MEMBERS','',44,34])+`<div class="art"><style>@keyframes em{0%{transform:translateY(0);opacity:0}15%{opacity:1}100%{transform:translateY(-330px) translateX(20px);opacity:0}}@keyframes fi{0%{transform:scale(.2);opacity:0}100%{transform:none;opacity:1}}</style><div style="position:absolute;width:420px;height:420px;background:radial-gradient(circle,rgba(255,110,20,.6),transparent 62%)"></div>${Array.from({length:14},(_,i)=>`<i style="position:absolute;left:${10+R(i+1)*80}%;top:${60+R(i+3)*35}%;width:${4+R(i)*6}px;height:${4+R(i)*6}px;border-radius:50%;background:#ffc46b;box-shadow:0 0 12px #ff7a1a;animation:em ${1.6+R(i+5)*1.6}s ${R(i+6)*2}s infinite both"></i>`).join('')}<div style="animation:fi .5s .2s cubic-bezier(.2,1.6,.4,1) both"><div style="transform-origin:50% 100%;animation:flick 1.1s ease-in-out infinite">${IMG('fire',z(268,160))}</div></div></div>`+MK('you’re in')+BT,32);
{const X=[['No time','an hour a morning'],['No experience','start as you are'],['No tech skills','trap, flip, go']];add('EXCUSES','purple',BG('')+T(['NO MORE'],['EXCUSES','chr',72,50])+X.map((x,i)=>`<div class="t" style="--lg:${z(8,3)}px"><div style="position:relative;display:grid;place-items:center">${F(x[0],'',i+1,z(38,26)).replace('style="','style="opacity:.62;')}<svg viewBox="0 0 312 26" preserveAspectRatio="none" style="position:absolute;width:104%;height:${z(22,14)}px;animation:st .25s ${1+i*.5}s both"><path d="M2 17 L90 9 L210 14 L310 5 L308 14 L200 22 L88 17 L4 25Z" fill="#ff2438"/></svg></div>${MK(x[1]).replace('.75s',(1.25+i*.5)+'s').replace('class="mk" style="','class="mk" style="').replace('class="mk"',`class="mk" style="animation-delay:${1.25+i*.5}s;height:${z(76,48)}px"`)}</div>`).join(''),30)}

{const X=[['off','$1,000 OFF','Already on your link'],['seal','180-DAY GUARANTEE','You’re covered'],['match','6 BONUSES','All 6 fast-action bonuses'],['funded','1ST OR NEXT FUNDED','On TJR']];
add('OPEN','teal',BG('','crowd')+T([N&&N+',','tl',46,26],['ENROLLMENT','chr',62,40],['IS NOW OPEN','',54,34])+`<div class="art"><img class="sh" src="@@stack.webp" style="width:${z(330,190)}px;animation:up .5s .4s both"></div><div style="display:grid;grid-template-columns:${z('1fr','1fr 1fr')};gap:${z(9,7)}px;width:${W}px">${X.map((x,i)=>`<div style="display:flex;align-items:center;gap:${z(14,8)}px;height:${z(70,48)}px;border-radius:13px;padding:0 ${z(12,8)}px;background:linear-gradient(180deg,rgba(20,44,46,.92),rgba(6,14,15,.96));box-shadow:inset 0 0 0 1.5px rgba(141,240,234,.38);animation:up .45s ${.6+i*.12}s both"><img src="@@${x[0]}.webp" style="width:${z(58,36)}px;height:${z(52,34)}px;object-fit:contain;flex:none"><div style="flex:1;min-width:0;text-align:left"><b style="font:900 ${z(18.5,i==3?11.4:12.4)}px/1.1 RKArchivo;font-stretch:${i==3?z(92,84):z(104,88)}%;display:block;white-space:nowrap">${x[1]}</b>${mob?'':`<small style="font:600 15px/1.25 RKArchivo;color:#a7d8d4">${x[2]}</small>`}</div></div>`).join('')}</div>`+BT.replace('CLICK HERE','GET STARTED').replace('TO JOIN NOW',''),22)}

return { L: L, S: S, xc: function(){const X=[['off','$1,000 OFF','YOUR DISCOUNT','teal',.86],['match','6 BONUSES','FAST-ACTION','purple',.74],['seal','180-DAY','GUARANTEE','ice',.72],['funded','1ST OR NEXT FUNDED','LEARN HOW AT THE END','teal',.92]];
const c=X.map((x,i)=>`<div class="xc" style="${S[x[3]]};animation:up .45s ${.25+i*.1}s both"><div class="xp"><img src="@@${x[0]}.webp" style="width:${x[4]*100}%"></div><div class="xt"><b data-xf>${x[1]}</b><small data-xs>${x[2]}</small></div><u class="xx"><svg viewBox="0 0 24 24" width="60%" fill="none" stroke="#fff" stroke-width="4.6" stroke-linecap="round"><path d="M5 5l14 14M19 5L5 19"/></svg></u></div>`).join('');
return c;}, z: z, N: N, W: W };
}
function exitCss(z){return `.xw{align-self:flex-start;position:relative;overflow:hidden;color:#fff;width:${z(1000,390)}px;border-radius:26px;background:radial-gradient(80% 60% at 50% 0,#0f5553,transparent 75%),linear-gradient(180deg,#07191a,#030606);box-shadow:inset 0 0 0 2px rgba(141,240,234,.5);padding:${z('38px 36px 30px','24px 18px 18px')};display:flex;flex-direction:column;align-items:center;gap:${z(24,16)}px}.xh{font:900 ${z(78,42)}px/.8 RKArchivo;font-stretch:112%;letter-spacing:-.02em;white-space:nowrap}.xl{font:750 ${z(25,15.2)}px/1.15 RKArchivo;text-align:center;white-space:nowrap}.xg{display:grid;grid-template-columns:repeat(${z(4,2)},minmax(0,1fr));gap:${z(16,11)}px;width:100%}.xc{min-width:0;position:relative;border-radius:17px;background:radial-gradient(80% 60% at 50% 40%,color-mix(in srgb,var(--c1) 62%,#000),transparent 90%),#050809;box-shadow:inset 0 0 0 1.5px color-mix(in srgb,var(--c2) 45%,transparent);height:${z(262,176)}px;display:grid;grid-template-columns:minmax(0,1fr);grid-template-rows:1fr auto;overflow:hidden}.xp{display:grid;place-items:center;padding:${z('22px 10px 6px','14px 8px 4px')};min-height:0}.xp img{max-height:${z(150,92)}px;object-fit:contain;filter:drop-shadow(0 14px 16px rgba(0,0,0,.6))}.xt{height:${z(78,56)}px;background:rgba(0,0,0,.55);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:${z(9,6)}px}.xt b{font:900 26px/.8 RKArchivo;white-space:nowrap}.xt small{font:700 14px/.9 TJRMono;letter-spacing:.03em;color:#cbff00;white-space:nowrap}.xx{position:absolute;right:${z(9,7)}px;top:${z(9,7)}px;width:${z(34,26)}px;height:${z(34,26)}px;border-radius:50%;background:#e01f34;display:grid;place-items:center}.xb{width:100%;height:${z(96,68)}px;border-radius:17px;background:#cbff00;color:#0a1000;display:grid;place-items:center;font:900 ${z(44,28)}px/1 RKArchivo;font-stretch:116%;box-shadow:0 10px 40px rgba(203,255,0,.25)}`;}
function fit(root, mob, W){root.querySelectorAll('[data-xf],[data-xs]').forEach(e=>{const w=e.parentNode.clientWidth-(mob?16:22),mx=e.dataset.xf!=null?(mob?22:31):(mob?12:15.5);e.style.fontSize='100px';let b;for(const s of e.dataset.xf!=null?[116,104,92,80,70]:[100]){e.style.fontStretch=s+'%';const f=Math.min(mx,w/e.offsetWidth*100);if(!b||f>b[0]*1.05)b=[f,s]}e.style.fontSize=b[0]+'px';e.style.fontStretch=b[1]+'%'});
root.querySelectorAll('[data-xh]').forEach(e=>{const w=e.parentNode.clientWidth;e.style.fontSize='100px';let b;for(const s of[116,100,86,74]){e.style.fontStretch=s+'%';const f=Math.min(mob?44:84,w/e.offsetWidth*100);if(!b||f>b[0]*1.05)b=[f,s]}e.style.fontSize=b[0]+'px';e.style.fontStretch=b[1]+'%'});
root.querySelectorAll('[data-cf]').forEach(e=>{e.style.width='max-content';e.style.fontSize='100px';let b;for(const s of[120,105,90,78]){e.style.fontStretch=s+'%';const f=Math.min(38,(e.parentNode.clientWidth)/e.offsetWidth*100);if(!b||f>b[0]*1.05)b=[f,s]}e.style.fontSize=b[0]+'px';e.style.fontStretch=b[1]+'%';e.style.margin='0 auto'});root.querySelectorAll('.f[data-h]').forEach(e=>{const h=+e.dataset.h;e.style.fontSize='100px';let best=null;for(const s of[125,118,110,102,94,86,80,74,68]){e.style.fontStretch=s+'%';const w=e.offsetWidth,fs=Math.min(W/w*100,h/.72);if(!best||fs>best[0]*1.06)best=[fs,s]}e.style.fontStretch=best[1]+'%';e.style.fontSize=best[0]+'px';e.style.lineHeight='.74'});
root.querySelectorAll('[data-mk]').forEach(e=>{e.style.fontSize='50px';const b=e.parentNode;e.style.fontSize=Math.min(b.clientWidth*.86/e.offsetWidth*50,b.clientHeight*.62)+'px'})
root.querySelectorAll('[data-nm]').forEach(e=>{const w=e.parentNode.clientWidth*.86;const f=parseFloat(getComputedStyle(e).fontSize);if(e.offsetWidth>w)e.style.fontSize=f*w/e.offsetWidth+'px'});
root.querySelectorAll('.btn').forEach(b=>{b.style.paddingLeft='';b.style.paddingRight='';const tx=b.querySelector('div'),ic=b.querySelector('u');if(tx&&ic&&b.clientWidth>120){const gp=parseFloat(getComputedStyle(b).columnGap)||16,cW=tx.offsetWidth+gp+ic.offsetWidth+2,baseM=Math.max(0,(b.clientWidth-cW)/2),minR=b.clientHeight>70?16:12,sh=Math.min(Math.max(0,baseM-minR),(ic.offsetWidth+gp)*.42);if(sh>.5){b.style.paddingLeft=(minR+sh*2).toFixed(1)+'px';b.style.paddingRight=minR+'px'}}});
}
var ID = { 'RIGHT-PANEL-WELCOME-1': 'WELCOME', 'RIGHT-PANEL-STAY-1': 'STAY', 'RIGHT-PANEL-NO-NEED-1': 'NO-NEED', 'RIGHT-PANEL-STEP-1': 'STEP-1', 'RIGHT-PANEL-STEP-2': 'STEP-2', 'RIGHT-PANEL-STEP-3': 'STEP-3', 'RIGHT-PANEL-NEW-WAY-1': 'NEW-WAY', 'RIGHT-PANEL-FREEDOM-1': 'FREEDOM', 'RIGHT-PANEL-DONT-GO-1': 'DONT-GO', 'RIGHT-PANEL-GUARANTEE-1': 'GUARANTEE', 'RIGHT-PANEL-BONUS-1': 'BONUS-1', 'RIGHT-PANEL-BONUS-2': 'BONUS-2', 'RIGHT-PANEL-BONUS-3': 'BONUS-3', 'RIGHT-PANEL-BONUS-4': 'BONUS-4', 'RIGHT-PANEL-BONUS-5': 'BONUS-5', 'RIGHT-PANEL-BONUS-6': 'BONUS-6', 'RIGHT-PANEL-NEW-MEMBERS-1': 'CONGRATS', 'RIGHT-PANEL-NEW-MEMBERS-2': 'WELCOME-NEW', 'RIGHT-PANEL-EXCUSES-1': 'EXCUSES', 'RIGHT-PANEL-OPEN-1': 'OPEN' };
var ready = 0;
function setup(asset) {
  if (ready) return; ready = 1;
  var s = document.createElement('style');
  s.id = 'tjr-own';
  s.textContent = '@font-face{font-family:TJRHand;font-display:swap;src:url(' + asset(DIR + 'hand.woff2') + ")}@font-face{font-family:TJRMono;font-weight:100 800;font-display:swap;src:url(" + asset(DIR + 'mono.woff2') + ')}';
  document.head.appendChild(s);
  try { CSSX(); } catch (e) {}
  if (document.fonts && document.fonts.load) { document.fonts.load('20px TJRHand'); document.fonts.load('700 20px TJRMono'); }
}
function CSSX() { window.CSS.registerProperty({ name: '--tjr-dial', syntax: '<number>', inherits: true, initialValue: '0' }); }
function up(a) { return String(a.name() || '').toUpperCase(); }
function panel(id) {
  return function (a, o) {
    setup(o.asset);
    var url = function (h) { return h.replace(/@@([\w-]+\.\w+)/g, function (m, f) { return o.asset(DIR + f); }); };
    var host = a.el('<div></div>'); host.style.cssText = 'position:absolute;inset:0;display:block;overflow:hidden';
    a.side.appendChild(host);
    var sh = host.attachShadow({ mode: 'open' }), cur = null, p, c, ch = 0;
    var draw = function (mob) {
      cur = mob;
      var M = make(mob, up(a), o.link), it = M.L.filter(function (x) { return x[0] === id; })[0];
      sh.innerHTML = '<style>' + url(CSS) + '</style><div class="p ' + (mob ? 'm ' : '') + (a.still ? 'still' : '') + '" style="' + M.S[it[1]] + '"><div class="c" style="' + (it[3] ? '--g:' + (mob ? Math.round(it[3] / 2.2) : it[3]) + 'px' : '') + '">' + url(it[2]) + '</div></div>';
      p = sh.querySelector('.p'); c = sh.querySelector('.c');
      c.querySelectorAll(':scope>.bg,:scope>.rain').forEach(function (e) { p.insertBefore(e, c); });
      fit(c, mob, M.W);
      if (document.fonts && document.fonts.ready) document.fonts.load('20px TJRHand').then(function () { if (c.isConnected) { fit(c, mob, M.W); lay(1); } });
      ch = c.offsetHeight;
    };
    var lay = function (keep) {
      var W = host.clientWidth, H = host.clientHeight; if (!W || !H) return;
      var mob = H / W < 1.62;
      if (cur !== mob && keep !== 1) draw(mob);
      ch = c.offsetHeight;
      var k = Math.min(W / (cur ? 390 : 360), H * .95 / ch);
      c.style.transform = 'translate(-50%,-50%) scale(' + k.toFixed(4) + ')';
    };
    lay(); a.relay = lay;
    a.after(a.stay, function () { p.classList.add('out'); a.after(520, a.done); });
  };
}
var OWN = { img: {} };
Object.keys(ID).forEach(function (k) { OWN[k] = panel(ID[k]); });
OWN['TOP-RIGHT-AI-1'] = function (a, o) {
  setup(o.asset);
  var sl = a.slot('pin'); sl.innerHTML = ''; sl.style.paddingTop = (a.mobile ? 5 : 10) + 'px';
  var host = a.el('<div></div>'); host.style.cssText = 'position:relative;display:block;width:100%;flex:none'; sl.appendChild(host);
  var sh = host.attachShadow({ mode: 'open' }), mob = !!a.mobile, z = function (d, m) { return mob ? m : d; };
  sh.innerHTML = '<style>' + CSS + '.card{width:100%!important}</style><div class="' + (a.still ? 'still' : '') + '">' + `<div class="card" style="position:relative;animation:up .5s both;overflow:hidden;width:${z(400,390)}px;height:178px;border-radius:18px;background:radial-gradient(60% 110% at 24% 55%,#13528f,transparent 80%),linear-gradient(180deg,#060d1a,#020306);box-shadow:inset 0 0 0 1.5px rgba(169,200,255,.4);color:#fff;display:flex;align-items:center;gap:14px;padding:0 16px"><img src="@@chart.webp" style="width:172px;flex:none"><div style="flex:1;min-width:0;display:flex;flex-direction:column;gap:13px"><span data-cf style="font:900 20px/.75 RKArchivo">SPOT THE TRAP</span><span data-cf style="font:900 20px/.75 RKArchivo">THE FLIP</span><span data-cf style="font:900 20px/.75 RKArchivo;color:#cbff00">THE GO</span></div></div>`.replace(/@@([\w-]+\.\w+)/g, function (m, f) { return o.asset(DIR + f); }) + '</div>';
  var lay = function () { var W = host.clientWidth; if (!W) return; var im = sh.querySelector('img'); im.style.width = Math.min(172, W * .43) + 'px'; sh.querySelector('.card').style.height = Math.min(178, W * .45) + 'px'; fit(sh, mob, 0); };
  lay(); a.relay = lay;
};
OWN['EXIT-POP-1'] = function (a, o) {
  setup(o.asset);
  var mob = !!a.mobile, z = function (d, m) { return mob ? m : d; }, N = up(a), M = make(mob, N, o.link);
  var X = '.rk:not(#_) .tjx ', css = exitCss(z).replace(/(^|\})(\.x)/g, '$1' + X + '$2').replace(X + '.xw', '.rk:not(#_) .tjx .xw');
  var h = '<div class="fk9 xp x3 tjx"><style>.rk:not(#_).rk .xp.tjx.x3 .bx{width:' + z(1000, 382) + 'px;padding:0;border-radius:26px;background:none;box-shadow:0 0 90px rgba(20,170,165,.35),0 40px 90px rgba(0,0,0,.75)}.rk:not(#_) .tjx .xw{width:100%!important}.rk:not(#_) .tjx .xb{cursor:pointer}' + css + '</style><div class="bx"><div class="xw">' + `<div style="width:100%;text-align:center"><span class="xh" data-xh style="display:inline-block">${N?'WAIT, '+N+'!':'WAIT! DON’T LEAVE!'}</span></div><div class="xl"><span style="color:#cbff00">Keep watching</span> or <span style="color:#ff5468">leave and forfeit all of this</span></div><div class="xg">${M.xc()}</div><div class="xb kw19" role="button" tabindex="0"><span>KEEP WATCHING</span></div><div class="xlv" role="button" tabindex="0" style="cursor:pointer;margin:0;font:600 ${z(17,14)}px/1 RKArchivo;opacity:.75;text-decoration:underline;text-underline-offset:4px">Leave and forfeit everything</div>`.replace('@C@', '') + '</div></div></div>';
  h = h.replace(/@@([\w-]+\.\w+)/g, function (m, f) { return o.asset(DIR + f); });
  var e = a.el(h); a.stage.appendChild(e); fit(e, mob, 0);
  if (document.fonts) document.fonts.load('700 20px TJRMono').then(function () { if (e.isConnected) fit(e, mob, 0); });
  e.onclick = function (v) { if (!v.target.closest || !v.target.closest('.bx')) a.answer('keep'); };
  e.querySelector('.kw19').onclick = function (v) { v.preventDefault(); a.answer('keep'); };
  e.querySelector('.xlv').onclick = function (v) { v.preventDefault(); a.answer('leave'); };
};
/* pictures each piece needs, so they are ready before its time */
var IMGL = {"RIGHT-PANEL-WELCOME-1": ["crowd.webp", "lock.webp", "unlock.webp"], "RIGHT-PANEL-STAY-1": ["crowd.webp", "sig.webp"], "RIGHT-PANEL-NO-NEED-1": [], "RIGHT-PANEL-STEP-1": ["key.webp"], "RIGHT-PANEL-STEP-2": ["candles.webp"], "RIGHT-PANEL-STEP-3": ["dollar.webp"], "RIGHT-PANEL-NEW-WAY-1": [], "RIGHT-PANEL-FREEDOM-1": ["globe.webp"], "RIGHT-PANEL-DONT-GO-1": ["crowd.webp"], "RIGHT-PANEL-GUARANTEE-1": ["seal.webp"], "RIGHT-PANEL-BONUS-1": ["sig.webp"], "RIGHT-PANEL-BONUS-2": ["match.webp"], "RIGHT-PANEL-BONUS-3": ["clone.webp"], "RIGHT-PANEL-BONUS-4": ["door.webp"], "RIGHT-PANEL-BONUS-5": [], "RIGHT-PANEL-BONUS-6": ["crown.webp"], "RIGHT-PANEL-NEW-MEMBERS-1": ["crowd.webp", "W.webp"], "RIGHT-PANEL-NEW-MEMBERS-2": ["crowd.webp", "fire.webp"], "RIGHT-PANEL-EXCUSES-1": [], "RIGHT-PANEL-OPEN-1": ["crowd.webp", "stack.webp", "off.webp", "seal.webp", "match.webp", "funded.webp"], "TOP-RIGHT-AI-1": ["chart.webp"], "EXIT-POP-1": ["off.webp", "match.webp", "seal.webp", "funded.webp"]};
Object.keys(IMGL).forEach(function (k) { OWN.img[k] = IMGL[k].map(function (f) { return DIR + f; }); });
window.TJR_OWN = OWN;
})();
if (window.RoomKit && window.RoomKit.init) window.RoomKit.init(window.ROOM_KIT_SETTINGS);

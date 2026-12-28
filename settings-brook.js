/* ROOM KIT SETTINGS, TIMES COME FROM EVERWEBINAR : HighTicket.io / Brook Hiddink / One Order Away Workshop
   This is the only file you edit for a project. Every line is explained right here and in the handover. */
window.ROOM_KIT_SETTINGS = {
  id: 'ht-one-order-away',
  enabled: true,
  motion: 'always',
  assets: 'https://cdn.jsdelivr.net/gh/amplifydig/ew-room-kit-cdn@v3.3.18/', // web address of the hosted "dist" folder, ending in /

  /* ============ SWAP THESE FOR EVERY PROJECT ============ */
  attendee: {
    firstName: function () {
      return (typeof window.__ZM_GET_VIEWER_NAME === 'function' && window.__ZM_GET_VIEWER_NAME()) || '{NAME}';
    }
  },
  program: 'High Ticket Accelerator',           // 2. program name
  workshop: 'One Order Away Workshop',          // 3. workshop name
  host: {
    name: 'Brook Hiddink',                      // 4. host name on the direct messages
    photo: 'assets/client/highticket/host.webp' // 5. host image. Square, 200 x 200 or bigger
  },
  link: 'https://oneorderaway.com/now',         // 6. buy link behind every button
  offer: {
    stackImage: 'assets/client/highticket/offer-stack.webp', // 7. offer stack image. See-through background, about 900 wide
    discount: '$5,000 OFF',                     // 8. amount off
    guaranteeDays: 365,                         // 9. guarantee days
    bonuses: ['Hidden Highway Masterclass', '$1,000 Golden Rebate', 'Profit Multipliers Playbook', '1-On-1 Launch Foundation Call', '$50M Case Study Vault', 'Outsourcing Training'],
                                                // 10. bonus names in order. The panels number them 1, 2, 3 by themselves
    gift: { type: 'ticket', name: 'Golden Ticket' }, // 11. 'ticket' + 'Golden Ticket'. Swaps every gift piece
    spots: 77,                                   // 12. REAL number of spots. 0 = the spots pieces never show
    spotsLeft: 0,                               // 13. REAL number left. You can also type it in the tag
    spotsColors: ['#3a3d4a', '#12141d', '#000000'], // the big number on TOP-RIGHT-SPOTS-1: top, middle, bottom color
    priceWords: 'as low as',                    // 14. the words before today's price. 'just' when there is one price
    priceNow: '$995',                           // 15. today's price
    priceFull: '$6,000',                        // 16. the price after the workshop
    goneLater: 'The guarantee is gone',         // 17. one more thing they lose if they wait, like 'The guarantee is gone'. Must be true
    bonusValue: '$7,088',                       // 18. what all bonuses are worth together, like '$7,088'. Empty = no value is shown
    codes: [{ what: '$5,000 off', code: 'BROOKDISCOUNT' }, { what: '6 bonuses', code: '6xBONUSES' }, { what: 'Resort stay', code: 'RESORTSTAY' }], // 19. codes on the order page, up to 3
    showCodeNames: false,                       // the 3 codes banner says Applied next to each one. true = it shows the code names instead
    linkText: '',                               // 20. how the link reads on the pieces. Empty = the buy link without https
    words: {
      steps: [['Select', 'A product people', 'already want'], ['Source', 'It from brands', 'people trust'], ['Showcase', 'It in a store', 'AI builds'], ['Scale', 'One order', 'into many']],
      noNeed: [['Inventory', 'c17'], ['Experience', 'i_exp'], ['Tech skills', 'i_tech'], ['A big following', 'i_follow'], ['Being on camera', 'i_cam']],
      allYouNeed: 'A laptop + Wi-Fi',
      time: ['Just 5 hours', 'a week'],
      ai: ['AI does about', '90% of the work'],
      includes: ['The full program', 'AI tools + software', 'Coaching calls', '6 free bonuses', '365-day guarantee']
    }
  },

  /* COLORS (optional) */
  brand: {
    name: 'HIGHTICKET.IO',
    colors: { main: '#d99a1c', dark: '#3b2503', light: '#ffe7a8' },
    button: { light: '#ffe566', main: '#ffb400', dark: '#9a5f00', text: '#1a1200' }
  },

  /* THE CLOCK. Times are minutes into the webinar video */
  clock: {
    open: '1:39:22',
    close: '3:24:16',
    timerEnd: '3:24:06.79',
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
    'TOP-RIGHT-MESSAGE-1': { from: 'Workshop Team', text: 'Welcome! Ask your questions in the Q&A. Replay details go out by email after the workshop.' }
  },

  /* Empty on purpose. The times are entered in EverWebinar with their tags. Never use both. */
  schedule: [
    {
      "code": "BOTTOM-RIGHT-DM-HELLO-1",
      "at": "0:00:16",
      "until": "0:00:43",
      "text": "Hey {NAME}, welcome to the One Order Away Workshop! 👋 Kevin O'Leary from Shark Tank is with me for the whole thing 🦈 Audio up, other tabs closed, pen and paper ready ✍️"
    },
    {
      "code": "RIGHT-PANEL-WELCOME-1",
      "at": "0:02:02",
      "stay": 20,
      "until": "0:02:22"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "0:02:54",
      "until": "0:03:26",
      "text": "Welcome to the One Order Away Workshop with Brook Hiddink + special guest Kevin O'Leary from Shark Tank! 🎉 We're so happy you're here today. Brook just got us started.. quick sound check 🔊 Can you hear him OK? Type YES in the Q&A right now!"
    },
    {
      "code": "BOTTOM-RIGHT-DM-HELLO-1",
      "at": "0:03:49",
      "until": "0:04:20",
      "text": "YES.. that is REALLY Kevin O'Leary, Mr. Wonderful from Shark Tank 🦈 He's with us for the ENTIRE workshop.. and you're about to see the SIMPLEST way for anyone to create a 2nd income stream from home, right now. Turn your audio UP!"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "0:05:48",
      "until": "0:06:10",
      "text": "Will you stick around with Kevin and Brook until the very END? Type YES in the Q&A! 🔥"
    },
    {
      "code": "BOTTOM-RIGHT-DM-HELLO-1",
      "at": "0:07:01",
      "until": "0:07:23",
      "text": "Retirees. Busy parents. Lawyers. People with full-time jobs 🙌 Almost everyone you'll see today started with ZERO experience."
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "0:08:07",
      "until": "0:08:37",
      "text": "$50 MILLION+ in results reported by our clients 🤯 And ONE of those orders? $157,000 from ONE buyer. Kabrin never made it, touched it or shipped it.. and he's coming on today to tell you EXACTLY how he did it!"
    },
    {
      "code": "BOTTOM-RIGHT-DM-HELLO-1",
      "at": "0:09:53",
      "until": "0:10:16",
      "text": "3 questions get answered today ✍️\n1) Does it actually work?\n2) Could YOU actually do it?\n3) Is it even worth doing?"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "0:10:27",
      "until": "0:10:46",
      "text": "Are you EXCITED? Type a big YES in the Q&A 🙌"
    },
    {
      "code": "BOTTOM-RIGHT-DM-HELLO-1",
      "at": "0:11:08",
      "until": "0:11:30",
      "text": "❤️ Just for showing up today, a meal is being donated to someone in need on YOUR behalf."
    },
    {
      "code": "RIGHT-PANEL-STAY-2",
      "at": "0:11:36",
      "stay": 20,
      "until": "0:11:56"
    },
    {
      "code": "TOP-TAG-STAY-2",
      "at": "0:11:50",
      "until": "1:39:00"
    },
    {
      "code": "BOTTOM-RIGHT-DM-HELLO-1",
      "at": "0:12:25",
      "until": "0:12:52",
      "text": "Type YES in the Q&A to ACTIVATE your Golden Ticket 🎟️ Every ticket is a guaranteed WINNER.. and one of the gifts is BIG. Stay to the END to see it!"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "0:13:19",
      "until": "0:13:42",
      "text": "A handful of BIG sales.. instead of a thousand tiny ones 💡 Same time. Same effort. Bigger profit on every sale."
    },
    {
      "code": "RIGHT-PANEL-NO-NEED-1",
      "at": "0:13:56",
      "stay": 21,
      "until": "0:14:17"
    },
    {
      "code": "BOTTOM-RIGHT-DM-HELLO-1",
      "at": "0:14:28",
      "until": "0:15:00",
      "text": "Write this down ✍️ You sell premium products online for $1,000 up to $100,000 per order.. without touching a box, without tech skills and without showing your face. A laptop, Wi-Fi and 4 simple steps.. AI does about 90% of the manual work FOR you."
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "0:16:05",
      "until": "0:16:29",
      "text": "25 years old. Broke. In his parents' basement, stressing over a $35 train ticket 😔 Ever felt STUCK like that? Type ME in the Q&A."
    },
    {
      "code": "BOTTOM-RIGHT-DM-HELLO-1",
      "at": "0:16:52",
      "until": "0:17:17",
      "text": "I built 13 businesses and not ONE of them worked 😳 Then it finally clicked for me, {NAME}. It was never my effort. It was the MODEL."
    },
    {
      "code": "BOTTOM-RIGHT-DM-HELLO-1",
      "at": "0:18:11",
      "until": "0:18:38",
      "text": "My phone buzzed.. ONE order, over $14,000 📱 My hand was SHAKING. All I did was flip it and sell what people ALREADY buy: $5,000 hot tubs, $10,000 saunas. (Not typical.)"
    },
    {
      "code": "TOP-RIGHT-TOO-LATE-1",
      "at": "0:20:00",
      "until": "0:20:19"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "0:21:22",
      "until": "0:21:49",
      "text": "\"I can't think of a better time ever to start.\" 🔥 That's KEVIN O'LEARY. About 2 out of 3 people now buy direct online.. and his advice? Go after the BIG fish."
    },
    {
      "code": "BOTTOM-RIGHT-DM-HELLO-1",
      "at": "0:22:58",
      "until": "0:23:24",
      "text": "What's YOUR real reason for being here, {NAME}? 💭 A 2nd income? More freedom? Something that's YOURS? Type your WHY in the Q&A right now.. I'm bringing it back later 🙂"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "0:23:58",
      "until": "0:24:23",
      "text": "A product. A supplier. A store. Shoppers 🛒 The same 4 things every store on earth has.. just ONLINE. No rent. No inventory to pay for up front."
    },
    {
      "code": "BOTTOM-RIGHT-DM-HELLO-1",
      "at": "0:25:03",
      "until": "0:25:27",
      "text": "4 simple steps 👇\n1) SELECT your product\n2) SOURCE it from a trusted brand\n3) SHOWCASE it in a store AI builds\n4) SCALE to people ALREADY looking to buy And Kevin O'Leary weighs in after every one."
    },
    {
      "code": "RIGHT-PANEL-STEP-1",
      "at": "0:25:33",
      "stay": 18,
      "until": "0:25:51"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "0:26:29",
      "until": "0:26:54",
      "text": "Rule #1, {NAME} ✍️ It has to sell for over $1,000. It takes the SAME work to sell a $30 phone case as an $8,000 sauna."
    },
    {
      "code": "BOTTOM-RIGHT-DM-HELLO-1",
      "at": "0:27:12",
      "until": "0:27:34",
      "text": "2,000 orders to make $2,000.. or ONE? Type YES in the Q&A if you'd take the ONE!"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "0:28:23",
      "until": "0:28:45",
      "text": "Rule #2 ✍️ People are ALREADY searching for it.. at least 10,000 times a month. Saunas? About 150,000 🔎"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "0:29:31",
      "until": "0:29:53",
      "text": "Want to watch AI find a $1,000+ product for you in about 60 seconds? Type YES in the Q&A! 🤖"
    },
    {
      "code": "BOTTOM-RIGHT-DM-HELLO-1",
      "at": "0:30:46",
      "until": "0:31:09",
      "text": "Go grab a coffee ☕ AI checks who's selling it, the prices and how many people are searching.. all in ONE score."
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "0:31:47",
      "until": "0:32:09",
      "text": "\"I was doubling my salary\" by month four or five 🤯 No experience when he started. (Not typical.)"
    },
    {
      "code": "BOTTOM-RIGHT-DM-HELLO-1",
      "at": "0:32:18",
      "until": "0:32:39",
      "text": "Want to hear what Kevin O'Leary thinks of Step #1? Type YES in the Q&A! 🦈"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "0:33:45",
      "until": "0:34:07",
      "text": "Kevin O'Leary on why premium products WIN: \"You need a really succulent margin to make this work.\" 🦈"
    },
    {
      "code": "BOTTOM-RIGHT-DM-HELLO-1",
      "at": "0:35:17",
      "until": "0:35:45",
      "text": "Question #1.. does it actually WORK?\n✅ $50 million+ in results reported by our clients. And Kevin O'Leary: \"That's a business I would invest in.\" 🔥 1 of 3! Agree? Type YES in the Q&A!"
    },
    {
      "code": "RIGHT-PANEL-STEP-2",
      "at": "0:36:06",
      "stay": 18,
      "until": "0:36:24"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "0:37:09",
      "until": "0:37:33",
      "text": "These brands are GREAT at making products.. but they need help finding buyers online 🤝 You're not asking for a favor. You're DOING them one."
    },
    {
      "code": "BOTTOM-RIGHT-DM-HELLO-1",
      "at": "0:37:59",
      "until": "0:38:27",
      "text": "Follow the money 👇 Your customer pays you $8,000. You pay the brand $6,000. $2,000 stays with YOU. And not a dime of your own money went in. Making sense? Type YES in the Q&A!"
    },
    {
      "code": "TOP-BANNER-STEPS-1",
      "at": "0:38:36",
      "until": "0:39:10"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "0:38:58",
      "until": "0:39:21",
      "text": "One brand did over $2 MILLION in sales for Brook 😳 Just ONE. You don't need a hundred of them. (Not typical.)"
    },
    {
      "code": "BOTTOM-RIGHT-DM-HELLO-1",
      "at": "0:39:40",
      "until": "0:40:05",
      "text": "You only need ONE brand to say yes 🙌 Want to see how easy it is to get your very first supplier? Type YES in the Q&A!"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "0:40:41",
      "until": "0:41:02",
      "text": "Should we bring Kevin O'Leary back on for Step #2? Type YES in the Q&A!"
    },
    {
      "code": "BOTTOM-RIGHT-DM-HELLO-1",
      "at": "0:41:57",
      "until": "0:42:20",
      "text": "\"They've done the heavy lifting.\" 🦈 That's Kevin O'Leary on the brands. They built the name people TRUST.. you bring the buyers."
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "0:43:29",
      "until": "0:43:53",
      "text": "110 out of 100 😳 That's what KEVIN O'LEARY just gave Step #2. \"This is the whole deal right here. This is why it works.\""
    },
    {
      "code": "BOTTOM-RIGHT-DM-HELLO-1",
      "at": "0:45:35",
      "until": "0:46:01",
      "text": "Members who launched with just 2 brand partners averaged $51,000 a month in sales 📊 With 10 partners? $96,000. (From a member survey. Sales, not profit. Results depend on you.)"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "0:46:15",
      "until": "0:46:38",
      "text": "Chelsea, a busy mother of FIVE.. her first sale was nearly $2,000 💛 Rodney was already RETIRED when he joined. (Not typical.)"
    },
    {
      "code": "BOTTOM-RIGHT-DM-HELLO-1",
      "at": "0:46:47",
      "until": "0:47:15",
      "text": "Type YES in the Q&A if you think YOU could do this! Question #2\n✅ Any age. Any country. Zero experience. In your spare time. \"This was built for you.\" That's 2 of 3!"
    },
    {
      "code": "RIGHT-PANEL-STEP-3",
      "at": "0:47:32",
      "stay": 18,
      "until": "0:47:50"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "0:48:15",
      "until": "0:48:39",
      "text": "A real showroom costs $100,000 or more before you even open the doors 😳 Yours? ZERO rent. ZERO staff. Open 24 hours a day."
    },
    {
      "code": "BOTTOM-RIGHT-DM-HELLO-1",
      "at": "0:49:23",
      "until": "0:49:45",
      "text": "Want to watch AI build a whole online store in about a minute? Type YES in the Q&A! 🤖"
    },
    {
      "code": "TOP-BANNER-NEXT-1",
      "at": "0:49:52",
      "until": "0:50:26"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "0:50:48",
      "until": "0:51:15",
      "text": "A REAL store with your name, logo and products.. built by AI in about a minute 🤯 Now want to hear EXACTLY how Kabrin landed that $157,000 order? Type YES in the Q&A!"
    },
    {
      "code": "BOTTOM-RIGHT-DM-HELLO-1",
      "at": "0:51:36",
      "until": "0:51:59",
      "text": "Personal trainer. $157,000 order. ONE buyer 🤯 This is how it really happened, in Kabrin's own words. (Top 1% result, not typical.)"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "0:52:33",
      "until": "0:52:53",
      "text": "ONE order.. from \"a few emails and two phone calls.\" That's Kabrin 🤯"
    },
    {
      "code": "RIGHT-PANEL-EXCUSES-1",
      "at": "0:54:16",
      "stay": 24,
      "until": "0:54:40"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "0:55:43",
      "until": "0:56:09",
      "text": "\"It quite literally is that simple.\" Kabrin's words 👏 And with AI, he says it's even SIMPLER now. Would he recommend it to his own friends and family? \"100%.\""
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "0:56:18",
      "until": "0:56:39",
      "text": "Would he tell his own FAMILY to do this? 👀 Listen to what Kabrin says next."
    },
    {
      "code": "BOTTOM-RIGHT-DM-HELLO-1",
      "at": "0:57:00",
      "until": "0:57:20",
      "text": "Who wants Mr. Wonderful's take on Step #3? Type YES in the Q&A! 🦈"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "0:58:30",
      "until": "0:58:52",
      "text": "They used to spend up to $50,000 building ONE site 😳 Now? \"Minutes versus months.\" That's Kevin O'Leary on AI 🦈"
    },
    {
      "code": "RIGHT-PANEL-STEP-4",
      "at": "0:59:04",
      "stay": 18,
      "until": "0:59:22"
    },
    {
      "code": "BOTTOM-RIGHT-DM-HELLO-1",
      "at": "0:59:28",
      "until": "0:59:51",
      "text": "The best store in the world makes $0 if nobody walks in, {NAME} 🚪 Step #4 fixes that. Watch who we go after."
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "1:00:04",
      "until": "1:00:31",
      "text": "Step #4: skip the browsers, go straight to BUYERS. People typing the brand's NAME into Google have already decided.. they just need a store to buy from. That store can be YOURS."
    },
    {
      "code": "BOTTOM-RIGHT-DM-HELLO-1",
      "at": "1:00:55",
      "until": "1:01:18",
      "text": "Sell a $30 phone case.. or an $8,000 sauna. The ad costs about the SAME 🤔 Which one would you rather advertise?"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "1:01:46",
      "until": "1:02:16",
      "text": "The ad math 🔥 $200 on ads for a phone case: DOWN $190. The SAME $200 on a sauna: UP $1,800. And AI can now make the ads FOR you.. want to see it? Type YES in the Q&A!"
    },
    {
      "code": "BOTTOM-RIGHT-DM-HELLO-1",
      "at": "1:03:18",
      "until": "1:03:39",
      "text": "AI made that ad from ONE simple chat 🎬 One sauna. Four ads. Four different reasons to buy it."
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "1:03:41",
      "until": "1:04:02",
      "text": "Kevin O'Leary's thoughts on Step #4.. want to hear them? Type YES in the Q&A!"
    },
    {
      "code": "BOTTOM-RIGHT-DM-HELLO-1",
      "at": "1:05:02",
      "until": "1:05:25",
      "text": "Kevin's math 🧮 A $2 margin can't pay for a customer. A $1,000 margin can.. and you \"still make a phenomenal return.\" 🦈"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "1:06:02",
      "until": "1:06:26",
      "text": "Kevin O'Leary on Step #4: \"This is the whole business model.\" 🔥 And once the numbers are positive? His words: \"You got a business.\""
    },
    {
      "code": "BOTTOM-RIGHT-DM-HELLO-1",
      "at": "1:07:28",
      "until": "1:07:51",
      "text": "\"You can literally run a business like this with one or two people and make a lot of money.\" 🔥 Kevin O'Leary."
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "1:09:15",
      "until": "1:09:40",
      "text": "5 hours a week to get going. No tech skills. Works from ANYWHERE in the world 🌎 Got a question of your own? Type it in the Q&A!"
    },
    {
      "code": "BOTTOM-RIGHT-DM-HELLO-1",
      "at": "1:09:45",
      "until": "1:10:07",
      "text": "If you remember only ONE thing from today, {NAME}.. you're not thousands of orders away. You're ONE order away 💛"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "1:10:59",
      "until": "1:11:21",
      "text": "Stay close.. Kevin O'Leary's FINAL verdict on the whole model is coming up in just a few minutes 🦈"
    },
    {
      "code": "RIGHT-PANEL-FREEDOM-1",
      "at": "1:11:58",
      "stay": 18,
      "until": "1:12:16"
    },
    {
      "code": "BOTTOM-RIGHT-DM-HELLO-1",
      "at": "1:12:46",
      "until": "1:13:09",
      "text": "Hot tubs. Fire pits. Golf simulators. Pizza ovens 🔥 Which one would YOU love to sell? Type it in the Q&A!"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "1:14:31",
      "until": "1:14:55",
      "text": "IT PASSES 🔥 Kevin O'Leary just said the One Order Away Method PASSES his test! Stay close.. your BIG Golden Ticket gift is minutes away."
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "1:16:25",
      "until": "1:16:53",
      "text": "\"It's a great business model.\" High marks from Mr. Wonderful!\n✅ Does it work?\n✅ Could you do it?\n✅ Worth doing?\n3 for 3! Is it worth doing for YOU? Type YES in the Q&A!"
    },
    {
      "code": "BOTTOM-RIGHT-DM-HELLO-1",
      "at": "1:17:23",
      "until": "1:17:43",
      "text": "Don't take our word for it 👂 Real members, in their own words. (Not typical.)"
    },
    {
      "code": "RIGHT-PANEL-DONT-GO-1",
      "at": "1:17:58",
      "stay": 18,
      "until": "1:18:16"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "1:18:44",
      "until": "1:19:10",
      "text": "🎟️ The BIG Golden Ticket gift: a FREE resort stay for two at over 1,000 locations. Bali. Hawaii. Australia 🏝️ Brook shows you how to unlock yours in just a minute!"
    },
    {
      "code": "BOTTOM-RIGHT-DM-HELLO-1",
      "at": "1:19:38",
      "until": "1:20:00",
      "text": "Every member you saw today had ONE unfair advantage you don't have yet.. I'm about to show you what it is, {NAME} 👀 Want to see it? Type YES in the Q&A!"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "1:20:02",
      "until": "1:20:25",
      "text": "THIS is the unfair advantage: the High Ticket Accelerator 🙌 The steps. The AI tools. And OUR team right beside you."
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "1:21:37",
      "until": "1:21:57",
      "text": "The same AI you watched today.. FREE for 6 months when you join 🤖"
    },
    {
      "code": "BOTTOM-RIGHT-DM-HELLO-1",
      "at": "1:22:42",
      "until": "1:23:04",
      "text": "Stuck at 11:00 at night? Unstuck by 11:14 😮 That's our average response time. Real people. Not bots."
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "1:24:13",
      "until": "1:24:41",
      "text": "You're NEVER doing this alone 🤝\n✅ A custom 7-day plan, built around YOU\n✅ Real people, not bots\n✅ Weekly calls with our top coaches\n✅ Thousands of members beside you\n✅ 100 meals donated when you join ❤️"
    },
    {
      "code": "BOTTOM-RIGHT-DM-HELLO-1",
      "at": "1:24:46",
      "until": "1:25:11",
      "text": "$10,482 in total value, {NAME}.. and your new business has already fed 100 people in need ❤️ Stay RIGHT here. I'm about to share the investment."
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "1:25:58",
      "until": "1:26:18",
      "text": "$6,000 on the website. And Kevin O'Leary is about to hear that number 😬🦈"
    },
    {
      "code": "BOTTOM-RIGHT-DM-HELLO-1",
      "at": "1:27:20",
      "until": "1:27:47",
      "text": "DEAL 🤝 Kevin O'Leary just took over $5,000 off your price. From $6,000 down to $995.. or $1,990 and our team builds your store FOR you. \"It's a two-part deal, I like it.\""
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "1:29:26",
      "until": "1:29:51",
      "text": "\"That's a fantastic deal.\" 🔥 How many people can say a Shark Tank judge negotiated THEIR price? Type YES in the Q&A if you're loving this deal!"
    },
    {
      "code": "BOTTOM-RIGHT-DM-HELLO-1",
      "at": "1:31:03",
      "until": "1:31:24",
      "text": "2 ways to join 👇\n1) $995: the whole program. You build your store with our AI tools.\n2) $1,990: the whole program PLUS our team builds version one of your store FOR you. Same guarantee. Same bonuses."
    },
    {
      "code": "RIGHT-PANEL-GUARANTEE-1",
      "at": "1:31:26",
      "stay": 18,
      "until": "1:31:44"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "1:32:42",
      "until": "1:33:14",
      "text": "A FULL YEAR 🛡️ Do 3 simple things any time in the next 365 days.. and if it hasn't worked, every penny comes back PLUS $500. \"The risk isn't on your shoulders anymore, it's on mine.\" Is that FAIR? Type YES in the Q&A!"
    },
    {
      "code": "RIGHT-PANEL-BONUS-1",
      "at": "1:33:21",
      "stay": 15,
      "until": "1:33:36"
    },
    {
      "code": "RIGHT-PANEL-BONUS-2",
      "at": "1:33:38",
      "stay": 18,
      "until": "1:33:56"
    },
    {
      "code": "RIGHT-PANEL-BONUS-3",
      "at": "1:34:40",
      "stay": 18,
      "until": "1:34:58"
    },
    {
      "code": "RIGHT-PANEL-BONUS-4",
      "at": "1:35:01",
      "stay": 14,
      "until": "1:35:15"
    },
    {
      "code": "RIGHT-PANEL-BONUS-5",
      "at": "1:35:24",
      "stay": 13,
      "until": "1:35:37"
    },
    {
      "code": "RIGHT-PANEL-BONUS-6",
      "at": "1:35:40",
      "stay": 18,
      "until": "1:35:58"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "1:36:18",
      "until": "1:36:47",
      "text": "6 fast-action bonuses worth $7,088.. FREE when you join before this session ends. Including the $1,000 Golden Rebate 🔥 PLUS a private fireside chat with Kevin O'Leary. Your link is coming up in just a few minutes."
    },
    {
      "code": "BOTTOM-RIGHT-DM-HELLO-1",
      "at": "1:37:29",
      "until": "1:37:51",
      "text": "That's over $22,000 in total value, {NAME} 🤯 Stay RIGHT here. Your link is less than 3 minutes away."
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "1:38:32",
      "until": "1:38:54",
      "text": "🎟️ Time to activate your Golden Ticket! Everyone here gets the 7-minute case study, just for staying. Join today and you ALSO get the FREE resort stay for two 🏝️"
    },
    {
      "code": "BOTTOM-RIGHT-DM-HELLO-1",
      "at": "1:38:56",
      "until": "1:39:15",
      "text": "Who wants the FREE resort stay? Type YES in the Q&A! 🏝️"
    },
    {
      "code": "RIGHT-PANEL-OPEN-1",
      "at": "1:39:22",
      "stay": 30,
      "until": "1:39:52",
      "catchUp": true
    },
    {
      "code": "TOP-BUTTON-1",
      "at": "1:39:22",
      "until": "close"
    },
    {
      "code": "OFFER-CARD-1",
      "at": "1:39:53",
      "until": "1:42:18"
    },
    {
      "code": "TOP-BANNER-OPEN-1",
      "at": "1:40:01",
      "until": "1:41:11"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "1:40:33",
      "until": "1:41:01",
      "text": "Type 1 in the Q&A if the page is loading for you\n>> https://oneorderaway.com/now"
    },
    {
      "code": "RIGHT-PANEL-SPOTS-1",
      "at": "1:41:06",
      "stay": 29,
      "until": "1:41:35",
      "count": 77
    },
    {
      "code": "TOP-BANNER-CODES-1",
      "at": "1:41:31",
      "until": "1:42:35"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "1:41:53",
      "until": "1:42:16",
      "text": "Type 2 in the Q&A if you see your 3 codes already applied:\n✅ RESORTSTAY\n✅ BROOKDISCOUNT (over $5,000 off)\n✅ 6xBONUSES\n>> https://oneorderaway.com/now"
    },
    {
      "code": "RIGHT-PANEL-DISCOUNT-1",
      "at": "1:42:18",
      "stay": 45,
      "until": "1:43:03"
    },
    {
      "code": "OFFER-CARD-2",
      "at": "1:43:03",
      "until": "1:47:38"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "1:43:16",
      "until": "1:43:50",
      "text": "Type 3 in the Q&A if you understand: all 6 fast-action bonuses.. over $7,000 in value.. are for everyone who joins during THIS session. Lock yours in\n>> https://oneorderaway.com/now"
    },
    {
      "code": "BOTTOM-RIGHT-DM-LINK-1",
      "at": "1:43:52",
      "until": "1:44:29"
    },
    {
      "code": "RIGHT-PANEL-JOIN-1",
      "at": "1:45:00",
      "stay": 37,
      "until": "1:45:37"
    },
    {
      "code": "BOTTOM-RIGHT-DM-LINK-2",
      "at": "1:45:42",
      "until": "1:46:29",
      "text": "🎉 Congratulations David, Jennifer, James, Melissa, Carlos, Mary, Ben, Kent, Joy, Juan, Dina, Jeff, Damon, Devin, Jon and Ernest!"
    },
    {
      "code": "TOP-BANNER-BONUSES-1",
      "at": "1:46:22",
      "until": "1:47:26"
    },
    {
      "code": "TOP-RIGHT-PRICE-1",
      "at": "1:46:34",
      "until": "1:47:19"
    },
    {
      "code": "BOTTOM-RIGHT-DM-LINK-2",
      "at": "1:47:34",
      "until": "1:48:13",
      "text": "Ready to join the High Ticket Accelerator? Claim your $5,000 OFF discount + 365-Day GUARANTEE + 6 Fast-Action Bonuses + Kevin O'Leary's Special Bonus + FREE Resort Stay now"
    },
    {
      "code": "RIGHT-PANEL-REASONS-1",
      "at": "1:48:18",
      "stay": 39,
      "until": "1:48:57"
    },
    {
      "code": "OFFER-CARD-2",
      "at": "1:48:38",
      "until": "1:52:54"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "1:49:06",
      "until": "1:49:46",
      "text": "⏰ The clock is ON. Your $5,000 OFF discount, all 6 fast-action bonuses and your FREE resort stay are yours when you join before it hits zero. Go to this link now\n>> https://oneorderaway.com/now"
    },
    {
      "code": "RIGHT-PANEL-SEAT-1",
      "at": "1:49:48",
      "stay": 26,
      "until": "1:50:14"
    },
    {
      "code": "TOP-BANNER-SPOTS-1",
      "at": "1:50:20",
      "until": "1:51:24",
      "count": 63
    },
    {
      "code": "BOTTOM-RIGHT-DM-LINK-2",
      "at": "1:50:59",
      "until": "1:51:36",
      "text": "The moment you join, {NAME} 👇\n✅ Instant access to EVERYTHING, today\n✅ The AI software suite, unlocked\n✅ My team starts on your custom 7-day plan right away"
    },
    {
      "code": "BOTTOM-RIGHT-COMPARE-1",
      "at": "1:52:00",
      "until": "1:52:45"
    },
    {
      "code": "TOP-BANNER-DISCOUNT-1",
      "at": "1:52:34",
      "until": "1:53:41"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "1:52:50",
      "until": "1:53:31",
      "text": "The biggest adversary you have is HESITATION.. listen to Kevin on this one, {NAME} 🦈 And when you're ready, here's your link\n>> https://oneorderaway.com/now"
    },
    {
      "code": "BOTTOM-RIGHT-DM-LINK-2",
      "at": "1:53:36",
      "until": "1:54:23",
      "text": "🎉 Matthew, Tammy, Eric, Jay, Keri, Brendan, Marci, Josh and Rafael recently joined.. and our team went to work for them right away."
    },
    {
      "code": "OFFER-CARD-2",
      "at": "1:53:44",
      "until": "1:58:16"
    },
    {
      "code": "RIGHT-PANEL-NEW-MEMBERS-1",
      "at": "1:54:28",
      "stay": 29,
      "until": "1:54:57"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "1:55:02",
      "until": "1:55:42",
      "text": "🎉 Congratulations Terry, Zane, Luis, Nadja, Paul and Timothy.. Kort and Stephen in the UK.. Lauri in Fort Myers.. Patrick in Texas.. and Ethan all the way from AUSTRALIA 🌎 Here's the link to join them\n>> https://oneorderaway.com/now"
    },
    {
      "code": "TOP-BANNER-MESSAGE-1",
      "at": "1:55:27",
      "until": "1:56:31",
      "text": "{NAME}, we'd love to work with you. | Your $5,000 off is on. Come join us."
    },
    {
      "code": "RIGHT-PANEL-OFFER-1",
      "at": "1:56:20",
      "stay": 39,
      "until": "1:56:59"
    },
    {
      "code": "BOTTOM-RIGHT-SPOTS-1",
      "at": "1:57:04",
      "until": "1:57:49",
      "count": 54
    },
    {
      "code": "BOTTOM-RIGHT-DM-LINK-2",
      "at": "1:58:46",
      "until": "1:59:00",
      "text": "The next name on that board could be YOURS 🔥"
    },
    {
      "code": "TOP-RIGHT-NOTES-1",
      "at": "1:59:02",
      "until": "1:59:47"
    },
    {
      "code": "OFFER-CARD-2",
      "at": "1:59:08",
      "until": "2:02:28"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "2:00:35",
      "until": "2:01:14",
      "text": "Join TODAY for as low as $995 (instead of $6,000) 👇\n✅ All 6 fast-action bonuses\n✅ The 365-day guarantee\n✅ Your FREE resort stay\n✅ Kevin O'Leary's Special Bonus\nGet it all before this session ends\n>> https://oneorderaway.com/now"
    },
    {
      "code": "TOP-BANNER-DISCOUNT-2",
      "at": "2:01:12",
      "until": "2:02:14"
    },
    {
      "code": "BOTTOM-RIGHT-DM-LINK-2",
      "at": "2:01:45",
      "until": "2:02:22",
      "text": "Have a question before you join, {NAME}? 💬 Type it in the Q&A. I'm answering the BIG ones right now.. racing the clock."
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "2:02:24",
      "until": "2:03:04",
      "text": "🎉 Welcome in, Thomas, Sylvia, William, Anthony, Lori, Brandon, Natalie, Chris and Wendy! Join them to claim your $5,000 OFF discount + 365-Day GUARANTEE + 6 Fast-Action Bonuses + Kevin O'Leary's Special Bonus + FREE Resort Stay now.\n>> https://oneorderaway.com/now"
    },
    {
      "code": "OFFER-CARD-1",
      "at": "2:03:02",
      "until": "2:06:14"
    },
    {
      "code": "RIGHT-PANEL-SPOTS-2",
      "at": "2:03:36",
      "stay": 38,
      "until": "2:04:14",
      "count": 47
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "2:04:40",
      "until": "2:05:16",
      "text": "No following. No dancing on TikTok 😄 We put your store in front of people who ALREADY want to buy.\nStart here\n>> https://oneorderaway.com/now"
    },
    {
      "code": "BOTTOM-RIGHT-DM-LINK-2",
      "at": "2:06:10",
      "until": "2:06:44",
      "text": "The program keeps getting better every single month 📈 Join once.. and you get every update."
    },
    {
      "code": "RIGHT-PANEL-SPOTS-3",
      "at": "2:07:10",
      "stay": 45,
      "until": "2:07:55",
      "count": 41
    },
    {
      "code": "OFFER-CARD-2",
      "at": "2:07:20",
      "until": "2:10:48"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "2:08:17",
      "until": "2:08:40",
      "text": "🎉 Karen, Peter, John, Adam, Kim, Patricia and Lauren.. you're IN! Go to this link to join them\n>> https://oneorderaway.com/now"
    },
    {
      "code": "BOTTOM-RIGHT-DM-LINK-2",
      "at": "2:08:42",
      "until": "2:09:20",
      "text": "💧 {NAME}, quick water break for me. Listen to these members.. someone in their corner every step of the way. I want that for YOU too. Join us right here:"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "2:09:52",
      "until": "2:10:26",
      "text": "🎉 While Brook grabbed some water, even MORE of you joined: Eleanor, Scott, Jenny, Gavin, Charles, Barbara, Michael.. and Christian, all the way from NORWAY! Here's the link to join them\n>> https://oneorderaway.com/now"
    },
    {
      "code": "TOP-BANNER-LINK-1",
      "at": "2:10:27",
      "until": "2:11:31"
    },
    {
      "code": "BOTTOM-RIGHT-DM-LINK-2",
      "at": "2:10:48",
      "until": "2:11:25",
      "text": "Want to hear from Jack and Joel.. 2 brothers whose first 2 online businesses FAILED before they found this model? Type YES in the Q&A! 🙌"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "2:11:50",
      "until": "2:12:26",
      "text": "About $5 MILLION in sales.. then they SOLD both businesses 🤯 That's Jack and Joel. (Not typical.)\nLearn from them here\n>> https://oneorderaway.com/now"
    },
    {
      "code": "OFFER-CARD-2",
      "at": "2:12:00",
      "until": "2:14:20"
    },
    {
      "code": "BOTTOM-RIGHT-DM-JOIN-1",
      "at": "2:12:56",
      "until": "2:13:32",
      "text": "Kevin got you over $5,000 off 🦈 And my 365-day guarantee means the risk is on me, not you. Come join us:"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "2:15:09",
      "until": "2:15:38",
      "text": "Hear what Joel just said? One of our members came back for a SECOND shot.. and built his store to about $100,000 a MONTH in revenue 🔥 Join us here\n>> https://oneorderaway.com/now"
    },
    {
      "code": "OFFER-CARD-2",
      "at": "2:15:20",
      "until": "2:19:08"
    },
    {
      "code": "RIGHT-PANEL-NEW-WAY-1",
      "at": "2:15:40",
      "stay": 34,
      "until": "2:16:14"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "2:16:52",
      "until": "2:17:32",
      "text": "🎉 Welcome in, Jason, Linda, Mark, Rebecca, Joseph, Melanie, Steven, Christine and Dylan! Not a product expert? 20 MINUTES with AI and you can know more than 99% of people. Here's the link to click & join\n>> https://oneorderaway.com/now"
    },
    {
      "code": "TOP-RIGHT-AI-1",
      "at": "2:18:08",
      "until": "2:18:38"
    },
    {
      "code": "BOTTOM-RIGHT-DM-LINK-2",
      "at": "2:19:04",
      "until": "2:19:44",
      "text": "\"Team is everything.\" That's KEVIN O'LEARY 🔥 And growing with THIS model? He says it \"is gonna be a lot easier than it was for me 20 years ago.\" Get OUR team behind you"
    },
    {
      "code": "TOP-BANNER-CHECKS-1",
      "at": "2:19:50",
      "until": "2:20:54"
    },
    {
      "code": "OFFER-CARD-2",
      "at": "2:20:08",
      "until": "2:24:44"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "2:20:41",
      "until": "2:21:20",
      "text": "You don't just get OUR team.. you get KEVIN O'LEARY too 🙌 A private fireside chat where he goes DEEPER on how to grow THIS business. Go to this link now\n>> https://oneorderaway.com/now"
    },
    {
      "code": "TOP-RIGHT-NOTICE-1",
      "at": "2:21:50",
      "until": "2:22:35"
    },
    {
      "code": "TOP-RIGHT-SPOTS-2",
      "at": "2:23:20",
      "until": "2:23:47",
      "count": 33
    },
    {
      "code": "BOTTOM-RIGHT-DM-LINK-2",
      "at": "2:24:01",
      "until": "2:24:38",
      "text": "🎉 Welcome to the family, Elton, Debra, Wilfredo, Jeffrey, Allan, Manny and Pam! Joined? Type I JUST JOINED in the Q&A. Still joining? Type IN PROCESS. Next up could be YOU"
    },
    {
      "code": "RIGHT-PANEL-DEADLINE-2",
      "at": "2:24:40",
      "stay": 45,
      "until": "2:25:25",
      "timer": "59:36"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "2:25:30",
      "until": "2:26:07",
      "text": "AI that finds your product, builds your store, makes your ads AND helps with customers 🤖 FREE for 6 months.\nUnlock it here\n>> https://oneorderaway.com/now"
    },
    {
      "code": "TOP-BANNER-DEADLINE-2",
      "at": "2:25:40",
      "until": "2:26:44",
      "timer": "58:36"
    },
    {
      "code": "OFFER-CARD-2",
      "at": "2:25:40",
      "until": "2:29:08"
    },
    {
      "code": "BOTTOM-RIGHT-DM-PRICE-1",
      "at": "2:26:12",
      "until": "2:26:57",
      "timer": "58:04"
    },
    {
      "code": "BOTTOM-RIGHT-DM-LINK-2",
      "at": "2:27:59",
      "until": "2:28:38",
      "text": "I'll take on ALL the risk, {NAME} 🛡️ Do the bare minimum in the next 365 days.. and if it hasn't worked, I send back every penny PLUS $500. Lock in your spot:"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "2:29:04",
      "until": "2:29:40",
      "text": "🎉 Jonathan, Megan, Robert, Alexander, Abigail, Samuel, Debbie, Trevor and Pamela are IN! Here's the link to join them\n>> https://oneorderaway.com/now"
    },
    {
      "code": "OFFER-CARD-DEADLINE-1",
      "at": "2:29:40",
      "until": "2:33:58",
      "timer": "54:36"
    },
    {
      "code": "RIGHT-PANEL-DEADLINE-4",
      "at": "2:30:40",
      "stay": 45,
      "until": "2:31:25",
      "timer": "53:36"
    },
    {
      "code": "BOTTOM-RIGHT-DM-LINK-2",
      "at": "2:31:30",
      "until": "2:32:04",
      "text": "Your first sale pays you TWICE, {NAME} 🔥 You keep the profit.. and I send you a $1,000 Golden Rebate on top. Only when you join before this session ends:"
    },
    {
      "code": "TOP-RIGHT-DEADLINE-2",
      "at": "2:32:30",
      "until": "2:33:06",
      "timer": "51:46"
    },
    {
      "code": "TOP-BANNER-DEADLINE-3",
      "at": "2:33:44",
      "until": "2:34:48",
      "timer": "50:32"
    },
    {
      "code": "BOTTOM-RIGHT-SPOTS-2",
      "at": "2:33:56",
      "until": "2:34:31",
      "count": 27
    },
    {
      "code": "OFFER-CARD-2",
      "at": "2:34:05",
      "until": "2:38:36"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "2:34:54",
      "until": "2:35:10",
      "text": "Everything Brook just walked through.. yours for as low as $995, thanks to Kevin 🎁 Join before this session ends\n>> https://oneorderaway.com/now"
    },
    {
      "code": "BOTTOM-RIGHT-DM-WAIT-1",
      "at": "2:35:12",
      "until": "2:36:01",
      "timer": "49:04"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "2:36:06",
      "until": "2:36:42",
      "text": "🎉 CONGRATULATIONS Jarrod, Keith, Britaney, Sheila, Jake, Ronald, Shannon and Mitchell! The clock is ticking ⏰ Who's next? Join them here\n>> https://oneorderaway.com/now"
    },
    {
      "code": "RIGHT-PANEL-DEADLINE-1",
      "at": "2:37:12",
      "stay": 39,
      "until": "2:37:51",
      "timer": "47:04"
    },
    {
      "code": "BOTTOM-RIGHT-DM-LINK-2",
      "at": "2:38:11",
      "until": "2:38:30",
      "text": "I tried to do it alone, {NAME}. I failed 13 times 😔 You don't have to do it that way:"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "2:38:32",
      "until": "2:39:13",
      "text": "3 doors in front of you 🚪 Door #3 is where you do this WITH us. The exact system. Our team in your corner. You can say \"one day\".. or make TODAY day one. Walk through it here\n>> https://oneorderaway.com/now"
    },
    {
      "code": "TOP-TAG-DEADLINE-1",
      "at": "2:39:16",
      "until": "3:09:16",
      "timer": "45"
    },
    {
      "code": "RIGHT-PANEL-NEW-MEMBERS-2",
      "at": "2:39:44",
      "stay": 28,
      "until": "2:40:12"
    },
    {
      "code": "OFFER-CARD-2",
      "at": "2:39:50",
      "until": "2:44:16"
    },
    {
      "code": "BOTTOM-RIGHT-DM-LINK-2",
      "at": "2:40:51",
      "until": "2:41:23",
      "text": "🎉 Yoseph, Remi, Quinton, Bob, Sandra, Zachary and Alex.. WELCOME in! Want to meet the team who'll be in YOUR corner too? Type YES in the Q&A!"
    },
    {
      "code": "TOP-RIGHT-DEADLINE-1",
      "at": "2:41:36",
      "until": "2:42:12",
      "timer": "42:40"
    },
    {
      "code": "TOP-BANNER-DEADLINE-1",
      "at": "2:42:35",
      "until": "2:43:42",
      "timer": "41:41"
    },
    {
      "code": "BOTTOM-RIGHT-DM-DEADLINE-2",
      "at": "2:43:00",
      "until": "2:43:37",
      "timer": "41:16"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "2:44:17",
      "until": "2:45:04",
      "text": "Our team genuinely CARES 💛 150+ people with ONE job: helping YOU win. We're here for you every step of the way. Get our team in your corner\n>> https://oneorderaway.com/now"
    },
    {
      "code": "RIGHT-PANEL-DEADLINE-6",
      "at": "2:45:06",
      "stay": 30,
      "until": "2:45:36",
      "timer": "39:10"
    },
    {
      "code": "OFFER-CARD-2",
      "at": "2:45:16",
      "until": "2:49:40"
    },
    {
      "code": "BOTTOM-RIGHT-DM-LINK-2",
      "at": "2:46:02",
      "until": "2:46:47",
      "text": "Can someone with ZERO experience really do this? Coach Rachel: \"Absolutely.\" 💛 Come join us"
    },
    {
      "code": "RIGHT-PANEL-DEADLINE-5",
      "at": "2:46:52",
      "stay": 26,
      "until": "2:47:18",
      "timer": "37:24"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "2:47:51",
      "until": "2:48:38",
      "text": "She set it up at the END of her day.. and woke up to a SALE for her student 😮 That's Coach Oumayma. (Not typical.)\nGet our coaches in your corner\n>> https://oneorderaway.com/now"
    },
    {
      "code": "BOTTOM-RIGHT-DM-LINK-2",
      "at": "2:48:40",
      "until": "2:49:10",
      "text": "Hi {NAME} 👋 What question can we answer to help YOU join us? Type it in the Q&A and let us know! And here's your link:"
    },
    {
      "code": "TOP-RIGHT-DEADLINE-3",
      "at": "2:49:36",
      "until": "2:50:19",
      "timer": "34:40"
    },
    {
      "code": "BOTTOM-RIGHT-DM-LINK-2",
      "at": "2:50:50",
      "until": "2:51:31",
      "text": "🎉 Congratulations to everyone who recently joined: Catherine, Calvin, Brenda, Curtis, Daniel, Adrienne, Nicholas, Margaret, Joshua, Lindsey, Larry and Martha! Claim your $5,000 OFF discount + 365-Day GUARANTEE + 6 Fast-Action Bonuses + Kevin O'Leary's Special Bonus + FREE Resort Stay now."
    },
    {
      "code": "OFFER-CARD-2",
      "at": "2:50:51",
      "until": "2:55:28"
    },
    {
      "code": "TOP-BANNER-BONUSES-2",
      "at": "2:51:38",
      "until": "2:52:42"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "2:53:21",
      "until": "2:53:36",
      "text": "Roger built cabinet doors for a living 🚪 Then he did $55,000 in sales in ONE month and went full time. (Top result, not typical.)\nStart YOUR story here\n>> https://oneorderaway.com/now"
    },
    {
      "code": "BOTTOM-RIGHT-SPOTS-3",
      "at": "2:53:39",
      "until": "2:54:16",
      "count": 19
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "2:54:18",
      "until": "2:54:54",
      "text": "30 MINUTES LEFT ⏰ Join the High Ticket Accelerator and claim your $5,000 OFF discount + 365-Day Guarantee + 6 Fast-Action Bonuses + FREE Resort Stay\n>> https://oneorderaway.com/now"
    },
    {
      "code": "RIGHT-PANEL-DEADLINE-3",
      "at": "2:55:24",
      "stay": 30,
      "until": "2:55:54",
      "timer": "28:52"
    },
    {
      "code": "OFFER-CARD-1",
      "at": "2:56:04",
      "until": "2:59:12"
    },
    {
      "code": "BOTTOM-RIGHT-SPOTS-4",
      "at": "2:56:20",
      "until": "2:57:05",
      "count": 16
    },
    {
      "code": "BOTTOM-RIGHT-DM-LINK-2",
      "at": "2:57:42",
      "until": "2:58:18",
      "text": "What's holding you back, {NAME}? 💬 Type it in the Q&A right now. I'm about to go through the BIGGEST ones."
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "2:59:08",
      "until": "2:59:45",
      "text": "🎉 Welcome in, Gary, Christina, Kyle, Todd, Jodi, Cody, Laurie, Greg and Jim! So happy to have you with us. Here's the link to join them\n>> https://oneorderaway.com/now"
    },
    {
      "code": "OFFER-CARD-2",
      "at": "2:59:57",
      "until": "3:04:24"
    },
    {
      "code": "BOTTOM-RIGHT-DM-DEADLINE-1",
      "at": "3:00:14",
      "until": "3:00:53",
      "timer": "24:02"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "3:01:30",
      "until": "3:02:06",
      "text": "Andre, Kellie, Marvin, Jana, Eli and Nathaniel recently joined 🙌 Everything on your screen is still YOURS. Go here\n>> https://oneorderaway.com/now"
    },
    {
      "code": "TOP-BANNER-DEADLINE-4",
      "at": "3:02:20",
      "until": "3:03:24",
      "timer": "21:56"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "3:03:02",
      "until": "3:03:39",
      "text": "How many programs have Kevin O'Leary on their workshop? ZERO. \"We're the only one.\" 🦈 4+ years of growth. 3,000+ five-star reviews on Trustpilot. Join here\n>> https://oneorderaway.com/now"
    },
    {
      "code": "BOTTOM-RIGHT-DM-LINK-2",
      "at": "3:04:20",
      "until": "3:04:58",
      "text": "About 20 minutes to go, {NAME} ❤️ I'd love for you to join us so we can help YOU get started. My team is right beside you from day one:"
    },
    {
      "code": "OFFER-CARD-2",
      "at": "3:05:24",
      "until": "3:09:50"
    },
    {
      "code": "BOTTOM-RIGHT-DM-LINK-3",
      "at": "3:05:40",
      "until": "3:06:25",
      "timer": "18:36"
    },
    {
      "code": "RIGHT-PANEL-SPOTS-4",
      "at": "3:06:44",
      "stay": 33,
      "until": "3:07:17",
      "count": 11
    },
    {
      "code": "BOTTOM-RIGHT-DM-LINK-2",
      "at": "3:08:15",
      "until": "3:08:54",
      "text": "🎉 Welcome in, Glyn, Andrea, Derek, Steve, Graham, Tyler and Frank! About 15 MINUTES to go.. what can we do to help YOU join us today? Let us know in the Q&A 💬"
    },
    {
      "code": "TOP-TAG-DEADLINE-2",
      "at": "3:09:16",
      "until": "3:24:16",
      "timer": "15"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "3:10:05",
      "until": "3:10:42",
      "text": "🎉 Dana, Jasper, Garrett, Kristen, Ryan, Andrew, Tracy, Teddy and Cameron.. you're IN! Stay right here.. Kevin O'Leary has one last piece of advice for YOU\n>> https://oneorderaway.com/now"
    },
    {
      "code": "OFFER-CARD-2",
      "at": "3:10:50",
      "until": "3:14:26"
    },
    {
      "code": "BOTTOM-RIGHT-DM-LINK-2",
      "at": "3:11:20",
      "until": "3:11:58",
      "text": "Veronica, Luke, Melody, Walter, Trisha, Randy, Gail and Max are IN 🎉 The workshop is ENDING SHORTLY.. and you can still get in too, for as low as $995"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "3:12:58",
      "until": "3:13:36",
      "text": "If you want what Kevin O'Leary calls \"the pursuit of personal freedom\".. his words: \"I can't think of a better time ever to start.\" 🦈 Start TODAY, right here\n>> https://oneorderaway.com/now"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "3:14:22",
      "until": "3:14:58",
      "text": "WORKSHOP CLOSING IN 10 MINUTES 👇\n✅ $5,000 OFF discount\n✅ 365-Day GUARANTEE\n✅ 6 Fast-Action Bonuses\n✅ Kevin O'Leary's Special Bonus\n✅ FREE Resort Stay\nClaim it all here\n>> https://oneorderaway.com/now"
    },
    {
      "code": "BOTTOM-RIGHT-SPOTS-5",
      "at": "3:15:30",
      "until": "3:16:15",
      "count": 5
    },
    {
      "code": "OFFER-CARD-2",
      "at": "3:15:40",
      "until": "3:20:06"
    },
    {
      "code": "BOTTOM-RIGHT-DM-LINK-2",
      "at": "3:17:02",
      "until": "3:17:39",
      "text": "I would LOVE to work with you, {NAME} ❤️ If there's a part of you that knows this is the move, trust that feeling. Here's your link:"
    },
    {
      "code": "BOTTOM-RIGHT-DM-DEADLINE-3",
      "at": "3:18:28",
      "until": "3:19:04",
      "timer": "05:48",
      "text": "Final call! Your $5,000 OFF + 6 bonuses expire when this timer hits zero:"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "3:20:02",
      "until": "3:20:40",
      "text": "LESS THAN 5 MINUTES LEFT ⌛ Brian, Janet, Susan, Dennis, Sean, Danielle, Sebastian, Alison, Bradley, Yolanda, Eugene, Jean, Roy and Misty recently joined us. Claim everything before this workshop ends\n>> https://oneorderaway.com/now"
    },
    {
      "code": "BELOW-BANNER-DEADLINE-1",
      "at": "3:20:11",
      "until": "close",
      "timer": "04:05"
    },
    {
      "code": "OFFER-CARD-2",
      "at": "3:21:06",
      "until": "3:24:16"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "3:21:26",
      "until": "3:22:06",
      "text": "WORKSHOP CLOSING: join now and you get the full High Ticket Accelerator for as low as $995, the 365-Day GUARANTEE, all 6 Fast-Action Bonuses, the Kevin O'Leary masterclass and your FREE resort stay\n>> https://oneorderaway.com/now"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "3:22:50",
      "until": "3:23:31",
      "text": "LAST CALL: Thank you so much for spending today with us ❤️ And thank you to Kevin O'Leary for being here. We really hope you join us.. we'd love to help you do this. See you inside\n>> https://oneorderaway.com/now"
    }
  ],

  /* LEAVING. Starts once the discount, guarantee, all six bonuses and the Kevin bonus have been revealed */
  exitPop: {
    from: '1:36:40',
    until: 'close',
    every: '5:00',
    onLeave: function () {
      if (typeof window.__ZM_PERFORM_LEAVE === 'function') window.__ZM_PERFORM_LEAVE();
    }
  },

  /* JOINED POP on real chats. Put the tag at the end of the chat text in EverWebinar. The tag is never seen */
  joins: { off: true, tag: '[IN]', wait: 3, name: '', text: '' }
};
if (window.RoomKit && window.RoomKit.init) window.RoomKit.init(window.ROOM_KIT_SETTINGS);

/* ROOM KIT SETTINGS, TIMES COME FROM EVERWEBINAR : Impact Clients / Richard Yu / AI Arbitrage Method Workshop
   This is the only file you edit for a project. Every line is explained right here and in the handover. */
window.ROOM_KIT_SETTINGS = {
  id: 'ic-ai-arbitrage',
  enabled: true,
  motion: 'always',
  assets: 'https://cdn.jsdelivr.net/gh/amplifydig/ew-room-kit-cdn@v3.2.12/', // web address of the hosted "dist" folder, ending in /

  /* ============ SWAP THESE FOR EVERY PROJECT ============ */
  attendee: {
    firstName: function () {
      return (typeof window.__ZM_GET_VIEWER_NAME === 'function' && window.__ZM_GET_VIEWER_NAME()) || '{NAME}';
    }
  },
  program: 'AI Arbitrage Blueprint',            // 2. program name
  workshop: 'AI Arbitrage Method Workshop',     // 3. workshop name
  host: {
    name: 'Richard Yu',                         // 4. host name on the direct messages
    photo: 'assets/client/richard-yu/host.webp' // 5. host image. Square, 200 x 200 or bigger
  },
  link: 'https://www.impactclients.co/save',    // 6. buy link behind every button
  offer: {
    stackImage: 'assets/client/richard-yu/offer-stack.webp', // 7. offer stack image. See-through background, about 900 wide
    discount: '$2,000 OFF',                     // 8. amount off
    guaranteeDays: 90,                          // 9. guarantee days
    bonuses: ['Green Light Approvals', '$1,000 Commission Match', 'Profit Boosters Masterclass', '12 Weeks Of Coaching Clinics', '1-On-1 Tax Savings Call', '$20M Case Study Vault'],
                                                // 10. bonus names in order. The panels number them 1, 2, 3 by themselves
    gift: {
      type: 'box',
      name: 'Mystery Box',
      tagImage: {
        desktop: 'assets/client/richard-yu/mystery-box-tag-desktop.webp',
        phone: 'assets/client/richard-yu/mystery-box-tag-phone.webp'
      }
    },                                          // 11. 'ticket' + 'Golden Ticket'. Swaps every gift piece
    spots: 50,                                  // 12. REAL number of spots. 0 = the spots pieces never show
    spotsLeft: 22,                              // 13. REAL number left. You can also type it in the tag
    spotsColors: ['#3a3d4a', '#12141d', '#000000'], // the big number on TOP-RIGHT-SPOTS-1: top, middle, bottom color
    priceWords: 'just',                         // 14. the words before today's price. 'just' when there is one price
    priceNow: '$1,997',                         // 15. today's price
    priceFull: '$4,000',                        // 16. the price after the workshop
    goneLater: 'The guarantee is gone',         // 17. one more thing they lose if they wait, like 'The guarantee is gone'. Must be true
    bonusValue: '$7,288',                       // 18. what all bonuses are worth together, like '$7,088'. Empty = no value is shown
    codes: [{ what: '$2,000 off' }, { what: '6 bonuses' }, { what: 'Mystery Box' }], // 19. codes on the order page, up to 3
    showCodeNames: false,                       // the 3 codes banner says Applied next to each one. true = it shows the code names instead
    linkText: '',                               // 20. how the link reads on the pieces. Empty = the buy link without https
    words: {
      steps: [['Pick', 'A product that', 'already sells'], ['Generate', 'The site and clips', 'with AI'], ['Share', 'The clips and', 'find buyers'], ['Scale', 'What works,', 'again and again']],
      noNeed: [['A product', 'i_prod'], ['Experience', 'i_exp'], ['Tech skills', 'i_tech'], ['Ad spend', 'i_ads'], ['Being on camera', 'i_cam']],
      allYouNeed: 'You + AI',
      time: ['Just 30 minutes', 'a day'],
      ai: ['AI does up to', '90% of the work'],
      includes: ['The full program', 'Allen AI', '12 weeks of calls', '6 free bonuses', '90-day guarantee']
    }
  },

  /* COLORS (optional) */
  brand: {
    name: 'IMPACT CLIENTS',
    colors: { main: '#ff7a1a', dark: '#4a1a02', light: '#ffd6b0' },
    button: { light: '#ffe566', main: '#ffb400', dark: '#9a5f00', text: '#1a1200' }
  },

  /* THE CLOCK. Times are minutes into the webinar video */
  clock: {
    open: '1:22:47',
    close: '2:33:54',
    timerEnd: '2:33:53.8',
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
      "at": "0:00:20",
      "until": "0:01:40",
      "text": "Hey {NAME}, WELCOME to the AI Arbitrage Method Workshop! 👋 Today I'm showing you a brand new, beginner-friendly way to build a potential online income stream from home.. with AI doing up to 90% of the work.\nAudio up, tabs closed, pen and paper ready ✍️"
    },
    {
      "code": "RIGHT-PANEL-WELCOME-1",
      "at": "0:02:06",
      "stay": 12,
      "until": "0:02:18"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "0:02:38",
      "until": "0:03:11",
      "text": "Richard just got us started 🎉 Quick sound check 🔊 Can you hear him OK, {NAME}? Type YES in the Q&A!"
    },
    {
      "code": "BOTTOM-RIGHT-DM-HELLO-1",
      "at": "0:04:08",
      "until": "0:04:50",
      "text": "{NAME}, does this sound a little too good to be true? 🤯 I thought the same thing. In a few minutes I'm logging into my account right in front of you."
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "0:05:20",
      "until": "0:05:56",
      "text": "3 questions get answered today 👇\n1) Does it actually work?\n2) Could YOU actually do it?\n3) Is it even worth doing?\nIf it's 3 for 3, you'd be crazy to walk away. Agree? Type YES in the Q&A!"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "0:06:00",
      "until": "0:06:30",
      "text": "❤️ Just for showing up today, a meal is being donated to someone in need on YOUR behalf. That's 25,000+ meals from this community. Thank YOU!"
    },
    {
      "code": "RIGHT-PANEL-STAY-1",
      "at": "0:06:34",
      "stay": 12,
      "until": "0:06:46"
    },
    {
      "code": "TOP-TAG-STAY-1",
      "at": "0:07:10",
      "until": "1:21:33"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "0:07:23",
      "until": "0:08:29",
      "text": "🎁 Your Mystery Box has 2 gifts inside, {NAME}. One is for EVERYONE here.. and the second one is much BIGGER. Staying until the END to open it? Type YES in the Q&A!"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "0:08:33",
      "until": "0:09:03",
      "text": "Write this down ✍️ You sell digital products that ALREADY exist.. and AI does up to 90% of the work.\n❌ No product of your own\n❌ No tech skills\n❌ No ad spend\n❌ No showing your face"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "0:09:07",
      "until": "0:09:38",
      "text": "Want to watch Richard log in and show you the $21 MILLION? 👀 Type YES in the Q&A!"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "0:10:42",
      "until": "0:11:16",
      "text": "He hit REFRESH.. $21 MILLION 🤯 Not typical, but 100% REAL. And that's only the warm up. Today is about YOUR number."
    },
    {
      "code": "BOTTOM-RIGHT-DM-HELLO-1",
      "at": "0:13:12",
      "until": "0:13:56",
      "text": "Ever done ALL the work.. and it still didn't work? 🙋 I failed at 4 businesses by age 20 before I found the right one. Been there too? Type ME in the Q&A!"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "0:15:38",
      "until": "0:16:16",
      "text": "$900 MILLION a day 🤯 That's what people ALREADY spend on digital products. It was never about rowing harder.. it's about being in the RIGHT boat."
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "0:16:58",
      "until": "0:17:40",
      "text": "Over HALF A MILLION in sales in 8 months 🤯 No followers. No ads. No employees. And your route is even SIMPLER.. you don't have to make a product at all."
    },
    {
      "code": "BOTTOM-RIGHT-DM-HELLO-1",
      "at": "0:20:34",
      "until": "0:21:04",
      "text": "That $350,000 check wiped out my parents' ENTIRE mortgage 🙏 {NAME}, who would YOU do that for?"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "0:21:57",
      "until": "0:22:36",
      "text": "What's YOUR why, {NAME}? 💭 Firing your boss? Paying off debt? Being there for your kids? Type it in the Q&A right now.. Richard is bringing it back later!"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "0:22:40",
      "until": "0:23:05",
      "text": "The whole method in 4 simple steps 📝\n1) PICK a product that's already selling\n2) GENERATE everything with AI\n3) SHARE it, the algorithm finds the buyers\n4) SCALE what's working\nGot all 4? Type YES in the Q&A!"
    },
    {
      "code": "RIGHT-PANEL-STEP-1",
      "at": "0:23:16",
      "stay": 15,
      "until": "0:23:31"
    },
    {
      "code": "TOP-RIGHT-TOO-LATE-1",
      "at": "0:24:05",
      "until": "0:24:23"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "0:26:00",
      "until": "0:26:30",
      "text": "Want to find a winning product together, right now? 🔎 Type YES in the Q&A!"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "0:26:48",
      "until": "0:27:27",
      "text": "ONE sale = $177 to YOU 🤯 You didn't make the product. You don't deliver it. You never touch customer service. The hard part is already DONE."
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "0:27:40",
      "until": "0:28:12",
      "text": "Step #1.. DONE in 3 clicks ✅ Could YOU pick a product like that? Type YES in the Q&A!"
    },
    {
      "code": "RIGHT-PANEL-FREEDOM-1",
      "at": "0:29:48",
      "stay": 16,
      "until": "0:30:04"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "0:31:08",
      "until": "0:31:32",
      "text": "Question #1.. does it actually WORK?\n✅ $21 MILLION in Richard's own account\n✅ A $349 BILLION a year industry\n✅ Products that are ALREADY selling\nThat's 1 of 3! Agree? Type YES in the Q&A!"
    },
    {
      "code": "RIGHT-PANEL-STEP-2",
      "at": "0:31:46",
      "stay": 15,
      "until": "0:32:01"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "0:32:54",
      "until": "0:33:33",
      "text": "Want to watch AI build a complete website in under 60 SECONDS? 🤖 No coding. No designer. No tech skills. Type a big YES in the Q&A!"
    },
    {
      "code": "TOP-BANNER-STEPS-1",
      "at": "0:34:00",
      "until": "0:35:05"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "0:35:17",
      "until": "0:35:47",
      "text": "REAL person or AI? 🤔 Go with your gut.. type REAL or AI in the Q&A!"
    },
    {
      "code": "RIGHT-PANEL-NEW-WAY-1",
      "at": "0:36:00",
      "stay": 16,
      "until": "0:36:16"
    },
    {
      "code": "BOTTOM-RIGHT-DM-HELLO-1",
      "at": "0:37:22",
      "until": "0:37:58",
      "text": "No camera. No editing. No showing your face 🎬 Want to watch me make an AI video right now? Type YES in the Q&A!"
    },
    {
      "code": "TOP-BANNER-NEXT-1",
      "at": "0:38:10",
      "until": "0:38:55"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "0:41:07",
      "until": "0:41:42",
      "text": "An AI monk. A $49 ebook. $30,000 to $50,000 a MONTH 🤯 And the owner never shows his face. (Not typical, but this is what's possible.)"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "0:41:46",
      "until": "0:42:28",
      "text": "Under 600 followers. Over $10,000 in sales. ZERO face on camera 🤯 Lilla did it with a full-time job. (Not typical.) Want to hear how? Type YES in the Q&A!"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "0:44:42",
      "until": "0:45:24",
      "text": "Lilla's first 3 months 👇\nFirst 23 days: her first sale\nMonth 2: her first $1,000\nMonth 3: $10,000 with just 600 followers\nYou don't need a big audience! (Not typical.)"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "0:47:11",
      "until": "0:47:44",
      "text": "\"I would rather you try.. than wonder for the rest of your life, what if?\" 💛 That's Lilla, talking to YOU."
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "0:48:08",
      "until": "0:48:34",
      "text": "Question #2.. could YOU actually do it?\n✅ Zero experience needed\n✅ Zero followers needed\n✅ Zero face on camera\nThat's 2 of 3! Believe you can? Type YES in the Q&A!"
    },
    {
      "code": "RIGHT-PANEL-STEP-3",
      "at": "0:48:46",
      "stay": 15,
      "until": "0:49:01"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "0:50:06",
      "until": "0:50:48",
      "text": "Zero followers? That's your ADVANTAGE 🔥 New accounts are getting priority reach.. and the algorithm finds your buyers for FREE. See how powerful this is? Type YES in the Q&A!"
    },
    {
      "code": "RIGHT-PANEL-STEP-4",
      "at": "0:51:16",
      "stay": 15,
      "until": "0:51:31"
    },
    {
      "code": "BOTTOM-RIGHT-DM-HELLO-1",
      "at": "0:52:50",
      "until": "0:53:23",
      "text": "Too old? Not techy? No time? ⚡ I'm answering the BIG questions right now, racing the clock. Listen for YOURS, {NAME}!"
    },
    {
      "code": "RIGHT-PANEL-EXCUSES-1",
      "at": "0:54:36",
      "stay": 18,
      "until": "0:54:54"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "0:55:54",
      "until": "0:56:31",
      "text": "Got a question of your own? ✍️ Type it in the Q&A right now. The more specific you are, the better we can help YOU!"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "0:58:38",
      "until": "0:59:34",
      "text": "3 for 3! 🔥\n✅ It WORKS\n✅ YOU can do it\n✅ It's WORTH doing\nFrom anywhere in the world, in your spare time. Agree? Type YES in the Q&A!"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "0:59:38",
      "until": "1:00:13",
      "text": "$30 MILLION more.. in under 18 months 🤯 Want to see the account Richard hasn't shown you yet? Type YES in the Q&A!"
    },
    {
      "code": "RIGHT-PANEL-DONT-GO-1",
      "at": "1:01:12",
      "stay": 16,
      "until": "1:01:28"
    },
    {
      "code": "BOTTOM-RIGHT-DM-HELLO-1",
      "at": "1:01:50",
      "until": "1:03:10",
      "text": "{NAME}, everyone you've seen today is a totally normal person. But they all had ONE unfair advantage you don't have yet. I'm about to show you what it is.. stay right here 👀"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "1:03:15",
      "until": "1:03:37",
      "text": "🎁 The BIG Mystery Box gift: 5 VIP products that pay YOU 100%. You keep the ENTIRE sale.. and it's yours when you get started today. The other gift is yours just for staying to the end!"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "1:03:41",
      "until": "1:04:08",
      "text": "Want to see the ONE unfair advantage every member you saw today had? Type YES in the Q&A! 👀"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "1:04:12",
      "until": "1:04:45",
      "text": "THIS is the unfair advantage: the AI Arbitrage Blueprint 🙌 The training. The AI tools. And real coaches right beside you."
    },
    {
      "code": "TOP-RIGHT-AI-1",
      "at": "1:05:30",
      "until": "1:05:47"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "1:07:42",
      "until": "1:08:26",
      "text": "Look at what Allen AI does FOR you 🤖\n✅ Finds your product\n✅ Builds your website\n✅ Finds the viral videos\n✅ Writes YOUR version\nFREE for 6 months when you join!"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "1:09:42",
      "until": "1:10:25",
      "text": "You're NEVER doing this alone 🤝\n✅ Custom 7-day plan, built TOMORROW\n✅ Real humans 24/7, not chatbots\n✅ Thousands of members beside you\n✅ 100 meals donated when you join ❤️"
    },
    {
      "code": "BOTTOM-RIGHT-DM-HELLO-1",
      "at": "1:11:06",
      "until": "1:11:42",
      "text": "{NAME}, stay RIGHT here 🤯 That's $13,170 in total value.. and I'm about to do something special on the price, just for this workshop."
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "1:12:38",
      "until": "1:13:48",
      "text": "$2,000 OFF for every single person on this workshop 🔥 That's HALF off the public price. Sound good, {NAME}? Type YES in the Q&A!"
    },
    {
      "code": "RIGHT-PANEL-GUARANTEE-1",
      "at": "1:13:53",
      "stay": 12,
      "until": "1:14:05"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "1:14:35",
      "until": "1:15:20",
      "text": "The risk is on RICHARD, not you 🛡️\nPick 3 products, launch your AI website and post 36 clips in 90 days. Not on pace to make your investment back? Up to a FULL extra year of coaching.. or your money back.\nIs that FAIR? Type YES in the Q&A!"
    },
    {
      "code": "RIGHT-PANEL-BONUS-1",
      "at": "1:15:27",
      "stay": 12,
      "until": "1:15:39"
    },
    {
      "code": "RIGHT-PANEL-BONUS-2",
      "at": "1:16:01",
      "stay": 12,
      "until": "1:16:13"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "1:16:33",
      "until": "1:16:52",
      "text": "Make your first $1,000 in commissions.. and Richard MATCHES it 🤯 That's another $1,000 sent to YOU. Your entire investment, back. Only when you join before this session ends!"
    },
    {
      "code": "RIGHT-PANEL-BONUS-3",
      "at": "1:16:55",
      "stay": 12,
      "until": "1:17:07"
    },
    {
      "code": "RIGHT-PANEL-BONUS-4",
      "at": "1:17:26",
      "stay": 12,
      "until": "1:17:38"
    },
    {
      "code": "RIGHT-PANEL-BONUS-5",
      "at": "1:18:05",
      "stay": 12,
      "until": "1:18:17"
    },
    {
      "code": "RIGHT-PANEL-BONUS-6",
      "at": "1:18:36",
      "stay": 12,
      "until": "1:18:48"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "1:19:22",
      "until": "1:20:59",
      "text": "6 Fast-Action Bonuses.. $7,288 in value, FREE 🎁\n1) Green Light approvals\n2) $1,000 commission match\n3) Profit Boosters masterclass\n4) 12 weeks of coaching calls\n5) 1-on-1 tax savings call\n6) $20M case study vault\nOnly yours when you join before this session ends!"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "1:21:03",
      "until": "1:21:33",
      "text": "$20,448 in total value 🤯 And your link is coming in just a minute.. stay RIGHT here!"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "1:21:43",
      "until": "1:22:20",
      "text": "🎁 {NAME}, your Mystery Box is OPEN! Both gifts are on your screen right now 👀 Want the BIG one? Type YES in the Q&A!"
    },
    {
      "code": "TOP-BUTTON-1",
      "at": "1:22:47",
      "until": "close"
    },
    {
      "code": "RIGHT-PANEL-OPEN-1",
      "at": "1:22:47",
      "stay": 30,
      "until": "1:23:17",
      "catchUp": true
    },
    {
      "code": "OFFER-CARD-1",
      "at": "1:23:18",
      "until": "1:26:22"
    },
    {
      "code": "TOP-BANNER-OPEN-1",
      "at": "1:23:30",
      "until": "1:25:10"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "1:24:28",
      "until": "1:24:46",
      "text": "Type 1 in the Q&A if the page is loading for you\n>> https://www.impactclients.co/save"
    },
    {
      "code": "BOTTOM-RIGHT-DM-LINK-2",
      "at": "1:24:56",
      "until": "1:25:20",
      "text": "Type 2 in the Q&A if you see your 3 coupons already applied:\n✅ $2,000 discount\n✅ 6X bonuses\n✅ Mystery Box upgrade"
    },
    {
      "code": "RIGHT-PANEL-DISCOUNT-1",
      "at": "1:25:36",
      "stay": 30,
      "until": "1:26:06"
    },
    {
      "code": "TOP-BANNER-CODES-1",
      "at": "1:25:45",
      "until": "1:29:44"
    },
    {
      "code": "BOTTOM-RIGHT-DM-LINK-1",
      "at": "1:26:24",
      "until": "1:26:58"
    },
    {
      "code": "OFFER-CARD-2",
      "at": "1:27:07",
      "until": "1:30:34"
    },
    {
      "code": "RIGHT-PANEL-JOIN-1",
      "at": "1:27:26",
      "stay": 20,
      "until": "1:27:46"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "1:28:26",
      "until": "1:28:50",
      "text": "Type 3 in the Q&A if you understand: all 6 bonuses, over $7,000 in value, are GONE when this session ends.\nLock yours in\n>> https://www.impactclients.co/save"
    },
    {
      "code": "BOTTOM-RIGHT-DM-LINK-2",
      "at": "1:29:08",
      "until": "1:29:32",
      "text": "⏰ The clock is ON. When it hits zero, your 6 Fast-Action Bonuses and Mystery Box upgrade go with it.\nClaim yours now"
    },
    {
      "code": "RIGHT-PANEL-SEAT-1",
      "at": "1:29:54",
      "stay": 20,
      "until": "1:30:14"
    },
    {
      "code": "TOP-RIGHT-PRICE-1",
      "at": "1:30:30",
      "until": "1:31:12"
    },
    {
      "code": "TOP-BANNER-MESSAGE-1",
      "at": "1:31:00",
      "until": "1:34:01",
      "text": "{NAME}, we'd love to work with you. | Your $2,000 off is on. Come join us."
    },
    {
      "code": "OFFER-CARD-2",
      "at": "1:31:42",
      "until": "1:35:52"
    },
    {
      "code": "RIGHT-PANEL-NEW-MEMBERS-1",
      "at": "1:32:05",
      "stay": 15,
      "until": "1:32:20"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "1:32:48",
      "until": "1:33:14",
      "text": "🎉 CONGRATULATIONS Renata, Greg, Stephanie, Travis, Monica, Jorge, Felicia, Myreen, Sana, Lynette, Madhu and Timothy!\nJoined too? Type I JUST JOINED in the Q&A!\nHere's the link to join them\n>> https://www.impactclients.co/save"
    },
    {
      "code": "BOTTOM-RIGHT-DM-LINK-2",
      "at": "1:33:32",
      "until": "1:33:52",
      "text": "The moment you join, {NAME} 👇\n✅ Instant access to ALL the training\n✅ Allen AI, unlocked\n✅ Your private invite to the welcome party with me, right after this"
    },
    {
      "code": "RIGHT-PANEL-DEADLINE-2",
      "at": "1:34:14",
      "stay": 30,
      "until": "1:34:44"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "1:35:00",
      "until": "1:35:26",
      "text": "Join TODAY and you get 👇\n✅ $2,000 OFF\n✅ 6 Fast-Action Bonuses ($7,000+ value)\n✅ 90-Day Until-You-Win Success Guarantee\n✅ Mystery Box upgrade\nGet it all here\n>> https://www.impactclients.co/save"
    },
    {
      "code": "TOP-BANNER-DEADLINE-2",
      "at": "1:35:17",
      "until": "1:39:53"
    },
    {
      "code": "BOTTOM-RIGHT-DM-LINK-2",
      "at": "1:35:48",
      "until": "1:36:14",
      "text": "{NAME}, what's the ONE question between you and YES? 💬 Type it in the Q&A. I'm doing another rapid fire round right now."
    },
    {
      "code": "TOP-RIGHT-DEADLINE-2",
      "at": "1:36:36",
      "until": "1:37:16"
    },
    {
      "code": "OFFER-CARD-2",
      "at": "1:36:44",
      "until": "1:40:16"
    },
    {
      "code": "BOTTOM-RIGHT-DM-WAIT-1",
      "at": "1:37:30",
      "until": "1:38:12"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "1:38:26",
      "until": "1:38:52",
      "text": "Ready to join? 🔥 Claim your $2,000 OFF + 90-Day GUARANTEE + 6 Fast-Action Bonuses + Mystery Box upgrade.\nGet the AI Arbitrage Blueprint\n>> https://www.impactclients.co/save"
    },
    {
      "code": "RIGHT-PANEL-DEADLINE-4",
      "at": "1:39:14",
      "stay": 30,
      "until": "1:39:44"
    },
    {
      "code": "BOTTOM-RIGHT-DM-LINK-2",
      "at": "1:40:12",
      "until": "1:40:46",
      "text": "💧 {NAME}, quick water break for me. Listen to these members.. a clear plan, real support, someone in their corner every step of the way. I want that for YOU too. Join us right here:"
    },
    {
      "code": "TOP-BANNER-BONUSES-1",
      "at": "1:41:00",
      "until": "1:43:06"
    },
    {
      "code": "OFFER-CARD-2",
      "at": "1:41:16",
      "until": "1:43:26"
    },
    {
      "code": "RIGHT-PANEL-NEW-MEMBERS-2",
      "at": "1:41:46",
      "stay": 15,
      "until": "1:42:01"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "1:42:16",
      "until": "1:42:50",
      "text": "A homeschooling mom of 2.. and over $4,000 in ONE day 🤯 (Not typical.) Want to meet Priscilla? Type YES in the Q&A!\nJoin here\n>> https://www.impactclients.co/save"
    },
    {
      "code": "RIGHT-PANEL-DEADLINE-1",
      "at": "1:43:22",
      "stay": 30,
      "until": "1:43:52"
    },
    {
      "code": "OFFER-CARD-DEADLINE-1",
      "at": "1:43:58",
      "until": "1:47:30"
    },
    {
      "code": "BOTTOM-RIGHT-DM-LINK-2",
      "at": "1:44:10",
      "until": "1:44:42",
      "text": "About $9,000 her first month. $21,000 her second 🤯 (Not typical.) Was the program worth it? Priscilla: \"100%.\"\nCome join us"
    },
    {
      "code": "TOP-BANNER-DISCOUNT-1",
      "at": "1:44:53",
      "until": "1:47:27"
    },
    {
      "code": "TOP-RIGHT-NOTES-1",
      "at": "1:45:04",
      "until": "1:45:50"
    },
    {
      "code": "RIGHT-PANEL-REASONS-1",
      "at": "1:46:02",
      "stay": 20,
      "until": "1:46:22"
    },
    {
      "code": "BOTTOM-RIGHT-DM-LINK-2",
      "at": "1:46:40",
      "until": "1:47:14",
      "text": "\"What do you have to lose? You're here for a reason.\" 💛 That's Priscilla, talking to YOU."
    },
    {
      "code": "TOP-RIGHT-DEADLINE-1",
      "at": "1:47:50",
      "until": "1:48:35"
    },
    {
      "code": "OFFER-CARD-2",
      "at": "1:48:15",
      "until": "1:52:34"
    },
    {
      "code": "BOTTOM-RIGHT-DM-LINK-2",
      "at": "1:48:50",
      "until": "1:49:24",
      "text": "Got 30 minutes a day to scroll your phone? 📱 Then you have ALL the time you need for this. Start TODAY, {NAME}:"
    },
    {
      "code": "TOP-TAG-DEADLINE-1",
      "at": "1:48:54",
      "until": "2:18:54"
    },
    {
      "code": "TOP-BANNER-DEADLINE-1",
      "at": "1:49:00",
      "until": "1:53:20"
    },
    {
      "code": "RIGHT-PANEL-DEADLINE-6",
      "at": "1:49:36",
      "stay": 20,
      "until": "1:49:56",
      "timer": "44:18"
    },
    {
      "code": "BOTTOM-RIGHT-DM-PRICE-1",
      "at": "1:50:10",
      "until": "1:50:55"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "1:51:10",
      "until": "1:51:44",
      "text": "Card not going through? 💳 Check your texts and email for a message from your bank, or call the number on the back of your card.\nThen finish joining here\n>> https://www.impactclients.co/save"
    },
    {
      "code": "RIGHT-PANEL-DEADLINE-5",
      "at": "1:52:30",
      "stay": 30,
      "until": "1:53:00"
    },
    {
      "code": "OFFER-CARD-2",
      "at": "1:53:30",
      "until": "1:57:48"
    },
    {
      "code": "BOTTOM-RIGHT-DM-LINK-2",
      "at": "1:53:30",
      "until": "1:53:58",
      "text": "Your very first WIN happens the moment you join ❤️ 100 meals go to people in need on YOUR behalf."
    },
    {
      "code": "TOP-BANNER-DISCOUNT-2",
      "at": "1:54:08",
      "until": "1:56:06"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "1:54:20",
      "until": "1:54:54",
      "text": "🎉 Welcome in, Mary, Piotr, Karen, Tanya and David! Their custom 7-day plans get built TOMORROW.\nWant yours too? Join them here\n>> https://www.impactclients.co/save"
    },
    {
      "code": "BOTTOM-RIGHT-DM-LINK-2",
      "at": "1:55:20",
      "until": "1:55:54",
      "text": "Do the simple steps for 90 days and you're protected 🛡️ Not on pace to make your investment back? Up to a FULL extra year of coaching.. or your money back.\nYou win either way"
    },
    {
      "code": "TOP-RIGHT-DEADLINE-3",
      "at": "1:56:18",
      "until": "1:57:00"
    },
    {
      "code": "RIGHT-PANEL-OFFER-1",
      "at": "1:57:12",
      "stay": 22,
      "until": "1:57:34"
    },
    {
      "code": "BOTTOM-RIGHT-DM-LINK-2",
      "at": "1:57:44",
      "until": "1:58:18",
      "text": "{NAME}, listen to these members 👂 Every one of them started exactly where you are right now. Come join them:"
    },
    {
      "code": "OFFER-CARD-2",
      "at": "1:58:48",
      "until": "2:03:17"
    },
    {
      "code": "BOTTOM-RIGHT-DM-JOIN-1",
      "at": "1:59:12",
      "until": "1:59:57",
      "text": "⚠️ Eyes on the clock! Heather, Russell, Diana and Amber recently joined.. don't let that timer hit zero without YOU:"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "2:00:12",
      "until": "2:00:36",
      "text": "🎉 Welcome in, Teresa, Jason, Carlos, Doris, Kristen, Marvin, Allen, Anita and Lynn! Joined? Type I JUST JOINED in the Q&A!\nBe the next name Richard reads\n>> https://www.impactclients.co/save"
    },
    {
      "code": "BOTTOM-RIGHT-DM-LINK-2",
      "at": "2:00:52",
      "until": "2:01:26",
      "text": "From 80-hour weeks as a nurse.. to $105,000 in sales in just over 4 months 🤯 (Not typical.) Want to hear from Shaun? Type YES in the Q&A!"
    },
    {
      "code": "RIGHT-PANEL-DEADLINE-3",
      "at": "2:01:52",
      "stay": 30,
      "until": "2:02:22"
    },
    {
      "code": "BOTTOM-RIGHT-DM-LINK-2",
      "at": "2:02:36",
      "until": "2:02:56",
      "text": "{NAME}, if you don't have confidence and belief in yourself, borrow MY belief for you 🙏 Let's do this together:"
    },
    {
      "code": "TOP-BANNER-LINK-1",
      "at": "2:02:45",
      "until": "2:05:40"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "2:03:13",
      "until": "2:03:37",
      "text": "\"Money is not even the best part. It's the FREEDOM.\" 🙌 Shaun doesn't miss his kids' big moments anymore.\nStart YOUR story here\n>> https://www.impactclients.co/save"
    },
    {
      "code": "OFFER-CARD-2",
      "at": "2:04:07",
      "until": "2:06:07"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "2:04:24",
      "until": "2:04:50",
      "text": "30 MINUTES LEFT ⏰ $2,000 OFF + 90-Day Guarantee + 6 Fast-Action Bonuses + Mystery Box upgrade.\nJoin the AI Arbitrage Blueprint\n>> https://www.impactclients.co/save"
    },
    {
      "code": "BOTTOM-RIGHT-DM-DEADLINE-2",
      "at": "2:05:04",
      "until": "2:05:49"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "2:06:03",
      "until": "2:06:37",
      "text": "🎉 Patrick, Noriko, Rick, Gary, Juanita.. and Andy, all the way from CANADA 🌎 You're IN!\nWho's next? Click & join\n>> https://www.impactclients.co/save"
    },
    {
      "code": "OFFER-CARD-1",
      "at": "2:06:44",
      "until": "2:10:00"
    },
    {
      "code": "BOTTOM-RIGHT-DM-LINK-2",
      "at": "2:08:04",
      "until": "2:08:38",
      "text": "7 reasons to say YES today 👇\n1) $2,000 OFF\n2) 6 Fast-Action Bonuses\n3) Mystery Box upgrade\n4) 90-Day Guarantee\n5) Welcome party, right after this\n6) Custom plan, built TOMORROW\n7) Waiting has a price"
    },
    {
      "code": "TOP-RIGHT-NOTICE-1",
      "at": "2:09:56",
      "until": "2:10:38"
    },
    {
      "code": "OFFER-CARD-2",
      "at": "2:10:45",
      "until": "2:15:14"
    },
    {
      "code": "BOTTOM-RIGHT-DM-LINK-2",
      "at": "2:10:56",
      "until": "2:11:30",
      "text": "Hi {NAME} 👋 I'm answering a few more questions right now. What's yours? Type it in the Q&A! And here's your link:"
    },
    {
      "code": "BOTTOM-RIGHT-DM-DEADLINE-1",
      "at": "2:12:16",
      "until": "2:12:52"
    },
    {
      "code": "TOP-BANNER-CHECKS-1",
      "at": "2:12:26",
      "until": "2:13:28"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "2:13:06",
      "until": "2:13:40",
      "text": "About 20 minutes to go ⏳ Jasmine, Tommy, Judy and Nico recently joined.. and everything on your screen is still YOURS.\nGrab it here\n>> https://www.impactclients.co/save"
    },
    {
      "code": "BOTTOM-RIGHT-COMPARE-1",
      "at": "2:13:52",
      "until": "2:14:40"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "2:14:42",
      "until": "2:15:03",
      "text": "This is so NEW that there's very little competition 🔥 AI only just got good enough to do it for you. That's your first mover advantage.\nGet in early\n>> https://www.impactclients.co/save"
    },
    {
      "code": "BOTTOM-RIGHT-DM-LINK-3",
      "at": "2:15:10",
      "until": "2:15:44"
    },
    {
      "code": "OFFER-CARD-2",
      "at": "2:16:14",
      "until": "2:20:50"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "2:16:20",
      "until": "2:16:54",
      "text": "🎉 Nina, Shawn, Cindy, Stacy and Josie are IN! We're closing the workshop SOON.. and there's still time for YOU.\nHere's the link to click & join\n>> https://www.impactclients.co/save"
    },
    {
      "code": "TOP-BANNER-DEADLINE-3",
      "at": "2:17:06",
      "until": "2:19:42",
      "timer": "16:48"
    },
    {
      "code": "BOTTOM-RIGHT-DM-LINK-2",
      "at": "2:17:32",
      "until": "2:18:06",
      "text": "{NAME}, what's holding you back? 💬 Type a few honest sentences in the Q&A. I'm about to speak to the BIGGEST ones."
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "2:18:48",
      "until": "2:19:22",
      "text": "WORKSHOP CLOSING IN 15 MINUTES ⏰ Been burned before? The 90-Day Guarantee was built with YOU in mind 🛡️ Claim it with $2,000 OFF and all 6 bonuses.\nGo here now\n>> https://www.impactclients.co/save"
    },
    {
      "code": "TOP-TAG-DEADLINE-2",
      "at": "2:18:54",
      "until": "close"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "2:20:07",
      "until": "2:20:31",
      "text": "2,000+ five-star reviews on Trustpilot ⭐ Marcia: \"My debts are all paid off and I'm truly living my dream.\" (Not typical.)\nGo write YOUR story\n>> https://www.impactclients.co/save"
    },
    {
      "code": "BOTTOM-RIGHT-DM-LINK-2",
      "at": "2:20:46",
      "until": "2:21:08",
      "text": "You have 3 options 🚪\n1) Do nothing.. and nothing changes\n2) Do it alone\n3) Do it WITH us.. the AI, the coaches, the plan, the guarantee\n#3 is one click away"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "2:21:30",
      "until": "2:22:04",
      "text": "You don't have to be sure. You don't have to know everything. You just have to take the FIRST step ❤️\nJOIN NOW before the workshop closes\n>> https://www.impactclients.co/save"
    },
    {
      "code": "OFFER-CARD-2",
      "at": "2:21:38",
      "until": "2:26:10"
    },
    {
      "code": "BOTTOM-RIGHT-DM-LINK-2",
      "at": "2:22:36",
      "until": "2:23:10",
      "text": "Nobody sends you a bill for the money you DIDN'T make 💭 But staying where you are has a price.. every single month. {NAME}, let's make tomorrow look different:"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "2:23:46",
      "until": "2:24:20",
      "text": "WORKSHOP CLOSING IN 10 MINUTES 👇\n✅ $2,000 OFF\n✅ 90-Day Until-You-Win Success Guarantee\n✅ 6 Fast-Action Bonuses\n✅ Mystery Box upgrade\nClaim it all here\n>> https://www.impactclients.co/save"
    },
    {
      "code": "BOTTOM-RIGHT-DM-LINK-2",
      "at": "2:24:46",
      "until": "2:25:20",
      "text": "Remember the WHY you typed today, {NAME}? 💭 Put your dream number right next to it. Now you have the method to go after BOTH."
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "2:26:06",
      "until": "2:26:40",
      "text": "Elizabeth, Sam, Raquel, Darren, Barbara and Jeffrey are IN 🎉 The workshop is ENDING SHORTLY.. and you can still get in too.\nJoin them here\n>> https://www.impactclients.co/save"
    },
    {
      "code": "OFFER-CARD-2",
      "at": "2:27:10",
      "until": "2:31:50"
    },
    {
      "code": "BOTTOM-RIGHT-DM-DEADLINE-3",
      "at": "2:27:30",
      "until": "2:28:00",
      "text": "Final call! Your $2,000 OFF + 6 bonuses expire when this timer hits zero:"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "2:29:40",
      "until": "2:30:14",
      "text": "LESS THAN 5 MINUTES LEFT ⌛ Lauren, Jerald, Krystal, Scott, Irene, Christina, Robert, Solange and Nick recently joined. Who's next?\nClaim everything before it ends\n>> https://www.impactclients.co/save"
    },
    {
      "code": "BELOW-BANNER-DEADLINE-1",
      "at": "2:29:54",
      "until": "close"
    },
    {
      "code": "BOTTOM-RIGHT-DM-LINK-2",
      "at": "2:30:50",
      "until": "2:31:24",
      "text": "A year from now, you're going to be SOMEWHERE. Make it somewhere you CHOSE 🙌 The only piece missing is your decision.\nChoose it here"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "2:31:46",
      "until": "2:32:20",
      "text": "WORKSHOP CLOSING: $2,000 OFF, the 90-Day Guarantee, all 6 bonuses, your Mystery Box upgrade.. and Richard himself at your welcome party right after this 🎉\nGet it all now\n>> https://www.impactclients.co/save"
    },
    {
      "code": "OFFER-CARD-2",
      "at": "2:32:50",
      "until": "close"
    },
    {
      "code": "TOP-RIGHT-MESSAGE-1",
      "at": "2:33:06",
      "until": "2:33:36",
      "text": "LAST CALL 🙏 Thank you so much for spending today with us. We'd love to help you do this.. and we really hope you join us.\nSee you inside\n>> https://www.impactclients.co/save"
    }
  ],

  /* LEAVING. Starts 10 minutes before the link drops */
  exitPop: {
    from: 'open-10:00',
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

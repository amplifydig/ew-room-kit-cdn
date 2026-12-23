/* ROOM KIT SETTINGS : Impact Clients / Richard Yu / AI Arbitrage Method Workshop
   This is the only file you edit for a project. See SETTINGS.md for every line. */
window.ROOM_KIT_SETTINGS = {
  id: 'ic-ai-arbitrage',
  enabled: true,
  motion: 'always',
  assets: '',                                   // web address of the hosted "dist" folder, ending in /   (empty = same folder as room-kit.min.js)

  /* ============ SWAP THESE FOR EVERY PROJECT ============ */
  attendee: { firstName: '{NAME}' },            // 1. the first name tag. Put your platform's own tag here. If it is empty or never fills in, the kit uses
                                                //    EverWebinar's own first name, and if there is none every line still reads right without a name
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
    gift: { type: 'box', name: 'Mystery Box',
      tagImage: { desktop: 'assets/client/richard-yu/mystery-box-tag-desktop.webp', phone: 'assets/client/richard-yu/mystery-box-tag-phone.webp' } }, // 11. 'box' + 'Mystery Box'  or  'ticket' + 'Golden Ticket'. Swaps every gift piece
    spots: 0,                                   // 12. REAL number of spots. 0 = the spots panels never show
    spotsLeft: 0                                // 13. REAL number left when RIGHT-PANEL-SPOTS-2 shows
  },

  /* COLORS (optional) */
  brand: {
    name: 'IMPACT CLIENTS',
    colors: { main: '#ff7a1a', dark: '#4a1a02', light: '#ffd6b0' },
    button: { light: '#ffe566', main: '#ffb400', dark: '#9a5f00', text: '#1a1200' }
  },

  /* THE CLOCK. Times are minutes into the webinar video */
  clock: { open: '1:22:47', close: '2:33:54' }, // open = the link drops. close = 00:00 on every timer

  /* WHERE THINGS GO. Auto-detects #zm-app (Zoom Live Room) automatically; selectors below are fallbacks only */
  room: {
    top: '#zm-top, .navbar',                    // top row
    main: '#zm-stage',                          // box around the video
    video: '',                                  // empty = the live webinar <video>
    side: '#zm-side',                           // whole right column
    chat: '#zm-cscr, ul.chat_list',             // scrolling list of chat messages
    leave: '#zm-bleave'                         // Leave button, for the exit pop
  },

  /* MESSAGE TEXT */
  messages: {
    'TOP-RIGHT-MESSAGE-1': { from: 'Workshop Team', text: 'Welcome! Ask your questions in the Q&A. Replay details go out by email after the workshop.' }
  },

  /* WHAT SHOWS WHEN
     at     when it comes up:  '1:22:47'  or  'open+0:20'  or  'close-15:00'
     until  when it leaves (same formats). Or  for: '2:00'  = how long it stays
     Right panels stay 14 seconds by themselves, so they only need "at".
     off: true  switches a line off without deleting it. */
  schedule: [
    /* the workshop */
    { code: 'RIGHT-PANEL-WELCOME-1',      at: '0:00:05' },
    { code: 'BOTTOM-RIGHT-DM-HELLO-1',    at: '0:00:20', for: '1:30' },
    { code: 'TOP-RIGHT-MESSAGE-1',        at: '0:05:23', until: 'open' },
    { code: 'TOP-TAG-STAY-1',             at: '0:07:10', until: '1:21:33' },
    { code: 'RIGHT-PANEL-STAY-1',         at: '0:07:23' },
    /* the offer is revealed. No buttons yet */
    { code: 'RIGHT-PANEL-GUARANTEE-1',    at: '1:14:35' },
    { code: 'RIGHT-PANEL-BONUS-1',        at: '1:16:30' },
    { code: 'RIGHT-PANEL-BONUS-2',        at: '1:17:02' },
    { code: 'RIGHT-PANEL-BONUS-3',        at: '1:17:34' },
    { code: 'RIGHT-PANEL-BONUS-4',        at: '1:18:06' },
    { code: 'RIGHT-PANEL-BONUS-5',        at: '1:18:38' },
    { code: 'RIGHT-PANEL-BONUS-6',        at: '1:19:10' },
    /* the link drops */
    { code: 'TOP-BUTTON-1',               at: 'open' },
    { code: 'TOP-BANNER-OPEN-1',          at: 'open', for: '15:00' },
    { code: 'RIGHT-PANEL-OPEN-1',         at: 'open', catchUp: true },
    { code: 'OFFER-CARD-1',               at: 'open+0:16', until: 'close-15:00' },
    { code: 'BOTTOM-RIGHT-DM-LINK-1',     at: 'open+0:18', for: '1:30' },
    { code: 'RIGHT-PANEL-DISCOUNT-1',     at: 'open+2:10' },
    { code: 'RIGHT-PANEL-SPOTS-1',        at: 'open+3:00' },
    { code: 'RIGHT-PANEL-NEW-MEMBERS-1',  at: '1:32:50' },
    { code: 'RIGHT-PANEL-NEW-MEMBERS-2',  at: '1:39:19' },
    { code: 'BOTTOM-RIGHT-DM-LINK-2',     at: '1:40:30', for: '1:30' },
    /* the countdown */
    { code: 'TOP-TAG-DEADLINE-1',         at: 'close-45:00', until: 'close-20:00' },
    { code: 'RIGHT-PANEL-DEADLINE-2',     at: 'close-45:00' },
    { code: 'RIGHT-PANEL-DEADLINE-1',     at: 'close-40:00' },
    { code: 'RIGHT-PANEL-SPOTS-2',        at: 'close-38:00' },
    { code: 'RIGHT-PANEL-JOIN-1',         at: 'close-25:00' },
    { code: 'BOTTOM-RIGHT-DM-JOIN-1',     at: 'close-22:00', for: '1:30' },
    { code: 'TOP-TAG-DEADLINE-2',         at: 'close-20:00', until: 'close' },
    { code: 'TOP-BANNER-DEADLINE-1',      at: 'close-15:00', until: 'close-10:01' },
    { code: 'RIGHT-PANEL-DEADLINE-3',     at: 'close-15:00' },
    { code: 'OFFER-CARD-DEADLINE-1',      at: 'close-15:00', until: 'close' },
    { code: 'BOTTOM-RIGHT-DM-DEADLINE-1', at: 'close-14:44', for: '1:30' },
    { code: 'TOP-BANNER-DEADLINE-2',      at: 'close-10:00', until: 'close-5:00' },
    { code: 'BELOW-BANNER-DEADLINE-1',    at: 'close-5:00', until: 'close' },
    { code: 'TOP-RIGHT-DEADLINE-1',       at: 'close-10:00', for: '0:50' },
    { code: 'BOTTOM-RIGHT-DM-DEADLINE-2', at: 'close-9:08', until: 'close-8:04' },
    { code: 'BOTTOM-RIGHT-DM-DEADLINE-3', at: 'close-8:00', for: '1:30' },
    { code: 'TOP-RIGHT-DEADLINE-2',       at: 'close-6:20', until: 'close-5:02' },
    { code: 'RIGHT-PANEL-DEADLINE-4',     at: 'close-5:00' },
    { code: 'TOP-RIGHT-DEADLINE-3',       at: 'close-4:30', for: '1:15', off: true }  // spare: use it in place of TOP-RIGHT-DEADLINE-1 or -2
  ],

  /* LEAVING. Starts 10 minutes before the link drops */
  exitPop: { from: 'open-10:00', until: 'close', every: '5:00' }, // every = wait before it can show again

  /* JOINED POP on real chats. Put the tag at the end of the chat text in EverWebinar. The tag is never seen */
  joins: { off: false, tag: '[IN]', wait: 0.65, name: '', text: '' }
};

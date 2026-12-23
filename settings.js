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
    spots: 50,                                  // 12. REAL number of spots. 0 = the spots panels never show
    spotsLeft: 33                               // 13. REAL number left when RIGHT-PANEL-SPOTS-2 shows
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
    /* Persistent top/stage bars backing EverWebinar's single-sticky slot so overlapping pin stickies never drop active tags/banners */
    { code: 'TOP-TAG-STAY-1',          at: '0:07:10', until: '1:21:33' },
    { code: 'TOP-BUTTON-1',            at: '1:22:47', until: '2:33:54' },
    { code: 'TOP-BANNER-OPEN-1',       at: '1:22:47', until: '1:56:48' },
    { code: 'TOP-TAG-DEADLINE-1',      at: '1:28:54', until: '2:13:54', timer: '65' },
    { code: 'TOP-BANNER-DEADLINE-1',   at: '1:56:50', until: '2:16:28', timer: '37:04' },
    { code: 'TOP-TAG-DEADLINE-2',      at: '2:13:54', until: '2:33:54', timer: '20' },
    { code: 'TOP-BANNER-DEADLINE-2',   at: '2:16:32', until: '2:33:54', timer: '17:22' },
    { code: 'BELOW-BANNER-DEADLINE-1', at: '2:29:54', until: '2:33:54', timer: '4' }
  ],

  /* LEAVING. Starts once the discount, guarantee and all six bonuses have been revealed */
  exitPop: { from: '1:19:20', until: 'close', every: '5:00' }, // every = wait before it can show again

  /* SOUND EFFECTS (10m cooldown between host/DM dings, 3m cooldown between joined chat audios, tab-away exit sound) */
  sounds: { off: false, dingCooldownSec: 600, tadaCooldownSec: 180, dingGain: 1.8, tadaGain: 0.48, exitGain: 1.85 },

  /* JOINED POP on real chats. Put the tag at the end of the chat text in EverWebinar. The tag is never seen */
  joins: { off: false, tag: '[IN]', wait: 0.65, name: '', text: '' }
};

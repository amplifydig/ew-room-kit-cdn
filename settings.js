/* ROOM KIT SETTINGS, TIMES COME FROM EVERWEBINAR : Impact Clients / Richard Yu / AI Arbitrage Method Workshop
   This is the only file you edit for a project. Every line is explained right here and in the handover. */
window.ROOM_KIT_SETTINGS = {
  id: 'ic-ai-arbitrage',
  enabled: true,
  motion: 'always',
  assets: 'https://cdn.jsdelivr.net/gh/amplifydig/ew-room-kit-cdn@v3.2.8/', // web address of the hosted "dist" folder, ending in /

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
    },                                          // 11. 'box' + 'Mystery Box' or 'ticket' + 'Golden Ticket'. Swaps every gift piece
    spots: 50,                                  // 12. REAL number of spots. 0 = the spots pieces never show
    spotsLeft: 22,                              // 13. REAL number left. You can also type it in the tag: [TOP-RIGHT-SPOTS-1 #33]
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
  maxUp: '5:00',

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
  schedule: [],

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

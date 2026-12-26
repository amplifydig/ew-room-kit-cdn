/* ROOM KIT SETTINGS, TIMES COME FROM EVERWEBINAR : HighTicket.io / Brook Hiddink / One Order Away Workshop
   This is the only file you edit for a project. Every line is explained right here and in the handover. */
window.ROOM_KIT_SETTINGS = {
  id: 'ht-one-order-away',
  enabled: true,
  motion: 'always',
  assets: 'https://cdn.jsdelivr.net/gh/amplifydig/ew-room-kit-cdn@v3.2.8/', // web address of the hosted "dist" folder, ending in /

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
    gift: { type: 'ticket', name: 'Golden Ticket' }, // 11. 'box' + 'Mystery Box' or 'ticket' + 'Golden Ticket'. Swaps every gift piece
    spots: 77,                                   // 12. REAL number of spots. 0 = the spots pieces never show
    spotsLeft: 0,                               // 13. REAL number left. You can also type it in the tag: [TOP-RIGHT-SPOTS-1 #33]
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

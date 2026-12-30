/* ROOM KIT TAG READER (3.3.0 Hardened Edition)
   Reads the [CODE timer hold] tags typed in EverWebinar and shows the matching piece.
   Load it after room-kit.min.js. Uses window.ROOM_KIT_TAGS (all optional):
     chatRow : one chat line           (default 'ul.chat_list > li')
     sticky  : the box of one sticky message
     offer   : the box of one product offer
   NEW IN 3.3: how long a piece stays is decided by the room code (schedule + TIMES), never cut short when EverWebinar
   replaces or clears its singleton sticky message. Includes RoomKitTags.times() and RoomKitTags.report(). */
(() => {
  'use strict';
  const W = window, D = document;
  if (W.__RK_TAGS_BOOTED) return;
  W.__RK_TAGS_BOOTED = 1;
  const O = Object.assign({ chatRow: 'ul.chat_list > li', sticky: '', offer: '', settle: 4000 }, W.ROOM_KIT_TAGS || {});
  const ZW = /[\u200B-\u200D\uFEFF]/g;
  const RE = /\[\s*([A-Za-z]+(?:-[A-Za-z]+)*-\d+)(?:\s+#(\d+))?(?:\s+(\d+(?::\d{2}){0,2}))?(?:\s+(\d+)s)?\s*\]/;
  const K = () => W.RoomKit;
  const S = () => (K() && K().settings && K().settings().id && K().settings()) || W.ROOM_KIT_SETTINGS || {};
  const born = Date.now(), held = new Map(), done = new WeakSet(), log = [];
  const sec = v => { const p = String(v).split(':').map(Number); return p.length === 1 ? p[0] * 60 : p.reduce((a, b) => a * 60 + b, 0); };
  const time = v => { const p = String(v || '').split(':').map(Number); return p.reduce((a, b) => a * 60 + b, 0); };
  const st = D.createElement('style');
  st.textContent = '.rkt-off{position:absolute!important;width:1px!important;height:1px!important;overflow:hidden!important;clip-path:inset(50%)!important;opacity:0!important;pointer-events:none!important;margin:0!important;padding:0!important;border:0!important}';
  (D.head || D.documentElement).append(st);

  /* ============ HOW LONG EVERY PIECE STAYS, IN SECONDS ============ */
  const TIMES = {
    'tjr-profit-sniper': {
      link: 'tjrtrades.com/save',
      stay: {
        'RIGHT-PANEL-WELCOME-1': 20, 'RIGHT-PANEL-STAY-1': 20, 'TOP-TAG-STAY-1': 4520,
        'RIGHT-PANEL-NO-NEED-1': 21, 'RIGHT-PANEL-STEP-1': 18, 'RIGHT-PANEL-NEW-WAY-1': 17,
        'TOP-RIGHT-TOO-LATE-1': 19, 'RIGHT-PANEL-STEP-2': 18, 'TOP-BANNER-STEPS-1': 34,
        'TOP-RIGHT-AI-1': 20, 'RIGHT-PANEL-STEP-3': 18, 'RIGHT-PANEL-FREEDOM-1': 17,
        'RIGHT-PANEL-EXCUSES-1': 21, 'TOP-BANNER-NEXT-1': 26, 'RIGHT-PANEL-DONT-GO-1': 18,
        'RIGHT-PANEL-GUARANTEE-1': 18, 'RIGHT-PANEL-BONUS-1': 18, 'RIGHT-PANEL-BONUS-2': 18,
        'RIGHT-PANEL-BONUS-3': 18, 'RIGHT-PANEL-BONUS-4': 18, 'RIGHT-PANEL-BONUS-5': 18,
        'RIGHT-PANEL-BONUS-6': 18, 'RIGHT-PANEL-OPEN-1': 30, 'TOP-BUTTON-1': 'close',
        'TOP-BANNER-OPEN-1': 44, 'RIGHT-PANEL-SPOTS-1': 26, 'TOP-BANNER-CODES-1': 44,
        'RIGHT-PANEL-DISCOUNT-1': 34, 'BOTTOM-RIGHT-DM-LINK-1': 36, 'TOP-BANNER-BONUSES-1': 64,
        'RIGHT-PANEL-JOIN-1': 33, 'RIGHT-PANEL-REASONS-1': 33, 'TOP-RIGHT-PRICE-1': 34,
        'TOP-BANNER-SPOTS-1': 44, 'BOTTOM-RIGHT-DM-JOIN-1': 22, 'RIGHT-PANEL-SEAT-1': 14,
        'TOP-BANNER-MESSAGE-1': 64, 'TOP-RIGHT-SPOTS-1': 34, 'TOP-BANNER-DISCOUNT-2': 74,
        'RIGHT-PANEL-SPOTS-4': 26, 'TOP-RIGHT-NOTES-1': 36, 'TOP-TAG-DEADLINE-1': 1800,
        'RIGHT-PANEL-DEADLINE-4': 33, 'TOP-BANNER-LINK-1': 46, 'RIGHT-PANEL-DEADLINE-6': 26,
        'TOP-BANNER-BONUSES-2': 36, 'RIGHT-PANEL-SPOTS-2': 40, 'BOTTOM-RIGHT-COMPARE-1': 48,
        'BOTTOM-RIGHT-SPOTS-2': 27, 'TOP-RIGHT-DEADLINE-2': 34, 'RIGHT-PANEL-NEW-MEMBERS-1': 37,
        'TOP-BANNER-CHECKS-1': 68, 'BOTTOM-RIGHT-SPOTS-5': 27, 'RIGHT-PANEL-DEADLINE-2': 43,
        'TOP-RIGHT-NOTICE-1': 37, 'TOP-BANNER-DEADLINE-2': 45, 'BOTTOM-RIGHT-SPOTS-1': 27,
        'BOTTOM-RIGHT-DM-DEADLINE-2': 27, 'RIGHT-PANEL-DEADLINE-3': 26, 'TOP-RIGHT-SPOTS-3': 27,
        'BOTTOM-RIGHT-DM-PRICE-1': 48, 'TOP-BANNER-DEADLINE-3': 49, 'BOTTOM-RIGHT-DM-LINK-3': 27,
        'RIGHT-PANEL-SPOTS-3': 43, 'RIGHT-PANEL-OFFER-1': 26, 'BOTTOM-RIGHT-SPOTS-4': 26,
        'RIGHT-PANEL-NEW-MEMBERS-2': 31, 'TOP-BANNER-DEADLINE-4': 61, 'TOP-RIGHT-DEADLINE-1': 34,
        'TOP-RIGHT-SPOTS-2': 27, 'BOTTOM-RIGHT-DM-DEADLINE-1': 27, 'TOP-RIGHT-DEADLINE-3': 29,
        'RIGHT-PANEL-DEADLINE-1': 26, 'TOP-BANNER-DEADLINE-1': 44, 'RIGHT-PANEL-SPOTS-5': 26,
        'BOTTOM-RIGHT-DM-WAIT-1': 27, 'RIGHT-PANEL-DEADLINE-5': 33, 'TOP-TAG-DEADLINE-2': 900,
        'BOTTOM-RIGHT-SPOTS-3': 49, 'BOTTOM-RIGHT-DM-DEADLINE-3': 34, 'BELOW-BANNER-DEADLINE-1': 'close'
      },
      lines: [
        ['BOTTOM-RIGHT-DM-HELLO-1', 'welcome to the profit', 26],
        ['TOP-RIGHT-MESSAGE-1', 'welcome to the profit', 23],
        ['BOTTOM-RIGHT-DM-HELLO-1', 'spam some w s', 22],
        ['TOP-RIGHT-MESSAGE-1', '$2 650 000 in', 16],
        ['BOTTOM-RIGHT-DM-HELLO-1', 'first i show you', 23],
        ['TOP-RIGHT-MESSAGE-1', 'zero experience full time', 23],
        ['BOTTOM-RIGHT-DM-HELLO-1', 'so what are we', 21],
        ['TOP-RIGHT-MESSAGE-1', 'your 1st or next', 25],
        ['BOTTOM-RIGHT-DM-HELLO-1', 'we lock in we', 23],
        ['TOP-RIGHT-MESSAGE-1', 'about an hour a', 24],
        ['BOTTOM-RIGHT-DM-HELLO-1', 'don t just take', 26],
        ['TOP-RIGHT-MESSAGE-1', 'tjr s real account', 22],
        ['BOTTOM-RIGHT-DM-HELLO-1', 'my win rate is', 27],
        ['TOP-RIGHT-MESSAGE-1', '$491 000 in one', 21],
        ['BOTTOM-RIGHT-DM-HELLO-1', 'you re probably saying', 22],
        ['TOP-RIGHT-MESSAGE-1', 'over $2 6 million', 23],
        ['BOTTOM-RIGHT-DM-HELLO-1', 'flipping yeezys supreme drops', 23],
        ['TOP-RIGHT-MESSAGE-1', 'in the bank doordashing', 25],
        ['BOTTOM-RIGHT-DM-HELLO-1', 'it took me 2', 27],
        ['TOP-RIGHT-MESSAGE-1', 'what changed not his', 23],
        ['BOTTOM-RIGHT-DM-HELLO-1', '2 million followers on', 25],
        ['TOP-RIGHT-MESSAGE-1', 'meet tim aka the', 14],
        ['BOTTOM-RIGHT-DM-HELLO-1', '30 days the same', 27],
        ['TOP-RIGHT-MESSAGE-1', 'want to see more', 21],
        ['BOTTOM-RIGHT-DM-HELLO-1', 'getting funded is just', 22],
        ['TOP-RIGHT-MESSAGE-1', 'what s your why', 23],
        ['BOTTOM-RIGHT-DM-HELLO-1', '3 simple steps 1', 22],
        ['TOP-RIGHT-MESSAGE-1', 'trade the prop firm', 23],
        ['BOTTOM-RIGHT-DM-HELLO-1', 'fail the tryout do', 23],
        ['TOP-RIGHT-MESSAGE-1', '$700 million paid out', 22],
        ['BOTTOM-RIGHT-DM-HELLO-1', 'you re probably thinking', 24],
        ['TOP-RIGHT-MESSAGE-1', 'the ones who get', 22],
        ['BOTTOM-RIGHT-DM-HELLO-1', 'old way put in', 25],
        ['TOP-RIGHT-MESSAGE-1', 'no stocks no crypto', 14],
        ['BOTTOM-RIGHT-DM-HELLO-1', 'it s just like', 22],
        ['BOTTOM-RIGHT-DM-HELLO-1', 'cooper sat exactly where', 23],
        ['TOP-RIGHT-MESSAGE-1', 'zero experience with trading', 22],
        ['BOTTOM-RIGHT-DM-HELLO-1', 'ask a question get', 24],
        ['TOP-RIGHT-MESSAGE-1', 'one $1 500 payout', 21],
        ['BOTTOM-RIGHT-DM-HELLO-1', 'would cooper tell his', 14],
        ['TOP-RIGHT-MESSAGE-1', 'spam w s for', 22],
        ['BOTTOM-RIGHT-DM-HELLO-1', 'so again question 1', 23],
        ['TOP-RIGHT-MESSAGE-1', 'the trap the flip', 24],
        ['BOTTOM-RIGHT-DM-HELLO-1', '9 30 a m', 23],
        ['TOP-RIGHT-MESSAGE-1', 'see that big move', 21],
        ['BOTTOM-RIGHT-DM-HELLO-1', 'this one is on', 23],
        ['TOP-RIGHT-MESSAGE-1', 'trap flip go and', 23],
        ['BOTTOM-RIGHT-DM-HELLO-1', 'do you have to', 22],
        ['TOP-RIGHT-MESSAGE-1', '8 payouts for around', 22],
        ['BOTTOM-RIGHT-DM-HELLO-1', 'when somebody stops me', 26],
        ['BOTTOM-RIGHT-DM-HELLO-1', 'did that chart feel', 27],
        ['TOP-RIGHT-MESSAGE-1', 'green line that s', 22],
        ['BOTTOM-RIGHT-DM-HELLO-1', 'click a couple buttons', 24],
        ['TOP-RIGHT-MESSAGE-1', 'when the setup is', 23],
        ['BOTTOM-RIGHT-DM-HELLO-1', 'trade well manage your', 14],
        ['TOP-RIGHT-MESSAGE-1', '$2 000 $3 000', 19],
        ['BOTTOM-RIGHT-DM-HELLO-1', 'question 2 can you', 23],
        ['TOP-RIGHT-MESSAGE-1', 'don t add risk', 22],
        ['BOTTOM-RIGHT-DM-HELLO-1', '1 account or 5', 16],
        ['TOP-RIGHT-MESSAGE-1', 'rapid fire round got', 23],
        ['BOTTOM-RIGHT-DM-HELLO-1', 'one clean shot in', 22],
        ['TOP-RIGHT-MESSAGE-1', 'what should you remember', 22],
        ['BOTTOM-RIGHT-DM-HELLO-1', '2k a month 5k', 25],
        ['TOP-RIGHT-MESSAGE-1', 'hold onto that number', 22],
        ['BOTTOM-RIGHT-DM-HELLO-1', 'i had this on', 14],
        ['TOP-RIGHT-MESSAGE-1', '3 for 3 it', 22],
        ['BOTTOM-RIGHT-DM-HELLO-1', 'and again you don', 21],
        ['TOP-RIGHT-MESSAGE-1', 'want to see the', 21],
        ['BOTTOM-RIGHT-DM-HELLO-1', 'the brand new tjr', 23],
        ['TOP-RIGHT-MESSAGE-1', 'don t know what', 24],
        ['BOTTOM-RIGHT-DM-HELLO-1', 'm about to give', 23],
        ['TOP-RIGHT-MESSAGE-1', 'remember the indicators from', 22],
        ['BOTTOM-RIGHT-DM-HELLO-1', 'which prop firm which', 22],
        ['TOP-RIGHT-MESSAGE-1', 'backtesting late at night', 24],
        ['BOTTOM-RIGHT-DM-HELLO-1', 'take a bad trade', 24],
        ['TOP-RIGHT-MESSAGE-1', 'trading alone gets lonely', 25],
        ['BOTTOM-RIGHT-DM-HELLO-1', '$8 285 in total', 22],
        ['TOP-RIGHT-MESSAGE-1', 'remember your dream number', 18],
        ['BOTTOM-RIGHT-DM-HELLO-1', 'i went through 2', 25],
        ['TOP-RIGHT-MESSAGE-1', 'tjr remembers having negative', 22],
        ['BOTTOM-RIGHT-DM-HELLO-1', 'it s $2 000', 14],
        ['TOP-RIGHT-MESSAGE-1', '$1 000 off just', 21],
        ['BOTTOM-RIGHT-DM-HELLO-1', 'no first payout in', 19],
        ['TOP-RIGHT-MESSAGE-1', 'is that fair type', 22],
        ['BOTTOM-RIGHT-DM-HELLO-1', '6 fast action bonuses', 15],
        ['TOP-RIGHT-MESSAGE-1', 'record an honest video', 22],
        ['BOTTOM-RIGHT-DM-HELLO-1', 'you take a $500', 24],
        ['TOP-RIGHT-MESSAGE-1', 'one trade copied across', 14],
        ['BOTTOM-RIGHT-DM-HELLO-1', 'so what do i', 24],
        ['TOP-RIGHT-MESSAGE-1', 'pass an account or', 23],
        ['BOTTOM-RIGHT-DM-HELLO-1', 'all 6 bonuses $4', 22],
        ['TOP-RIGHT-MESSAGE-1', '$13 776 in total', 22],
        ['BOTTOM-RIGHT-DM-HELLO-1', 'the system is here', 22],
        ['TOP-RIGHT-MESSAGE-1', 'ready to get started', 19],
        ['TOP-RIGHT-MESSAGE-1', 'is the page loading', 16],
        ['BOTTOM-RIGHT-DM-LINK-2', 'so do you guys', 22],
        ['TOP-RIGHT-MESSAGE-1', 'put a 3 in', 31],
        ['TOP-RIGHT-MESSAGE-1', 'caleb in north dakota', 34],
        ['BOTTOM-RIGHT-DM-LINK-2', 'connor tried pretty much', 36],
        ['TOP-RIGHT-MESSAGE-1', 'ecom agencies even selling', 15],
        ['BOTTOM-RIGHT-DM-LINK-2', 'around $20 000 a', 36],
        ['BOTTOM-RIGHT-DM-LINK-2', 'the q a i', 35],
        ['TOP-RIGHT-MESSAGE-1', '$956 $450 $1 148', 27],
        ['BOTTOM-RIGHT-DM-LINK-2', 'blown accounts before same', 36],
        ['BOTTOM-RIGHT-DM-LINK-2', 'that s literally the', 27],
        ['TOP-RIGHT-MESSAGE-1', 'coaches in your corner', 34],
        ['TOP-RIGHT-MESSAGE-1', 'water break hear it', 27],
        ['BOTTOM-RIGHT-DM-LINK-2', 'jace hayden in canada', 35],
        ['TOP-RIGHT-MESSAGE-1', 'somebody asked if he', 27],
        ['BOTTOM-RIGHT-DM-LINK-2', 'the training you keep', 22],
        ['TOP-RIGHT-MESSAGE-1', 'can t i just', 27],
        ['BOTTOM-RIGHT-DM-LINK-2', 'indicators that mark the', 27],
        ['TOP-RIGHT-MESSAGE-1', 'it feels like a', 16],
        ['BOTTOM-RIGHT-DM-LINK-2', 'the videos the backtesting', 23],
        ['TOP-RIGHT-MESSAGE-1', '$997 the full a', 15],
        ['BOTTOM-RIGHT-DM-LINK-2', 'joseph joshua jack corey', 37],
        ['BOTTOM-RIGHT-DM-LINK-2', 'be honest type it', 27],
        ['TOP-RIGHT-MESSAGE-1', 'what would you tell', 19],
        ['BOTTOM-RIGHT-DM-LINK-2', 'you ve got 3', 38],
        ['TOP-RIGHT-MESSAGE-1', 'julie ethan ryan austin', 34],
        ['BOTTOM-RIGHT-DM-LINK-2', 'you showed up today', 34],
        ['TOP-RIGHT-MESSAGE-1', 'if they could why', 34],
        ['BOTTOM-RIGHT-DM-LINK-2', 'about 10 minutes to', 36],
        ['TOP-RIGHT-MESSAGE-1', 'workshop closing in 8', 34],
        ['BOTTOM-RIGHT-DM-LINK-2', 'put in the work', 38],
        ['TOP-RIGHT-MESSAGE-1', 'less than 5 minutes', 34],
        ['BOTTOM-RIGHT-DM-LINK-2', 'don t let another', 37],
        ['TOP-RIGHT-MESSAGE-1', 'workshop closing here s', 34],
        ['TOP-RIGHT-MESSAGE-1', 'last call thank you', 34]
      ]
    },
    'lwc-ai-value-investing': {
      link: 'longwealthcapital.com/go',
      stay: {
        'RIGHT-PANEL-WELCOME-1': 20, 'RIGHT-PANEL-STAY-2': 20, 'TOP-TAG-STAY-2': 4056,
        'RIGHT-PANEL-NO-NEED-1': 21, 'RIGHT-PANEL-NEW-WAY-1': 14, 'RIGHT-PANEL-STEP-1': 18,
        'TOP-RIGHT-TOO-LATE-1': 19, 'RIGHT-PANEL-STEP-2': 18, 'TOP-BANNER-STEPS-1': 34,
        'RIGHT-PANEL-EXCUSES-1': 17, 'RIGHT-PANEL-STEP-3': 18, 'RIGHT-PANEL-FREEDOM-1': 18,
        'TOP-BANNER-NEXT-1': 31, 'RIGHT-PANEL-DONT-GO-1': 18, 'RIGHT-PANEL-GUARANTEE-1': 18,
        'RIGHT-PANEL-BONUS-1': 18, 'RIGHT-PANEL-BONUS-2': 18, 'RIGHT-PANEL-BONUS-3': 18,
        'RIGHT-PANEL-BONUS-4': 18, 'RIGHT-PANEL-BONUS-5': 18, 'RIGHT-PANEL-BONUS-6': 18,
        'RIGHT-PANEL-OPEN-1': 30, 'TOP-BUTTON-1': 'close', 'TOP-BANNER-OPEN-1': 60,
        'TOP-BANNER-CODES-1': 44, 'RIGHT-PANEL-SPOTS-1': 27, 'BOTTOM-RIGHT-DM-LINK-1': 36,
        'TOP-RIGHT-PRICE-1': 34, 'TOP-BANNER-BONUSES-1': 56, 'RIGHT-PANEL-DISCOUNT-1': 34,
        'RIGHT-PANEL-JOIN-1': 33, 'TOP-BANNER-SPOTS-1': 64, 'RIGHT-PANEL-REASONS-1': 35,
        'TOP-BANNER-MESSAGE-1': 55, 'BOTTOM-RIGHT-DM-JOIN-1': 44, 'TOP-RIGHT-SPOTS-1': 45,
        'RIGHT-PANEL-SEAT-1': 39, 'TOP-BANNER-DISCOUNT-2': 44, 'BOTTOM-RIGHT-SPOTS-2': 27,
        'RIGHT-PANEL-OFFER-1': 26, 'TOP-BANNER-LINK-1': 51, 'RIGHT-PANEL-SPOTS-5': 26,
        'BOTTOM-RIGHT-COMPARE-1': 27, 'TOP-TAG-DEADLINE-1': 1800, 'BOTTOM-RIGHT-DM-DEADLINE-2': 27,
        'TOP-RIGHT-AI-1': 27, 'RIGHT-PANEL-DEADLINE-4': 36, 'TOP-BANNER-BONUSES-2': 59,
        'RIGHT-PANEL-DEADLINE-6': 26, 'RIGHT-PANEL-NEW-MEMBERS-1': 37, 'RIGHT-PANEL-SPOTS-2': 45,
        'TOP-BANNER-CHECKS-1': 62, 'BOTTOM-RIGHT-SPOTS-4': 27, 'TOP-RIGHT-DEADLINE-2': 47,
        'TOP-RIGHT-NOTES-1': 23, 'RIGHT-PANEL-DEADLINE-2': 32, 'TOP-BANNER-DEADLINE-2': 44,
        'TOP-RIGHT-DEADLINE-1': 20, 'BOTTOM-RIGHT-SPOTS-1': 20, 'TOP-BANNER-DEADLINE-3': 69,
        'RIGHT-PANEL-DEADLINE-3': 41, 'TOP-RIGHT-SPOTS-3': 27, 'BOTTOM-RIGHT-DM-LINK-3': 27,
        'RIGHT-PANEL-SPOTS-3': 33, 'TOP-BANNER-DEADLINE-4': 49, 'BOTTOM-RIGHT-DM-DEADLINE-1': 27,
        'RIGHT-PANEL-NEW-MEMBERS-2': 35, 'RIGHT-PANEL-SPOTS-4': 27, 'TOP-RIGHT-NOTICE-1': 39,
        'BOTTOM-RIGHT-DM-PRICE-1': 27, 'TOP-RIGHT-DEADLINE-3': 29, 'TOP-BANNER-DEADLINE-1': 33,
        'BOTTOM-RIGHT-SPOTS-5': 27, 'RIGHT-PANEL-DEADLINE-1': 26, 'BOTTOM-RIGHT-DM-WAIT-1': 35,
        'TOP-RIGHT-SPOTS-2': 27, 'RIGHT-PANEL-DEADLINE-5': 33, 'TOP-TAG-DEADLINE-2': 900,
        'BOTTOM-RIGHT-SPOTS-3': 49, 'BOTTOM-RIGHT-DM-DEADLINE-3': 34, 'BELOW-BANNER-DEADLINE-1': 'close'
      },
      lines: [
        ['BOTTOM-RIGHT-DM-HELLO-1', 'i m so glad', 25],
        ['TOP-RIGHT-MESSAGE-1', 'welcome to the ai', 24],
        ['BOTTOM-RIGHT-DM-HELLO-1', '$500 to over $1', 24],
        ['TOP-RIGHT-MESSAGE-1', 'a screenshot is easy', 25],
        ['BOTTOM-RIGHT-DM-HELLO-1', 'gabriella made $13 000', 22],
        ['TOP-RIGHT-MESSAGE-1', '3 questions get answered', 17],
        ['BOTTOM-RIGHT-DM-HELLO-1', 'the q a and', 20],
        ['TOP-RIGHT-MESSAGE-1', 'just for showing up', 23],
        ['BOTTOM-RIGHT-DM-HELLO-1', '2 gifts inside and', 25],
        ['TOP-RIGHT-MESSAGE-1', 'ai does about 90%', 23],
        ['BOTTOM-RIGHT-DM-HELLO-1', 'start as small as', 22],
        ['TOP-RIGHT-MESSAGE-1', 'want to see how', 20],
        ['BOTTOM-RIGHT-DM-HELLO-1', 'real people real numbers', 23],
        ['TOP-RIGHT-MESSAGE-1', 'pretty crazy to see', 21],
        ['BOTTOM-RIGHT-DM-HELLO-1', 'one piece of chicken', 26],
        ['TOP-RIGHT-MESSAGE-1', 'over $100 000 gone', 25],
        ['BOTTOM-RIGHT-DM-HELLO-1', 'the market wasn t', 14],
        ['TOP-RIGHT-MESSAGE-1', '2 markets 1 the', 22],
        ['BOTTOM-RIGHT-DM-HELLO-1', 'the biggest firms on', 24],
        ['TOP-RIGHT-MESSAGE-1', 'thousands of members from', 21],
        ['BOTTOM-RIGHT-DM-HELLO-1', 'i didn t want', 25],
        ['TOP-RIGHT-MESSAGE-1', '$1 800 on one', 21],
        ['BOTTOM-RIGHT-DM-HELLO-1', 'more time with your', 24],
        ['TOP-RIGHT-MESSAGE-1', '3 simple steps 1', 20],
        ['BOTTOM-RIGHT-DM-HELLO-1', 'rule 1 only household', 14],
        ['TOP-RIGHT-MESSAGE-1', 'rule 2 only when', 22],
        ['BOTTOM-RIGHT-DM-HELLO-1', 'a dollar of a', 23],
        ['TOP-RIGHT-MESSAGE-1', 'rule 3 buy when', 21],
        ['BOTTOM-RIGHT-DM-HELLO-1', 'hours buried in reports', 22],
        ['BOTTOM-RIGHT-DM-HELLO-1', 'want to watch ai', 20],
        ['TOP-RIGHT-MESSAGE-1', 'marketdash is open on', 20],
        ['BOTTOM-RIGHT-DM-HELLO-1', 'trading around $118 worth', 22],
        ['TOP-RIGHT-MESSAGE-1', 'household name undervalued wall', 19],
        ['BOTTOM-RIGHT-DM-HELLO-1', 'hours of research done', 20],
        ['TOP-RIGHT-MESSAGE-1', 'it changed my whole', 22],
        ['BOTTOM-RIGHT-DM-HELLO-1', 'question 1 does it', 24],
        ['TOP-RIGHT-MESSAGE-1', 'buy in the shaded', 23],
        ['BOTTOM-RIGHT-DM-HELLO-1', 'you approve every move', 19],
        ['TOP-RIGHT-MESSAGE-1', 'want to see it', 21],
        ['BOTTOM-RIGHT-DM-HELLO-1', 'wait for the price', 21],
        ['TOP-RIGHT-MESSAGE-1', 'pretty easy right type', 19],
        ['BOTTOM-RIGHT-DM-HELLO-1', 'never bought a stock', 23],
        ['TOP-RIGHT-MESSAGE-1', 'want to hear from', 20],
        ['BOTTOM-RIGHT-DM-HELLO-1', 'zero experience no finance', 21],
        ['TOP-RIGHT-MESSAGE-1', 'i knew nothing about', 21],
        ['BOTTOM-RIGHT-DM-HELLO-1', 'start with paper trading', 21],
        ['TOP-RIGHT-MESSAGE-1', 'her very first win', 20],
        ['BOTTOM-RIGHT-DM-HELLO-1', 'will the ai make', 23],
        ['TOP-RIGHT-MESSAGE-1', 'thank you wendy no', 15],
        ['BOTTOM-RIGHT-DM-HELLO-1', 'question 2 could you', 21],
        ['TOP-RIGHT-MESSAGE-1', 'compound rule 1 take', 22],
        ['BOTTOM-RIGHT-DM-HELLO-1', 'apple didn t forget', 22],
        ['TOP-RIGHT-MESSAGE-1', 'you have a money', 19],
        ['BOTTOM-RIGHT-DM-HELLO-1', '10 apples a year', 22],
        ['TOP-RIGHT-MESSAGE-1', 'from $50 to $10', 22],
        ['BOTTOM-RIGHT-DM-HELLO-1', '2 minutes on the', 22],
        ['TOP-RIGHT-MESSAGE-1', 'if you remember only', 20],
        ['BOTTOM-RIGHT-DM-HELLO-1', '$5k a month $10k', 23],
        ['TOP-RIGHT-MESSAGE-1', '77 years old retired', 20],
        ['BOTTOM-RIGHT-DM-HELLO-1', 'waiting 6 months cost', 21],
        ['TOP-RIGHT-MESSAGE-1', 'find automate compound that', 14],
        ['BOTTOM-RIGHT-DM-HELLO-1', 'want to hear from', 22],
        ['TOP-RIGHT-MESSAGE-1', 'mike always felt like', 20],
        ['BOTTOM-RIGHT-DM-HELLO-1', 'you don t have', 20],
        ['TOP-RIGHT-MESSAGE-1', 'working 40 to 50', 23],
        ['BOTTOM-RIGHT-DM-HELLO-1', 'roughly $50 000 in', 21],
        ['TOP-RIGHT-MESSAGE-1', 'thank you mike a', 16],
        ['BOTTOM-RIGHT-DM-HELLO-1', '3 for 3 it', 22],
        ['TOP-RIGHT-MESSAGE-1', 'don t take it', 21],
        ['BOTTOM-RIGHT-DM-HELLO-1', 'you re holding a', 24],
        ['TOP-RIGHT-MESSAGE-1', 'golden ticket gift 1', 23],
        ['BOTTOM-RIGHT-DM-HELLO-1', 'this is what every', 20],
        ['TOP-RIGHT-MESSAGE-1', '7 video modules click', 22],
        ['BOTTOM-RIGHT-DM-HELLO-1', 'the ai you watched', 20],
        ['TOP-RIGHT-MESSAGE-1', 'a fresh watch list', 22],
        ['BOTTOM-RIGHT-DM-HELLO-1', 'your first 7 days', 23],
        ['TOP-RIGHT-MESSAGE-1', 'sunday night 6 in', 21],
        ['BOTTOM-RIGHT-DM-HELLO-1', 'stuck on a stock', 23],
        ['TOP-RIGHT-MESSAGE-1', 'moment you join 100', 23],
        ['BOTTOM-RIGHT-DM-HELLO-1', 'would $12 000 be', 21],
        ['TOP-RIGHT-MESSAGE-1', 'and you re not', 18],
        ['BOTTOM-RIGHT-DM-HELLO-1', '$5 000 off it', 20],
        ['TOP-RIGHT-MESSAGE-1', 'that s as low', 22],
        ['BOTTOM-RIGHT-DM-HELLO-1', 'one trade a month', 24],
        ['TOP-RIGHT-MESSAGE-1', 'up next members write', 20],
        ['BOTTOM-RIGHT-DM-HELLO-1', 'they wrote it down', 14],
        ['TOP-RIGHT-MESSAGE-1', 'fast action bonuses worth', 20],
        ['BOTTOM-RIGHT-DM-HELLO-1', 'yours for $995 your', 23],
        ['TOP-RIGHT-MESSAGE-1', 'your golden ticket is', 18],
        ['TOP-RIGHT-MESSAGE-1', 'is the page loading', 39],
        ['BOTTOM-RIGHT-DM-LINK-2', 'see your 3 codes', 20],
        ['TOP-RIGHT-MESSAGE-1', 'type 3 in the', 35],
        ['BOTTOM-RIGHT-DM-LINK-2', 'congratulations susan in pennsylvania', 36],
        ['TOP-RIGHT-MESSAGE-1', 'zero experience that s', 34],
        ['BOTTOM-RIGHT-DM-LINK-2', 'the calls the coaches', 34],
        ['TOP-RIGHT-MESSAGE-1', 'lenora brandon claudia christopher', 34],
        ['BOTTOM-RIGHT-DM-LINK-2', '32 years at a', 30],
        ['TOP-RIGHT-MESSAGE-1', 'over $53 000 in', 21],
        ['BOTTOM-RIGHT-DM-LINK-2', 'sue is retiring early', 34],
        ['TOP-RIGHT-MESSAGE-1', '57 years old not', 48],
        ['BOTTOM-RIGHT-DM-LINK-2', 'lifetime access to the', 46],
        ['TOP-RIGHT-MESSAGE-1', 'your custom 7 day', 44],
        ['TOP-RIGHT-MESSAGE-1', 'they once sat on', 29],
        ['BOTTOM-RIGHT-DM-LINK-2', 'take that leap and', 28],
        ['TOP-RIGHT-MESSAGE-1', 'nicole in texas paul', 36],
        ['BOTTOM-RIGHT-DM-LINK-2', 'it s a one', 34],
        ['TOP-RIGHT-MESSAGE-1', 'bring any stock you', 27],
        ['BOTTOM-RIGHT-DM-LINK-2', 'sitting on a fence', 14],
        ['TOP-RIGHT-MESSAGE-1', 'dominic tracy harold mary', 45],
        ['BOTTOM-RIGHT-DM-LINK-2', '6 reasons to say', 24],
        ['TOP-RIGHT-MESSAGE-1', 'one payment of $995', 34],
        ['BOTTOM-RIGHT-DM-LINK-2', 'this has been the', 35],
        ['TOP-RIGHT-MESSAGE-1', 'the next 10 years', 27],
        ['BOTTOM-RIGHT-DM-LINK-2', 'type it in the', 27],
        ['BOTTOM-RIGHT-DM-LINK-2', '1 do nothing 2', 34],
        ['TOP-RIGHT-MESSAGE-1', '3 ways you re', 27],
        ['BOTTOM-RIGHT-DM-LINK-2', 'kristen in california alan', 31],
        ['TOP-RIGHT-MESSAGE-1', 'shahid uma henri and', 42],
        ['BOTTOM-RIGHT-DM-LINK-2', 'you typed it in', 34],
        ['TOP-RIGHT-MESSAGE-1', 'roberto alexandra mark bridgette', 34],
        ['BOTTOM-RIGHT-DM-LINK-2', 'you don t need', 34],
        ['TOP-RIGHT-MESSAGE-1', 'workshop closing in 10', 34],
        ['TOP-RIGHT-MESSAGE-1', 'people in need the', 34],
        ['BOTTOM-RIGHT-DM-LINK-2', 'if it still hasn', 35],
        ['TOP-RIGHT-MESSAGE-1', 'less than 5 minutes', 34],
        ['BOTTOM-RIGHT-DM-LINK-2', 'you just have to', 34],
        ['TOP-RIGHT-MESSAGE-1', 'workshop closing here s', 36],
        ['TOP-RIGHT-MESSAGE-1', 'last call thank you', 34]
      ]
    },
    'ht-one-order-away': {
      link: 'oneorderaway.com/now',
      stay: {
        'RIGHT-PANEL-WELCOME-1': 20, 'RIGHT-PANEL-STAY-2': 20, 'TOP-TAG-STAY-2': 5230,
        'RIGHT-PANEL-NO-NEED-1': 21, 'TOP-RIGHT-TOO-LATE-1': 19, 'RIGHT-PANEL-STEP-1': 18,
        'RIGHT-PANEL-STEP-2': 18, 'TOP-BANNER-STEPS-1': 34, 'RIGHT-PANEL-STEP-3': 18,
        'TOP-BANNER-NEXT-1': 34, 'RIGHT-PANEL-EXCUSES-1': 24, 'RIGHT-PANEL-STEP-4': 18,
        'RIGHT-PANEL-FREEDOM-1': 18, 'RIGHT-PANEL-DONT-GO-1': 18, 'RIGHT-PANEL-GUARANTEE-1': 18,
        'RIGHT-PANEL-BONUS-1': 15, 'RIGHT-PANEL-BONUS-2': 18, 'RIGHT-PANEL-BONUS-3': 18,
        'RIGHT-PANEL-BONUS-4': 14, 'RIGHT-PANEL-BONUS-5': 13, 'RIGHT-PANEL-BONUS-6': 18,
        'RIGHT-PANEL-OPEN-1': 30, 'TOP-BUTTON-1': 'close', 'TOP-BANNER-OPEN-1': 70,
        'RIGHT-PANEL-SPOTS-1': 29, 'TOP-BANNER-CODES-1': 64, 'RIGHT-PANEL-DISCOUNT-1': 45,
        'BOTTOM-RIGHT-DM-LINK-1': 37, 'RIGHT-PANEL-JOIN-1': 37, 'TOP-BANNER-BONUSES-1': 64,
        'TOP-RIGHT-PRICE-1': 45, 'RIGHT-PANEL-REASONS-1': 39, 'RIGHT-PANEL-SEAT-1': 26,
        'TOP-BANNER-SPOTS-1': 64, 'BOTTOM-RIGHT-COMPARE-1': 45, 'TOP-BANNER-DISCOUNT-1': 67,
        'RIGHT-PANEL-NEW-MEMBERS-1': 29, 'TOP-BANNER-MESSAGE-1': 64, 'RIGHT-PANEL-OFFER-1': 39,
        'BOTTOM-RIGHT-SPOTS-1': 45, 'TOP-RIGHT-NOTES-1': 45, 'TOP-BANNER-DISCOUNT-2': 62,
        'RIGHT-PANEL-SPOTS-2': 38, 'RIGHT-PANEL-SPOTS-3': 45, 'TOP-BANNER-LINK-1': 64,
        'BOTTOM-RIGHT-DM-JOIN-1': 36, 'RIGHT-PANEL-NEW-WAY-1': 34, 'TOP-RIGHT-AI-1': 30,
        'TOP-BANNER-CHECKS-1': 64, 'TOP-RIGHT-NOTICE-1': 45, 'TOP-RIGHT-SPOTS-2': 27,
        'RIGHT-PANEL-DEADLINE-2': 45, 'TOP-BANNER-DEADLINE-2': 64, 'BOTTOM-RIGHT-DM-PRICE-1': 45,
        'RIGHT-PANEL-DEADLINE-4': 45, 'TOP-RIGHT-DEADLINE-2': 36, 'TOP-BANNER-DEADLINE-3': 64,
        'BOTTOM-RIGHT-SPOTS-2': 35, 'BOTTOM-RIGHT-DM-WAIT-1': 49, 'RIGHT-PANEL-DEADLINE-1': 39,
        'TOP-TAG-DEADLINE-1': 1800, 'RIGHT-PANEL-NEW-MEMBERS-2': 28, 'TOP-RIGHT-DEADLINE-1': 36,
        'TOP-BANNER-DEADLINE-1': 67, 'BOTTOM-RIGHT-DM-DEADLINE-2': 37, 'RIGHT-PANEL-DEADLINE-6': 30,
        'RIGHT-PANEL-DEADLINE-5': 26, 'TOP-RIGHT-DEADLINE-3': 43, 'TOP-BANNER-BONUSES-2': 64,
        'BOTTOM-RIGHT-SPOTS-3': 37, 'RIGHT-PANEL-DEADLINE-3': 30, 'BOTTOM-RIGHT-SPOTS-4': 45,
        'BOTTOM-RIGHT-DM-DEADLINE-1': 39, 'TOP-BANNER-DEADLINE-4': 64, 'BOTTOM-RIGHT-DM-LINK-3': 45,
        'RIGHT-PANEL-SPOTS-4': 33, 'TOP-TAG-DEADLINE-2': 900, 'BOTTOM-RIGHT-SPOTS-5': 45,
        'BOTTOM-RIGHT-DM-DEADLINE-3': 36, 'BELOW-BANNER-DEADLINE-1': 'close'
      },
      lines: [
        ['BOTTOM-RIGHT-DM-HELLO-1', 'welcome to the one', 27],
        ['TOP-RIGHT-MESSAGE-1', 'welcome to the one', 32],
        ['BOTTOM-RIGHT-DM-HELLO-1', 'yes that is really', 31],
        ['TOP-RIGHT-MESSAGE-1', 'will you stick around', 22],
        ['BOTTOM-RIGHT-DM-HELLO-1', 'retirees busy parents lawyers', 22],
        ['TOP-RIGHT-MESSAGE-1', '$50 million in results', 30],
        ['BOTTOM-RIGHT-DM-HELLO-1', '3 questions get answered', 23],
        ['TOP-RIGHT-MESSAGE-1', 'are you excited type', 19],
        ['BOTTOM-RIGHT-DM-HELLO-1', 'just for showing up', 22],
        ['BOTTOM-RIGHT-DM-HELLO-1', 'the q a to', 27],
        ['TOP-RIGHT-MESSAGE-1', 'a handful of big', 23],
        ['BOTTOM-RIGHT-DM-HELLO-1', 'write this down you', 32],
        ['TOP-RIGHT-MESSAGE-1', '25 years old broke', 24],
        ['BOTTOM-RIGHT-DM-HELLO-1', 'i built 13 businesses', 25],
        ['BOTTOM-RIGHT-DM-HELLO-1', 'my phone buzzed one', 27],
        ['TOP-RIGHT-MESSAGE-1', 'ever to start that', 27],
        ['BOTTOM-RIGHT-DM-HELLO-1', 'a 2nd income more', 26],
        ['TOP-RIGHT-MESSAGE-1', 'a product a supplier', 25],
        ['BOTTOM-RIGHT-DM-HELLO-1', '4 simple steps 1', 24],
        ['TOP-RIGHT-MESSAGE-1', 'it has to sell', 25],
        ['BOTTOM-RIGHT-DM-HELLO-1', '2 000 orders to', 22],
        ['TOP-RIGHT-MESSAGE-1', 'rule 2 people are', 22],
        ['TOP-RIGHT-MESSAGE-1', 'want to watch ai', 22],
        ['BOTTOM-RIGHT-DM-HELLO-1', 'go grab a coffee', 23],
        ['TOP-RIGHT-MESSAGE-1', 'i was doubling my', 22],
        ['BOTTOM-RIGHT-DM-HELLO-1', 'want to hear what', 21],
        ['TOP-RIGHT-MESSAGE-1', 'o leary on why', 22],
        ['BOTTOM-RIGHT-DM-HELLO-1', 'question 1 does it', 28],
        ['TOP-RIGHT-MESSAGE-1', 'these brands are great', 24],
        ['BOTTOM-RIGHT-DM-HELLO-1', 'follow the money your', 28],
        ['TOP-RIGHT-MESSAGE-1', 'one brand did over', 23],
        ['BOTTOM-RIGHT-DM-HELLO-1', 'you only need one', 25],
        ['TOP-RIGHT-MESSAGE-1', 'should we bring kevin', 21],
        ['BOTTOM-RIGHT-DM-HELLO-1', 'they ve done the', 23],
        ['TOP-RIGHT-MESSAGE-1', '110 out of 100', 24],
        ['BOTTOM-RIGHT-DM-HELLO-1', 'members who launched with', 26],
        ['TOP-RIGHT-MESSAGE-1', 'chelsea a busy mother', 23],
        ['BOTTOM-RIGHT-DM-HELLO-1', 'a if you think', 28],
        ['TOP-RIGHT-MESSAGE-1', 'a real showroom costs', 24],
        ['BOTTOM-RIGHT-DM-HELLO-1', 'want to watch ai', 22],
        ['TOP-RIGHT-MESSAGE-1', 'a real store with', 27],
        ['BOTTOM-RIGHT-DM-HELLO-1', 'personal trainer $157 000', 23],
        ['TOP-RIGHT-MESSAGE-1', 'one order from a', 20],
        ['TOP-RIGHT-MESSAGE-1', 'it quite literally is', 26],
        ['TOP-RIGHT-MESSAGE-1', 'would he tell his', 21],
        ['BOTTOM-RIGHT-DM-HELLO-1', 'who wants mr wonderful', 20],
        ['TOP-RIGHT-MESSAGE-1', 'they used to spend', 22],
        ['BOTTOM-RIGHT-DM-HELLO-1', 'the best store in', 23],
        ['TOP-RIGHT-MESSAGE-1', 'step 4 skip the', 27],
        ['BOTTOM-RIGHT-DM-HELLO-1', 'sell a $30 phone', 23],
        ['TOP-RIGHT-MESSAGE-1', 'the ad math $200', 30],
        ['BOTTOM-RIGHT-DM-HELLO-1', 'ai made that ad', 21],
        ['TOP-RIGHT-MESSAGE-1', 'o leary s thoughts', 21],
        ['BOTTOM-RIGHT-DM-HELLO-1', 'kevin s math a', 23],
        ['TOP-RIGHT-MESSAGE-1', 'o leary on step', 24],
        ['BOTTOM-RIGHT-DM-HELLO-1', 'you can literally run', 23],
        ['TOP-RIGHT-MESSAGE-1', '5 hours a week', 25],
        ['BOTTOM-RIGHT-DM-HELLO-1', 'you re not thousands', 22],
        ['TOP-RIGHT-MESSAGE-1', 'stay close kevin o', 22],
        ['BOTTOM-RIGHT-DM-HELLO-1', 'hot tubs fire pits', 23],
        ['TOP-RIGHT-MESSAGE-1', 'it passes kevin o', 24],
        ['TOP-RIGHT-MESSAGE-1', 'it s a great', 28],
        ['BOTTOM-RIGHT-DM-HELLO-1', 'don t take our', 20],
        ['TOP-RIGHT-MESSAGE-1', 'the big golden ticket', 26],
        ['BOTTOM-RIGHT-DM-HELLO-1', 'every member you saw', 22],
        ['TOP-RIGHT-MESSAGE-1', 'this is the unfair', 23],
        ['TOP-RIGHT-MESSAGE-1', 'the same ai you', 20],
        ['BOTTOM-RIGHT-DM-HELLO-1', 'stuck at 11 00', 22],
        ['TOP-RIGHT-MESSAGE-1', 'you re never doing', 28],
        ['BOTTOM-RIGHT-DM-HELLO-1', 'and your new business', 25],
        ['TOP-RIGHT-MESSAGE-1', '$6 000 on the', 20],
        ['BOTTOM-RIGHT-DM-HELLO-1', 'deal kevin o leary', 27],
        ['TOP-RIGHT-MESSAGE-1', 'that s a fantastic', 25],
        ['BOTTOM-RIGHT-DM-HELLO-1', '2 ways to join', 21],
        ['TOP-RIGHT-MESSAGE-1', 'a full year do', 32],
        ['TOP-RIGHT-MESSAGE-1', 'fast action bonuses worth', 29],
        ['BOTTOM-RIGHT-DM-HELLO-1', 'stay right here your', 22],
        ['TOP-RIGHT-MESSAGE-1', 'time to activate your', 22],
        ['BOTTOM-RIGHT-DM-HELLO-1', 'who wants the free', 19],
        ['TOP-RIGHT-MESSAGE-1', 'type 1 in the', 28],
        ['TOP-RIGHT-MESSAGE-1', 'type 2 in the', 23],
        ['TOP-RIGHT-MESSAGE-1', 'type 3 in the', 34],
        ['BOTTOM-RIGHT-DM-LINK-2', 'congratulations david jennifer james', 47],
        ['BOTTOM-RIGHT-DM-LINK-2', 'ready to join the', 39],
        ['TOP-RIGHT-MESSAGE-1', 'the clock is on', 40],
        ['BOTTOM-RIGHT-DM-LINK-2', 'instant access to everything', 37],
        ['TOP-RIGHT-MESSAGE-1', 'the biggest adversary you', 41],
        ['BOTTOM-RIGHT-DM-LINK-2', 'matthew tammy eric jay', 47],
        ['TOP-RIGHT-MESSAGE-1', 'congratulations terry zane luis', 40],
        ['BOTTOM-RIGHT-DM-LINK-2', 'the next name on', 14],
        ['TOP-RIGHT-MESSAGE-1', 'join today for as', 39],
        ['BOTTOM-RIGHT-DM-LINK-2', 'the q a i', 37],
        ['TOP-RIGHT-MESSAGE-1', 'welcome in thomas sylvia', 40],
        ['TOP-RIGHT-MESSAGE-1', 'no following no dancing', 36],
        ['BOTTOM-RIGHT-DM-LINK-2', 'the program keeps getting', 34],
        ['TOP-RIGHT-MESSAGE-1', 'karen peter john adam', 23],
        ['BOTTOM-RIGHT-DM-LINK-2', 'quick water break for', 38],
        ['TOP-RIGHT-MESSAGE-1', 'while brook grabbed some', 34],
        ['BOTTOM-RIGHT-DM-LINK-2', 'want to hear from', 37],
        ['TOP-RIGHT-MESSAGE-1', 'about $5 million in', 36],
        ['TOP-RIGHT-MESSAGE-1', 'hear what joel just', 29],
        ['TOP-RIGHT-MESSAGE-1', 'welcome in jason linda', 40],
        ['BOTTOM-RIGHT-DM-LINK-2', 'team is everything that', 40],
        ['TOP-RIGHT-MESSAGE-1', 'you don t just', 39],
        ['BOTTOM-RIGHT-DM-LINK-2', 'welcome to the family', 37],
        ['TOP-RIGHT-MESSAGE-1', 'ai that finds your', 37],
        ['BOTTOM-RIGHT-DM-LINK-2', 'do the bare minimum', 39],
        ['TOP-RIGHT-MESSAGE-1', 'jonathan megan robert alexander', 36],
        ['BOTTOM-RIGHT-DM-LINK-2', 'you keep the profit', 34],
        ['TOP-RIGHT-MESSAGE-1', 'everything brook just walked', 16],
        ['TOP-RIGHT-MESSAGE-1', 'congratulations jarrod keith britaney', 36],
        ['BOTTOM-RIGHT-DM-LINK-2', 'i failed 13 times', 19],
        ['TOP-RIGHT-MESSAGE-1', '3 doors in front', 41],
        ['BOTTOM-RIGHT-DM-LINK-2', 'yoseph remi quinton bob', 32],
        ['TOP-RIGHT-MESSAGE-1', 'our team genuinely cares', 47],
        ['BOTTOM-RIGHT-DM-LINK-2', 'can someone with zero', 45],
        ['TOP-RIGHT-MESSAGE-1', 'she set it up', 47],
        ['BOTTOM-RIGHT-DM-LINK-2', 'what question can we', 30],
        ['BOTTOM-RIGHT-DM-LINK-2', 'congratulations to everyone who', 41],
        ['TOP-RIGHT-MESSAGE-1', 'roger built cabinet doors', 15],
        ['TOP-RIGHT-MESSAGE-1', '30 minutes left join', 36],
        ['BOTTOM-RIGHT-DM-LINK-2', 'the q a right', 36],
        ['TOP-RIGHT-MESSAGE-1', 'welcome in gary christina', 37],
        ['TOP-RIGHT-MESSAGE-1', 'andre kellie marvin jana', 36],
        ['TOP-RIGHT-MESSAGE-1', 'how many programs have', 37],
        ['BOTTOM-RIGHT-DM-LINK-2', 'i d love for', 38],
        ['BOTTOM-RIGHT-DM-LINK-2', 'welcome in glyn andrea', 39],
        ['TOP-RIGHT-MESSAGE-1', 'dana jasper garrett kristen', 37],
        ['BOTTOM-RIGHT-DM-LINK-2', 'veronica luke melody walter', 38],
        ['TOP-RIGHT-MESSAGE-1', 'if you want what', 38],
        ['TOP-RIGHT-MESSAGE-1', 'workshop closing in 10', 36],
        ['BOTTOM-RIGHT-DM-LINK-2', 'if there s a', 37],
        ['TOP-RIGHT-MESSAGE-1', 'less than 5 minutes', 38],
        ['TOP-RIGHT-MESSAGE-1', 'workshop closing join now', 40],
        ['TOP-RIGHT-MESSAGE-1', 'last call thank you', 41]
      ]
    },
    'ic-ai-arbitrage': {
      link: 'impactclients.co/save',
      stay: {
        'RIGHT-PANEL-WELCOME-1': 20, 'RIGHT-PANEL-NO-NEED-1': 21, 'RIGHT-PANEL-STAY-1': 20, 'TOP-TAG-STAY-1': 4463,
        'RIGHT-PANEL-STEP-1': 18, 'TOP-RIGHT-TOO-LATE-1': 19, 'RIGHT-PANEL-FREEDOM-1': 18,
        'RIGHT-PANEL-STEP-2': 18, 'TOP-BANNER-STEPS-1': 34, 'RIGHT-PANEL-NEW-WAY-1': 19,
        'TOP-BANNER-NEXT-1': 34, 'RIGHT-PANEL-STEP-3': 18, 'RIGHT-PANEL-STEP-4': 18,
        'RIGHT-PANEL-EXCUSES-1': 24, 'RIGHT-PANEL-DONT-GO-1': 18, 'TOP-RIGHT-AI-1': 18,
        'RIGHT-PANEL-GUARANTEE-1': 18, 'RIGHT-PANEL-BONUS-1': 18, 'RIGHT-PANEL-BONUS-2': 18,
        'RIGHT-PANEL-BONUS-3': 18, 'RIGHT-PANEL-BONUS-4': 18, 'RIGHT-PANEL-BONUS-5': 18,
        'RIGHT-PANEL-BONUS-6': 18, 'RIGHT-PANEL-OPEN-1': 30, 'TOP-BUTTON-1': 'close',
        'TOP-BANNER-OPEN-1': 64, 'RIGHT-PANEL-SPOTS-1': 21, 'RIGHT-PANEL-DISCOUNT-1': 43,
        'TOP-BANNER-CODES-1': 64, 'BOTTOM-RIGHT-DM-LINK-1': 36, 'RIGHT-PANEL-JOIN-1': 34,
        'RIGHT-PANEL-SEAT-1': 31, 'TOP-RIGHT-PRICE-1': 45, 'TOP-BANNER-MESSAGE-1': 70,
        'BOTTOM-RIGHT-SPOTS-1': 36, 'RIGHT-PANEL-NEW-MEMBERS-1': 38, 'RIGHT-PANEL-DEADLINE-2': 41,
        'TOP-BANNER-DEADLINE-2': 64, 'TOP-RIGHT-DEADLINE-2': 28, 'BOTTOM-RIGHT-DM-WAIT-1': 51,
        'RIGHT-PANEL-DEADLINE-4': 32, 'TOP-BANNER-BONUSES-1': 64, 'TOP-RIGHT-SPOTS-3': 29,
        'RIGHT-PANEL-NEW-MEMBERS-2': 25, 'RIGHT-PANEL-DEADLINE-1': 43, 'TOP-BANNER-DISCOUNT-1': 64,
        'TOP-RIGHT-NOTES-1': 45, 'RIGHT-PANEL-REASONS-1': 33, 'TOP-RIGHT-DEADLINE-1': 34,
        'TOP-TAG-DEADLINE-1': 1800, 'TOP-BANNER-DEADLINE-1': 60, 'RIGHT-PANEL-DEADLINE-6': 29,
        'BOTTOM-RIGHT-DM-PRICE-1': 45, 'BOTTOM-RIGHT-SPOTS-4': 29, 'RIGHT-PANEL-DEADLINE-5': 33,
        'TOP-BANNER-DISCOUNT-2': 64, 'TOP-RIGHT-DEADLINE-3': 49, 'RIGHT-PANEL-OFFER-1': 27,
        'TOP-BANNER-SPOTS-1': 64, 'BOTTOM-RIGHT-DM-JOIN-1': 34, 'RIGHT-PANEL-DEADLINE-3': 39,
        'TOP-BANNER-LINK-1': 69, 'RIGHT-PANEL-SPOTS-5': 22, 'BOTTOM-RIGHT-DM-DEADLINE-2': 33,
        'RIGHT-PANEL-SPOTS-2': 31, 'TOP-RIGHT-NOTICE-1': 55, 'RIGHT-PANEL-SPOTS-3': 29,
        'BOTTOM-RIGHT-DM-DEADLINE-1': 45, 'TOP-BANNER-CHECKS-1': 64, 'BOTTOM-RIGHT-COMPARE-1': 32,
        'BOTTOM-RIGHT-DM-LINK-3': 45, 'TOP-BANNER-DEADLINE-3': 62, 'RIGHT-PANEL-SPOTS-4': 25,
        'TOP-TAG-DEADLINE-2': 900, 'BOTTOM-RIGHT-DM-DEADLINE-3': 36, 'BOTTOM-RIGHT-SPOTS-5': 47,
        'BELOW-BANNER-DEADLINE-1': 'close'
      },
      lines: [
        ['BOTTOM-RIGHT-DM-HELLO-1', 'welcome to the ai', 32],
        ['TOP-RIGHT-MESSAGE-1', 'richard just got us', 22],
        ['BOTTOM-RIGHT-DM-HELLO-1', 'does this sound a', 27],
        ['TOP-RIGHT-MESSAGE-1', '3 questions get answered', 30],
        ['TOP-RIGHT-MESSAGE-1', 'just for showing up', 25],
        ['TOP-RIGHT-MESSAGE-1', 'one is for everyone', 27],
        ['TOP-RIGHT-MESSAGE-1', 'write this down you', 28],
        ['TOP-RIGHT-MESSAGE-1', 'want to watch richard', 22],
        ['TOP-RIGHT-MESSAGE-1', 'he hit refresh $21', 23],
        ['BOTTOM-RIGHT-DM-HELLO-1', 'ever done all the', 27],
        ['TOP-RIGHT-MESSAGE-1', '$900 million a day', 25],
        ['TOP-RIGHT-MESSAGE-1', 'over half a million', 27],
        ['BOTTOM-RIGHT-DM-HELLO-1', 'that $350 000 check', 21],
        ['TOP-RIGHT-MESSAGE-1', 'firing your boss paying', 26],
        ['TOP-RIGHT-MESSAGE-1', 'the whole method in', 30],
        ['TOP-RIGHT-MESSAGE-1', 'want to find a', 20],
        ['TOP-RIGHT-MESSAGE-1', 'one sale $177 to', 25],
        ['TOP-RIGHT-MESSAGE-1', 'step 1 done in', 22],
        ['TOP-RIGHT-MESSAGE-1', 'question 1 does it', 28],
        ['TOP-RIGHT-MESSAGE-1', 'want to watch ai', 25],
        ['TOP-RIGHT-MESSAGE-1', 'real person or ai', 21],
        ['BOTTOM-RIGHT-DM-HELLO-1', 'no camera no editing', 24],
        ['TOP-RIGHT-MESSAGE-1', 'an ai monk a', 25],
        ['TOP-RIGHT-MESSAGE-1', 'under 600 followers over', 26],
        ['TOP-RIGHT-MESSAGE-1', 'lilla s first 3', 27],
        ['TOP-RIGHT-MESSAGE-1', 'i would rather you', 23],
        ['TOP-RIGHT-MESSAGE-1', 'question 2 could you', 26],
        ['TOP-RIGHT-MESSAGE-1', 'zero followers that s', 26],
        ['BOTTOM-RIGHT-DM-HELLO-1', 'too old not techy', 23],
        ['TOP-RIGHT-MESSAGE-1', 'got a question of', 24],
        ['TOP-RIGHT-MESSAGE-1', '3 for 3 it', 25],
        ['TOP-RIGHT-MESSAGE-1', '$30 million more in', 23],
        ['BOTTOM-RIGHT-DM-HELLO-1', 'everyone you ve seen', 27],
        ['TOP-RIGHT-MESSAGE-1', 'the big mystery box', 20],
        ['TOP-RIGHT-MESSAGE-1', 'to see the one', 22],
        ['TOP-RIGHT-MESSAGE-1', 'this is the unfair', 23],
        ['TOP-RIGHT-MESSAGE-1', 'look at what allen', 26],
        ['TOP-RIGHT-MESSAGE-1', 'you re never doing', 25],
        ['BOTTOM-RIGHT-DM-HELLO-1', 'stay right here that', 24],
        ['TOP-RIGHT-MESSAGE-1', '$2 000 off for', 24],
        ['TOP-RIGHT-MESSAGE-1', 'the risk is on', 34],
        ['TOP-RIGHT-MESSAGE-1', 'make your first $1', 15],
        ['TOP-RIGHT-MESSAGE-1', 'action bonuses $7 288', 32],
        ['TOP-RIGHT-MESSAGE-1', '$20 448 in total', 21],
        ['TOP-RIGHT-MESSAGE-1', 'your mystery box is', 24],
        ['TOP-RIGHT-MESSAGE-1', 'type 1 in the', 23],
        ['BOTTOM-RIGHT-DM-LINK-2', 'type 2 in the', 31],
        ['TOP-RIGHT-MESSAGE-1', 'type 3 in the', 37],
        ['BOTTOM-RIGHT-DM-LINK-2', 'the clock is on', 41],
        ['TOP-RIGHT-MESSAGE-1', 'congratulations renata greg stephanie', 39],
        ['BOTTOM-RIGHT-DM-LINK-2', 'instant access to all', 37],
        ['TOP-RIGHT-MESSAGE-1', 'join today and you', 23],
        ['BOTTOM-RIGHT-DM-LINK-2', 'what s the one', 43],
        ['TOP-RIGHT-MESSAGE-1', 'ready to join claim', 43],
        ['BOTTOM-RIGHT-DM-LINK-2', 'quick water break for', 34],
        ['TOP-RIGHT-MESSAGE-1', 'a homeschooling mom of', 36],
        ['BOTTOM-RIGHT-DM-LINK-2', 'about $9 000 her', 14],
        ['BOTTOM-RIGHT-DM-LINK-2', 'what do you have', 36],
        ['BOTTOM-RIGHT-DM-LINK-2', 'got 30 minutes a', 41],
        ['TOP-RIGHT-MESSAGE-1', 'card not going through', 41],
        ['BOTTOM-RIGHT-DM-LINK-2', 'your very first win', 22],
        ['TOP-RIGHT-MESSAGE-1', 'welcome in mary piotr', 34],
        ['BOTTOM-RIGHT-DM-LINK-2', 'do the simple steps', 53],
        ['BOTTOM-RIGHT-DM-LINK-2', 'to these members every', 36],
        ['TOP-RIGHT-MESSAGE-1', 'welcome in teresa jason', 35],
        ['BOTTOM-RIGHT-DM-LINK-2', 'from 80 hour weeks', 34],
        ['BOTTOM-RIGHT-DM-LINK-2', 'if you don t', 32],
        ['TOP-RIGHT-MESSAGE-1', 'money is not even', 16],
        ['TOP-RIGHT-MESSAGE-1', '30 minutes left $2', 35],
        ['TOP-RIGHT-MESSAGE-1', 'patrick noriko rick gary', 36],
        ['BOTTOM-RIGHT-DM-LINK-2', '7 reasons to say', 22],
        ['BOTTOM-RIGHT-DM-LINK-2', 'i m answering a', 41],
        ['TOP-RIGHT-MESSAGE-1', 'about 20 minutes to', 41],
        ['TOP-RIGHT-MESSAGE-1', 'this is so new', 38],
        ['TOP-RIGHT-MESSAGE-1', 'nina shawn cindy stacy', 37],
        ['BOTTOM-RIGHT-DM-LINK-2', 'what s holding you', 41],
        ['TOP-RIGHT-MESSAGE-1', 'workshop closing in 15', 38],
        ['TOP-RIGHT-MESSAGE-1', '2 000 five star', 14],
        ['BOTTOM-RIGHT-DM-LINK-2', 'you have 3 options', 16],
        ['TOP-RIGHT-MESSAGE-1', 't have to be', 36],
        ['BOTTOM-RIGHT-DM-LINK-2', 'nobody sends you a', 38],
        ['TOP-RIGHT-MESSAGE-1', 'workshop closing in 10', 34],
        ['BOTTOM-RIGHT-DM-LINK-2', 'put your dream number', 36],
        ['TOP-RIGHT-MESSAGE-1', 'elizabeth sam raquel darren', 36],
        ['TOP-RIGHT-MESSAGE-1', 'less than 5 minutes', 36],
        ['BOTTOM-RIGHT-DM-LINK-2', 'a year from now', 30],
        ['TOP-RIGHT-MESSAGE-1', 'workshop closing $2 000', 38],
        ['TOP-RIGHT-MESSAGE-1', 'last call thank you', 48]
      ,
        ['BOTTOM-RIGHT-DM-HELLO-1', 'hey welcome to the', 32],
        ['BOTTOM-RIGHT-DM-HELLO-1', 'i m also building', 14],
        ['BOTTOM-RIGHT-DM-HELLO-1', 'here we go this', 15],
        ['BOTTOM-RIGHT-DM-HELLO-1', 'folding burritos for minimum', 25],
        ['BOTTOM-RIGHT-DM-HELLO-1', 'someone blew up my', 19],
        ['BOTTOM-RIGHT-DM-HELLO-1', 'you make a digital', 28],
        ['BOTTOM-RIGHT-DM-HELLO-1', 'video games dream jobs', 24],
        ['BOTTOM-RIGHT-DM-HELLO-1', 'i was 19 when', 26],
        ['BOTTOM-RIGHT-DM-HELLO-1', '3 rules for picking', 25],
        ['BOTTOM-RIGHT-DM-HELLO-1', 'when you win i', 26],
        ['BOTTOM-RIGHT-DM-HELLO-1', '100% ready in seconds', 19],
        ['BOTTOM-RIGHT-DM-HELLO-1', 'write this one down', 24],
        ['BOTTOM-RIGHT-DM-HELLO-1', 'the original red robe', 25],
        ['BOTTOM-RIGHT-DM-HELLO-1', 'you just watched ai', 23],
        ['BOTTOM-RIGHT-DM-HELLO-1', 'a full time 9', 24],
        ['BOTTOM-RIGHT-DM-HELLO-1', 'worried your boss might', 23],
        ['BOTTOM-RIGHT-DM-HELLO-1', 'she hits refresh on', 22],
        ['BOTTOM-RIGHT-DM-HELLO-1', 'brand new account zero', 22],
        ['BOTTOM-RIGHT-DM-HELLO-1', 'you post they watch', 21],
        ['BOTTOM-RIGHT-DM-HELLO-1', 'one account working run', 23],
        ['BOTTOM-RIGHT-DM-HELLO-1', 'this is not passive', 14],
        ['BOTTOM-RIGHT-DM-HELLO-1', 'straight talk this is', 14],
        ['BOTTOM-RIGHT-DM-HELLO-1', 'the biggest problem with', 24],
        ['BOTTOM-RIGHT-DM-HELLO-1', 'pick generate share scale', 22],
        ['BOTTOM-RIGHT-DM-HELLO-1', '$21 million $30 million', 23],
        ['BOTTOM-RIGHT-DM-HELLO-1', 'i couldn t wait', 22],
        ['BOTTOM-RIGHT-DM-HELLO-1', '72 hours from now', 25],
        ['BOTTOM-RIGHT-DM-HELLO-1', 'what used to take', 23],
        ['BOTTOM-RIGHT-DM-HELLO-1', 'stuck at 3 in', 23],
        ['BOTTOM-RIGHT-DM-HELLO-1', '$4 000 on the', 14],
        ['BOTTOM-RIGHT-DM-HELLO-1', 'we re in your', 24],
        ['BOTTOM-RIGHT-DM-LINK-2', 'the moment you join', 22],
        ['BOTTOM-RIGHT-DM-LINK-2', 'listen to these members', 36],
        ['BOTTOM-RIGHT-DM-LINK-2', 'hi i m answering', 41],
        ['BOTTOM-RIGHT-DM-LINK-2', 'remember the why you', 36]]
    }
  };

  const mine = () => {
    const s = S(), l = String(typeof s.link === 'function' ? s.link() : s.link || '');
    return TIMES[s.id] || Object.values(TIMES).find(t => t.link && l.includes(t.link)) || {};
  };
  const AFTER = /^(OFFER|TOP-BUTTON|TOP-TAG-DEADLINE|BELOW|TOP-BANNER-(?!STEPS|NEXT)|TOP-RIGHT-(PRICE|NOTES|NOTICE|DEADLINE|SPOTS)|BOTTOM-RIGHT-(DM-(?!HELLO)|SPOTS|COMPARE)|RIGHT-PANEL-(OPEN|DISCOUNT|JOIN|SEAT|DEADLINE|REASONS|OFFER|SPOTS|NEW-MEMBERS))/;
  const flat = t => String(t || '').replace(/\{(?:name|firstname)\}/gi, ' ').toLowerCase().replace(/https?:\S+/g, ' ').replace(/[^a-z0-9$%]+/g, ' ').trim();
  const kindOf = c => c.startsWith('RIGHT-PANEL') ? 'panel' : c.startsWith('OFFER') ? 'offer' : /^(TOP-BANNER)/.test(c) ? 'above' : c.startsWith('BELOW') ? 'below' : c === 'TOP-BUTTON-1' ? 'button' : c.startsWith('TOP-TAG') ? 'tag' : 'side';

  let sold = false;
  function stayOf(code, text, typed) {
    const m = mine(), t = flat(text || ''), cfgS = S();
    if (t && Array.isArray(cfgS.schedule)) {
      const cSec = time((cfgS.clock || {}).close);
      const curSec = (K() && K().now && typeof K().now().time === 'number') ? K().now().time : null;
      let sHit = null, bestScore = -1, bestDist = Infinity;
      for (let si = 0; si < cfgS.schedule.length; si++) {
        const x = cfgS.schedule[si];
        if (!x || x.off || x.code !== code || !x.text) continue;
        const rawParts = String(x.text).split(/\{(?:FIRST)?NAME\}/i);
        const startsWithToken = /^\s*\{(?:FIRST)?NAME\}/i.test(x.text);
        const segs = rawParts.map(p => flat(p)).filter(Boolean);
        if (!segs.length) continue;
        let pos = 0, matchedChars = 0, ok = true;
        for (let pi = 0; pi < segs.length; pi++) {
          const seg = segs[pi];
          const probe = seg.length > 36 ? seg.slice(0, 36) : seg;
          const idx = t.indexOf(probe, pos);
          if (idx < 0 || (pi === 0 && !startsWithToken && idx > 2)) { ok = false; break; }
          matchedChars += probe.length;
          pos = idx + probe.length;
        }
        if (!ok) {
          // Fallback prefix match when CSV punctuation or URL truncation shortened the tail
          const firstSeg = segs[0];
          if (!startsWithToken && firstSeg.length >= 18 && t.startsWith(firstSeg.slice(0, 22))) {
            ok = true;
            matchedChars = 22;
          }
        }
        if (ok) {
          const dist = (curSec != null && x.at) ? Math.abs(time(x.at) - curSec) : 0;
          if (matchedChars > bestScore || (matchedChars === bestScore && dist < bestDist)) {
            bestScore = matchedChars;
            bestDist = dist;
            sHit = x;
          }
        }
      }
      if (sHit) {
        if (sHit.until === 'close') return 86400;
        if (sHit.until && sHit.at) {
          const d = time(sHit.until) - time(sHit.at);
          if (d > 0) return (cSec && time(sHit.until) >= cSec - 1) ? 86400 : d;
        }
        if (sHit.stay > 0) return sHit.stay;
      }
    }
    const l = t && (m.lines || []).find(x => x[0] === code && t.includes(x[1]));
    if (l) return l[2];
    const v = (m.stay || {})[code];
    if (v === 'close') return 86400;
    if (v && !(t && /TOP-RIGHT-MESSAGE-1$|HELLO-1$|LINK-2$/.test(code))) return v;
    if (typed && typed > 0) return typed;
    const k = kindOf(code), n = t ? t.split(' ').length : 14, read = 4 + n / 2.6;
    if (/button|tag|below/.test(k)) return typed || 86400;
    if (k === 'offer') return 290;
    const pastOpen = sold || !!(K() && K().isPastOpen && K().isPastOpen());
    return Math.round(AFTER.test(code) || pastOpen ? Math.min(60, Math.max(30, read + 12)) : Math.min(40, Math.max(15, read + 12)));
  }

  const up = new Map(), pend = new Map(), rows = [];
  D.addEventListener('rk:show', e => {
    const d = e.detail || {}, c = d.code;
    if (!c) return;
    if (up.has(c)) clearTimeout(up.get(c).t);
    const pArr = pend.get(c);
    const pEntry = pArr && pArr.length ? pArr.shift() : null;
    const pStay = pEntry && typeof pEntry === 'object' ? pEntry.stay : (pEntry || 0);
    if (pArr && !pArr.length) pend.delete(c);
    const should = pStay || d.should || stayOf(c, '', 0);
    const row = { piece: c, at: d.time, upMs: Date.now(), upT: d.time, should: should || 0 };
    rows.push(row);
    const holdSec = pEntry ? (pStay || d.should || 0) : 0;
    const t = holdSec && holdSec < 80000 && kindOf(c) !== 'panel' && kindOf(c) !== 'offer'
      ? setTimeout(() => { row.why = 'its time was up'; if (K()) K().hide(c); }, holdSec * 1000)
      : 0;
    up.set(c, { row, t, full: (pEntry && pEntry.full) || '', text: (pEntry && pEntry.text) || '' });
  });
  D.addEventListener('rk:hide', e => {
    const d = e.detail || {}, u = up.get(d.code);
    if (!u) return;
    clearTimeout(u.t);
    up.delete(d.code);
    if (d.why === 'hidden' && (!K() || !K().now || K().now().time === 0)) return;
    const curT = K() && K().now ? K().now().time : null;
    const wallSec = Math.round((Date.now() - u.row.upMs) / 1000);
    u.row.stayed = (typeof curT === 'number' && typeof u.row.upT === 'number' && curT >= u.row.upT && Math.abs((curT - u.row.upT) - wallSec) > 2)
      ? Math.round(curT - u.row.upT)
      : wallSec;
    u.row.why = u.row.why || d.why;
  });

  let synced = 0;
  function syncCloseAt() {
    const e = W.ampxCloseAt;
    if (!e || !K()) return;
    const q = K().now(), c = q.time != null && q.left > 0 ? q.time + q.left : time((S().clock || {}).close);
    const at = e instanceof Date ? +e : typeof e === 'number' ? (e < 1e12 ? e * 1000 : e) : Date.parse(e);
    if (at > Date.now()) { K().sync(c - (at - Date.now()) / 1000); synced = 1; }
  }
  function box(n, code) {
    const e = n.parentElement, own = [O.chatRow, O.sticky, O.offer].filter(Boolean).map(s => e.closest(s)).find(Boolean);
    if (own) return own;
    const offer = /^OFFER/.test(code), len = n.data.length;
    let b = e;
    for (let i = 0; i < 6; i++) {
      const p = b.parentElement;
      if (!p || p === D.body || p.querySelector('video,ul.chat_list,iframe')) break;
      if (offer ? b.querySelector('a,button') : p.textContent.trim().length > len + 40) break;
      b = p;
    }
    return b;
  }
  const words = (el, n) => {
    const raw = ((n.parentElement && (n.parentElement.innerText || n.parentElement.textContent)) || n.data).replace(ZW, '');
    const t = raw.includes('[') ? raw : n.data.replace(ZW, '');
    return t.replace(RE, '').replace(/[ \t]+/g, ' ').replace(/ ?(?=(?:\u2705|\u274C|>>) ?)/g, m => (m ? '\n' : m)).replace(/ (?=\d\) )/g, '\n').trim();
  };
  const stillLive = (el, v) => {
    if (!el.isConnected || !el.textContent.replace(ZW, '').includes(v.full)) return false;
    if (el.classList && el.classList.contains('rkt-off')) {
      for (let p = el.parentElement; p && p !== D.body; p = p.parentElement) {
        if (p.hidden || p.style.display === 'none' || getComputedStyle(p).display === 'none') return !!D.hidden;
      }
      return true;
    }
    const hasR = el.getClientRects().length > 0;
    if (hasR) { v.hadRects = true; return true; }
    if (v.hadRects) return !!D.hidden;
    return !el.hidden && el.style.display !== 'none' && getComputedStyle(el).display !== 'none';
  };

  function take(n) {
    const cleanData = n.data.replace(ZW, '');
    const m = cleanData.match(RE);
    if (!m || !K()) return;
    const full = m[0], code = m[1].toUpperCase(), count = m[2], timer = m[3], hold = m[4];
    if (!K().codes().includes(code)) return;
    const el = box(n, code);
    if (!el || el.closest('.rk') || (done.has(el) && held.get(el) !== undefined && held.get(el).full === full)) {
      if (held.has(el)) held.get(el).goneAt = 0;
      return;
    }
    const chat = !!(O.chatRow && el.matches && el.matches(O.chatRow));
    const curT = K().now ? K().now().time : null;
    const hasSched = Array.isArray(S().schedule) && S().schedule.length > 0;
    const fresh = hasSched
      ? (typeof curT === 'number' && isFinite(curT) && curT >= 0.5)
      : ((Date.now() - born > O.settle) || (typeof curT === 'number' && curT >= 1));
    const text = words(el, n);
    const hadRects = !chat && el.getClientRects().length > 0;
    el.classList.add('rkt-off');
    el.setAttribute('aria-hidden', 'true');
    if (!hasSched && (AFTER.test(code) || (mine().link && text.includes(mine().link)))) sold = true;
    if (done.has(el) && chat) return;
    done.add(el);
    if (/^TOP-TAG-STAY-[12]$/.test(code) && (S().id === 'tjr-profit-sniper' || (((S().offer || {}).gift || {}).noStayTag))) return;
    syncCloseAt();
    const planHandled = !!(K().hasPlanMatch && K().hasPlanMatch(code, { count, timer, text }));
    const nowT = K().now ? K().now().time : null;
    if (chat) {
      if (!fresh || planHandled) return;
      fire(code, { stay: stayOf(code, text, +hold), text, count, _fromTags: true, ...(timer != null ? { timer } : {}) }, full);
      return;
    }
    if (planHandled) {
      held.set(el, { full, code, text, goneAt: 0, hadRects, planHandled: true, bornMs: Date.now(), bornT: nowT });
      return;
    }
    for (const [oldEl, oldV] of held.entries()) {
      if (oldEl !== el && oldV.full === full && (oldV.text || '') === (text || '') && (!oldV.goneAt || Date.now() - oldV.goneAt < 2500)) {
        held.delete(oldEl);
        held.set(el, { full, code, text, goneAt: 0, hadRects: hadRects || oldV.hadRects, bornMs: oldV.bornMs, bornT: oldV.bornT });
        return;
      }
    }
    const curUp = up.get(code);
    if (curUp && !/^OFFER/.test(code) && curUp.full === full && (curUp.text || '') === (text || '')) {
      held.set(el, { full, code, text, goneAt: 0, hadRects, bornMs: curUp.row ? curUp.row.upMs : Date.now(), bornT: curUp.row ? curUp.row.upT : nowT });
      return;
    }
    held.set(el, { full, code, text, goneAt: 0, hadRects, bornMs: Date.now(), bornT: nowT });
    fire(code, { stay: stayOf(code, text, +hold), text, count, _fromTags: true, ...(timer != null ? { timer } : {}) }, full);
  }

  function fire(code, o, full = '') {
    const rawTxt = o.text || '';
    if (!o.text) delete o.text;
    if (!o.count) delete o.count;
    const isOffer = /^OFFER/.test(code);
    const effStay = isOffer ? 86400 : (o.stay || 86400);
    const pArr = pend.get(code) || [];
    pArr.push({ stay: effStay, full, text: rawTxt });
    pend.set(code, pArr);
    const ok = K().fire(code, kindOf(code) === 'panel' ? o : { ...o, stay: effStay });
    if (!ok) {
      pArr.pop();
      if (!pArr.length) pend.delete(code);
    }
    log.push({ code, ok, ...o });
    return ok;
  }

  function scanList(nodes) {
    const chatPanels = [];
    for (const x of nodes) {
      const pEl = x.parentElement;
      if (!pEl || pEl.closest('.rk,script,style,textarea')) continue;
      const m = x.data.replace(ZW, '').match(RE);
      if (m && m[1].toUpperCase().startsWith('RIGHT-PANEL') && O.chatRow) {
        const cEl = pEl.closest(O.chatRow);
        if (cEl && !done.has(cEl)) chatPanels.push(cEl);
      }
    }
    if (chatPanels.length > 1) {
      for (let i = 0; i < chatPanels.length - 1; i++) {
        chatPanels[i].classList.add('rkt-off');
        chatPanels[i].setAttribute('aria-hidden', 'true');
        done.add(chatPanels[i]);
      }
    }
    nodes.forEach(x => { if (x.parentElement && !x.parentElement.closest('.rk,script,style,textarea')) take(x); });
  }

  function scan(root) {
    if (!root) return;
    if (root.nodeType === 3) return root.data.includes('[') && root.parentElement && !root.parentElement.closest('.rk,script,style,textarea') && take(root);
    if (root.nodeType !== 1 || root.closest('.rk,script,style,textarea')) return;
    const w = D.createTreeWalker(root, 4), l = [];
    let t;
    while ((t = w.nextNode())) if (t.data.includes('[')) l.push(t);
    scanList(l);
  }

  function ended() {
    const nowMs = Date.now();
    const curT = K() && K().now ? K().now().time : null;
    held.forEach((v, el) => {
      if (stillLive(el, v)) { v.goneAt = 0; return; }
      const textStillThere = el.isConnected && el.textContent.replace(ZW, '').includes(v.full);
      const transient = !el.isConnected || textStillThere;
      if (transient && !v.goneAt) {
        v.goneAt = nowMs;
        setTimeout(ended, 440);
        return;
      }
      if (transient && nowMs - v.goneAt < 420) return;
      held.delete(el);
      const stillHasSameTag = el.isConnected && el.textContent.replace(ZW, '').includes(v.full);
      if (!stillHasSameTag) {
        done.delete(el);
        el.classList.remove('rkt-off');
      }
      const wallHad = Math.round((nowMs - (v.bornMs || nowMs)) / 1000);
      const had = (typeof curT === 'number' && typeof v.bornT === 'number' && curT >= v.bornT && Math.abs((curT - v.bornT) - wallHad) > 2)
        ? Math.round(curT - v.bornT)
        : wallHad;
      const u = up.get(v.code);
      if (u) u.row.everwebinarHadIt = had;
      else {
        for (let i = rows.length - 1; i >= 0; i--) {
          if (rows[i].piece === v.code && rows[i].everwebinarHadIt == null) { rows[i].everwebinarHadIt = had; break; }
        }
      }
      if (v.planHandled || (K().isPlanActive && K().isPlanActive(v.code)) || (v.code === 'TOP-BUTTON-1' && K().isPastOpen && K().isPastOpen())) return;
      // In 3.3, non-offer pieces hold for their stayOf() duration instead of dropping early when EverWebinar clears its singleton sticky!
      if (!/^OFFER/.test(v.code) && u && (u.t || u.row.should >= 80000)) return;
      const now = K().now().showing;
      const aside = K().now().aside || {};
      if ((Object.values(now).includes(v.code) || Object.values(aside).includes(v.code)) && ![...held.values()].some(x => x.code === v.code)) {
        if (u) u.row.why = /^OFFER/.test(v.code) ? 'its offer ended' : 'ended';
        K().hide(v.code);
      }
    });
  }

  /* Heal EverWebinar AppReplayRoomPage live chat cursor & Vuex timeFromStart across background-tab switches and stalls */
  function healEwLiveReplayState() {
    try {
      const app = D.getElementById('app');
      const vue = (app && ((app._vnode && app._vnode.component && app._vnode.component.proxy) || app.__vue__)) || null;
      if (!vue || !vue.isLive || vue.emulateStream === false) return;
      const lw = vue.$refs && vue.$refs.layoutWrapper;
      if (!lw || (!lw.videoStarted && !lw.startBroadcastClicked)) return;
      const trueSec = vue.startFromTimestamp > 0
        ? Math.floor(Date.now() / 1000) - vue.startFromTimestamp
        : Number(vue.backupTimeFromStart || 0);
      if (trueSec > 12 && typeof vue.timeFromStart === 'number' && vue.timeFromStart < trueSec - 12 && vue.$store && vue.$store.commit) {
        vue.$store.commit('room/setTimeFromStart', { time: trueSec, meta: { source: 'rk-heal', drift: trueSec - vue.timeFromStart } });
        if (typeof vue.getChatAt === 'number' && vue.getChatAt < trueSec - 90) {
          vue.getChatAt = Math.floor(trueSec / 60) * 60 - 30;
        }
      }
      const refT = Math.max(Number(vue.timeFromStart || 0), trueSec);
      if (refT > 25 && Array.isArray(vue.chat) && vue.nextIndex && typeof vue.nextIndex.chat === 'number') {
        let idx = vue.nextIndex.chat;
        if (vue.chat[idx] && refT - Number(vue.chat[idx].timeFromStart || 0) > 25) {
          while (idx < vue.chat.length && Number(vue.chat[idx].timeFromStart || 0) < refT - 15) idx++;
          vue.nextIndex.chat = idx;
        }
      }
    } catch (_) {}
  }

  /* Persistent pieces for late-joiners & mid-stream refreshes (GET STARTED button past link drop, top tags, final banner) */
  function keep() {
    healEwLiveReplayState();
    if (!K() || !K().now) return;
    const n = K().now();
    if (typeof n.time !== 'number' || !isFinite(n.time) || n.time < 0.5) return;
    const cfgS = S(), c = time((cfgS.clock || {}).close);
    if (c && n.time >= c) return;
    const sched = Array.isArray(cfgS.schedule) ? cfgS.schedule : [];
    const planManaged = x => !!(sched.length && K().hasPlanMatch && K().hasPlanMatch(x));
    const sh = Object.values(n.showing || {}), as = Object.values(n.aside || {});
    const isUp = x => sh.includes(x) || as.includes(x);
    const put = (x, extra = {}) => {
      if (planManaged(x)) return;
      if (!isUp(x) && K().codes().includes(x)) {
        fire(x, { stay: 86400, _fromTags: true, ...extra });
      }
    };
    if (K().isPastOpen) sold = !!K().isPastOpen();
    const pastOpen = sold || !!(K().isPastOpen && K().isPastOpen());
    if (pastOpen) {
      sold = true;
      put('TOP-BUTTON-1');
      if (/^TOP-TAG-STAY/.test((n.showing && n.showing.tag) || '')) K().hide(n.showing.tag);
      const td1 = sched.find(x => x && x.code === 'TOP-TAG-DEADLINE-1');
      const td2 = sched.find(x => x && x.code === 'TOP-TAG-DEADLINE-2');
      const tdStart = td1 && td1.at ? time(td1.at) : (c ? c - 2700 : 0);
      const tdSwap = td2 && td2.at ? time(td2.at) : (c ? c - 900 : 0);
      if (n.left > 0 && n.time >= tdStart && Math.abs(n.time - tdSwap) > 5 && (td1 || (mine().stay || {})['TOP-TAG-DEADLINE-1'])) {
        put(n.time >= tdSwap ? 'TOP-TAG-DEADLINE-2' : 'TOP-TAG-DEADLINE-1');
      }
      const finItem = sched.find(x => x && x.code === 'BELOW-BANNER-DEADLINE-1');
      const finWindow = (finItem && finItem.at && c) ? Math.max(60, c - time(finItem.at)) : (cfgS.id === 'ht-one-order-away' ? 245 : 240);
      const finTimer = (finItem && finItem.timer) ? String(finItem.timer) : (cfgS.id === 'ht-one-order-away' ? '04:05' : '4');
      if (n.left > 0 && n.left <= finWindow && (finItem || (mine().stay || {})['BELOW-BANNER-DEADLINE-1'] === 'close')) {
        put('BELOW-BANNER-DEADLINE-1', { timer: finTimer });
      }
    } else {
      const noStayTag = !!(cfgS.id === 'tjr-profit-sniper' || (((cfgS.offer || {}).gift || {}).noStayTag));
      if (noStayTag) {
        if (/^TOP-TAG-STAY/.test((n.showing && n.showing.tag) || '')) K().hide(n.showing.tag);
        return;
      }
      const stayItem = sched.find(x => x && !x.off && /^TOP-TAG-STAY-[12]$/.test(x.code));
      if (stayItem && stayItem.at && stayItem.until) {
        const stAt = time(stayItem.at), stTo = time(stayItem.until);
        if (n.time >= stAt && n.time < stTo && !isUp(stayItem.code)) {
          fire(stayItem.code, { stay: Math.max(5, Math.round(stTo - n.time)), _fromTags: true });
        }
      } else if (cfgS.id === 'ic-ai-arbitrage' && n.time >= 430 && n.time < 4893 && !isUp('TOP-TAG-STAY-1')) {
        fire('TOP-TAG-STAY-1', { stay: Math.max(5, Math.round(4893 - n.time)), _fromTags: true });
      } else if (cfgS.id === 'ht-one-order-away' && n.time >= 710 && n.time < 5940 && !isUp('TOP-TAG-STAY-2')) {
        fire('TOP-TAG-STAY-2', { stay: Math.max(5, Math.round(5940 - n.time)), _fromTags: true });
      }
    }
  }

  function start() {
    if (!K() || !D.body) return setTimeout(start, 120);
    scan(D.body);
    try { keep(); } catch (_) {}
    setTimeout(() => { try { keep(); } catch (_) {} }, 250);
    setInterval(() => { try { keep(); } catch (_) {} }, 1000);
    let q = 0;
    const isOwnUi = t => {
      const e = t && (t.nodeType === 1 ? t : t.parentElement);
      return !!(e && e.closest && e.closest('.rk,#zm-app,script,style,textarea'));
    };
    new MutationObserver(l => {
      const batch = [];
      let extMut = false;
      for (let i = 0; i < l.length; i++) {
        const m = l[i];
        if (isOwnUi(m.target)) continue;
        extMut = true;
        if (m.type === 'characterData') {
          if (m.target.data && m.target.data.includes('[')) batch.push(m.target);
        } else {
          for (let j = 0; j < m.addedNodes.length; j++) {
            const n = m.addedNodes[j];
            if (n.nodeType === 3) { if (n.data && n.data.includes('[')) batch.push(n); }
            else if (n.nodeType === 1 && !n.closest('.rk,#zm-app,script,style,textarea')) {
              const w = D.createTreeWalker(n, 4);
              let t;
              while ((t = w.nextNode())) if (t.data.includes('[')) batch.push(t);
            }
          }
        }
      }
      if (batch.length) scanList(batch);
      if (extMut && held.size > 0 && !q) q = setTimeout(() => { q = 0; ended(); }, 60);
    }).observe(D.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['class', 'style', 'hidden'] });

    const report = () => {
      const f = t => t == null ? '' : [t / 3600 | 0, t / 60 % 60 | 0, t % 60 | 0].map(x => String(x).padStart(2, '0')).join(':');
      const o = rows.map(r => ({
        piece: r.piece,
        wentUp: f(r.at),
        stayedUp: r.stayed == null ? 'still up' : r.stayed,
        shouldStay: r.should >= 80000 ? 'to the end' : r.should,
        whyItLeft: r.why || '',
        everwebinarHadIt: r.everwebinarHadIt == null ? '' : r.everwebinarHadIt
      }));
      if (console.table) console.table(o);
      return o;
    };
    const clearReport = () => { rows.length = 0; up.clear(); pend.clear(); };
    W.RoomKitTags = {
      version: '3.3.0',
      report,
      clearReport,
      times: () => (mine().link || 'NO TIMES FOUND FOR THIS ROOM'),
      stayOf,
      log,
      scan: () => scan(D.body),
      held: () => [...held.values()].map(v => v.full),
      synced: () => !!(synced || (K() && K().now && K().now().time != null))
    };
  }
  start();
})();

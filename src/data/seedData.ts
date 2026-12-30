import { MailMessage, TapeRecord, VFile } from '../types';

export const INITIAL_FS: VFile = {
  name: 'C:',
  type: 'folder',
  date: '08/14/95',
  children: [
    {
      name: 'README.TXT',
      type: 'file',
      date: '08/14/95',
      content: `STARLIGHT VIDEO — FRONT DESK PC
===============================
Asset Tag : SV-PC-04
Location  : Counter #2 (Next to the Rewinder)
OS        : TapeDeck OS '95 v1.4

Quick Tips:
- Open "Terminal" for DOS-style commands (type HELP).
- Check "StarMail" for staff shift notes and customer holds.
- Browse "Tape Catalog" to update VHS rental statuses.
- Double-click any .TXT file to edit it in Notepad.

Remember: Be Kind, Rewind!`,
    },
    {
      name: 'STAFF',
      type: 'folder',
      date: '08/12/95',
      children: [
        {
          name: 'CLOSING.TXT',
          type: 'file',
          date: '08/10/95',
          content: `CLOSING CHECKLIST (NIGHT SHIFT)
-------------------------------
1. Check drop box outside the glass door at 9:45 PM.
2. Rewind all returns on Deck A & Deck B before shelving.
3. Log late fees in Tape Catalog (no fees for 1st-time members).
4. Lock the back storage room (where the projector reels are).
5. Leave the neon "OPEN" switch OFF, keep counter lamp ON.

Note from Maya:
The old cabinet in the back buzzes when it rains. Don't unplug it—
the alarm keypad shares the same power strip!`,
        },
        {
          name: 'SHIFT_LOG.TXT',
          type: 'file',
          date: '08/14/95',
          content: `AUG 14, 1995 — SHIFT NOTES
--------------------------
[10:05] Opened shop. Two tapes in the drop slot.
[12:40] Regular asked about the blank cassette on Shelf Z.
        Told him it's probably a staff test tape.
[16:15] Modem beeped twice on its own. Weird line noise.
[19:30] Reordered 50 clam-shell cases from Pacific Media.`,
        },
      ],
    },
    {
      name: 'ARCHIVE',
      type: 'folder',
      date: '07/29/95',
      children: [
        {
          name: 'INVENTORY_95.TXT',
          type: 'file',
          date: '07/28/95',
          content: `MID-YEAR TAPE INVENTORY
-----------------------
Action / Adventure : 412 tapes
Sci-Fi & Mystery   : 268 tapes
Classic Cinema     : 194 tapes
Documentaries      : 109 tapes
Home Video (Misc)  :   7 unlabeled cassettes (Shelf Z)

Missing:
- #SV-014 "Harbor Lights" (last checked out 06/19/95)
- #SV-088 "Static Over Pine Ridge" (marked ON HOLD)`,
        },
        {
          name: 'DIALUP.CFG',
          type: 'file',
          date: '05/03/95',
          content: `[MODEM]
PORT=COM2
BAUD=14400
INIT=ATZ
BBS_NAME=NIGHT_OWL_BBS
BBS_NOTE=Try typing "STATUS" or "TAPES" in Terminal.`,
        },
      ],
    },
    {
      name: 'NOTES',
      type: 'folder',
      date: '08/13/95',
      children: [
        {
          name: 'PLAYLIST.TXT',
          type: 'file',
          date: '08/11/95',
          content: `COUNTER BOOMBOX MIX (SIDE A)
----------------------------
01. Rain on Neon Glass
02. Highway 9 at Midnight
03. Cassette Dream
04. Arcade Glow
05. Last Train to Mercer`,
        },
        {
          name: 'TODO.TXT',
          type: 'file',
          date: '08/14/95',
          content: `TODO
----
[x] Fix squeaky wheel on rolling cart
[ ] Label the 7 mystery tapes on Shelf Z
[ ] Call Dave back about Friday's late-fee waiver
[ ] Order more grape soda for the breakroom fridge`,
        },
      ],
    },
  ],
};

export const INITIAL_MAIL: MailMessage[] = [
  {
    id: 'm1',
    from: 'maya@starlightvideo.local',
    to: 'counter2@starlightvideo.local',
    subject: 'Friday rush + unlabeled tape on Shelf Z',
    date: '08/14/95 14:22',
    read: false,
    body: `Hey,

Just a heads-up: we're expecting a big crowd tonight for the weekend special (2-for-1 on Sci-Fi & Mystery).

Also, someone slipped an unlabeled VHS tape into the night drop with a sticky note that says "CHECK THE TIMECODE AT 03:14". I put it on Shelf Z for now until we have a quiet moment to preview it on the breakroom VCR.

Don't forget to lock up the back room!
— Maya`,
  },
  {
    id: 'm2',
    from: 'dave@pacificmedia.local',
    to: 'orders@starlightvideo.local',
    subject: 'Shipment #4418 confirmed',
    date: '08/13/95 09:41',
    read: false,
    body: `Hello Starlight Video,

Your order of:
  - 50x Clear VHS Clam-Shell Cases
  - 2x Dry-Type VHS Head Cleaners
  - 10x Fluorescent Return Stickers (Pink)

has been packed and will arrive Thursday morning before 11:00 AM.

Thanks for your business!
Dave — Pacific Media Supply`,
  },
  {
    id: 'm3',
    from: 'sysop@nightowl.bbs',
    to: 'member@starlightvideo.local',
    subject: 'Welcome to Night Owl BBS',
    date: '08/08/95 23:07',
    read: true,
    body: `>> CONNECTION ESTABLISHED (14400 BPS) <<

Welcome to Night Owl BBS — your local late-night board for movie buffs, tape traders, and synth enthusiasts.

Tip: From your desktop Terminal, run:
  HELP     list all available commands
  WHOAMI   show current station info
  TAPES    quick inventory summary
  CAT      read files right from C:\\

Sign off cleanly so the phone line stays free!`,
  },
  {
    id: 'm4',
    from: 'sam@starlightvideo.local',
    to: 'maya@starlightvideo.local',
    subject: 'Re: Coffee machine',
    date: '08/05/95 17:15',
    read: true,
    body: `Fixed it! The switch just needed a firm wiggle. I left a fresh pot on the burner.

P.S. Remind me to swap out the CRT degausser cable next week, the corners get slightly purple after 6 hours.`,
  },
];

export const INITIAL_TAPES: TapeRecord[] = [
  { id: 'SV-001', title: 'Midnight Frequency', year: 1994, genre: 'Sci-Fi', shelf: 'B-02', status: 'IN STOCK' },
  { id: 'SV-014', title: 'Harbor Lights', year: 1989, genre: 'Mystery', shelf: 'C-11', status: 'CHECKED OUT', dueDate: '06/26/95' },
  { id: 'SV-027', title: 'Neon Alley', year: 1993, genre: 'Action', shelf: 'A-04', status: 'IN STOCK' },
  { id: 'SV-042', title: 'Echoes of Cedar Creek', year: 1991, genre: 'Drama', shelf: 'D-08', status: 'IN STOCK' },
  { id: 'SV-059', title: 'Orbit Station 9', year: 1995, genre: 'Sci-Fi', shelf: 'B-07', status: 'CHECKED OUT', dueDate: '08/16/95' },
  { id: 'SV-063', title: 'Cassette Kid', year: 1987, genre: 'Adventure', shelf: 'A-15', status: 'IN STOCK' },
  { id: 'SV-088', title: 'Static Over Pine Ridge', year: 1992, genre: 'Mystery', shelf: 'Z-01', status: 'ON HOLD' },
  { id: 'SV-104', title: 'Glass Horizon', year: 1990, genre: 'Sci-Fi', shelf: 'B-12', status: 'IN STOCK' },
  { id: 'SV-112', title: 'The Last Projectionist', year: 1986, genre: 'Documentary', shelf: 'E-03', status: 'IN STOCK' },
  { id: 'SV-130', title: 'Rain on Mercer Street', year: 1994, genre: 'Noir', shelf: 'C-04', status: 'CHECKED OUT', dueDate: '08/15/95' },
];

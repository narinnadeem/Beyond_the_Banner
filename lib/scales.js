// Post-task (pre-reveal) instruments. SHORT PROTOCOL (target 7-9 min).

// Tracking-knowledge quiz written for this study (NOT a validated scale).
// 4 items; "Don't know" is scored as incorrect. Score range 0-4.
const KNOWLEDGE = [
  { id: 'k1', text: 'A website can recognise your browser again even if you never accept any cookies.', key: true },
  { id: 'k3', text: 'Private / incognito mode hides your activity from the websites you visit.', key: false },
  { id: 'k5', text: 'Clicking "Reject all" on a cookie banner stops all tracking on that website.', key: false },
  { id: 'k6', text: 'An invisible image on a page can tell a company that you loaded that page.', key: true },
];

// IUIPC-8 (Gross, 2021; adapted from Malhotra, Kim & Agarwal, 2004). Full list kept for reference.
const IUIPC8_VERIFIED = true;
const IUIPC8 = [
  { id: 'ctrl1', dim: 'control', text: 'Online privacy is really a matter of my right to control how my information is collected, used and shared.' },
  { id: 'ctrl2', dim: 'control', text: 'Control over my personal information lies at the heart of online privacy.' },
  { id: 'awa1', dim: 'awareness', text: 'Companies seeking information online should disclose how the data are collected, processed and used.' },
  { id: 'awa2', dim: 'awareness', text: 'A good online privacy policy should have a clear and conspicuous disclosure.' },
  { id: 'awa3', dim: 'awareness', text: 'It is very important to me that I know how my personal information will be used.' },
  { id: 'coll1', dim: 'collection', text: 'It usually bothers me when online companies ask me for personal information.' },
  { id: 'coll2', dim: 'collection', text: 'It bothers me to give personal information to so many online companies.' },
  { id: 'coll3', dim: 'collection', text: 'I am concerned that online companies are collecting too much personal information about me.' },
];
// Short form actually administered: one item per IUIPC dimension (report as "IUIPC-3, adapted", not validated).
const IUIPC3 = IUIPC8.filter((i) => ['ctrl1', 'awa3', 'coll3'].includes(i.id));

// Cues participants may have used (asked BEFORE the reveal, multi-select).
const CUES = [
  { id: 'banner', label: 'Whether the website showed a cookie notice' },
  { id: 'design', label: 'How professional or trustworthy the website looked' },
  { id: 'content', label: 'What the website was about' },
  { id: 'browser', label: 'Something my browser showed (e.g. an icon or warning)' },
  { id: 'assume_all', label: 'I assume all websites track me' },
  { id: 'assume_none', label: 'I assume small websites like these do not track' },
  { id: 'guess', label: 'I was mostly guessing' },
];

// HCI constructs rated after EACH website (1-7), on one screen, AFTER the belief questions.
const SITE_RATINGS = [
  { id: 'trust', construct: 'Trust', text: 'How much do you trust this website?', low: 'Not at all', high: 'Completely' },
  { id: 'transparency', construct: 'Visibility of system status / transparency',
    text: 'How clearly did this website show what it does with information about you?', low: 'Not at all clearly', high: 'Very clearly' },
  { id: 'control', construct: 'User control and freedom (perceived control)',
    text: 'How much control did you have over what this website collected about you?', low: 'No control', high: 'Full control' },
];

// Cognitive load: ONE short raw NASA-TLX (3 subscales: mental, effort, frustration), 0-100, asked once at the end.
// (Hart & Staveland, 1988; reduced form, report as "raw TLX-3".) Per-site Paas item removed.
const TLX = [
  { id: 'mental', text: 'Mental demand: how mentally demanding was the task?', low: 'Very low', high: 'Very high' },
  { id: 'effort', text: 'Effort: how hard did you have to work to accomplish your level of performance?', low: 'Very low', high: 'Very high' },
  { id: 'frustration', text: 'Frustration: how insecure, discouraged, irritated, stressed or annoyed were you?', low: 'Very low', high: 'Very high' },
];

module.exports = { KNOWLEDGE, IUIPC8, IUIPC3, IUIPC8_VERIFIED, CUES, SITE_RATINGS, TLX };

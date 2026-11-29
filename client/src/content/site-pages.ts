import type { SitePageEntry } from './types';
import { templates } from './templates';

const previewImage = '/previews/freegridpaper-preview.svg';
const socialImage = '/og/freegridpaper-og.svg';
const updatedAt = '2026-05-22';
// Only for pages actually changed in the 2026-11-01 batch: / became the
// generator, and /templates moved its gallery above the intro text.
// Other site pages keep the older date; do not bump them without a
// real change to that page.
const updatedAt20261101 = '2026-11-01';

export const sitePages: SitePageEntry[] = [
  {
    kind: 'site',
    id: 'home',
    slug: '',
    path: '/',
    // Root is the generator itself, with its own canonical URL. It is
    // no longer a redirect to /templates, which remains the library.
    canonicalPath: '/',
    indexable: true,
    title: 'FreeGridPaper - Free Printable Grid Paper Generator',
    description: 'Generate custom printable grid paper, dot grids, lined paper, music staves, and specialty stationery instantly as vector PDFs.',
    h1: 'FreeGridPaper',
    summary: 'Create print-ready stationery PDFs directly in your browser.',
    answerSummary: 'FreeGridPaper is a printable-paper generator and reference library for graph paper, dot grid, ruled paper, music paper, hex maps, storyboards, and other specialty layouts.',
    updatedAt: updatedAt20261101,
    previewImage,
    socialImage,
    body: [
      {
        heading: 'Print-ready paper',
        body: 'FreeGridPaper creates crisp vector PDFs for graph paper, dot grids, writing paper, music paper, and specialty layouts.',
      },
    ],
  },
  {
    kind: 'site',
    id: 'templates',
    slug: 'templates',
    path: '/templates',
    canonicalPath: '/templates',
    indexable: true,
    title: 'Printable Paper Templates | FreeGridPaper',
    description: 'Browse every FreeGridPaper template, including graph paper, dot grids, hex grids, lined paper, music paper, and drawing guides.',
    h1: 'Printable Paper Templates',
    summary: 'Browse every printable paper generator by category.',
    answerSummary: 'FreeGridPaper organizes printable paper by use case so users can reach a canonical template or preset page quickly instead of relying on query-string generator states.',
    updatedAt: updatedAt20261101,
    previewImage,
    socialImage,
    bestFor: ['Finding the right printable paper type quickly', 'Starting from a known preset', 'Exploring related guides and comparison pages'],
    referenceFacts: [
      { label: 'Current template count', value: `${templates.length}` },
      { label: 'Output format', value: 'Vector PDF' },
      { label: 'Printing rule', value: 'Print at Actual Size or 100%' },
    ],
    body: [
      {
        heading: 'How to use the library',
        body: 'Start with a category if you know the job to be done, such as bullet journaling, engineering homework, music notation, tabletop mapping, or handwriting practice. Then choose a template or preset page that matches the physical paper and spacing you need.',
      },
      {
        heading: 'Why canonical pages matter',
        body: 'The generator supports many settings combinations, but the best citeable destinations are the canonical template, preset, and guide pages. Those routes describe the intent, measurements, and print guidance in stable URLs that search systems can index.',
      },
    ],
    relatedQuestions: [
      { question: 'Which graph paper size should I start with?', answer: '5 mm and 1/4 inch graph paper are the most useful starting points for general graphing and technical work.', href: '/guides/graph-paper-sizes-explained' },
      { question: 'What dot grid spacing is best for bullet journals?', answer: '5 mm is the most common bullet-journal spacing because it balances structure and writing room.', href: '/guides/best-dot-grid-spacing-for-bullet-journaling' },
      { question: 'How do I print the paper at the right size?', answer: 'Export the PDF, then print at Actual Size or 100% scale so the physical spacing stays accurate.', href: '/guides/how-to-print-at-actual-size' },
    ],
  },
  {
    kind: 'site',
    id: 'faq',
    slug: 'faq',
    path: '/faq',
    canonicalPath: '/faq',
    indexable: true,
    title: 'Frequently Asked Questions | FreeGridPaper',
    description: 'Answers to common questions about creating, customizing, downloading, and printing FreeGridPaper PDFs.',
    h1: 'Frequently Asked Questions',
    summary: 'Help for generating and printing paper templates correctly.',
    answerSummary: 'Most printable-paper problems come down to choosing the right spacing and printing the PDF at Actual Size. The FAQ covers those basics plus common use cases for presets and specialty templates.',
    updatedAt,
    previewImage,
    socialImage,
    faqs: [
      {
        question: 'How do I generate and download a PDF?',
        answer: 'Use a quick download preset or customize your paper type, size, and settings, then click Download PDF. The PDF is generated instantly in your browser.',
      },
      {
        question: 'What paper types are available?',
        answer: `FreeGridPaper includes ${templates.length} current printable templates, including graph paper, dot grids, isometric dots, hex grids, lined paper, handwriting guides, music staff paper, guitar tab, bass tab, checklist paper, calligraphy guides, genkoyoushi, perspective grids, comic layouts, storyboards, engineering paper, and large-format poster options.`,
      },
      {
        question: 'How do I print the PDF correctly?',
        answer: 'Set Page Scaling or Scale to 100% or Actual Size, disable Shrink to Fit, and use minimum margins when exact grid measurements matter.',
      },
    ],
    body: [],
  },
  {
    kind: 'site',
    id: 'about',
    slug: 'about',
    path: '/about',
    canonicalPath: '/about',
    indexable: true,
    title: 'About FreeGridPaper',
    description: 'Learn about FreeGridPaper, a browser-based tool for printable vector PDF stationery.',
    h1: 'About FreeGridPaper',
    summary: 'FreeGridPaper is built for fast, private, print-ready stationery generation.',
    answerSummary: 'FreeGridPaper publishes printable-paper templates and factual reference pages designed to help users choose the right paper format, export a clean PDF, and print it at accurate physical dimensions.',
    updatedAt,
    previewImage,
    socialImage,
    referenceFacts: [
      { label: 'Publisher', value: 'Ellie Petal Media' },
      { label: 'Primary output', value: 'Vector PDF' },
      { label: 'Site purpose', value: 'Printable paper generation and reference' },
    ],
    body: [
      {
        heading: 'Built for printing',
        body: 'The tool focuses on accurate spacing, crisp vector output, and practical templates that work from a browser.',
      },
      {
        heading: 'Why the site publishes reference pages',
        body: 'Many printable-paper searches are really sizing, comparison, or use-case questions. FreeGridPaper pairs the generator with stable reference pages so the measurement guidance and template recommendations can be indexed and cited directly.',
      },
    ],
  },
  {
    kind: 'site',
    id: 'contact',
    slug: 'contact',
    path: '/contact',
    canonicalPath: '/contact',
    indexable: true,
    title: 'Contact FreeGridPaper',
    description: 'Contact FreeGridPaper for questions, corrections, and template suggestions.',
    h1: 'Contact',
    summary: 'Send questions, corrections, and template suggestions for FreeGridPaper.',
    answerSummary: 'Use the published contact channels for corrections, template requests, or factual updates. FreeGridPaper treats measurement errors and print guidance corrections as high-priority fixes because they affect real-world output.',
    updatedAt,
    previewImage,
    socialImage,
    body: [
      {
        heading: 'Get in touch',
        body: 'For questions, corrections, or template ideas, contact Ellie Petal Media through the published contact channels for this site.',
      },
    ],
  },
  {
    kind: 'site',
    id: 'privacy',
    slug: 'privacy',
    path: '/privacy',
    canonicalPath: '/privacy',
    indexable: true,
    title: 'Privacy Policy | FreeGridPaper',
    description: 'How FreeGridPaper handles local PDF generation, browser storage, Google Analytics, site hosting, email, and optional Ko-fi support.',
    h1: 'Privacy Policy',
    summary: 'Ellie Petal Media publishes FreeGridPaper.com. This policy explains what stays on your device, what information is shared with service providers, and what choices you have.',
    updatedAt: '2026-11-28',
    previewImage,
    socialImage,
    body: [
      {
        heading: 'PDFs, settings, and share links',
        body: 'FreeGridPaper generates previews and downloadable PDFs in your browser. The generator does not upload your PDF files. It uses browser storage for generator settings and named presets, and a service worker may cache site files for faster loading and offline use. FreeGridPaper does not display ads or require an account.',
        items: [
          'Your saved settings and presets remain on the device and browser where you saved them until you delete them or clear the site’s browser storage.',
          'If you use Copy Link, the copied URL contains your current generator settings. Anyone you share that link with can read those settings. Loading or sharing that URL may also expose it to hosting and analytics services or the service you use to share it.',
        ],
      },
      {
        heading: 'Hosting and site operation',
        body: 'Our hosting provider, Netlify, receives technical information when your browser requests a page or file, such as your IP address, browser information, requested URL, and request time. Hosting infrastructure may log this information to deliver the site, protect it from abuse, and diagnose service problems.',
        links: [{ label: 'Netlify privacy policy', href: 'https://www.netlify.com/privacy/' }],
      },
      {
        heading: 'Google Analytics and cookies',
        body: 'We use Google Analytics to understand traffic, identify useful templates, and improve the site. Google Analytics can set first-party cookies such as _ga and receive information such as page URLs and titles, referrers, browser and device information, usage identifiers, and approximate location. Our custom events measure actions such as selecting a template, copying a share link, and downloading PDFs. Depending on the event, we send details such as the paper type, page size, batch count, or referring service. These events do not include the contents of your generated PDF.',
        items: [
          'You can manage cookies and site data in your browser or use Google’s Analytics opt-out add-on where supported. Clearing site data also removes your saved settings and presets.',
          'Google’s Analytics property settings govern how long identifiable event and user data are stored in Analytics.',
        ],
        links: [
          { label: 'How Google uses data from sites that use its services', href: 'https://policies.google.com/technologies/partner-sites' },
          { label: 'Google Analytics retention controls', href: 'https://support.google.com/analytics/answer/7667196' },
          { label: 'Google Analytics opt-out add-on', href: 'https://tools.google.com/dlpage/gaoptout' },
        ],
      },
      {
        heading: 'Optional support through Ko-fi',
        body: 'The support button loads code and an icon from Ko-fi’s CDN and requests a font from Google Fonts. These requests can expose technical information, such as your IP address and browser details, before you click the button. If you choose to support us, you continue on Ko-fi, where Ko-fi and the payment provider handle the transaction under their own privacy policies. FreeGridPaper does not collect your card details through the generator.',
        items: [
          'Ko-fi or its payment provider may share your name or display name, email address, tip message, and transaction information with Ellie Petal Media. We use these details to administer and record support payments and respond to related inquiries.',
          'Your display name and any public tip message may appear on Ko-fi according to the options you choose there.',
        ],
        links: [
          { label: 'Ko-fi privacy and cookie policy', href: 'https://more.ko-fi.com/privacy' },
          { label: 'What Ko-fi shares with creators', href: 'https://help.ko-fi.com/hc/en-us/articles/360009392953-What-information-do-supporters-share-Public-private-options' },
          { label: 'Google Fonts privacy information', href: 'https://developers.google.com/fonts/faq/privacy' },
        ],
      },
      {
        heading: 'Email and disclosure',
        body: 'If you email Ellie Petal Media, we receive your email address and the information you choose to send. We use it to reply and follow up on your request. Our email and other service providers may handle information to provide their services. We may also disclose information when required by law or to protect the site or someone’s rights or safety.',
      },
      {
        heading: 'Retention, security, and international processing',
        body: 'Retention depends on the type of information and why it is needed. Correspondence may be kept to resolve and document requests. Transaction records may be kept for accounting, tax, or legal obligations. Providers handle their own logs and records under their policies and settings. Providers may process information in countries other than yours. The site uses HTTPS in production. Please avoid sending sensitive information by email or in shared links.',
      },
      {
        heading: 'Your choices and privacy requests',
        body: 'Depending on where you live, you may have rights to access, correct, delete, or obtain a copy of personal information, to object to or restrict certain processing, or to complain to your local privacy regulator. Email Ellie Petal Media to make a request or ask a question. We may need to confirm your identity or ask for the details needed to find the relevant information. For information held by Ko-fi or a payment provider, you can also contact that provider directly.',
        links: [{ label: 'Email legal@freegridpaper.com', href: 'mailto:legal@freegridpaper.com' }],
      },
      {
        heading: 'Changes to this policy',
        body: 'We publish changes on this page and update the revision date when the policy changes.',
      },
    ],
  },
];

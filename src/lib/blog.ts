export type BlogBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "quote"; text: string };

export type BlogPost = {
  slug: string;
  title: string;
  description: string;
  date: string;
  dateLabel: string;
  readingTime: string;
  category: string;
  keywords: string[];
  related: string[];
  body: BlogBlock[];
};

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "how-to-hire-a-website-creator",
    title: "How to Hire the Right Website Creator for Your Business",
    description:
      "A practical checklist for choosing a website creator: what to ask in the first call, what a real quote includes, and which questions expose a weak builder.",
    date: "2026-12-02",
    dateLabel: "December 2, 2026",
    readingTime: "6 min read",
    category: "Hiring",
    keywords: [
      "professional website creator",
      "hire a web developer",
      "website creator",
      "web design cost",
    ],
    related: [
      "website-creator-checklist",
      "small-business-local-seo",
      "core-web-vitals-for-websites",
    ],
    body: [
      {
        type: "p",
        text: "Choosing a website creator is a business decision, not a design decision. The prettiest site in your inbox will not bring in a single customer if it loads slowly, says nothing about what you sell, and asks visitors to hunt for a phone number. The right process starts by separating four things that get blurred together: what the site must do, what it must look like, what it must cost, and how long it will take.",
      },
      { type: "h2", text: "Start with the job the site has to do" },
      {
        type: "p",
        text: "Write down the single action you want a visitor to take. For most small businesses it is simpler than it sounds: call the number, send an enquiry on WhatsApp or email, book a table, or fill a contact form. Every design decision should be judged against that one action. If a page element does not help the visitor reach it, it is decoration competing with your business.",
      },
      {
        type: "ul",
        items: [
          "Define the primary call to action before any layout is drawn.",
          "Decide which pages are essential and which can wait for a later phase.",
          "List the information the visitor needs to trust you: proof you exist, what you do, where you work, how to reach you.",
        ],
      },
      { type: "h2", text: "Ask questions that reveal experience" },
      {
        type: "p",
        text: "A good website creator will give you straight answers about process and trade-offs. A weak one will only talk about visuals. Before you compare quotes, ask each candidate the same five questions.",
      },
      {
        type: "ol",
        items: [
          "Can you show me a live site you built that is similar to what I need, and what was your role on it?",
          "What will happen to my Google search ranking when the new site launches?",
          "Who will own the domain, the hosting and the source code once the project ends?",
          "How will the site perform on a mid-range Android phone over a slow 4G connection?",
          "What is included after launch, and what costs extra in year two?",
        ],
      },
      {
        type: "p",
        text: "The fifth question is where many quotes get vague. Hosting, the domain renewal, a maintenance plan, content updates and future redesigns are separate ongoing costs. Ask for them as line items. A transparent quote tells you the total cost of owning the website over two years, not just the price of building it.",
      },
      { type: "h2", text: "Judge the technical choices, not the jargon" },
      {
        type: "p",
        text: "You do not need to understand every acronym to check whether a build will last. These are the four things worth asking about directly.",
      },
      {
        type: "ul",
        items: [
          "Mobile-first design: the majority of your traffic will arrive on a phone, and the layout must be designed for that screen first.",
          "Page speed: images and third-party scripts are usually the biggest cause of slow pages, and both are fixable at design time.",
          "Search basics: unique page titles, meta descriptions, a sitemap, structured data and a clean heading structure.",
          "Ownership and portability: the code and the domain should be yours, with no lock-in to a proprietary builder.",
        ],
      },
      {
        type: "quote",
        text: "If a developer cannot explain what happens to your Google ranking on launch day, they have not thought about it at all.",
      },
      { type: "h2", text: "Set the review process before work starts" },
      {
        type: "p",
        text: "Agree on how feedback works in week one. Two focused review rounds are usually enough for a small business site, and unlimited revisions are a warning sign that no direction was agreed. Ask for a staged plan: first a structure and copy outline, then a visual direction, then the build. Reviewing an outline is far cheaper than rewriting finished pages.",
      },
      { type: "h2", text: "Know what a good handover looks like" },
      {
        type: "p",
        text: "A finished project should arrive with the domain and hosting set up in your name, the source code handed over, the contact form tested from a real device, and a clear explanation of how to update the content yourself. If your website creator cannot show you where the form sends messages or how to change a price, the project is not finished, regardless of how it looks in a screenshot.",
      },
      {
        type: "p",
        text: "The cheapest website is the one you do not have to rebuild in a year. Choosing a professional website creator is mostly about getting a build that is fast, understandable and genuinely yours. If you want to see what that looks like in practice, my [business website development](/business-website-development) service page sets out exactly what is included and how the build runs.",
      },
    ],
  },
  {
    slug: "restaurant-website-design-guide",
    title: "What a Restaurant Website Actually Needs to Fill Tables",
    description:
      "How to design a restaurant website that fills tables: menu structure, mobile ordering, photo strategy and the local search basics that bring people in.",
    date: "2026-11-18",
    dateLabel: "November 18, 2026",
    readingTime: "6 min read",
    category: "Restaurants",
    keywords: [
      "restaurant website design",
      "restaurant website",
      "online menu design",
      "restaurant reservations website",
    ],
    related: [
      "how-to-hire-a-website-creator",
      "core-web-vitals-for-websites",
      "small-business-local-seo",
    ],
    body: [
      {
        type: "p",
        text: "Most restaurant websites are built like a brochure: a beautiful hero photo, a scrolling story about the chef, and a menu that exists mainly as a PDF. Visitors who arrive on a phone at 7pm, hungry and undecided, do not want a story. They want to know what you serve, how much it costs, where you are, and whether they can get a table tonight.",
      },
      { type: "h2", text: "Put the menu where the search engines and the guests can both find it" },
      {
        type: "p",
        text: "A PDF menu is invisible to Google. A real HTML menu is a searchable page on your own domain, and it can rank for the specific dish and cuisine searches that bring new diners. Build the menu as structured pages, one per section, with plain URLs. Guests get a fast, mobile-friendly page; search engines get readable text they can index.",
      },
      {
        type: "ul",
        items: [
          "Give every menu section its own page, such as a starters page and a desserts page.",
          "Write descriptions in full sentences with the actual ingredients, because people search by dish name and by ingredient.",
          "Keep prices visible and current, and mark vegetarian, vegan, spicy and Jain items clearly.",
          "Add a note about allergens on the menu pages themselves rather than burying it in the footer.",
        ],
      },
      { type: "h2", text: "Treat the phone as the real screen" },
      {
        type: "p",
        text: "Restaurant traffic is overwhelmingly mobile, usually on mobile data, often while the visitor is standing on the pavement outside. A one-megabyte hero image that takes four seconds to appear loses the table before it loads. Compress images to modern formats, serve them at the size the screen needs, and keep the path from landing to menu to booking short.",
      },
      { type: "h2", text: "Give guests one obvious way to book" },
      {
        type: "p",
        text: "Decide what the booking flow is: a table reservation form that connects to your booking software, a WhatsApp message with a prefilled enquiry, a phone number, or an order link. Then make that action visible on every screen without scrolling, including the menu pages. A reservation flow that requires the guest to hunt through a footer will quietly lose bookings.",
      },
      {
        type: "quote",
        text: "Every extra tap between the landing page and the reservation is a table you did not get.",
      },
      { type: "h2", text: "Show the food, not a mood board" },
      {
        type: "p",
        text: "Stock photography of dishes you do not serve is the fastest way to lose trust. Real photographs of your actual plates, taken in natural light, do more for bookings than any amount of design polish. Give each dish its own image, keep the file sizes small, and let guests tap to enlarge. A dish photo set is also the most shareable asset you have, because food content spreads.",
      },
      { type: "h2", text: "Local search is where the evening traffic comes from" },
      {
        type: "p",
        text: "People do not search for a restaurant website. They search for dinner near me, or for biryani in their own city, and they land on whichever restaurant appears. That means the restaurant's Google Business Profile and its website must agree on the name, address, phone number and hours. Identical details, everywhere, is what makes the local results trustworthy to Google and usable to the guest.",
      },
      {
        type: "ul",
        items: [
          "Use the same name, address and phone number on the website, Google Business Profile and every directory listing.",
          "Publish the opening hours on the site, including the special hours for festivals and holidays.",
          "Embed a map and clear directions, and note parking and landmark details nearby.",
          "Add a short description of the cuisine in plain words, because that is what people type.",
        ],
      },
      { type: "h2", text: "Build for the guest who already wants you" },
      {
        type: "p",
        text: "A good restaurant website is not a marketing document. It is a fast, accurate answer to five questions: what do you serve, how much is it, where are you, are you open, and how do I book. Answer those clearly and the design will look premium on its own. The [restaurant website design](/restaurant-website-design) service page covers the page structure and booking flows in more detail.",
      },
    ],
  },
  {
    slug: "core-web-vitals-for-websites",
    title: "How to Make a Website Fast: A Practical Core Web Vitals Guide",
    description:
      "Plain-language guide to Core Web Vitals: what LCP, INP and CLS mean, what good scores look like, and the fixes that move them fastest.",
    date: "2026-11-04",
    dateLabel: "November 4, 2026",
    readingTime: "7 min read",
    category: "Performance",
    keywords: [
      "website speed optimisation",
      "core web vitals",
      "fast business website",
      "page speed seo",
    ],
    related: [
      "website-creator-checklist",
      "how-to-hire-a-website-creator",
      "3d-web-experiences-guide",
    ],
    body: [
      {
        type: "p",
        text: "Google ranks pages by relevance and by experience, and page speed is part of that experience. It also has a direct effect on your business: every extra second of load time costs you a measurable slice of visitors. The good news is that most slow sites are slow for a handful of boring, fixable reasons.",
      },
      { type: "h2", text: "The three metrics, in plain words" },
      {
        type: "p",
        text: "Google groups speed into three Core Web Vitals. You do not need to memorise them, but it helps to know what each one measures, because each one points to a different kind of fix.",
      },
      {
        type: "ul",
        items: [
          "LCP, Largest Contentful Paint: how long the main visible element takes to appear. Usually the hero image or the heading. Good is under 2.5 seconds.",
          "INP, Interaction to Next Paint: how quickly the page responds when a visitor taps or clicks. Good is under 200 milliseconds.",
          "CLS, Cumulative Layout Shift: how much the page jumps around while loading. Good is under 0.1.",
        ],
      },
      { type: "h2", text: "Why images are usually the problem" },
      {
        type: "p",
        text: "An unoptimised photo can be three to five megabytes on a phone. Modern formats such as WebP or AVIF cut that by roughly a factor of five or more, and serving each device only the size it needs cuts it again. Beyond compression, three details matter: a width and height on every image so the layout does not shift, lazy loading for everything below the fold, and preloading only the one image that appears above the fold.",
      },
      {
        type: "quote",
        text: "Resizing an image at 40 percent of the width it was designed for is the cheapest performance win on any website.",
      },
      { type: "h2", text: "JavaScript is the second most common cause" },
      {
        type: "p",
        text: "Animations, carousels, 3D scenes and analytics scripts all cost main-thread time. Modern frameworks let you split code so a visitor only downloads what the page they opened actually needs. The practical checklist is short: ship less code, defer scripts that are not needed for the first paint, and load third-party tags only after the page is interactive.",
      },
      { type: "h2", text: "Give the browser something to cache" },
      {
        type: "p",
        text: "Every visitor who comes back should get a faster site. Long cache lifetimes on static assets, a CDN edge close to the visitor, and a modern image format all mean the second visit is nearly instant. This is invisible to you as an owner and completely invisible to your visitors, which is exactly why it gets skipped.",
      },
      { type: "h2", text: "Fonts are quieter than you think" },
      {
        type: "p",
        text: "Loading a full font family, several weights, as separate files, blocks text rendering while they arrive. Self-hosting the font, trimming it to the weights you actually use, and applying a sensible fallback with font-display: swap removes the invisible waiting period that visitors experience as a slow page.",
      },
      { type: "h2", text: "Measure on a real phone, not your laptop" },
      {
        type: "p",
        text: "Desktop scores are optimistic. Test on a mid-range Android phone over a throttled connection, because that is where most of your visitors are. Google PageSpeed Insights gives a free report for any URL, and Chrome DevTools lets you simulate slow 4G and a slower CPU directly. Fix the biggest red number first; one honest improvement is worth more than a checklist of small ones.",
      },
      { type: "h2", text: "Treat speed as a build decision, not a clean-up job" },
      {
        type: "p",
        text: "Performance is cheapest when it is designed in: compress images as they are added, keep hero imagery to one file, and treat every third-party script as a decision rather than a default. A fast site is not an accident of a good developer. It is a decision they made on day one. If you are planning a build and want the performance budget handled up front, that is part of how I run [business website development](/business-website-development).",
      },
    ],
  },
  {
    slug: "3d-web-experiences-guide",
    title: "When a 3D Web Experience Is Worth It (And When It Is Not)",
    description:
      "A developer's guide to 3D on the web: where interactive 3D helps a business, where it hurts, and how to keep WebGL fast on a phone.",
    date: "2026-10-21",
    dateLabel: "October 21, 2026",
    readingTime: "7 min read",
    category: "3D & Motion",
    keywords: [
      "3d web development",
      "webgl website",
      "interactive website",
      "product visualiser",
    ],
    related: [
      "core-web-vitals-for-websites",
      "how-to-hire-a-website-creator",
      "website-creator-checklist",
    ],
    body: [
      {
        type: "p",
        text: "Interactive 3D is the most abused trend on the web. It gets commissioned because it looks impressive in a video, and it gets removed six months later because it loads slowly, breaks on an older phone, and makes it hard to find anything. It works when the three-dimensionality carries information the visitor actually needs. The [3D web development](/3d-web-development) service page covers how I build those experiences for real business sites.",
      },
      { type: "h2", text: "The three cases where 3D earns its place" },
      {
        type: "ul",
        items: [
          "Products with physical form. Furniture, watches, headphones, footwear and vehicles are hard to judge from flat photographs, and a 3D view lets the visitor rotate and inspect them.",
          "Storytelling that depends on depth. A layered scene, a scroll-driven sequence or a spatial timeline communicates something a flat image cannot.",
          "Brand expression for a business that is judged on craft. For studios and premium products, the quality of the interaction is itself part of the message.",
        ],
      },
      {
        type: "p",
        text: "If your product is a service, a course or a piece of software, 3D is decoration. It should not be in the way of the enquiry form.",
      },
      { type: "h2", text: "What it costs, honestly" },
      {
        type: "p",
        text: "A 3D scene is a 3D model plus an animation system plus a renderer, and all three are heavy. A well-optimised model can be 200 to 400 kilobytes; a careless one can be fifteen megabytes. The rendering cost is paid on the visitor's phone, and phones have less graphics memory than the machine it was modelled on. Budget for performance work from the start, because retrofitting it later means rebuilding.",
      },
      {
        type: "quote",
        text: "If the experience needs a desktop GPU to feel good, it needs a fallback before it needs more polish.",
      },
      { type: "h2", text: "Build the fallback first" },
      {
        type: "p",
        text: "Every 3D experience needs a graceful path for weaker devices. Detect the device capability before loading the scene, and serve a lighter alternative instead: a compressed image sequence, a pre-rendered turntable, or a simplified poster image. A visitor on an old phone should still see something good and should never see a blank screen or a frozen canvas.",
      },
      { type: "h2", text: "Keep the payload honest" },
      {
        type: "p",
        text: "Compress the geometry, reduce the polygon count to what the screen can actually show, use a smaller texture size on mobile, and load the scene after the page is interactive rather than blocking the first paint. The correct order is: the page appears immediately, the text is readable, then the scene finishes loading. Google measures the experience of the whole page, so a slow scene that blocks the headline is expensive even if the animation itself is beautiful.",
      },
      { type: "h2", text: "Give people a way out" },
      {
        type: "p",
        text: "A 3D scene that takes over the scroll is exhausting and hostile on mobile. Let the visitor control it with a drag, keep scroll-linked motion gentle, provide a pause or reduced-motion option, and always leave the navigation and the call to action reachable without interacting with the scene.",
      },
      { type: "h2", text: "Keep the page underneath it indexable" },
      {
        type: "p",
        text: "Search engines read text, so the copy that explains the product must exist in real HTML, not painted into a canvas. The 3D layer should sit on top of a well-structured page with its own headings, product details and price information. A visitor using a keyboard, a screen reader or a crawler should get the complete content.",
      },
      { type: "h2", text: "Judge it by the business result" },
      {
        type: "p",
        text: "The right test is simple: does the 3D experience increase the time people spend understanding the product, or does it just delay the enquiry? Build it when the answer is the first. If the answer is the second, ship a beautifully optimised flat site instead, and spend the budget on speed and copy.",
      },
    ],
  },
  {
    slug: "website-creator-checklist",
    title: "The Website SEO Checklist Every Small Business Should Run",
    description:
      "A jargon-free website SEO checklist you can run in one afternoon: titles, descriptions, headings, schema, sitemap, speed and local listings.",
    date: "2026-10-07",
    dateLabel: "October 7, 2026",
    readingTime: "8 min read",
    category: "SEO",
    keywords: [
      "website seo checklist",
      "on page seo",
      "seo for small business",
      "technical seo",
    ],
    related: [
      "how-to-hire-a-website-creator",
      "core-web-vitals-for-websites",
      "small-business-local-seo",
    ],
    body: [
      {
        type: "p",
        text: "Search engine optimisation is mostly a matter of removing the reasons Google cannot understand your site. You do not need to outsmart an algorithm. You need to make the site legible, fast and honest. This checklist is the version you can run yourself in an afternoon.",
      },
      { type: "h2", text: "One page, one job, one heading" },
      {
        type: "p",
        text: "Every page should target one search intent and carry one H1 that states it in plain language. Headings should descend in order, H1 then H2 then H3, with no skips. This sounds pedantic, but it is how both a screen reader and a crawler work out what the page is about, and it is the cheapest structural fix there is.",
      },
      { type: "h2", text: "Titles and descriptions" },
      {
        type: "ul",
        items: [
          "Give every page a unique title of roughly fifty to sixty characters that names the service and the location or brand.",
          "Write a unique description of about one hundred and fifty characters that explains the page and asks for the action you want.",
          "Never repeat the same title across pages, and never leave a description empty.",
        ],
      },
      { type: "p",
        text: "The title is what people click. If it is generic, the page is a scroll-past. Write it for a human first and the search engine second.",
      },
      { type: "h2", text: "Structured data that matches what you can prove" },
      {
        type: "p",
        text: "Schema markup lets Google read your business details, your services and your question-and-answer sections directly. It is worth adding LocalBusiness, Service, BreadcrumbList and FAQPage where they are genuinely accurate. Be careful with reviews and ratings: only mark up ratings that really exist and that you are entitled to publish. Invented review markup is a manual-action risk with no upside.",
      },
      { type: "h2", text: "The plumbing" },
      {
        type: "ul",
        items: [
          "A sitemap listing every real page, submitted in Google Search Console.",
          "A robots.txt that allows crawling and points to the sitemap, with no blanket Disallow.",
          "A canonical URL on every page so duplicate URLs resolve to one address.",
          "HTTPS everywhere, with every http link redirected to https.",
          "A custom 404 page that keeps visitors moving instead of ending the session.",
        ],
      },
      { type: "h2", text: "Content that answers real questions" },
      {
        type: "p",
        text: "Google rewards pages that answer a question the person typed. Ask what your customers actually ask you, then answer it properly on its own page. A pricing question deserves a pricing page. A location question deserves a location page. Long, thin filler text on every page is worse than fewer, better pages, because thin pages drag down the perceived quality of the whole site.",
      },
      { type: "h2", text: "Internal links and images" },
      {
        type: "p",
        text: "Link between your pages with descriptive anchor text, so a reader and a crawler can both follow the path. Give every image a meaningful alt attribute and compress it. An image with no alt text is invisible to Google Images and to screen readers, which is a real loss of traffic for design-led businesses.",
      },
      { type: "h2", text: "After you publish" },
      {
        type: "p",
        text: "Register the site in Google Search Console, verify it, submit the sitemap, and then use URL inspection to request indexing on the pages you changed. Check the Performance report monthly rather than daily. Rankings move over weeks and months, and a site that is checked every hour gets changed for the wrong reasons.",
      },
      { type: "quote",
        text: "Search engine optimisation is not a trick. It is the work of removing every reason your website cannot be understood.",
      },
      { type: "h2", text: "The one-hour version" },
      {
        type: "p",
        text: "If you only have an hour, do these four things: rewrite the title and description of your most important page, add a real H1 and clean heading order to it, publish one page that answers your most common customer question, and submit the sitemap in Search Console. That single hour usually moves a small local business more than a month of tinkering. The longer version of this guide lives in the [SEO checklist](/website-creator-checklist), and the [3D development guide](/3d-web-experiences-guide) covers the cases where an interactive build is worth the extra weight.",
      },
    ],
  },
  {
    slug: "small-business-local-seo",
    title: "Local SEO for Small Businesses: Getting Found Nearby",
    description:
      "A straight-talking guide to local SEO: consistent business details, Google Business Profile, local pages, reviews and the technical basics that make you visible.",
    date: "2026-09-23",
    dateLabel: "September 23, 2026",
    readingTime: "7 min read",
    category: "Local SEO",
    keywords: [
      "local seo",
      "google business profile",
      "near me search",
      "local search ranking",
    ],
    related: [
      "website-creator-checklist",
      "restaurant-website-design-guide",
      "how-to-hire-a-website-creator",
    ],
    body: [
      {
        type: "p",
        text: "Local search behaves differently from normal search. When someone searches for a service near them, Google does not only look at keywords. It weighs proximity, how well the business is described, how consistent the details are across the web, and how the business performs. Good local SEO is mostly a discipline of consistency.",
      },
      { type: "h2", text: "Consistency is the entire game" },
      {
        type: "p",
        text: "Your business name, address, phone number and hours should be identical everywhere they appear: on the website, on Google Business Profile, on directories, and in any social profile. Small differences confuse both the search engine and the customer who is trying to confirm they found the right place. Pick one format and never deviate from it.",
      },
      { type: "h2", text: "Complete the Google Business Profile properly" },
      {
        type: "ul",
        items: [
          "Choose the most accurate category first, then add secondary categories in order of relevance.",
          "Write the business description in plain language, using the words customers would actually search for.",
          "Upload real photographs of the storefront, the team and the work, and keep adding them.",
          "Fill in every field, including services, products, attributes and opening hours, including special hours for holidays.",
          "Post updates regularly, even short ones. A maintained profile is a ranking factor in its own right.",
        ],
      },
      { type: "p",
        text: "The business profile is usually the strongest single local signal you control, and most small businesses leave it half finished.",
      },
      { type: "h2", text: "Earn genuine reviews" },
      {
        type: "p",
        text: "Ask every satisfied customer, at the moment they are happy, in a way that makes it easy: a link in a receipt email or a message. Never buy reviews, and never invent them. Platforms detect patterns, and fabricated review markup on your own site is a direct risk to the whole domain. Reviews are a by-product of good service; the technical job is simply to make asking easy.",
      },
      { type: "h2", text: "Give the search engine a local page" },
      {
        type: "p",
        text: "If your business serves a specific area, a dedicated page for that area, written with real local detail rather than a swapped city name, helps. Include the places you actually cover, the areas you deliver to, and what you do for that specific audience. The same page with a different town name inserted is thin and duplicate content, and it will not rank.",
      },
      { type: "h2", text: "The technical baseline" },
      {
        type: "p",
        text: "Local search is still web search. A fast mobile site, a clean sitemap, correct structured data, an accurate address on the page and a click-to-call button all feed into how local results are assembled. Local SEO does not replace technical SEO; it sits on top of it.",
      },
      {
        type: "quote",
        text: "The most effective local SEO tactic is not clever. It is the same accurate details, repeated, everywhere, forever. If you are looking for a developer who works with local businesses end to end, my [web developer service page](/web-developer-kalaburagi) covers the local work directly.",
      },
      { type: "h2", text: "Measure the right thing" },
      {
        type: "p",
        text: "Rankings in normal search are noisy and slow. Local performance shows up in concrete numbers: calls from the business profile, direction requests, website taps, and booked enquiries. Track those monthly, alongside the Search Console position report for your location-based phrases. That is a far better signal than staring at a rank tracker.",
      },
    ],
  },
];

export const BLOG_CATEGORIES = Array.from(
  new Set(BLOG_POSTS.map((post) => post.category)),
);

export function getPost(slug: string) {
  return BLOG_POSTS.find((post) => post.slug === slug);
}

export function getPosts() {
  return [...BLOG_POSTS].sort((a, b) => (a.date < b.date ? 1 : -1));
}

import { servicesAr } from "./services.ar";

export type ServiceSlug = "website-development" | "local-seo" | "seo" | "ai-search-optimization";

export type ServiceIcon = "web" | "pin" | "search" | "ai";

type Item = { title: string; body: string };
type Faq = { q: string; a: string };

export type Service = {
  slug: ServiceSlug;
  icon: ServiceIcon;
  name: string;
  short: string;
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  h1: string;
  intro: string;
  problem: Item;
  /** A body sentence that links to another service on this site. */
  bridge: { before: string; slug: ServiceSlug; after: string };
  included: Item[];
  process: Item[];
  fit: string[];
  notFit: string[];
  faqs: Faq[];
  related: ServiceSlug[];
};

export const services: Service[] = [
  {
    slug: "website-development",
    icon: "web",
    name: "Website design and development",
    short: "English websites for businesses in Dubai and the UAE, designed and built to explain the offer and bring enquiries.",
    metaTitle: "Website design in Dubai",
    metaDescription:
      "Website design and web development in Dubai for UAE businesses and Israeli companies expanding here. Fast, clear sites with a straightforward way to enquire.",
    eyebrow: "Website design and development",
    h1: "Website design in Dubai that tells people what you do, and how to reach you",
    intro:
      "Website design in Dubai is usually bought for one reason: a customer has to understand the business on a phone, in English, and then get in touch. Web development in Dubai is the same job seen from the build side. Optivox does both. We plan the pages, write them in plain English, and ship a fast site. There is no studio in Dubai. You work with us through the form or WhatsApp.",
    problem: {
      title: "A polished homepage is not a website that can be found",
      body: "A lot of sites in this market are a homepage, a contact form, and a row of stock photos. They look finished and still fail the two questions a stranger actually has: what do you do, and do you do it where I am? If the answer is buried, or the page is slow on a mobile network, the enquiry goes to whoever explained themselves first.",
    },
    bridge: {
      before: "A site is the base for everything else. Once the pages exist, ",
      slug: "local-seo",
      after: " is how Google Maps learns the same facts, if you are eligible for a listing.",
    },
    included: [
      {
        title: "Pages shaped around real searches",
        body: "Each service you actually sell gets its own page, with a heading and an opening that answer the search, then the detail underneath.",
      },
      {
        title: "Web development that stays fast on a phone",
        body: "Clean markup, careful images, and no pile of unused scripts. The site has to load for someone on a phone in a mall or on the road, not only on office wifi.",
      },
      {
        title: "The SEO basics, built in rather than bolted on",
        body: "Titles, meta descriptions, a sitemap, structured data, and URLs that say what the page is. Ongoing SEO is a separate service. The foundations are part of the build.",
      },
      {
        title: "Copy in your customers' English",
        body: "We write the pages with you. The wording matches how people in the UAE ask for the service, not a translated brochure from another country.",
      },
      {
        title: "A clear way to enquire",
        body: "A short form and a WhatsApp link on the pages where someone is ready to talk. We don't scatter five competing buttons.",
      },
      {
        title: "Room for a second market",
        body: "Israeli companies often already have a Hebrew site. This build is a separate English site for the UAE, linked as the same brand, not a translated copy of the Israel pages.",
      },
    ],
    process: [
      {
        title: "What the site has to do",
        body: "We learn the offer, who it is for in the UAE, and whether you already have a site worth keeping. Then we agree what this one must achieve.",
      },
      {
        title: "Structure and words",
        body: "We map the pages to the searches that matter and write, or rewrite, the text before the visual design locks anything in.",
      },
      {
        title: "Design and build",
        body: "The design follows your brand. The build is a fast, readable site, checked on a phone before it is treated as done.",
      },
      {
        title: "Launch and Search Console",
        body: "We connect Google Search Console, submit the sitemap, and check the forms. You get the keys. Measurement of rankings after launch is the SEO work, if you want it.",
      },
    ],
    fit: [
      "You need a new English site for customers in Dubai, Abu Dhabi, or the wider UAE",
      "Your current site is slow, vague, or written for a different country",
      "You are an Israeli company opening in the UAE and need a site that is not a translation of the one at home",
    ],
    notFit: [
      "You want a design file only, and someone else will build it",
      "You need a large shop, a booking platform, or a custom app",
      "You need the site written in Arabic. We work in English. Hebrew lives on the Israel site.",
    ],
    faqs: [
      {
        q: "What do people mean by website design in Dubai?",
        a: "Usually a business site: the pages, the words, the way it looks, and the way it works on a phone. At Optivox that includes the build. Design that cannot be shipped is not the offer.",
      },
      {
        q: "Is web development in Dubai a separate project?",
        a: "Not with us. The same engagement covers the structure, the writing, the design, and the development. You are not handed between a design studio and a developer who never heard the brief.",
      },
      {
        q: "How long does a business site take?",
        a: "A straightforward company site is often a few weeks once we have the facts and your feedback. The schedule depends on how many pages there are and how quickly decisions come back. We set it at the start, and we don't publish a fixed number of days as if every site were the same.",
      },
      {
        q: "Will the site rank on Google by itself?",
        a: "The build includes the technical base: speed, titles, sitemap, structured data, and pages that say what you do. Ranking for competitive terms takes ongoing SEO. Local map results are a separate question and depend on whether Google will accept a listing for your real location.",
      },
      {
        q: "Can you redesign the site we already have?",
        a: "Yes, if the current site is worth keeping. We look at it first. If the foundation is sound we improve it. If it is fighting you, we replace it and say why.",
      },
      {
        q: "Do you build Arabic websites?",
        a: "No. This service is in English, for customers searching in English. We don't offer Arabic as a standard language. The Israel business site, optivox.co.il, is in Hebrew and English.",
      },
    ],
    related: ["local-seo", "seo"],
  },
  {
    slug: "local-seo",
    icon: "pin",
    name: "Local SEO",
    short: "Google Business Profile and Maps for businesses that genuinely serve Dubai, Abu Dhabi, or both.",
    metaTitle: "Local SEO in Dubai",
    metaDescription:
      "Local SEO in Dubai for Google Business Profile and Maps. For UAE businesses and Israeli companies with a real presence. No virtual office and no fake reviews.",
    eyebrow: "Local SEO",
    h1: "Local SEO in Dubai starts with a Google listing that matches the real business",
    intro:
      "Local SEO in Dubai is how a business shows up in Google Maps and the map pack when someone searches for a service nearby. The work sits on your Google Business Profile, the pages of your site that repeat the same facts, and the other profiles that should not contradict them. Optivox will not invent a Dubai address for you, and we will not buy reviews.",
    problem: {
      title: "Maps is strict about where you actually are",
      body: "Google's local results are full of listings pinned to virtual offices, coworking floors nobody staffs, and addresses borrowed for the sake of a pin. Those listings get suspended, and they train customers not to trust the ones that remain. If you serve Dubai or Abu Dhabi for real, the profile should say so in the way Google's rules allow. If you don't, the honest play is the website and ordinary search, not a map pin.",
    },
    bridge: {
      before: "The profile needs a site that states the same name, service, and area. That site is ",
      slug: "website-development",
      after: ", built so the important pages exist before anyone asks Google to trust them.",
    },
    included: [
      {
        title: "Eligibility, before any editing",
        body: "We say whether you can have a public address, a hidden service-area listing, or neither. A staffed location you control is different from a mailbox or a virtual office. We follow that line.",
      },
      {
        title: "The Google Business Profile itself",
        body: "Categories, description, services, service area, hours, and photos of the real operation. The name on the profile matches the business, not a string of keywords.",
      },
      {
        title: "Dubai and Abu Dhabi treated separately",
        body: "If you genuinely serve both, the profile and the site say so. We don't mint a page for every neighbourhood you have never worked in. A neighbourhood page has to describe work you actually do there.",
      },
      {
        title: "The website pages Maps expects to find",
        body: "A clear service, a clear area, and contact details that match the profile. If the site still says another country and another phone, the listing and the site argue with each other.",
      },
      {
        title: "Reviews from real customers",
        body: "We help you ask the people you have already served. We don't write reviews, buy them, or gate them so only the happy ones are invited.",
      },
      {
        title: "A simple record of what changed",
        body: "You see what was edited on the profile and on the site. We don't hand you a dashboard full of ranks and call it the result.",
      },
    ],
    process: [
      {
        title: "Can you be on Maps here?",
        body: "We look at how you meet customers. A shop, clinic, or office you staff is one case. A service that travels to the customer is another. A company with no UAE presence is a third, and the answer there is usually no listing.",
      },
      {
        title: "Fix the facts",
        body: "Name, category, area, hours, and the matching pages on the site. Contradictions go first, because they are what Google and customers both notice.",
      },
      {
        title: "Fill the gaps that are real",
        body: "Services you offer, photos you can stand behind, and a description a person would recognise. Not a paragraph of city names.",
      },
      {
        title: "Ask for reviews, then watch",
        body: "After the profile is accurate, real customers are the next source of detail. We review what Google shows and what still looks wrong. We don't promise a week-one position.",
      },
    ],
    fit: [
      "You have a real location in Dubai or Abu Dhabi, or you travel to customers there as a genuine service-area business",
      "Your Google listing is missing, suspended, or full of categories and cities you don't serve",
      "You are opening a real UAE operation and want the listing done properly the first time",
    ],
    notFit: [
      "You want a pin at a virtual office, a coworking address you don't staff, or a friend's villa",
      "You want reviews written or purchased",
      "You have no customers in the UAE yet and want Maps to pretend otherwise",
    ],
    faqs: [
      {
        q: "What is local SEO in Dubai?",
        a: "It is the work of being found in Google Maps and the local pack for searches with local intent, such as a service in Dubai or Abu Dhabi. The centre of it is the Google Business Profile, supported by a website that says the same things and by reviews from real customers.",
      },
      {
        q: "Do I need a physical office in Dubai to appear on Google Maps?",
        a: "You need a presence Google's rules accept. A location customers can visit, that you staff, can show its address. A business that goes to the customer can often use a service area and hide the address. A virtual office, a mailbox, or an address you don't operate from is not a presence. We will not set a listing up on one.",
      },
      {
        q: "We are an Israeli company expanding to the UAE. Can you do local SEO for us?",
        a: "Only once there is a real UAE location or a real service-area operation here. Before that, we can build the English site and work on ordinary search. A Dubai map pin with no Dubai operation is the thing we won't do. When the operation is real, we set the profile up to match it.",
      },
      {
        q: "How is Abu Dhabi different from Dubai?",
        a: "They are different cities, with different competitors and different searches. If you serve one, we don't claim the other. If you serve both, each needs to be true on the profile and, where it helps, on its own page. A single page that swaps the city name is not a local strategy.",
      },
      {
        q: "Do you manage or write our reviews?",
        a: "We help you ask customers you have actually served, and we help you respond. We don't write reviews, buy them, or tell unhappy customers not to post. A review profile built that way falls apart, and it is against Google's rules.",
      },
      {
        q: "How long before we show up in the map pack?",
        a: "There is no honest fixed timeline. It depends on the category, how crowded the area is, whether the listing is eligible, and how complete and consistent the facts are. After the first look we tell you what is blocking you. We don't sell a rank by next Friday.",
      },
      {
        q: "What is local search optimization in Dubai?",
        a: "Local search optimization is another name for local SEO: the work that helps a business appear in Google Maps and the local results when someone nearby searches for its service. In Dubai it centres on the Google Business Profile, with the same name, category, area and phone repeated on the website, plus reviews from real customers. It is not the same as ranking in the ordinary blue-link results.",
      },
      {
        q: "How much does local SEO cost in Dubai?",
        a: "There is no single price. The cost depends on the starting point: whether the business is eligible for a listing, how complete the Google Business Profile is, whether the website matches it, and how competitive the category is in Dubai or Abu Dhabi. We look at the profile and the site first, then propose a scope. We do not quote a price before seeing what the work involves.",
      },
    ],
    related: ["website-development", "seo"],
  },
  {
    slug: "seo",
    icon: "search",
    name: "SEO",
    short: "Organic search for the English queries your customers in the UAE actually type.",
    metaTitle: "SEO for businesses in Dubai and the UAE",
    metaDescription:
      "SEO for businesses in Dubai, Abu Dhabi and the wider UAE. Pages written for real searches and judged by enquiries, without a promise of first place.",
    eyebrow: "SEO",
    h1: "SEO for businesses that want customers from Google in the UAE",
    intro:
      "SEO here means earning visibility in Google's ordinary results for searches people in the UAE type: a service, often with Dubai or Abu Dhabi in the query, sometimes without a city at all. It is not a map pin, and it is not a promise of position one. It is pages that deserve to rank, a site that can be crawled, and a record of whether enquiries moved.",
    problem: {
      title: "Most of the noise is pages written for the algorithm, not the buyer",
      body: "The usual pattern is a stack of thin pages, one per neighbourhood, all saying the same thing with the area swapped. They don't help a person choose, and Google has gotten blunt about them. The businesses that get found have a smaller set of pages that answer a real search properly, then internal links that make the set easy to understand.",
    },
    bridge: {
      before: "If the goal is the map pack rather than the blue links, that is ",
      slug: "local-seo",
      after: ". The two support each other, and they are not the same project.",
    },
    included: [
      {
        title: "The searches worth owning",
        body: "We start from how your customers ask for the service in English, in this market. Vanity terms that nobody buys from are dropped, even if they look impressive in a report.",
      },
      {
        title: "Pages that answer first",
        body: "Each important page opens with the answer, then the proof and the detail. The title and the heading say the thing. We don't hide the point under a slogan.",
      },
      {
        title: "Technical cleanup that affects crawling",
        body: "Indexation, canonicals, internal links, speed, and structured data where it describes the page truthfully. We don't add markup for awards or reviews you don't have.",
      },
      {
        title: "Internal links with a job",
        body: "Related services point at each other in sentences a person would follow. The footer is not the only way around the site.",
      },
      {
        title: "Search Console, read in plain language",
        body: "You see which queries bring impressions and which pages earn clicks. The commentary says what we changed and what we think it did. No 40-page PDF.",
      },
      {
        title: "Writing, when the page needs it",
        body: "We draft and revise the pages with you, from facts about your business. We don't publish filler and call it a content engine.",
      },
    ],
    process: [
      {
        title: "What Google already does with you",
        body: "We look at the current site, Search Console if you have it, and the searches that matter. You get a short account of what is in the way.",
      },
      {
        title: "A short list, in order",
        body: "Fixes and pages are ranked by how likely they are to bring an enquiry, not by how many tasks we can invoice.",
      },
      {
        title: "Ship the pages and the fixes",
        body: "We write, edit, and correct the technical issues that block crawling or confuse the topic of a page. You approve facts before they go live.",
      },
      {
        title: "Read the result and choose the next page",
        body: "Rankings move for reasons outside anyone's control. What we report is what changed on the site, what changed in Search Console, and which enquiry sources you can actually see.",
      },
    ],
    fit: [
      "Customers in the UAE already search for what you sell, in English",
      "You have a site, or you are about to, and you want it to earn visibility over time",
      "You would rather see a short list of changes than a guarantee",
    ],
    notFit: [
      "You want a contract that promises position one",
      "You want dozens of city pages that repeat the same paragraph",
      "You don't yet know what you sell, and you want SEO to invent the offer",
    ],
    faqs: [
      {
        q: "How is SEO different from local SEO?",
        a: "SEO works on Google's standard results: the links under the search box. Local SEO works on Google Maps and the map pack, and it depends on a real location or a real service area. Many businesses need both. Some, especially companies with no UAE address, can only honestly do the first.",
      },
      {
        q: "Are you an SEO agency in Dubai?",
        a: "That is one way people look for this work. Optivox does SEO for businesses in Dubai, Abu Dhabi, and the rest of the UAE. We are not a walk-in studio in Dubai. The company is based in Tel Aviv, and you hire us for this market through this site. We don't guarantee a ranking.",
      },
      {
        q: "Can you guarantee the first result?",
        a: "No. Nobody who is telling the truth can. Google changes the results, competitors change their sites, and your starting point matters. We can tell you what we will change, why, and how we will know if enquiries moved.",
      },
      {
        q: "Do you only work with businesses based in the UAE?",
        a: "No. We also work with Israeli companies selling into the UAE. The pages are still written for the person searching here. A translated page from the Israel site is not the same job, and we don't present the two sites as translations of each other.",
      },
      {
        q: "What do you need from us?",
        a: "The truth about the service, the areas you cover, and who it is for. Access to the site and to Search Console. Someone who can confirm facts before they are published. Without that, we would be guessing in public.",
      },
      {
        q: "How do you measure whether it worked?",
        a: "By queries and pages in Search Console, by whether the right pages are indexed, and by the enquiries you can trace to the site. We don't treat a ranking screenshot as the result on its own.",
      },
    ],
    related: ["local-seo", "ai-search-optimization"],
  },
  {
    slug: "ai-search-optimization",
    icon: "ai",
    name: "AI search optimization",
    short: "Make the business legible to ChatGPT, Gemini, Perplexity, and Google AI Overviews.",
    metaTitle: "AI search optimization for the UAE",
    metaDescription:
      "AI search optimization (GEO) for businesses in Dubai and the UAE. Clear, consistent facts so AI answers can name you. A mention is not guaranteed.",
    eyebrow: "AI search optimization",
    h1: "AI search optimization is how you become a business an answer engine can name",
    intro:
      "When someone asks ChatGPT, Gemini, Perplexity, or Google's AI Overviews who to hire in Dubai or Abu Dhabi, the engine has to assemble an answer from pages it trusts. AI search optimization, sometimes called GEO, is the work of making your business easy to assemble: a clear offer, consistent facts, and pages that answer the question in the first sentences. It cannot force a mention.",
    problem: {
      title: "An engine will not recommend a business it cannot describe",
      body: "If your site says one service, your Google profile says another, and nothing else on the web agrees, an AI answer has nothing solid to repeat. The models are also happy to skip you and name a competitor whose pages state the offer, the area, and the limits in plain sentences. Decoration does not fix that. A paragraph of slogans does not either.",
    },
    bridge: {
      before: "This sits on top of ordinary search, not instead of it. The pages that should be cited are the same pages we build in ",
      slug: "seo",
      after: ".",
    },
    included: [
      {
        title: "A pass over what the engines say today",
        body: "We ask the questions your customers ask, in English, and write down whether you are named, misnamed, or absent. That is a snapshot, not a score we invented.",
      },
      {
        title: "Facts that match everywhere you publish them",
        body: "Name, services, and the cities you actually serve. If a page, a profile, and a directory disagree, we pick the true version and align the ones you control.",
      },
      {
        title: "Pages that answer in the opening",
        body: "The first sentences state what you do and where. Questions you are really asked become a short FAQ, with the same words in the structured data as on the page.",
      },
      {
        title: "A page machines can quote without distorting",
        body: "We write so a sentence lifted out of the page is still true. No awards or rankings are added unless the business can stand behind them.",
      },
      {
        title: "Structured data that matches the visible text",
        body: "Organization, service, and FAQ markup only for what the page shows. We don't mark up reviews or a local address you don't have.",
      },
      {
        title: "A note of what we will not promise",
        body: "Inclusion in an AI answer is the engine's choice. We improve the chance that a correct description exists. We don't sell a guarantee that ChatGPT will mention you.",
      },
    ],
    process: [
      {
        title: "See the current answers",
        body: "We run the real questions and keep the replies. You see whether the engines know you, confuse you with someone else, or say nothing.",
      },
      {
        title: "List the missing facts",
        body: "Usually it is the offer, the area, and a page that answers one question properly. Sometimes it is a contradiction between the site and another profile.",
      },
      {
        title: "Publish the pages and the markup",
        body: "We edit the site so a person and a crawler get the same account. FAQs are real questions, not a list of keywords with question marks.",
      },
      {
        title: "Check again later",
        body: "We look at the same questions after the pages have had time to be recrawled. If nothing moved, we say so. Answers change without notice, and we don't pretend otherwise.",
      },
    ],
    fit: [
      "Your customers already ask chat tools who to hire, or you can see competitors being named",
      "You can state the service and the area in a few true sentences",
      "You want this alongside a real site and real SEO, not as a substitute",
    ],
    notFit: [
      "You want a guarantee that a specific chatbot will recommend you",
      "You want us to invent credentials or awards for the engines to repeat",
      "You don't have a website, and you don't want one",
    ],
    faqs: [
      {
        q: "What is AI search optimization?",
        a: "It is the work of making a business understandable to answer engines: ChatGPT, Gemini, Perplexity, Google AI Overviews, and others like them. People also call it GEO. The practical version is clear pages, consistent facts, and answers written the way the questions are asked.",
      },
      {
        q: "Can you guarantee that ChatGPT or Gemini will mention us?",
        a: "No. Those products choose what to say, and they change. What we can do is make a correct description available on your site, with the same facts repeated where you already have a profile. A mention is an outcome, not a deliverable we can sign for.",
      },
      {
        q: "How is this different from SEO?",
        a: "SEO is mainly about earning a place in Google's list of links. AI search optimization is about being a source an answer can quote or name. The same page often serves both, which is why we don't treat them as unrelated. The measurement is different: one watches rankings and clicks, the other watches whether answers name you.",
      },
      {
        q: "Does this work for English searches about Dubai and Abu Dhabi?",
        a: "Yes, when the pages are actually about what you do in those cities. An engine answering “who does this in Dubai?” needs a page that says you do, and that it is true. We write that in English. We don't add a city name to a page about a different country and expect an engine to trust it.",
      },
      {
        q: "We are new in the UAE and nothing online mentions us. Is it too early?",
        a: "It is the right time to publish a clear site, and too early to expect chatbots to recommend you. Start with the website and, if you have a real location, the Google profile. AI mentions tend to follow a business the rest of the web can already describe. We will say if there is nothing useful to do yet.",
      },
      {
        q: "Will you invent statistics so the answers sound stronger?",
        a: "No. If we don't have a figure from you that you can stand behind, it doesn't go on the page. Invented numbers are how an engine ends up repeating something you can't defend.",
      },
    ],
    related: ["seo", "website-development"],
  },
];

export function getService(slug: ServiceSlug): Service {
  const service = services.find((item) => item.slug === slug);
  if (!service) throw new Error(`Unknown service: ${slug}`);
  return service;
}

export function localize(service: Service, lang: "en" | "ar"): Service {
  if (lang === "en") return service;
  return { ...service, ...servicesAr[service.slug] };
}

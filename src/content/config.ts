import { z, defineCollection } from "astro:content";

const uniqueTags = z.array(z.string()).refine(items => new Set(items).size === items.length, {
    message: 'tags must be unique',
});

// Optional small photos; click to enlarge. Leave out `photos` and nothing is shown.
const photos = z.array(z.object({
    src: z.string(),                       // e.g. /images/photos/itri-demo.jpg (files live in public/)
    caption: z.string().optional(),        // shown under the enlarged photo
})).optional();

// src/content/projects/*.md — one file per project; the Markdown body is the detail page.
const projectSchema = z.object({
    title: z.string(),
    description: z.string(),               // summary shown on the projects page
    shortTitle: z.string().optional(),     // home page card only; the page URL always comes from `title`
    shortDescription: z.string().optional(), // home page card only
    heroImage: z.string().optional(),      // e.g. /images/projects/fyp.jpg (files live in public/)
    category: z.string().default("Others"),// projects page groups by this
    order: z.number().default(999),        // lower = shown first
    featured: z.boolean().default(false),  // true = also shown on the home page in rows of 3
    dates: z.string().nullish(),           // when you worked on it, e.g. "Sep 2024 – May 2025"; hidden while empty
    badge: z.string().optional(),
    award: z.string().optional(),          // shown under the title
    tags: uniqueTags.optional(),
    link: z.string().optional(),           // external demo / repo link
    code: z.string().optional(),           // public code repository
    report: z.string().optional(),         // report / paper link
    pubDate: z.coerce.date().optional(),
    photos,                                // small row at the end of the project page
});

// src/content/education/*.md and src/content/experience/*.md — the Markdown body is the description.
// Leave out endDate for "Present". Entries are sorted newest first by startDate.
const timelineSchema = z.object({
    title: z.string(),                     // degree / school, or job title
    organization: z.string().optional(),   // company (experience)
    pi: z.string().optional(),             // experience: project PI / supervisor (subtitle)
    piUrl: z.string().optional(),          // experience: PI personal webpage (links the PI name)
    section: z.enum(["work", "activity"]).default("work"), // experience: "activity" = Leadership & Activities
    location: z.string().optional(),
    startDate: z.coerce.date(),
    endDate: z.coerce.date().optional(),
    logo: z.string().optional(),           // e.g. /images/icons/hkust.png
    url: z.string().optional(),
    tags: z.array(z.string()).optional(),
    photos,                                // experience: small row under the text
    program: z.string().optional(),        // education: degree / program (subtitle)
    gpa: z.string().optional(),            // education: GPA line (subtitle)
});

// src/content/pages/*.md — one file per page (home.md, about.md); the Markdown body is the intro/profile text.
const pageSchema = z.object({
    title: z.string(),
    // home.md
    status: z.string().optional(),         // line above the name
    name: z.string().optional(),
    headline: z.string().optional(),
    researchInterests: z.array(z.string()).optional(), // shown as blocks under the intro
    photo: z.string().optional(),          // e.g. /images/ashley.jpg, shown right of the intro (not cropped)
    // about.md
    awards: z.array(z.object({ title: z.string(), date: z.coerce.string(), description: z.string().optional(), amount: z.string().optional() })).optional(),
    certifications: z.array(z.object({ name: z.string(), url: z.string().optional() })).optional(),
    interests: z.array(z.object({ name: z.string(), description: z.string().optional(), art: z.enum(["piano", "route"]).optional() })).optional(), // art: illustration next to the text
    languages: z.array(z.object({ name: z.string(), level: z.string().optional() })).optional(),
    skills: z.array(z.object({ category: z.string(), items: z.array(z.object({ name: z.string(), logo: z.string().optional() })) })).optional(),
});

// src/content/publications/*.md — one file per paper; the Markdown body is the abstract (optional).
const publicationSchema = z.object({
    title: z.string(),
    authors: z.array(z.string()),          // in paper order; your name is highlighted (AUTHOR_NAMES in src/config.ts). Add * for equal contribution.
    venue: z.string(),                     // e.g. "CVPR 2027" or "IEEE Transactions on Image Processing"
    year: z.number(),                      // groups the list; newest first
    date: z.coerce.date().optional(),      // shown as "Dec 2026"; orders papers within a year
    type: z.enum(["conference", "journal", "workshop", "preprint", "thesis", "other"]).default("conference"),
    status: z.string().optional(),         // shown before the venue, e.g. "Under Review", "Accepted: poster and proceedings"
    award: z.string().optional(),          // e.g. "Oral", "Best Paper Award" 
    image: z.string().optional(),          // thumbnail, e.g. /images/publications/my-paper.jpg
    selected: z.boolean().default(false),  // true = also shown on the home page
    draft: z.boolean().default(false),     // true = only visible in local preview (npm run dev), never published
    links: z.object({
        pdf: z.string().optional(),
        arxiv: z.string().optional(),
        doi: z.string().optional(),
        code: z.string().optional(),
        project: z.string().optional(),
        video: z.string().optional(),
        slides: z.string().optional(),
        poster: z.string().optional(),
    }).default({}),
    bibtex: z.string().optional(),         // shown in a copyable BibTeX box
});

export type ProjectSchema = z.infer<typeof projectSchema>;

export const collections = {
    'publications': defineCollection({ schema: publicationSchema }),
    'projects': defineCollection({ schema: projectSchema }),
    'education': defineCollection({ schema: timelineSchema }),
    'experience': defineCollection({ schema: timelineSchema }),
    'pages': defineCollection({ schema: pageSchema }),
}

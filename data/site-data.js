/* ==========================================================================
   SHOTBYISHAN — SITE DATA
   This is the ONE file to edit. Every link, credit, caption and contact
   detail on the site comes from here. Save, refresh, done.

   Rules this content follows (keep them when you edit):
   - No invented awards, view counts, dates, clients or endorsements.
   - Contact items left as "" are hidden automatically on the site.
   ========================================================================== */

window.SITE = {

  /* ---------------------------------------------------------------- CONTACT
     Fill these in when ready. Empty = hidden (no broken buttons). */
  contact: {
    email: "Ishanbusiness2019@gmail.com",
    resumeUrl: "",             // e.g. "assets/Shotbyishan-Resume.pdf" (put the PDF in /assets)
    legalName: "",             // optional — shown under the brand in About if filled
    phone: "",                 // optional — leave "" to keep private
    instagramHandle: "shotbyishan",
    instagramUrl: "https://www.instagram.com/shotbyishan/",
    youtubeUrl: "",            // optional channel URL
    availability: "Open to full-time, contract and project roles in creative direction, production, cinematography and post-production."  // "" to hide
  },

  /* ---------------------------------------------------------------- SEO */
  meta: {
    siteUrl: "https://ishanbusiness2019.github.io/shotbyishan-portfolio/",
    title: "SHOTBYISHAN — Creative Director, Producer, Cinematographer, Editor",
    description: "New York–based creative director, producer, cinematographer and editor with 11+ years across music videos, television, documentary and sports media. Head of Media roles at Add Ventures Music and ClashTV / Clash Basketball."
  },

  /* ---------------------------------------------------------------- HERO
     featuredId = the "Play featured film" button (any id from `work` below).
     backgroundVideo = optional muted loop, e.g. "assets/video/reel.mp4".
     Leave "" to use the still. */
  hero: {
    featuredId: "lance-love-me-now",
    backgroundVideo: "",
    image: "assets/img/set-redteal",
    imageAlt: "Music video set lit with red floor lights and teal strip lights, crew operating cameras through haze"
  },

  /* ---------------------------------------------------------------- BIO */
  bio: [
    "Shotbyishan is a New York-based multidisciplinary filmmaker, creative director and producer with over 11 years of experience across entertainment, television, sports media, documentary production and digital content.",
    "Combining creative direction, cinematography and post-production expertise, his work spans music videos, professional sports coverage, television development, artist content and cinematic storytelling.",
    "As an independent production company owner who has led media departments in both music and sports — as Head of Media & Content Editing at Add Ventures Music with Chris Gotti, and as Head of Media at ClashTV / Clash Basketball — he brings both creative and operational leadership to productions, with experience overseeing content strategy, managing production teams, recruiting creative personnel and executing projects from production through final delivery.",
    "His approach combines technical versatility, visual storytelling and a deep understanding of entertainment and media culture."
  ],

  /* ---------------------------------------------------------------- SELECTED WORK
     featured: true  → main showcase grid (order = display order).
     Every YouTube title below was checked against YouTube's own listing.
     source "pdf" = link found inside the original portfolio PDF.
     preview: optional short muted MP4 for the showcase hover (otherwise YouTube's own muted preview is used). */
  work: [
    {
      id: "lance-love-me-now", featured: true, platform: "youtube", youtubeId: "R6s5gf83DeM",
      artist: "Lance Stephenson (Born Ready)", title: "Oh You Love Me Now",
      category: "Athlete-artist music video", style: "Hip-hop · High energy · VFX & transitions",
      role: "Director · Cinematographer · Editor · Colorist", tags: ["direction","camera","post","athlete"],
      notes: [
        "High-energy edit built on hard cuts and visual effects",
        "On-beat transitions with subtle motion",
        "Cool, gritty color grade",
        "Delivered in Full HD to VEVO-ready quality"
      ],
      source: "youtube+pdf"
    },
    {
      id: "oue-whop-extra", featured: true, platform: "youtube", youtubeId: "YsDWkILJyPg",
      artist: "Oue Whop", title: "Extra",
      category: "Music video", style: "Street rap · Trap visual",
      role: "Lead Director · Cinematographer · Editor · Visual Stylist", tags: ["direction","camera","post"],
      notes: [
        "Cut synced tightly to the beat",
        "Dynamic transitions and flashes",
        "Lighting plus color grade and correction",
        "Performance and B-roll structure for pacing"
      ],
      source: "pdf"
    },
    {
      id: "dizzy-4am-intro", featured: true, platform: "youtube", youtubeId: "4NaanavgXd0",
      artist: "Dizzy Banko × Steele718", title: "4AM Intro",
      category: "Music video", style: "Cinematic trap · Nighttime",
      role: "Director · Cinematographer · Full Post-Production", tags: ["direction","camera","post"],
      notes: [
        "Dark cinematic color grade",
        "Widescreen presentation",
        "Atmospheric transitions and scene pacing",
        "Delivered in 4K"
      ],
      source: "pdf"
    },
    {
      id: "ghostface-soul-thang", featured: true, platform: "youtube", youtubeId: "GpTXSly6oPw",
      artist: "Ghostface Killah", title: "Soul Thang",
      category: "Music video", style: "Hip-hop",
      role: "Editor · VFX Artist", tags: ["post"], notes: [], source: "youtube"
    },
    {
      id: "jabel-natural", featured: true, platform: "youtube", youtubeId: "5IuzSWhQXKs",
      artist: "J.abel ft. Cristion D'or", title: "Natural",
      category: "Music video", style: "",
      role: "Director · Cinematographer", tags: ["direction","camera"], notes: [], source: "youtube"
    },
    {
      id: "bandboy-therapy-session", featured: true, platform: "youtube", youtubeId: "V7xzckwN8rU",
      artist: "BandBoy Rocky", title: "Therapy Session",
      category: "Music video", style: "Hip-hop",
      role: "Director · Cinematographer · Editor", tags: ["direction","camera","post"], notes: [], source: "youtube"
    },
    {
      id: "teslo-treason", featured: false, platform: "youtube", youtubeId: "seNugfp7U2o",
      artist: "Teslo", title: "Treason",
      category: "Music video", style: "Hip-hop",
      role: "Director · Cinematographer · Editor", tags: ["direction","camera","post"], notes: [], source: "youtube"
    },
    {
      id: "bornready-scream", featured: true, platform: "youtube", youtubeId: "Y6U_pDtOZBs",
      artist: "Born Ready ft. King Esso", title: "Scream (Flex)",
      category: "Athlete-artist music video", style: "Hip-hop",
      role: "Shot & Edited", tags: ["camera","post","athlete"], notes: [], source: "youtube"
    },
    {
      id: "bornready-girl-you-sexy", featured: false, platform: "youtube", youtubeId: "9pAKfU4u3XM",
      artist: "Born Ready (Lance Stephenson)", title: "Girl You Sexy",
      category: "Athlete-artist music video", style: "Hip-hop",
      role: "Shot & Edited", tags: ["camera","post","athlete"], notes: [], source: "youtube"
    }
  ],

  /* ---------------------------------------------------------------- INSTAGRAM REELS
     All 21 submitted reels, newest first. Instagram blocks automated reading,
     so captions are not copied here — add a "title" to any reel to label it.
     Instagram does not allow its thumbnails to be loaded by other sites, so the
     showcase can use your own frame grab at assets/reels/<id>.webp (or .jpg).
     Drop a still from a reel there (9:16, ~540×960), then add poster: "assets/reels/<id>.webp"
     to that reel below. Only reels with a poster or preview appear in the showcase;
     every reel is always listed in the full archive.
     preview: optional short muted MP4 loop, e.g. "assets/reels/DJmyYrmvtx5.mp4". */
  reels: [
    // To bring a reel into the showcase, add  poster: "assets/reels/<id>.webp"  (and optionally preview: "...mp4").
    { id: "DJmyYrmvtx5", featured: true,  title: "" },
    { id: "DIegrSLP5H4", featured: true,  title: "" },
    { id: "DIbXYUKgPLZ", featured: true,  title: "" },
    { id: "DH6dI8lPBB5", featured: true,  title: "" },
    { id: "DD5BTcSPV9U", featured: false, title: "" },
    { id: "DDx1_PcPSeI", featured: false, title: "" },
    { id: "DBZEsCcvXfK", featured: false, title: "" },
    { id: "DAJK1xGPo5d", featured: false, title: "" },
    { id: "C_OiX2ZvAhk", featured: false, title: "" },
    { id: "C_JQOV4PLJp", featured: false, title: "" },
    { id: "C-8HBk-tqeb", featured: false, title: "" },
    { id: "C_JOOztvSEJ", featured: false, title: "" },
    { id: "C-gfp5avlJg", featured: false, title: "" },
    { id: "C-VkoHfvWHy", featured: false, title: "" },
    { id: "C95WWJSPgTZ", featured: false, title: "" },
    { id: "C9bBvv-Pi2J", featured: false, title: "" },
    { id: "C9SkG9wPklr", featured: false, title: "" },
    { id: "C9NZgYIPq_m", featured: false, title: "" },
    { id: "C9IdarRvIvM", featured: false, title: "" },
    { id: "C8jyg-ignTO", featured: false, title: "" },
    { id: "C7iLJQ2NFv5", featured: false, title: "" }
  ],

  /* ---------------------------------------------------------------- SHOWCASE
     The scrolling strip only shows work with real visuals:
     - every YouTube production (YouTube supplies the thumbnail)
     - Instagram reels that have a poster or preview set (see reels above)
     - these authentic on-set stills, which show the non-music side of the work.
     Clicking a still opens it full size. Reels without visuals stay in the archive. */
  showcaseStills: [
    { src: "assets/img/studio-multicam", kind: "Studio & multi-camera", title: "Live switching & monitoring", shape: "wide" },
    { src: "assets/img/court-night",     kind: "Sports media",          title: "Night court coverage",       shape: "tall" },
    { src: "assets/img/on-set-dolly",    kind: "Cinema production",     title: "Dolly setup on location",    shape: "wide" },
    { src: "assets/img/interview-monitor", kind: "Documentary & interview", title: "On-location interview",  shape: "wide" },
    { src: "assets/img/court-day",       kind: "Sports media",          title: "Outdoor basketball production", shape: "tall" },
    { src: "assets/img/set-haze",        kind: "Set & lighting",        title: "Haze, top light, camera prep", shape: "wide" }
  ],

  /* ---------------------------------------------------------------- EXTRA VIDEOS (Dropbox etc.)
     The private Dropbox folder is NEVER linked publicly. To add a single
     clip, share just that file and paste it here:
     { title: "...", category: "...", url: "https://www.dropbox.com/s/...?...&raw=1", role: "..." } */
  extraVideos: [],

  /* ---------------------------------------------------------------- DISCIPLINES
     The strip under the hero. Positions the full range, not only music video.
     link = section the tile jumps to. */
  disciplines: [
    { name: "Creative & media leadership", proof: "Head of Media & Content Editing at Add Ventures Music (Chris Gotti). Head of Media at ClashTV / Clash Basketball. Led teams, ran workflows, hired crews.", link: "#experience" },
    { name: "Television & documentary", proof: "Shot and edited a pilot for “Tales” (BET). Produced the documentary “72 Hours with J Prince.”", link: "#experience" },
    { name: "Sports media", proof: "Professional basketball content for Clash Basketball, plus athlete-led projects with former NBA player Lance Stephenson.", link: "#work" },
    { name: "Studio, podcast & multi-camera", proof: "Multi-camera studio shows, switching and monitoring. Shot episodes of Maino’s Kitchen Talk, which aired on Fox Soul.", link: "#bts" },
    { name: "Music & artist content", proof: "Directing and shooting for artists across hip-hop and Latin music, from street rap to established names.", link: "#work" },
    { name: "Post-production", proof: "Editing, color grading, VFX and transitions, delivered to VEVO-ready Full HD and 4K.", link: "#work" }
  ],

  /* ---------------------------------------------------------------- EXPERIENCE */
  experience: [
    {
      kind: "Leadership · Music & entertainment",
      role: "Head of Media & Content Editing",
      org: "Add Ventures Music — Chris Gotti",
      lead: true,
      points: [
        "Oversaw media production and digital content editing",
        "Managed video production and post-production for entertainment and music industry projects",
        "Worked directly with Chris Gotti on creative and media initiatives",
        "Produced and edited artist-focused content and promotional media",
        "Additional production experience with Murder Inc., including work with Irv Gotti and Chris Gotti"
      ]
    },
    {
      kind: "Leadership · Sports media",
      role: "Head of Media",
      org: "ClashTV / Clash Basketball",
      lead: "secondary",
      points: [
        "Oversaw media and content production",
        "Managed video production, social reels and digital content",
        "Led production teams and managed workflows and creative execution",
        "Recruited and hired creative and production personnel",
        "Worked within professional basketball and sports media environments"
      ]
    },
    {
      kind: "Ownership",
      role: "Founder & Owner",
      org: "Shotbyishan — independent production company",
      points: [
        "Directs, shoots, edits and delivers projects from production through final delivery",
        "Works independently and with collaborative crews; has managed media teams and hired production personnel",
        "Range from small independent shoots to major professional sets, television, documentary, sports and multi-camera productions"
      ]
    },
    {
      kind: "Television",
      role: "Shot & edited a pilot",
      org: "Tales — BET",
      points: [
        "Television project developed by Irv Gotti",
        "Production and post-production on the pilot"
      ]
    },
    {
      kind: "Documentary",
      role: "Producer",
      org: "“72 Hours with J Prince”",
      points: [
        "Three-day documentary project",
        "On-location production and storytelling"
      ]
    },
    {
      kind: "Production credit",
      role: "Production",
      org: "Murder Inc.",
      points: [
        "Production work with Irv Gotti and Chris Gotti",
        "Entertainment and music industry production experience"
      ]
    },
    {
      kind: "Talk & podcast",
      role: "Camera & content organization",
      org: "Maino — Kitchen Talk (aired on Fox Soul)",
      points: [
        "Shot episodes of Maino's Kitchen Talk video podcast",
        "Handled content organization for assigned episodes",
        "Also worked with Jim Jones and Vado"
      ]
    },
    {
      kind: "Long-form collaboration",
      role: "Production & collaboration",
      org: "Phil Ivey",
      points: [
        "Over six months of production work and collaboration",
        "Collaborated with Los Angeles–based artists Miracle King and Jazz Laser"
      ]
    }
  ],

  /* ---------------------------------------------------------------- CAPABILITIES */
  capabilities: [
    { group: "Direct",  items: ["Creative direction", "Music video direction", "Television production", "Documentary production"] },
    { group: "Shoot",   items: ["Cinematography", "Camera operation", "Multi-camera production", "Sports media production"] },
    { group: "Finish",  items: ["Video editing", "Post-production", "Color grading & correction", "Visual effects & transitions", "Full HD & 4K delivery"] },
    { group: "Lead",    items: ["Production team leadership", "Creative personnel recruitment", "Production workflow management", "Social media content production", "Video production"] }
  ],

  /* ---------------------------------------------------------------- CREDITS
     Three types keep employment, production credits and collaborations distinct. */
  credits: {
    employment: [
      { name: "Add Ventures Music", detail: "Head of Media & Content Editing — with Chris Gotti" },
      { name: "ClashTV / Clash Basketball", detail: "Head of Media" },
      { name: "Shotbyishan", detail: "Founder & owner" }
    ],
    production: [
      { name: "Murder Inc.", detail: "Production — with Irv Gotti & Chris Gotti" },
      { name: "BET", detail: "Tales — pilot, shot & edited" },
      { name: "J Prince", detail: "“72 Hours with J Prince” — producer" },
      { name: "Phil Ivey", detail: "6+ months of production" },
      { name: "Kitchen Talk", detail: "Maino’s video podcast, aired on Fox Soul — episode camera & content organization" }
    ],
    artists: [
      "Irv Gotti", "Chris Gotti", "J Prince", "Phil Ivey", "Lance Stephenson",
      "Jim Jones", "Vado", "Maino", "Safaree", "Millyz", "Oue Whop", "Dizzy Banko",
      "Skippa Don", "The Hoodies", "Miracle King", "Jazz Laser", "Kaly Ocho", "Cristion D'or"
    ],
    note: "Selected credits; not an exhaustive list. Listing reflects work performed, not endorsement."
  },

  /* ---------------------------------------------------------------- BEHIND THE SCENES
     src = path without size suffix; the site loads -800 / -1600 .webp automatically. */
  gallery: [
    { src: "assets/img/on-set-dolly", w: 1267, h: 1147, caption: "On set — cinema camera on dolly track", alt: "Camera operator beside a cinema camera mounted on a dolly with track, lens cases and lighting gear in a hallway location" },
    { src: "assets/img/studio-multicam", w: 2048, h: 1536, caption: "Multi-camera studio production — switching and monitoring", alt: "Operator at a production switcher with multiple monitors while a two-person studio show is lit and recorded" },
    { src: "assets/img/set-haze",       w: 1284, h: 836,  caption: "Music video set — haze, top light, camera prep", alt: "Two crew members adjusting a camera on a tripod in a hazy, pink-lit set" },
    { src: "assets/img/court-night",    w: 1536, h: 2048, caption: "Night court coverage", alt: "Camera operator with a shoulder rig on an outdoor basketball court at night beside a player in orange" },
    { src: "assets/img/set-ledwall",    w: 1284, h: 849,  caption: "Performance against LED practicals", alt: "Performer in a red cap silhouetted against horizontal blue LED bars" },
    { src: "assets/img/interview-monitor", w: 1440, h: 960, caption: "On-location interview — operating off the monitor", alt: "Camera operator framing an interview subject in sunglasses, monitor visible on the rig" },
    { src: "assets/img/court-day",      w: 1365, h: 2048, caption: "Outdoor basketball production", alt: "Camera operator on a blue outdoor basketball court in daylight" },
    { src: "assets/img/event-backdrop", w: 1536, h: 2048, caption: "Entertainment industry event", alt: "Three men posing in front of a red and white event step-and-repeat backdrop" },
    { src: "assets/img/court-crew",     w: 1536, h: 2048, caption: "Courtside with cinema cameras", alt: "Two crew members holding cinema cameras on a basketball court at night" },
    { src: "assets/img/event-night", w: 907, h: 948, caption: "Nightlife event coverage", alt: "Camera operator with a rig and shotgun microphone posing with a guest under magenta club lighting" },
    { src: "assets/img/interview-subject", w: 1440, h: 960, caption: "On-location interview", alt: "Close shot of an interview subject in sunglasses and cap, director in the foreground" }
  ],

  aboutImage: { src: "assets/img/operator-rig", alt: "Camera operator with a cinema rig and top monitor during an outdoor interview shoot" }
};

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
    "His film work includes behind-the-scenes production for BALLIN — The Movie, along with the cinematography and editing of its promotional trailers.",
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

  /* ---------------------------------------------------------------- SOCIAL CONTENT (Instagram reels)
     All 21 submitted reels, newest first. All were published on @clashbasketball (ClashTV / Clash Basketball).
     title = taken from each post's own caption, or its on-screen text where the caption is generic.
     poster = the reel's own cover image from Instagram, stored locally in assets/reels/.
     credit = confirmed personal contribution (shown on each card).
     showcase: true → also appears in the Selected Work scrolling strip (off by default). */
  reels: [
    { id: "DJmyYrmvtx5", account: "clashbasketball", credit: "Shot & edited", date: "May 2025", title: "NYC summer streetball — Clash Cup & 1v1s", poster: "assets/reels/DJmyYrmvtx5.webp" },
    { id: "DIegrSLP5H4", account: "clashbasketball", credit: "Shot & edited", date: "Apr 2025", title: "Sheababy interviews Shiggy — Nassau Coliseum", poster: "assets/reels/DIegrSLP5H4.webp" },
    { id: "DIbXYUKgPLZ", account: "clashbasketball", credit: "Shot & edited", date: "Apr 2025", title: "Dylan Mingo — Long Island MVP", poster: "assets/reels/DIbXYUKgPLZ.webp" },
    { id: "DH6dI8lPBB5", account: "clashbasketball", credit: "Shot & edited", date: "Apr 2025", title: "Clash Youth Girls Combine", poster: "assets/reels/DH6dI8lPBB5.webp" },
    { id: "DD5BTcSPV9U", account: "clashbasketball", credit: "Shot & edited", date: "Dec 2024", title: "Clash Pro League Championship — City Slammers vs. Skywalkers", poster: "assets/reels/DD5BTcSPV9U.webp" },
    { id: "DDx1_PcPSeI", account: "clashbasketball", credit: "Shot & edited", date: "Dec 2024", title: "Clash Pro League — The battle for the title", poster: "assets/reels/DDx1_PcPSeI.webp" },
    { id: "DBZEsCcvXfK", account: "clashbasketball", credit: "Shot & edited", date: "Oct 2024", title: "Clash Pro League — Meet the 8 teams", poster: "assets/reels/DBZEsCcvXfK.webp" },
    { id: "DAJK1xGPo5d", account: "clashbasketball", credit: "Shot & edited", date: "Sep 2024", title: "ClashTV One on One Games — Series debut", poster: "assets/reels/DAJK1xGPo5d.webp" },
    { id: "C_OiX2ZvAhk", account: "clashbasketball", credit: "Shot & edited", date: "Aug 2024", title: "ClashTV 2nd annual event — Highlights", poster: "assets/reels/C_OiX2ZvAhk.webp" },
    { id: "C_JQOV4PLJp", account: "clashbasketball", credit: "Shot & edited", date: "Aug 2024", title: "Announcer Spotlight — Cha-Ching, “Mr. Gimme Three”", poster: "assets/reels/C_JQOV4PLJp.webp" },
    { id: "C-8HBk-tqeb", account: "clashbasketball", credit: "Shot & edited", date: "Aug 2024", title: "Clash Cup 2024 — Opening day", poster: "assets/reels/C-8HBk-tqeb.webp" },
    { id: "C_JOOztvSEJ", account: "clashbasketball", credit: "Shot & edited", date: "Aug 2024", title: "ClashTV — The ultimate streetball experience", poster: "assets/reels/C_JOOztvSEJ.webp" },
    { id: "C-gfp5avlJg", account: "clashbasketball", credit: "Shot & edited", date: "Aug 2024", title: "ClashTV street basketball coverage — with Sebastian Telfair", poster: "assets/reels/C-gfp5avlJg.webp" },
    { id: "C-VkoHfvWHy", account: "clashbasketball", credit: "Shot & edited", date: "Aug 2024", title: "ClashTV — Streetball action", poster: "assets/reels/C-VkoHfvWHy.webp" },
    { id: "C95WWJSPgTZ", account: "clashbasketball", credit: "Shot & edited", date: "Jul 2024", title: "ClashTV — “We got you covered”", poster: "assets/reels/C95WWJSPgTZ.webp" },
    { id: "C9bBvv-Pi2J", account: "clashbasketball", credit: "Shot & edited", date: "Jul 2024", title: "ClashTV — “Back at it again”", poster: "assets/reels/C9bBvv-Pi2J.webp" },
    { id: "C9SkG9wPklr", account: "clashbasketball", credit: "Shot & edited", date: "Jul 2024", title: "ClashTV — “Back with another one”", poster: "assets/reels/C9SkG9wPklr.webp" },
    { id: "C9NZgYIPq_m", account: "clashbasketball", credit: "Shot & edited", date: "Jul 2024", title: "Fat Joe with Spotlight Player Leaky Roof", poster: "assets/reels/C9NZgYIPq_m.webp" },
    { id: "C9IdarRvIvM", account: "clashbasketball", credit: "Shot & edited", date: "Jul 2024", title: "ClashTV’s first Spotlight Player — Leaky Roof", poster: "assets/reels/C9IdarRvIvM.webp" },
    { id: "C8jyg-ignTO", account: "clashbasketball", credit: "Shot & edited", date: "Jun 2024", title: "“Who’s ready for some streetball?”", poster: "assets/reels/C8jyg-ignTO.webp" },
    { id: "C7iLJQ2NFv5", account: "clashbasketball", credit: "Shot & edited", date: "May 2024", title: "Clash Cup 2024 — NYC’s best hoopers", poster: "assets/reels/C7iLJQ2NFv5.webp" }
  ],

  /* ---------------------------------------------------------------- FILM & NARRATIVE
     Kept separate from music videos (work) and social content (reels).
     Credits below are ONLY those shown on screen in the clips themselves.
     role = YOUR role on the project. Left "" (hidden) until you confirm it — never guessed.
     Videos are web MP4s in assets/film/ (H.264/AAC, original aspect ratio); poster = a real frame from the clip.
     ratio: "16:9" | "1:1" | "9:16" */
  film: {
    project: "BALLIN — The Movie",
    role: "Behind-the-Scenes Producer · Promotional Trailer Cinematographer & Editor",
    onScreenCredits: [
      ["Director", "Ever Beaumonte"],
      ["Executive producers", "Rich Black · Chris Gotti Lorenzo"],
      ["Cast", "Lance Stephenson as “Jaylen King” · Safaree as “Samage” · Tray Chaney as “Detective Hall” · Paullino as “Brenda” · Brenda Paulino as “Malaysia King”"],
      ["Studio", "ARC Films"]
    ],
    featured: {
      id: "ballin-trailer", title: "BALLIN — Drama Trailer", kind: "Feature film · Trailer",
      src: "assets/film/ballin-drama-trailer.mp4", poster: "assets/film/ballin-drama-trailer.webp", ratio: "16:9", duration: "0:37"
    },
    clips: [
      { id: "ballin-day-1", title: "Behind the scenes — Day 1", kind: "Behind the scenes", src: "assets/film/day-1-remake.mp4", poster: "assets/film/day-1-remake.webp", ratio: "1:1", duration: "1:04" },
      { id: "ballin-part-2", title: "Behind the scenes — Part 2", kind: "Behind the scenes", src: "assets/film/pt-2-redo-1.mp4", poster: "assets/film/pt-2-redo-1.webp", ratio: "1:1", duration: "1:01" },
      { id: "ballin-clip-7", title: "Behind the scenes — Fat Joe, Brenda Paulino, Neek Bucks", kind: "Behind the scenes", src: "assets/film/clip-7.mp4", poster: "assets/film/clip-7.webp", ratio: "1:1", duration: "0:50" },
      { id: "ballin-clip-5", title: "Behind the scenes — Producers’ session", kind: "Behind the scenes", src: "assets/film/clip-5.mp4", poster: "assets/film/clip-5.webp", ratio: "1:1", duration: "0:45" },
      { id: "ballin-clip-6", title: "On set with Lance Stephenson", kind: "Behind the scenes · Vertical", src: "assets/film/clip-6.mp4", poster: "assets/film/clip-6.webp", ratio: "9:16", duration: "0:45" },
      { id: "ballin-rich-kfoxx", title: "Radio promo — Rich Black & K.Foxx, 99 Jamz Miami", kind: "Promo · Vertical", src: "assets/film/rich-and-kfoxx-drop.mp4", poster: "assets/film/rich-and-kfoxx-drop.webp", ratio: "9:16", duration: "0:34" },
      { id: "ballin-martica", title: "Radio promo — Martica Lopez, Hits 97.3 Miami", kind: "Promo · Vertical", src: "assets/film/martica-drop.mp4", poster: "assets/film/martica-drop.webp", ratio: "9:16", duration: "0:24" }
    ]
  },

  /* ---------------------------------------------------------------- COMMERCIAL & ENTERTAINMENT
     Shown as a second group in the Film section, kept apart from BALLIN, music videos and social.
     role = YOUR role. "" = hidden until confirmed. */
  commercial: [
    {
      project: "On Impact — Benny Pough", role: "Shot & edited",
      context: "Book launch content for Benny Pough, former President of Roc Nation Records and former EVP of Epic Records.",
      clips: [
        { id: "on-impact-unboxing", title: "On Impact — Unboxing", kind: "Book launch", src: "assets/film/on-impact-unboxing.mp4", poster: "assets/film/on-impact-unboxing.webp", ratio: "16:9", duration: "1:32" },
        { id: "on-impact-release", title: "On Impact — Book release BTS", kind: "Event coverage · Behind the scenes", src: "assets/film/on-impact-release-event.mp4", poster: "assets/film/on-impact-release-event.webp", ratio: "16:9", duration: "1:00" }
      ]
    }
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
    { name: "Television, film & documentary", proof: "Shot and edited a pilot for “Tales” (BET). Produced the documentary “72 Hours with J Prince.” Behind-the-scenes producer and trailer cinematographer & editor on BALLIN — The Movie.", link: "#film" },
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
      kind: "Film",
      role: "Behind-the-Scenes Producer · Promotional Trailer Cinematographer & Editor",
      org: "BALLIN — The Movie (ARC Films)",
      points: [
        "Produced behind-the-scenes content during the film's production",
        "Shot and edited the film's promotional trailers",
        "Film directed by Ever Beaumonte; executive producers Rich Black and Chris Gotti Lorenzo"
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
        "Collaborated with Los Angeles–based artists Miracle King and Jazz Lazr"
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
      { name: "BALLIN — The Movie", detail: "Behind-the-scenes producer · promotional trailer cinematographer & editor (ARC Films)" },
      { name: "Benny Pough", detail: "“On Impact” book launch — unboxing & release BTS, shot & edited" },
      { name: "J Prince", detail: "“72 Hours with J Prince” — producer" },
      { name: "Phil Ivey", detail: "6+ months of production" },
      { name: "Kitchen Talk", detail: "Maino’s video podcast, aired on Fox Soul — episode camera & content organization" }
    ],
    artistsTitle: "Industry executives, artists & collaborators",
    executives: [
      { name: "Benny Pough", detail: "Former President, Roc Nation Records · former Executive Vice President, Epic Records" }
    ],
    artists: [
      "Irv Gotti", "Chris Gotti", "J Prince", "Phil Ivey", "Lance Stephenson",
      "Jim Jones", "Vado", "Maino", "Safaree", "Millyz", "Oue Whop", "Dizzy Banko",
      "Skippa Don", "The Hoodies", "Miracle King", "Jazz Lazr", "Kaly Ocho", "Cristion D'or", "Rikki Woodz", "Dex Diamond"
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
    { src: "assets/img/interview-subject", w: 1440, h: 960, caption: "On-location interview", alt: "Close shot of an interview subject in sunglasses and cap, director in the foreground" },
    { src: "assets/img/red-dragon-field", w: 2000, h: 1333, caption: "On location with a RED Dragon cinema camera", alt: "Black-and-white photo of a camera operator kneeling in a field beside a RED Dragon cinema camera on a tripod" },
    { video: "assets/bts/interview-set-loop.mp4", src: "assets/bts/interview-set-loop", w: 720, h: 1280, caption: "Interview set — framing the shot", alt: "Camera operator framing a seated interview subject in front of a graphic mural" },
    { src: "assets/img/studio-session-addventures", w: 2000, h: 1334, caption: "Studio session — Add Ventures Music", alt: "Three men posing together in a recording studio, one wearing an Add Ventures Music hoodie" },
    { src: "assets/img/studio-session-duo", w: 1334, h: 2000, caption: "Recording studio session", alt: "Two men posing in a red-walled recording studio with a platinum plaque on the wall" },
    { src: "assets/img/neon-portrait", w: 540, h: 808, caption: "Portrait under neon", alt: "Figure in a bucket hat silhouetted against a yellow neon sign and greenery" }
  ],

  aboutImage: { src: "assets/img/operator-rig", alt: "Camera operator with a cinema rig and top monitor during an outdoor interview shoot" }
};

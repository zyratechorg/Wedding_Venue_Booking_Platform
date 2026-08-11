/* =========================================================================
   Blog single — one page that renders whichever article you arrived from.
   The default article is also present in the HTML, so the page still reads
   correctly with JavaScript disabled.
   ========================================================================= */
document.addEventListener('DOMContentLoaded', () => {

  const AUTHORS = {
    clara: {
      name: 'Clara Chen',
      role: 'Lead Floral Designer',
      image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=200&h=200&auto=format&fit=crop&crop=faces'
    },
    julian: {
      name: 'Julian Pierce',
      role: 'Executive Chef',
      image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=200&h=200&auto=format&fit=crop&crop=faces'
    },
    elena: {
      name: 'Elena Rodriguez',
      role: 'Head of Event Planning',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=200&h=200&auto=format&fit=crop&crop=faces'
    }
  };

  const asset = (name) => 'assets/images/' + name;

  const POSTS = [
    {
      slug: 'floral-trends',
      category: 'Decor Trends',
      title: 'The Return of Classic Elegance: 2024 Floral Trends',
      date: 'Oct 12, 2023',
      author: 'clara',
      image: 'blog-floral-trends.jpg',
      alt: 'Floral arrangements in the Grand Ballroom',
      excerpt: 'Explore how couples are returning to timeless white roses, cascading greenery, and structural arches for their big day.',
      body: `
        <p class="standfirst">After a decade of wildflower meadows and deliberately undone arrangements, couples are asking for structure again — and our floral studio could not be happier about it.</p>
        <p>The shift has been gradual. Two seasons ago we noticed brides arriving with mood boards full of white — not ivory, not blush, but genuine, uncompromising white. Roses, ranunculus, lisianthus. Tight, considered, and arranged with visible intent rather than the artful chaos that defined the years before.</p>
        <p>It is not a rejection of the garden style so much as a correction. The loose look asked a great deal of the room around it; in a space with real architecture, it could read as untidy rather than romantic. Structure gives those rooms something to answer to.</p>
        <h2>What we are actually being asked for</h2>
        <p>Three requests come up again and again. Cascading greenery down the length of a long table, rather than clustered centrepieces. Structural arches that frame the ceremony without swallowing it. And a return to fragrance — stock, sweet pea, garden roses — flowers chosen for how a room smells as much as how it photographs.</p>
        <ul>
          <li>Long-table runners in place of individual arrangements</li>
          <li>Single-variety statements: fifty stems of one flower, not five of ten</li>
          <li>Arches built to frame, at a scale that suits the ceiling</li>
          <li>Scent treated as part of the brief, not an accident</li>
        </ul>
        <blockquote><p>The most memorable rooms we have built this year had fewer flowers in them, not more. Restraint reads as confidence.</p></blockquote>
        <h2>Working with the room</h2>
        <p>The Grand Ballroom has its own opinions. Crystal and gilt do not need help, and every extra colour competes with them — which is why white and deep green work so consistently there. The Garden Pavilion is the opposite: the glass walls bring the outside in, and the arrangements can afford to be looser because the gardens are doing the structural work.</p>
        <p>If there is one piece of advice worth carrying into a consultation, it is this: choose the room first, then the flowers. A scheme that is beautiful on a mood board can fight the space it lands in. Our studio will always start by walking you through the venue at the same hour of day your ceremony will fall — the light decides more than the palette does.</p>`
    },
    {
      slug: 'culinary-experience',
      category: 'Catering',
      title: 'Curating a Memorable Culinary Experience',
      date: 'Sep 28, 2023',
      author: 'julian',
      image: 'blog-menu-planning.jpg',
      alt: 'A plated course at a wedding dinner',
      excerpt: 'Our Executive Chef discusses the importance of seasonal ingredients and interactive dining stations.',
      body: `
        <p class="standfirst">Nobody remembers a menu because it was expensive. They remember it because it arrived at the right moment, tasted of the season it was served in, and gave them something to talk about across the table.</p>
        <p>Every menu I write starts with the date, not the dish. A October wedding and a May wedding should not eat the same food, and a kitchen that offers an identical menu year-round is telling you something about how it buys.</p>
        <h2>Build the evening, not the plate</h2>
        <p>The most common mistake I see is treating dinner as a single event. It is not — it is a three-hour arc, and the pacing matters more than any individual course. Guests arrive hungry and over-caffeinated; they need something in their hands within ten minutes. By the third course they want conversation more than they want food, so that is where the plates should get lighter, not heavier.</p>
        <ul>
          <li>Canapés substantial enough to matter, served fast</li>
          <li>A shared course somewhere in the middle — it changes how a table talks</li>
          <li>Dessert timed to the speeches, never against them</li>
          <li>Something hot and unpretentious near midnight</li>
        </ul>
        <blockquote><p>If your guests are still talking about the food the next morning, it is usually because of when it arrived, not what it cost.</p></blockquote>
        <h2>On dietary requirements</h2>
        <p>We ask for these at eight weeks, and we do not treat them as an afterthought. A guest who has been served a visibly separate, lesser plate remembers that for years. Every alternative on our menus is designed alongside the main dish, plated the same way, and sent out at the same moment.</p>
        <p>Come and taste it. We run tastings for every confirmed booking, and my only rule is that you arrive hungry and tell me honestly what you did not like.</p>`
    },
    {
      slug: 'choosing-your-season',
      category: 'Planning',
      title: 'Choosing Your Season: A Year at Vowly',
      date: 'Aug 14, 2023',
      author: 'elena',
      image: 'blog-seasonal-weddings.jpg',
      alt: 'A wedding table set for a spring celebration',
      excerpt: 'Light, colour, and mood shift dramatically through the year. Here is how each season reads across our six venues.',
      body: `
        <p class="standfirst">Couples usually arrive with a date in mind and a venue in mind, and are surprised when we suggest reversing the order. The season shapes the day far more than most people expect.</p>
        <p>It decides the light your photographs are taken in, whether your drinks reception can spill outdoors, what is genuinely in season on the menu, and — not least — what the day costs.</p>
        <h2>Spring, March to May</h2>
        <p>Our softest light, and the Garden Pavilion at its best. The gardens come back in stages, so an early April wedding and a late May wedding look quite different. Rain is a real possibility; every spring booking gets a wet-weather plan whether they ask for one or not.</p>
        <h2>Summer, June to August</h2>
        <p>Long evenings and late dancing. The Vineyard Terrace only really works in these months, and golden hour lands well after dinner, which changes how we schedule speeches. It is also our busiest season, so Saturdays go eighteen months out.</p>
        <h2>Autumn, September to November</h2>
        <p>Our most requested season, and deservedly so. Deep colour, candlelight from four in the afternoon, and the Grand Ballroom looking exactly as it was designed to look. If you want an autumn Saturday, book earlier than you think you need to.</p>
        <h2>Winter, December to February</h2>
        <p>Underrated, and by some distance the best value. Smaller guest lists suit the Crystal Banquet and the Chapel, fires are lit in the entrance hall, and midweek winter dates carry our lowest minimum spend of the year.</p>
        <blockquote><p>If your date is flexible, tell us. Flexibility is worth more than any discount we could offer you.</p></blockquote>
        <p>Whichever way you lean, come and see the room in that season if you possibly can. A venue in February and the same venue in July are not the same venue.</p>`
    },
    {
      slug: 'seating-plan',
      category: 'Planning',
      title: 'The Quiet Art of the Seating Plan',
      date: 'Jul 30, 2023',
      author: 'elena',
      image: 'blog-seating-plan.jpg',
      alt: 'Place settings along a long wedding table',
      excerpt: 'Long tables or rounds, families together or mixed — small decisions that shape how the whole evening feels.',
      body: `
        <p class="standfirst">The seating plan is the last thing most couples do and the first thing their guests notice. It is worth more attention than it usually gets.</p>
        <p>Almost every couple we work with hits the same wall about four weeks out, usually at a kitchen table, usually late at night. It is rarely a logistical problem. It is a diplomatic one, and no software solves it.</p>
        <h2>Rounds or long tables</h2>
        <p>Rounds of ten let people talk across as well as beside, and they suit larger guest lists where not everyone knows each other. Long tables look extraordinary in the Grand Ballroom and photograph beautifully, but each guest effectively has four neighbours all evening — so who those four are matters enormously.</p>
        <ul>
          <li>Rounds: more mixing, more forgiving of an awkward pairing</li>
          <li>Long tables: more dramatic, far less forgiving</li>
          <li>A head table is not compulsory, and sweetheart tables are increasingly common</li>
          <li>Leave one table slightly under-filled — you will need it</li>
        </ul>
        <blockquote><p>Seat people next to someone they will enjoy, not next to someone they merely know. Those are different things.</p></blockquote>
        <h2>Two practical rules</h2>
        <p>First, do not seat the two people you are most worried about at the same table just to get it over with. Second, finish a draft, leave it for a week, and look again — the version you write at midnight is never the version you send.</p>
        <p>Your planner has done this several hundred times and will happily be the one to suggest the arrangement you were reluctant to propose yourself.</p>`
    },
    {
      slug: 'venue-tour-questions',
      category: 'Advice',
      title: 'Twelve Questions to Ask on a Venue Tour',
      date: 'Jun 18, 2023',
      author: 'elena',
      image: 'blog-venue-tour.jpg',
      alt: 'A couple touring a wedding venue',
      excerpt: 'The practical things couples forget to ask — noise curfews, supplier access, wet-weather plans, and who sets up.',
      body: `
        <p class="standfirst">Most couples tour three or four venues and ask about capacity and price at every one. Those are the two questions the website already answered.</p>
        <p>Here is what is actually worth asking while you are standing in the room — including at ours.</p>
        <h2>The ones people forget</h2>
        <ul>
          <li>What time does music have to stop, and is that a licence or a preference?</li>
          <li>Who sets up, and when can suppliers get into the room?</li>
          <li>What is the wet-weather plan, and have you used it this year?</li>
          <li>Is there another wedding on site that day?</li>
          <li>What time do we have to be out, and who clears the room?</li>
          <li>Where do guests actually park, and how far is the walk?</li>
        </ul>
        <h2>The ones that reveal the most</h2>
        <p>Ask what has gone wrong at a wedding here recently. A venue that answers that honestly and tells you what changed afterwards is one worth trusting. A venue that claims nothing has ever gone wrong is either new or not being straight with you.</p>
        <blockquote><p>Ask to see the room being turned around between ceremony and dinner. That half hour tells you more than the whole tour.</p></blockquote>
        <h2>And one for yourselves</h2>
        <p>When you leave, ask each other whether you were picturing your own wedding in that room or admiring somebody else's. It is a surprisingly reliable test, and it is usually the answer you already knew in the car park.</p>`
    },
    {
      slug: 'wedding-lighting',
      category: 'Design',
      title: 'Lighting: The Detail Everyone Feels',
      date: 'May 22, 2023',
      author: 'clara',
      image: 'blog-wedding-lighting.jpg',
      alt: 'Candlelight across a wedding reception',
      excerpt: 'Nobody comments on the lighting, yet it decides how every photograph looks and how late your guests stay.',
      body: `
        <p class="standfirst">No guest has ever complimented the lighting at a wedding. They compliment the atmosphere — which is the lighting, wearing a different name.</p>
        <p>It is the single largest lever on how a room feels, it costs a fraction of the flowers, and it is almost always decided last, if at all.</p>
        <h2>Warm, low, and layered</h2>
        <p>Three principles carry nearly every room. Keep the colour temperature warm — anything cool reads clinical in photographs and unflattering on skin. Keep the sources low: table level and wall level, rarely overhead. And layer them, so no single source is doing all the work.</p>
        <ul>
          <li>Candles at three heights on every table, not one</li>
          <li>Uplighters washing the walls rather than pointing at guests</li>
          <li>Dimmers on everything — the room you want at eight is not the room you want at eleven</li>
          <li>One deliberately dark corner; rooms lit evenly feel like offices</li>
        </ul>
        <blockquote><p>Turn the lights down one notch further than feels comfortable during setup. By the time the room is full of people, it will be exactly right.</p></blockquote>
        <h2>The dance floor is a separate problem</h2>
        <p>Whatever lights your dinner will not light your dancing. The transition between the two is worth rehearsing — we drop the room by about forty percent during the first dance, and it is the moment the evening visibly changes gear.</p>
        <p>Ask your venue to walk the room with you at the hour your reception starts. Ours will, and it takes twenty minutes.</p>`
    }
  ];

  // Derived, never hand-written: a stale reading time is worse than none
  const readingTime = (html) => {
    const words = String(html).replace(/<[^>]+>/g, ' ').split(/s+/).filter(Boolean).length;
    return Math.max(1, Math.round(words / 200)) + ' min read';
  };

  const byId = (slug) => POSTS.find(p => p.slug === slug);
  const $ = (sel) => document.querySelector(sel);

  /* =========================================================================
     Render the requested article
     ========================================================================= */
  const body = $('[data-article-body]');

  if (body) {
    const slug = new URLSearchParams(location.search).get('post');
    const post = byId(slug) || POSTS[0];
    const author = AUTHORS[post.author];

    const setText = (sel, value) => { const el = $(sel); if (el) el.textContent = value; };

    document.title = 'Vowly | ' + post.title;
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute('content', post.excerpt);

    setText('[data-article-category]', post.category);
    setText('[data-article-title]', post.title);
    setText('[data-article-date]', post.date);
    setText('[data-article-read]', readingTime(post.body));
    setText('[data-article-author]', author.name);
    setText('[data-article-author-name]', author.name);
    setText('[data-article-author-role]', author.role);

    const heroImg = $('[data-article-hero]');
    if (heroImg) {
      heroImg.src = asset(post.image);
      heroImg.alt = post.alt;
    }

    const authorImg = $('[data-article-author-image]');
    if (authorImg) authorImg.src = author.image;

    body.innerHTML = post.body;

    /* ---- Related posts: the next three, wrapping round ---- */
    const relatedBox = $('[data-article-related]');
    if (relatedBox) {
      const start = POSTS.indexOf(post);
      const related = [1, 2, 3].map(n => POSTS[(start + n) % POSTS.length]);

      relatedBox.innerHTML = related.map(p => `
        <article class="card" style="text-align: left; align-items: flex-start;">
          <img src="${asset(p.image)}" alt="${p.alt}" loading="lazy">
          <p class="caption meta"><span style="color: var(--accent-deep);">${p.category}</span> &bull; ${p.date}</p>
          <h4 style="text-align: left; margin-bottom: 1rem;">${p.title}</h4>
          <a href="blog-single.html?post=${p.slug}" class="link-underline" style="color: var(--text-primary); font-weight: 500;">Read Article</a>
        </article>`).join('');
    }
  }

  /* =========================================================================
     Reading progress
     ========================================================================= */
  const bar = $('[data-read-bar]');
  const article = document.querySelector('article');

  if (bar && article) {
    let ticking = false;

    const update = () => {
      const rect = article.getBoundingClientRect();
      const total = rect.height - window.innerHeight;
      const done = total > 0 ? (-rect.top) / total : 0;
      bar.style.width = Math.min(100, Math.max(0, done * 100)) + '%';
      ticking = false;
    };

    window.addEventListener('scroll', () => {
      if (!ticking) { requestAnimationFrame(update); ticking = true; }
    }, { passive: true });
    window.addEventListener('resize', update, { passive: true });

    update();
  }

  /* =========================================================================
     Copy link
     ========================================================================= */
  const copyBtn = $('[data-copy-link]');

  if (copyBtn && navigator.clipboard) {
    copyBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(location.href);
        const icon = copyBtn.querySelector('i');
        const original = icon.className;
        icon.className = 'ph ph-check';
        copyBtn.setAttribute('aria-label', 'Link copied');
        setTimeout(() => {
          icon.className = original;
          copyBtn.setAttribute('aria-label', 'Copy link');
        }, 1800);
      } catch (e) {
        /* clipboard blocked — leave the button as it was */
      }
    });
  }

});

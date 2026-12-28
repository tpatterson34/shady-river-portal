// The Shady River Bard — Standalone Singles & Listener Heritage Chronicles Data Engine
// Each single has an immutable dedicated permalink (/singles/<slug>/) suitable for YouTube descriptions,
// plus full representation in the top-level Singles Vault hub (/singles/).

(function() {
  const singlesList = [
    // =========================================================================
    // SINGLE 01: THE GREENOCK SLATE AND THE GOLD WATCH
    // Permalink: https://theshadyriverbard.com/singles/the-greenock-slate-and-the-gold-watch/
    // =========================================================================
    {
      id: "the-greenock-slate-and-the-gold-watch",
      slug: "the-greenock-slate-and-the-gold-watch",
      permalink: "https://theshadyriverbard.com/singles/the-greenock-slate-and-the-gold-watch/",
      relative_url: "the-greenock-slate-and-the-gold-watch/",
      number: 1,
      number_padded: "01",
      badge: "STANDALONE SINGLE 01 // LISTENER HERITAGE CHRONICLE",
      card_badge: "Single #01",
      key_tempo_badge: "Key of D Minor // 74 BPM",
      key: "D Minor",
      bpm: 74,
      duration: "06:59",
      release_year: 2026,
      release_status: "Official Audio & Music Video Out Now",
      title: "The Greenock Slate and the Gold Watch",
      title_accent_split: ["The Greenock Slate", "and the Gold Watch"],
      subtitle: "A True Family Chronicle of the Clyde, the Great War, and the Arithmetic of the Glens",
      location: "Greenock, Inverclyde • Portree (Isle of Skye) • The Angus Glens • The Somme",
      genre: "Somber Celtic-Americana & Intimate Acoustic Folk Ballad",
      thesis: "Numbers on a ledger can be debated by scholars in comfortable rooms, but an empty technical college, a silent glen in Skye, a one-legged slater climbing back onto the high roofs above the Clyde to earn his bread, and an heirloom gold watch cannot be argued away.",
      thesis_attribution: "— Historical Thesis • Inspired by the McNair Family Archive (Greenock, Scotland)",
      dedication: "Written in honor of subscriber Bob McNair and the memory of Great Uncle Wullie Smith McNair, Granddad Nicol John McNair, Father Wullie McNair, Brother Wullie McNair, Uncle Lammy, and the generation of Scottish working men who never crossed the foam.",

      telemetry: [
        { label: "Chronicle Span", value: "1907 – 2026", color_cls: "text-white" },
        { label: "Scottish Service Loss", value: "~26% Killed", color_cls: "text-retinal-400" },
        { label: "Parish Depopulation", value: "Up to 40%", color_cls: "text-amber-400" },
        { label: "Heirloom Anchor", value: "Wullie’s Watch", color_cls: "text-emerald-400" }
      ],

      hero_art_caption_label: "Heirloom Artifact • Greenock",
      hero_art_caption_title: "Great Uncle Wullie Smith McNair’s Open-Face Gold Watch",

      media: {
        youtubeVideoUrl: "https://youtu.be/9IWrmtCF4nQ",
        spotifyUrl: "[INSERT_SPOTIFY_URL_OR_LEAVE_PENDING]",
        appleMusicUrl: "[INSERT_APPLE_MUSIC_URL_OR_LEAVE_PENDING]",
        amazonMusicUrl: "[INSERT_AMAZON_MUSIC_URL_OR_LEAVE_PENDING]"
      },

      art_banner: "assets/art/the-greenock-slate-and-the-gold-watch-banner.webp",
      art_square: "assets/art/the-greenock-slate-and-the-gold-watch-cover.webp",
      art_alt: "On a weathered dark oak workbench beside an iron slater's hammer and grey Scottish roof slate, an antique open-face retinal gold pocket watch gleams in warm candlelight; through a rain-streaked workshop window behind it, the silhouette of the historic Greenock Townhall clock tower rises over the misty River Clyde.",

      pillar_badges: [
        "Working-Class Heritage",
        "Clyde Shipyards",
        "WWI Scottish Divisions",
        "The Ledger vs. Memory"
      ],

      tags: [
        "Greenock",
        "RiverClyde",
        "ScottishHistory",
        "GreatWar",
        "PalsBattalions",
        "Portree",
        "AngusGlens",
        "WorkingClassMemory"
      ],

      quote: "Tell that to the silent heather, tell it to the empty pews\nTell it to the mothers waiting on the Portree coastal views\nWhen forty out of every hundred never crossed the foam\nAnd a pocket watch in Greenock is the only thing come home",

      bards_story: [
        "This song began with a message from subscriber Bob McNair—a true family chronicle reaching back over a century to the high roofs above the River Clyde. Seven years before the guns of August 1914, Bob's Great Uncle Wullie Smith McNair and his younger brother, Granddad Nicol John McNair, worked the towering timber scaffolding slating the roof of the Greenock Townhall. When a photographer from the Greenock Telegraph ('The Telly') was sent up to capture their portrait overlooking the smoking shipyards, young Nicol John—being the junior apprentice—had to hump the heavy early-era plate camera contraption all the way up the ladders, only for the brothers to discover they had forgotten their lunch sandwiches (locally called 'pieces'). After heatedly blaming each other on the windswept slate, Nicol John was sent all the way back down to fetch the pieces, raging every step of the way while Wullie looked out over a town brimming with young apprentices.",
        "When war was declared in 1914, that entire world of shipyard apprentices, technical college classmates, and rural Highland cousins marched off together. Next door to the McNairs lived the Dell family, whose 16-year-old son lied about his age to enlist, rode the direct British military rail lines from London to the Western Front, was hosed down in the backyard on brief home leave to clear trench lice, and secretly kept a forbidden trench diary—an offense for which he could have been shot—recording how his regiment stormed half-naked Prussian Guards before he was killed on the Somme at age sixteen.",
        "When the transport ships finally pulled back into Greenock after the Armistice, the McNairs were told they had 'got off light' because Great Uncle Wullie came down the gangplank alive—leaning on wooden crutches with an empty trouser leg pinned up. Yet in the brutal 1920s Clyde depression that followed, 'the King's own shilling couldn't buy a working man his bread.' With no safety net sufficient to sustain him, Wullie hauled himself back up the steep wet Greenock slate roofs on one good leg to earn his keep, looking down on technical college classrooms that sat as empty as chapels in the rain until an old man decades later wept with joy on a carriage train just to see young people filling the seats again.",
        "Today, while academic revisionists in comfortable parlors debate whether Scottish casualty ledgers were statistically exaggerated, Bob McNair holds Great Uncle Wullie's antique open-face retinal gold pocket watch in his palm—an heirloom bridging three generations of Wullies (Great Uncle Wullie, Bob's late father Wullie, a gregarious singer named in his honor, and Bob's late older brother Wullie, a Clint Eastwood-built shipyard character). The scholars can average out the dead in ink instead of red, but the slate is still on the Greenock courthouse, and the gold watch is still ticking in Bob's hand."
      ],

      musical_direction: {
        summary: "Somber Celtic-Americana & Intimate Acoustic Folk Ballad in D Minor (74 BPM).",
        details: "Built on a close-mic'd fingerpicked acoustic guitar playing a steady, unhurried pocket-watch clockwork rhythm, paired with a weeping low cello, subtle distant fiddle swells, a calm weathered Scottish male baritone lead vocal, and an ethereal female harmony vocal joining on the choruses and bridge to evoke the voices of the mothers waiting along the Portree coast and the Angus Glens."
      },

      pillars_section: {
        badge: "Interactive Framework I // 3-Pillar Historical Matrix",
        title: "The Ledger vs. Lived Memory",
        intro: "In recent decades, academic revisionists have sought to smooth out First World War mortality figures across the British Isles—arguing over decimal points in comfortable parlors. Yet demographic concentration, Pals battalion recruitment, and interwar economic collapse left scars across working-class Scotland that no aggregate spreadsheet can erase."
      },

      pillars: [
        {
          number: "I",
          code: "PILLAR I // IMPERIAL DOCTRINE",
          title: "The \"Martial Race\" Myth & Frontline Concentration",
          stat_highlight: "~26% Fatalities",
          stat_sub: "100,000–148,000 Scottish dead from a 4.8M population (vs. 11–12% UK military average)",
          icon: "fa-solid fa-shield-halved",
          summary: "How imperial command flattered displaced Highlanders and working-class Lowlanders as 'natural warriors'—funneling Scottish regiments (9th, 15th, and 51st Highland Divisions) into frontline shock assault roles at Loos, Arras, and the Somme.",
          analysis: "Within a century of the Highland Clearances, Westminster and the War Office weaponized romanticized tartan mythology into a lethal operational doctrine. Designated as shock troops—'the sharpest of the spear'—Scottish divisions were repeatedly committed to the most heavily fortified sectors of the Western Front. While modern academic debates attempt to smooth out national mortality curves across Britain, the demographic shock across Scottish industrial towns and rural parishes remains indelible.",
          lyric_echo: "They called the Highland regiments the sharpest of the spear / Put the kilts and Lowland bonnets where the lead was flying near"
        },
        {
          number: "II",
          code: "PILLAR II // COMMUNAL RECRUITMENT",
          title: "The Territorial System & The Pals Battalions",
          stat_highlight: "Up to 40% Lost",
          stat_sub: "Entire cohorts of young men erased in rural parishes like Portree (Skye) & the Angus Glens",
          icon: "fa-solid fa-users-slash",
          summary: "Before 1916 conscription, recruitment pulled entire streets, Greenock shipyards, technical college classes, and rural estates into the same battalions. When a single morning of artillery struck, it annihilated a single postcode.",
          analysis: "Because cousins, workshop apprentices, and classmates enlisted side by side under local landlords, factors, and civic drives, casualties were never distributed evenly across the map. One zero-hour barrage at Loos or the Somme did not merely increment a Whitehall ledger—it silenced an entire technical college bench in Greenock and left coastal kirks in Portree and the Angus Glens without a single young man to work the crofts.",
          lyric_echo: "Pals from every workshop, cousins side by side / Marched into the furnace where a quarter of them died"
        },
        {
          number: "III",
          code: "PILLAR III // AUSTERITY & SURVIVAL",
          title: "The Post-War Hollowing & The King's Shilling",
          stat_highlight: "400,000 Emigrants",
          stat_sub: "1920s Clyde depression, empty technical benches & disabled veterans working high slate",
          icon: "fa-solid fa-hammer",
          summary: "Returning to severe 1920s economic depression along the Clyde and nearly 400,000 emigrants leaving Scotland, disabled veterans found that the meager military pension ('the King's own shilling') couldn't buy a working man his bread.",
          analysis: "When the transport ships docked at Greenock, families whose sons returned missing a limb were told they had 'got off light.' Yet the state that spent working-class bodies like coal and lamping oil offered disability pensions too meager to survive on. While technical schools and apprenticeship benches sat half-empty like chapels in the rain, amputees like Great Uncle Wullie McNair had to haul themselves back onto rain-slicked slate roofs on one good leg to earn their bread.",
          lyric_echo: "The King's own shilling couldn't buy a working man his bread / So he climbed back up the slate on one good leg to earn his stead"
        }
      ],

      timeline_section: {
        badge: "Interactive Framework II // Family & Municipal Archive",
        title: "The McNair Family & Greenock Timeline (1907–Present)",
        intro: "Trace the four historical movements preserved by subscriber Bob McNair—from the high timber scaffolding of the Greenock Townhall in 1907 to the spinning gears of Great Uncle Wullie’s gold watch today."
      },

      timeline: [
        {
          year: "1907",
          era_badge: "ACT I // SEVEN YEARS BEFORE THE GUNS",
          title: "High Above the Clyde: The Townhall Roof & \"The Pieces\"",
          location: "Greenock Townhall Scaffolding, Overlooking the Clyde",
          icon: "fa-solid fa-camera-retro",
          narrative: "Seven years before the guns of August, Great Uncle Wullie Smith McNair and his younger brother, Nicol John McNair, work the high scaffolding slating the roof of the Greenock Townhall. A photographer from the Greenock Telegraph ('The Telly') is sent up to capture their portrait overlooking the shipyards. Because Nicol John is the youngest, he has to hump the heavy early-era camera contraption all the way up the scaffolding—only for the brothers to realize they forgot their sandwiches (locally called 'pieces'). Blaming each other, Nicol John is sent all the way back down for the pieces, raging while Wullie peers out over the Clyde.",
          artifact_note: "Archival Family Memory: The 1907 Greenock Telegraph rooftop photograph & the forgotten 'pieces'"
        },
        {
          year: "1914–1918",
          era_badge: "ACT II // THE WESTERN FRONT",
          title: "The Furnace of the Somme & The 16-Year-Old's Forbidden Diary",
          location: "Greenock • Portree • Angus Glens • The Somme",
          icon: "fa-solid fa-book-skull",
          narrative: "The young men of Greenock, Portree, and the Angus Glens march off in a wave of communal euphoria. Next door to Bob McNair's home lived the Dell family—whose 16-year-old son lied about his age to enlist, rode the direct British military rail lines from London to the Western Front, was hosed down in the backyard on leave to clear trench lice, and secretly kept a forbidden trench diary (for which he could have been shot) recording how his regiment stormed half-naked Prussian Guards before he was killed at the Somme at age 16.",
          artifact_note: "Archival Neighbour Testimony: Mr. Dell's 16-year-old brother's contraband Somme diary"
        },
        {
          year: "1919–1930s",
          era_badge: "ACT III // THE INTERWAR HOLLOWING",
          title: "\"Got Off Light\" & One Good Leg on the High Slate",
          location: "Greenock Quayside, High Slate Roofs & Clyde Carriages",
          icon: "fa-solid fa-crutch",
          narrative: "Great Uncle Wullie survives the war and comes off the transport ship at Greenock leaning on wooden crutches with a trouser leg to pin. Because entire families lost every son they had, the McNairs are considered to have 'got off light.' Because the King's pension cannot feed a working man, Wullie climbs back up the steep slate roofs above the Clyde on one good leg to earn his stead. Decades later, after a generation of empty apprenticeship benches, an old man on a train smiles through tears just to see young folks filling the carriages again.",
          artifact_note: "Lived Reality: Wooden crutches at the quay, empty technical college benches, and working high roofs on one leg"
        },
        {
          year: "Present Day",
          era_badge: "ACT IV // THE LIVING HEIRLOOM",
          title: "Three Generations of Wullie & The Retinal Gold Watch",
          location: "Passed Down into Bob McNair's Hand Today",
          icon: "fa-regular fa-clock",
          narrative: "Passed down from Great Uncle Wullie—and honoring a family line that includes Bob's late father Wullie (a gregarious singer named after his uncle), Bob's late older brother Wullie (a Clint Eastwood-built shipyard character), and Uncle Lammy the master baker—the antique open-face retinal gold watch rests in Bob McNair's hand today. Its spinning gears stand as an unanswerable physical rebuttal to every revisionist ledger.",
          artifact_note: "Heirloom Witness: Great Uncle Wullie Smith McNair's open-face retinal gold pocket watch"
        }
      ],

      poeticsCallout: {
        badge: "EDITORIAL CALLOUT // THE POETICS OF THE WATCH",
        title: "The Poetics of the Watch: Why the Heirloom Stands for a Generation",
        chorus_couple: "When forty out of every hundred never crossed the foam / And a pocket watch in Greenock is the only thing come home.",
        intro: "Listeners often notice the deliberate tension between the verses and the chorus: in Verse 3 and Verse 4, Great Uncle Wullie survives the transport ship on wooden crutches and climbs back onto the Greenock slate on one good leg—yet the Chorus declares that 'a pocket watch in Greenock is the only thing come home.' That line carries a triple historical weight:",
        pillars: [
          {
            number: "01",
            title: "Synecdoche for the Pals Who Stayed Behind",
            body: "While Verse 3 and Verse 4 tell Great Uncle Wullie's personal survival story—leaning on wooden crutches with a pinned trouser leg and climbing back onto the roofs on one good leg—the Chorus zooms out to the macro-tragedy of his generation. Because Pals battalions recruited classmates and workshop friends side by side, Wullie returned carrying the memory of the apprentices and neighbors who remained beneath the French clay. For those boys, that ticking watch in Greenock is the only piece of their shared youth that made it back."
          },
          {
            number: "02",
            title: "The War Office Parcels of Greenock",
            body: "On Bob's own street, all that returned of Mr. Dell's 16-year-old brother from the Somme was a forbidden trench diary. Across Scotland, thousands of mothers untied the twine on small brown War Office parcels containing only a dead boy's pocket watch or badge. The watch in the Chorus honors every kitchen table where an heirloom arrived in place of a son."
          },
          {
            number: "03",
            title: "The Last Witness Across a Century",
            body: "'Come home' doesn't just mean crossing the Channel in 1918—it means surviving to the present day to testify. Today, the soldiers of the Somme are gone. Great Uncle Wullie, Granddad Nicol John, Uncle Lammy the master baker, Bob's father Wullie, and Bob's brother Wullie are all gone. Across a hundred years of working-class brotherhood, grit, and grief, the spinning gears of that retinal gold watch in Bob's palm are literally the only physical witness left standing to prove they were here."
          }
        ]
      },

      clean_lyrics_stanzas: [
        "[Verse 1]\nSeven years before the guns, high above the Clyde\nWullie and my granddad worked the scaffolding with pride\nSlating Greenock Townhall roof against the autumn gale\nTwo brothers with their hammers and an apron full of nails\nThey could see the shipyards smoking down along the quay\nThe technical colleges buzzing with the boys they used to be\nBefore the posters on the kirk, before the sergeant's drum\nBefore the empire counted up the harvest yet to come",
        "[Verse 2]\nThey called the Highland regiments the sharpest of the spear\nPut the kilts and Lowland bonnets where the lead was flying near\nFrom the crofts around Portree and down the Angus Glens\nThe factor and the recruiter took a generation's men\nPals from every workshop, cousins side by side\nMarched into the furnace where a quarter of them died\nTwenty six in every hundred left beneath the clay\nWhile the clerks inside the ministry just filed the names away",
        "[Chorus]\nAnd the scholars in their parlors argue over decimal points\nSaying Scotland bled no deeper than the rest of Britain's joints\nTell that to the silent heather, tell it to the empty pews\nTell it to the mothers waiting on the Portree coastal views\nWhen forty out of every hundred never crossed the foam\nAnd a pocket watch in Greenock is the only thing come home",
        "[Verse 3]\nOur family got off lightly when the transport ship pulled in\nWullie leaned on wooden crutches with a trouser leg to pin\nThe King's own shilling couldn't buy a working man his bread\nSo he climbed back up the slate on one good leg to earn his stead\nWhile the technical classrooms echoed with no young lads on the train\nNo apprentices at the benches, just a chapel in the rain\nUntil an old man decades later smiled through his tears\nSaying how good it is to see the young folks after all these years",
        "[Chorus]\nStill the scholars in their parlors argue over decimal points\nSaying Scotland bled no deeper than the rest of Britain's joints\nTell that to the silent heather, tell it to the empty pews\nTell it to the mothers waiting on the Portree coastal views\nWhen forty out of every hundred never crossed the foam\nAnd a pocket watch in Greenock is the only thing come home",
        "[Bridge]\nFrance gave up a million sons upon her broken soil\nAnd the crowns of Europe spent the poor like coal and lamping oil\nThey flattered us as warriors so we would take the wire\nThen debated on the ledger who had stood the longest fire",
        "[Verse 4]\nNow I hold great uncle Wullie's retinal gold watch inside my hand\nPassed down from a roofer who survived a shattered land\nThe gears are spinning softly like the years he had to bide\nWorking on one leg upon the roofs above the Clyde\nYou can trim the rolls of Serbia, you can average out the dead\nYou can write your tidy histories in ink instead of red\nIn ink instead of red",
        "[Outro]\nBut the slate is on the courthouse, and the gold is in my palm\nAnd the glens are still remembering the storm before the calm\nRest easy, Uncle Wullie."
      ],

      copyright_notice: "© 2026 The Shady River Bard. All rights reserved."
    },

    // =========================================================================
    // SINGLE 02: THE GUNS OF LOCH FYNE
    // Permalink: https://theshadyriverbard.com/singles/the-guns-of-loch-fyne/
    // =========================================================================
    {
      id: "the-guns-of-loch-fyne",
      slug: "the-guns-of-loch-fyne",
      permalink: "https://theshadyriverbard.com/singles/the-guns-of-loch-fyne/",
      relative_url: "the-guns-of-loch-fyne/",
      number: 2,
      number_padded: "02",
      badge: "STANDALONE SINGLE 02 // CLAN HERITAGE CHRONICLE",
      card_badge: "Single #02",
      key_tempo_badge: "Celtic Folk-Rock // 1745–1746 Highland Stand",
      key: "D Dorian / Minor",
      bpm: 68,
      duration: "05:28",
      release_year: 2026,
      release_status: "Official Audio & Music Video Out Now",
      title: "The Guns of Loch Fyne",
      title_accent_split: ["The Guns of", "Loch Fyne"],
      subtitle: "The 1745–1746 Loch Fyne Campaign, Old Castle Lachlan & the Stand of the MacNair Tacksmen on the Cowal Shore",
      location: "Loch Fyne • Old Castle Lachlan (Strachur, Cowal Peninsula) • Otter Ferry • Campbeltown • Drumossie Moor (Culloden)",
      genre: "Cinematic Gaelic & Highland Folk-Rock Ballad",
      thesis: "They could sail Royal Navy bomb vessels up the saltwater tide to smash the loch-boats, disguise shore bombardment in the ship's log as a royal birthday salute, and outlaw the tartan by royal decree—but so long as the MacNair tacksmen, Henny MacLachlan, and Duncan Fisher guarded the kin, the keys, and the charter box, the bloodline was never broken.",
      thesis_attribution: "— Historical Thesis • Reconciling the 1746 Ballad Tradition with the 1745 HMS Terror Logbooks & Family Archive of Bob McNair",
      dedication: "Dedicated to subscriber Bob McNair (@bobmcnair9234) and the enduring bloodline of his direct Strathlachlan ancestors—tacksmen Archibald MacNair (d. 1706) & Margrat Fisher, John MacNair (b. 1692), his son Archibald MacNair, kinsman Duncan Fisher, and Hellen ('Henny') MacLachlan—who held the line on the shores of Loch Fyne.",

      telemetry: [
        { label: "Campaign Span", value: "Nov 1745 – 1746", color_cls: "text-white" },
        { label: "Bomb Squadron", value: "Terror & Furnace", color_cls: "text-retinal-400" },
        { label: "Ancestral Keep", value: "Castle Lachlan", color_cls: "text-amber-400" },
        { label: "Direct Ancestors", value: "John & Archibald", color_cls: "text-emerald-400" }
      ],

      hero_art_caption_label: "Highland Resistance • Cowal Peninsula, 1745–1746",
      hero_art_caption_title: "Old Castle Lachlan & the Royal Navy Bomb Squadron on Loch Fyne",

      media: {
        youtubeVideoUrl: "https://youtu.be/T2WUvcxPLqw",
        spotifyUrl: "[INSERT_SPOTIFY_URL_OR_LEAVE_PENDING]",
        appleMusicUrl: "[INSERT_APPLE_MUSIC_URL_OR_LEAVE_PENDING]",
        amazonMusicUrl: "[INSERT_AMAZON_MUSIC_URL_OR_LEAVE_PENDING]"
      },

      art_banner: "assets/art/the-guns-of-loch-fyne-banner.webp",
      art_square: "assets/art/the-guns-of-loch-fyne-cover.webp",
      art_alt: "Across the churning misty waters of Loch Fyne, the ancient stone keep of Old Castle Lachlan stands wreathed in cannon smoke while a Royal Navy bomb vessel fires from the saltwater loch; in the rocky foreground rest a Highland broadsword, targe shield, and flintlock musket.",

      pillar_badges: [
        "1745–1746 Jacobite Rising",
        "Clan MacLachlan & MacNair",
        "HMS Terror & HMS Furnace",
        "19-Gun Logbook Ruse"
      ],

      tags: [
        "LochFyne",
        "CastleLachlan",
        "ClanMacNair",
        "ClanMacLachlan",
        "HMSTerror",
        "HMSFurnace",
        "CaptainRobertDuff",
        "Culloden1746"
      ],

      quote: "Oh, the guns of Loch Fyne roared over the tide\nTore stone from the mortar where children would hide\nThey can batter the keep, they can outlaw the plaid\nThey can outlaw the tartan our fathers had had\nStand firm on the shoreline, MacNair hold the line\nThough Castle Lachlan must drown in Loch Fyne",

      bards_story: [
        "This song was sparked by a conversation with my friend and subscriber Bob McNair (@bobmcnair9234), who shared the deep oral, genealogical, and archival bond between his family—the MacNairs (now McNair)—and Clan MacLachlan along the shores of Loch Fyne in Argyll. Speaking Gaelic, Scots, and English, Bob's ancestors served as the trusted tacksmen (stewards, military organizers, and enforcers) for Clan MacLachlan. Though the MacNairs were Presbyterian rather than Catholic or Episcopalian, they were loyal to the MacLachlans to their very core and bound by marriage across generations: Bob's direct ancestor Archibald MacNair (who died in 1706) was a clan tacksman married to Margrat (Margaret) Fisher, and John MacNair (born in 1692) was brought up by the MacLachlan Chief's brother Coll. John fought in the 1715 Jacobite Rising at the Battle of Sheriffmuir, and when the old MacLachlan chief was shot dead by the Campbells a few years later, John stood guard over young Lachlan MacLachlan—the very man who, as 17th Chief and aide-de-camp to Prince Charles Edward Stuart, rode north in 1745–1746 and became the only clan chief killed on the battlefield at Culloden (Drumossie Moor).",
        "When I first researched and wrote the lyrics for 'The Guns of Loch Fyne,' I anchored the ballad in the enduring post-Culloden tradition of Spring 1746—where Captain John Fergussone ('The Black Captain') and the Royal Navy bomb vessel HMS Furnace came to symbolize Hanoverian naval vengeance across the western sea lochs, battering Old Castle Lachlan into a roofless ruin while the MacNair tacksmen held the shallows so the women and children could escape into the bracken. After the video was released, Bob shared copies of the Royal Navy logbooks and prisoner testimonies that unlocked the rest of the story—revealing that the ballad's folklore and the Admiralty archives actually capture two chapters of the same two-ship bomb-vessel squadron operating in Loch Fyne between November 1745 and the aftermath of Culloden.",
        "As Bob's archival records show, five months before Culloden—in November 1745—Royal Navy Commander Robert Duff (an Aberdonian who despised Highlanders and was senior commander alongside Fergussone in the West Coast bomb-vessel flotilla) sailed HMS Furnace's sister bomb vessel, HMS Terror (shallow-drafted enough to cross the bar at Otter Ferry), up Loch Fyne. After pausing at a minor Campbell laird's residence just south of the castle (a figure later reviled in Gaelic poetry as 'the evil wicked spider'), Duff moved on Old Castle Lachlan to smash the small boats ferrying recruits across the loch—because in 1745 only muddy tracks existed ashore, making water transport vital. At Castle Lachlan, Captain Malcolm MacGregor of Comar (nephew of Rob Roy MacGregor) had been organizing a major Jacobite muster of 150 MacGregors and over 200 MacLachlans (roughly 400+ men in all), who marched out just hours before HMS Terror's landing party came ashore, leading to a sharp skirmish at the head of the loch. Even more fascinating is Bob's forensic discovery inside HMS Terror's logbook: the Duke of Argyll (directing West Coast naval operations from London) had explicitly forbidden bombarding the local Argyllshire population, and Admiralty rules required every cannonball and gunpowder barrel to be strictly accounted for. Yet HMS Terror's log officially records firing a '19-gun salute' in November 1745 to mark a royal birthday—when no royal birthday or royal visit existed! As Bob deduced, the '19-gun salute' was almost certainly Duff's logbook ruse to avoid a court-martial after firing live ordnance at the departing Jacobites and civilians along the east shore, while also handing a barrel of gunpowder to the pro-Hanoverian Campbell Argyll Militia (and quelling a brief mutiny aboard the Terror). Because modern archaeologists have never found cannonballs embedded in Old Castle Lachlan's walls, the keep was likely abandoned and occupied by the Argyll Militia rather than leveled by ship broadsides—and during that perilous occupation, Bob's kinsman Duncan Fisher secretly recovered the keys to Castle Lachlan along with a box of clan letters and papers for those loyal to the MacLachlans.",
        "Near the end of the rising, three generations of Bob's direct family stood on the razor's edge in Strathlachlan: 53-year-old John MacNair (b. 1692), his son Archibald MacNair, and his grandson. As the Jacobite army retreated toward Inverness in April 1746, young Archibald hurried north with clansmen to reach Chief Lachlan's side, arriving just a day late for the slaughter at Culloden. With Strathlachlan emptied of able-bodied men—half of whom never returned—and occupied by the Argyll Militia, a Campbell militia officer moved to murder Archibald, only to be stopped by the officer's own wife, Hellen ('Henny') MacLachlan, a clan kinswoman who saved Archibald's life. While some Strathlachlan MacNairs emigrated to North Carolina after the '45 and fought for American Independence, Bob's direct line endured in a now-abandoned settlement on the Loch Fyne shore north of Castle Lachlan—passing from Duncan MacNair (born at Otter Ferry) to Archibald MacNair (the Loch Fyne-born steamboat porter), to Thomas MacNair (who married Elizabeth Smith, daughter of a Campbeltown stonemason at the foot of the peninsula), and directly down to Greenock slaters William Smith ('Great Uncle Wullie') McNair and Nicol John McNair. (And two candid studio confessions from the making of the music video: first, when prompting the AI with the clan names, I assumed it knew the authentic tartan sett—only to realize after uploading that the colors were completely off, though as historians in the comments noted, codified clan tartans weren't formalized until King George IV's visit in 1822 anyway! Second, as Bob's sharp eye caught, the AI rendered the Royal Navy warship flying a post-1801 Red Ensign with St. Patrick's cross rather than the authentic 1745–1746 Red Ensign bearing only the crosses of St. George and St. Andrew in the canton.)"
      ],

      musical_direction: {
        summary: "Solemn, Cinematic Gaelic & Highland Folk-Rock Ballad (68 BPM).",
        details: "Opens with a mournful low D tin whistle, weeping fiddle, and resonant cello over Loch Fyne mist before building into a slow, deliberate Highland march driven by Scottish smallpipes, acoustic guitar, double bass, and thunderous war-drum bodhrán—culminating in an anthemic gang-vocal chorus ('Hold the line! / Drown in Loch Fyne!')."
      },

      pillars_section: {
        badge: "Interactive Framework I // 3-Pillar Historical Matrix",
        title: "Reconciling the Ballad & The Logbook (1715–1746)",
        intro: "By pairing the enduring post-Culloden ballad tradition of Spring 1746 with subscriber Bob McNair's family archives and copies of HMS Terror's November 1745 logbook, a richer portrait emerges—spanning two Royal Navy bomb vessels, a 19-gun logbook cover-up, and the named ancestors who kept the clan alive."
      },

      pillars: [
        {
          number: "I",
          code: "PILLAR I // THE CLAN COVENANT",
          title: "From Sheriffmuir (1715) to the Tacksmen's Threshold (1745–1746)",
          stat_highlight: "1715 – 1746",
          stat_sub: "John MacNair (b. 1692) & his son Archibald MacNair, Tacksmen of Strathlachlan",
          icon: "fa-solid fa-people-roof",
          summary: "Fluent in Gaelic, Scots, and English—and fiercely loyal to Clan MacLachlan despite being Presbyterian—the MacNair tacksmen served as the estate's military organizers, agricultural stewards, and protectors across generations.",
          analysis: "Raised by the MacLachlan Chief's brother Coll, Bob's ancestor John MacNair (b. 1692) fought at Sheriffmuir in 1715 and guarded young Lachlan MacLachlan after the previous chief was shot dead by Campbells. When Captain Malcolm MacGregor of Comar (Rob Roy's nephew) mustered 400+ Jacobites at Castle Lachlan in November 1745 and Chief Lachlan later fell at Culloden (the only clan chief killed on the field), 53-year-old John remained to shield the glen while his son Archibald hurried north toward Inverness—arriving a day late for Culloden.",
          lyric_echo: "We kept the cattle, we shielded the glen / MacNair at the threshold for fallen men"
        },
        {
          number: "II",
          code: "PILLAR II // THE TWO-SHIP RECORD",
          title: "HMS Terror (Nov 1745) vs. HMS Furnace (1746) & The 19-Gun Ruse",
          stat_highlight: "19-Gun Ruse",
          stat_sub: "Cmdr. Robert Duff (HMS Terror) & Capt. John Fergussone (HMS Furnace)",
          icon: "fa-solid fa-ship",
          summary: "While Highland folklore remembers Captain John Fergussone ('The Black Captain') and HMS Furnace from the 1746 post-Culloden sweeps, HMS Terror's ship log reveals Commander Robert Duff's crucial Loch Fyne raid five months earlier in November 1745.",
          analysis: "Both HMS Terror and HMS Furnace were converted shallow-draft bomb vessels operating in the same West Coast squadron. Crossing the bar at Otter Ferry in November 1745 to smash Jacobite boats on Loch Fyne, Duff arrived hours after the Jacobite levy marched out. Because the Duke of Argyll forbade bombarding local Argyllshire populations and Admiralty rules required accounting for every shot, Duff logged a fictitious '19-gun salute for a royal birthday' (when none existed) to cover up live shore bombardment, while handing a barrel of gunpowder to the Argyll Militia.",
          lyric_echo: "The mast of the Furnace cut white through the foam / The Black Captain Fergusson hunting our home"
        },
        {
          number: "III",
          code: "PILLAR III // SURVIVAL & RELICS",
          title: "Henny MacLachlan's Mercy, Duncan Fisher's Keys & The Bloodline",
          stat_highlight: "Keys & Bloodline",
          stat_sub: "Archaeological truth, secret recovery & the road from Strathlachlan to Greenock",
          icon: "fa-solid fa-key",
          summary: "Archaeological surveys of Old Castle Lachlan found no embedded cannonballs—confirming the keep was abandoned and occupied by the pro-Hanoverian Argyll Militia rather than leveled by broadsides.",
          analysis: "With Strathlachlan emptied of men (half of whom never returned from the '45), survival hung by a thread. When a Campbell officer in the Argyll Militia moved to murder Bob's ancestor Archibald MacNair, the officer's own wife—Hellen ('Henny') MacLachlan, a clan kinswoman—intervened and saved his life. Meanwhile, kinsman Duncan Fisher (linked by marriage to tacksman Archibald MacNair, d. 1706, and Margrat Fisher) secretly recovered the castle keys and a box of clan letters—preserving a bloodline that flowed from north of Castle Lachlan to Otter Ferry, Campbeltown, and Greenock.",
          lyric_echo: "They can batter the keep, they can outlaw the plaid / Stand firm on the shoreline, MacNair hold the line"
        }
      ],

      timeline_section: {
        badge: "Interactive Framework II // Clan & Coastal Archive",
        title: "The Loch Fyne & Castle Lachlan Chronicle (1692–Present)",
        intro: "Follow the four acts of the Strathlachlan and Cowal peninsula chronicle—reconciling the 1715–1746 clan covenant, the November 1745 logbook of HMS Terror, the post-Culloden crucible, and the direct lineage carried by Bob McNair today."
      },

      timeline: [
        {
          year: "1692–1715",
          era_badge: "ACT I // THE BLOOD COVENANT",
          title: "John MacNair, Sheriffmuir & Protecting the Young Chief",
          location: "Strathlachlan, Loch Fyne & Sheriffmuir",
          icon: "fa-solid fa-shield-halved",
          narrative: "Following in the footsteps of tacksman Archibald MacNair (d. 1706) and his wife Margrat (Margaret) Fisher, John MacNair (born 1692) is brought up by the MacLachlan Chief's brother Coll. John fights in the 1715 Jacobite Rising at the Battle of Sheriffmuir, and when the MacLachlan chief is shot dead by Campbells a few years later, John personally protects young Lachlan MacLachlan—forging an unbreakable bond before the '45 ever begins.",
          artifact_note: "Family Lineage: Archibald MacNair (d. 1706) & Margrat Fisher; John MacNair (b. 1692), veteran of Sheriffmuir"
        },
        {
          year: "November 1745",
          era_badge: "ACT II // THE TERROR LOGBOOK",
          title: "Rob Roy's Nephew, HMS Terror & The 19-Gun 'Royal Birthday' Ruse",
          location: "Otter Ferry, Old Castle Lachlan & Head of Loch Fyne",
          icon: "fa-solid fa-book-journal-whills",
          narrative: "While Chief Lachlan serves as aide-de-camp to Prince Charlie, Captain Malcolm MacGregor of Comar (nephew of Rob Roy MacGregor) gathers 150 MacGregors and 200+ MacLachlans (~400 men) at Castle Lachlan. Royal Navy Commander Robert Duff sails the bomb vessel HMS Terror over the Otter Ferry bar, pausing at a minor Campbell laird's house ('the wicked spider') before moving to smash the Loch Fyne boats. Arriving hours after the Jacobites march out, Duff logs a fake '19-gun salute for a royal birthday' to mask unauthorized shore bombardment against the Duke of Argyll's orders, hands a barrel of gunpowder to the Argyll Militia, and quells a brief mutiny aboard the Terror.",
          artifact_note: "Archival Proof: HMS Terror's Nov 1745 logbook recording the fictitious 19-gun 'royal birthday' salute"
        },
        {
          year: "April–Summer 1746",
          era_badge: "ACT III // CULLODEN & THE ARGYLL MILITIA",
          title: "Drumossie Moor, Henny MacLachlan's Mercy & The Castle Keys",
          location: "Drumossie Moor (Culloden) & Strathlachlan, Cowal Peninsula",
          icon: "fa-solid fa-key",
          narrative: "On April 16, 1746, Chief Lachlan MacLachlan falls at Culloden—the only clan chief killed on the field—while Captain John Fergussone ('The Black Captain') and sister bomb vessel HMS Furnace prowl the West Highland lochs. John MacNair's son Archibald hurries north toward Inverness with reinforcements, arriving a day late for the battle. Back in Strathlachlan, with Old Castle Lachlan abandoned to the Argyll Militia (archaeologists confirm no cannonballs struck its walls), Henny MacLachlan stops her Campbell militia officer husband from murdering Archibald MacNair, while kinsman Duncan Fisher secretly recovers the castle keys and a box of clan letters.",
          artifact_note: "Clan Survival: Henny MacLachlan saves Archibald MacNair; Duncan Fisher recovers the Castle Lachlan keys & letters"
        },
        {
          year: "1746–Present",
          era_badge: "ACT IV // OTTER FERRY TO GREENOCK",
          title: "\"The Keep Was Broken, But the Bloodline Stood\"",
          location: "North of Castle Lachlan • Otter Ferry • Campbeltown • Greenock",
          icon: "fa-solid fa-chess-rook",
          narrative: "Half of the men who marched from Strathlachlan never returned. While some MacNairs emigrated to Carolina and fought in the American War of Independence, Bob's ancestors survived in an abandoned settlement north of Castle Lachlan. The line passed to Duncan MacNair (born at Otter Ferry), to Archibald MacNair (steamboat porter, born on Loch Fyne), to Thomas MacNair (who married Elizabeth Smith, daughter of a Campbeltown stonemason at the foot of the peninsula), and down to Greenock slaters William Smith ('Great Uncle Wullie') McNair and Nicol John McNair—whose story continues in Single #01, 'The Greenock Slate and the Gold Watch.'",
          artifact_note: "Living Bloodline: From John & Archibald MacNair on Loch Fyne to Great Uncle Wullie's gold watch in Greenock"
        }
      ],

      poeticsCallout: {
        badge: "EDITORIAL CALLOUT // BALLAD LORE, SHIP LOGS & STUDIO CONFESSIONS",
        title: "Reconciling Ballad & Logbook: Stone, Bloodline, and Studio Confessions",
        chorus_couple: "Stand firm on the shoreline, MacNair hold the line / Though Castle Lachlan must drown in Loch Fyne",
        intro: "When 'The Guns of Loch Fyne' premiered on YouTube, subscriber Bob McNair—whose family lore inspired the track—shared archival ship logs and four generations of family records in the comments and by email. Together, the song and Bob's research illuminate three fascinating dimensions of history and modern AI craft:",
        pillars: [
          {
            number: "01",
            title: "Two Bomb Vessels, One Historical Scar",
            body: "Why does the song name HMS Furnace and 'The Black Captain' John Fergussone while Bob's logbooks name Commander Robert Duff and HMS Terror? Because both ships were sister bomb vessels in the same Royal Navy West Coast squadron! While Furnace and Fergussone became the enduring post-Culloden folkloric symbol of 1746 naval terror, Duff's HMS Terror executed the November 1745 Loch Fyne raid—logging a fictitious '19-gun royal birthday salute' to mask unauthorized firing against the Duke of Argyll's orders, while Old Castle Lachlan was abandoned to the Argyll Militia without a single cannonball embedded in its walls."
          },
          {
            number: "02",
            title: "The Tacksmen, Henny MacLachlan & The Castle Keys",
            body: "Popular histories of the '45 focus on princes and generals, but clan survival rested on the tacksmen and kin left at the threshold. In Strathlachlan, that meant 53-year-old John MacNair (b. 1692, veteran of Sheriffmuir) and his son Archibald (who marched north arriving a day late for Culloden), kinswoman Hellen ('Henny') MacLachlan (who stopped her Campbell militia officer husband from murdering Archibald), and kinsman Duncan Fisher (who secretly spirited away the Castle Lachlan keys and charter box)."
          },
          {
            number: "03",
            title: "The Bard's Candid Tartan & Red Ensign Confessions",
            body: "Two candid confessions from the AI video studio! First, when prompting the AI with the clan names, the Bard assumed it knew the authentic MacLachlan and MacNair tartan colors—though as historians in the comments noted, codified clan tartans didn't exist in 1746 anyway (they were formalized for King George IV's 1822 visit)! Second, Bob's sharp marine engineer's eye spotted that the warship in the video flies a post-1801 Red Ensign (with St. Patrick's red cross) rather than the authentic 1745 Red Ensign bearing only St. George's and St. Andrew's crosses in the canton."
          }
        ]
      },

      clean_lyrics_stanzas: [
        "[Verse 1]\nDrumossie was red with the frost and the clay\nWhen our Chief and his broadswords were scattered away\nLachlan rode north where the heather burned black\nLeft the hearths of the Cowal with no turning back\nWe kept the cattle, we shielded the glen\nMacNair at the threshold for fallen men\n(Shield the glen)",
        "[Verse 2]\nDown saltwater loch-tides the butcher men steer\nNo parley, no mercy, no pity to hear\nThe mast of the Furnace cut white through the foam\nThe Black Captain Fergusson hunting our home\nWith redcoat dragoons and the king's bitter law\nTo burn what remained in the lion's cold jaw\n(In the cold jaw)",
        "[Chorus]\nOh, the guns of Loch Fyne roared over the tide\nTore stone from the mortar where children would hide\nThey can batter the keep, they can outlaw the plaid\nThey can outlaw the tartan our fathers had had\nStand firm on the shoreline, MacNair hold the line\nThough Castle Lachlan must drown in Loch Fyne\n(Hold the line)\n(Drown in Loch Fyne)",
        "[Verse 3]\nThe redcoats marched inland with torches alight\nWhile the women took flight in the bracken by night\nImmunity written to slaughter at will\nYet we met them in shallows beneath the green hill\nWe held off the landing with musket and lead\nDefending the living, burying the dead\n(By night)",
        "[Chorus]\nOh, the guns of Loch Fyne roared over the tide\nTore stone from the mortar where children would hide\nThey can batter the keep, they can outlaw the plaid\nThey can outlaw the tartan our fathers had had\nStand firm on the shoreline, MacNair hold the line\nThough Castle Lachlan must drown in Loch Fyne\n(Hold the line)\n(Drown in Loch Fyne)",
        "[Bridge]\nThe water remembers each fallen estate\nThe salt on the stone at the water gate\nNo king on a throne tears the root from the glen\nA ruin of stone...\n(Never broken men)\nNever broken men!",
        "[Chorus]\nOh, the guns of Loch Fyne roared over the tide\nTore stone from the mortar where children would hide\nThey can batter the keep, they can outlaw the plaid\nThey can outlaw the tartan our fathers had had\nStand firm on the shoreline, MacNair hold the line\nThough Castle Lachlan must drown in Loch Fyne!\n(Hold the line!)\n(Drown in Loch Fyne!)",
        "[Outro]\nThe keep was broken, but the bloodline stood."
      ],

      copyright_notice: "© 2026 The Shady River Bard. All rights reserved."
    },

    // =========================================================================
    // SINGLE 03: AND THE PEOPLE CRY OUT
    // Permalink: https://theshadyriverbard.com/singles/and-the-people-cry-out/
    // =========================================================================
    {
      "id": "and-the-people-cry-out",
      "slug": "and-the-people-cry-out",
      "permalink": "https://theshadyriverbard.com/singles/and-the-people-cry-out/",
      "relative_url": "and-the-people-cry-out/",
      "number": 3,
      "number_padded": "03",
      "badge": "STANDALONE SINGLE 03 // GLOBAL SOLIDARITY CHRONICLE & FACT DOSSIER",
      "card_badge": "Single #03",
      "key_tempo_badge": "Key of D Minor // 78 BPM Solidarity Stomp",
      "key": "D Minor",
      "bpm": 78,
      "duration": "05:02",
      "release_year": 2026,
      "release_status": "Official Audio & Music Video Out Now",
      "title": "And the People Cry Out",
      "title_accent_split": [
            "And the People",
            "Cry Out"
      ],
      "subtitle": "A Trans-Continental Folk-Rock Dirge & Primary-Source Dossier on the $251 Trillion Squeeze, Corporate Sellers' Inflation, Media Capture, and the Awakening of the Global 99%",
      "location": "Sorrento Coast (Italy) • Indo-Gangetic Plain (India) • Lisbon • Madrid • Paris • Zvërnec (Albania) • Novi Sad & Belgrade (Serbia) • Sweden • US Heartland",
      "genre": "Somber Americana Funeral Dirge & Heavy Folk-Rock Solidarity March",
      "thesis": "When 1.5% of adults command $251 trillion—nearly half of all household wealth on Earth—while multinational conglomerates use every war and supply shock as a one-way ratchet on food, fuel, and shelter, the death of the middle class is not an accident of weather. Division by border and tongue is the oldest parlor trick of the manor, and as Serbian students just proved from the Novi Sad station vigil to parliament, the ledger turns the moment the 99% stand together.",
      "thesis_attribution": "— Macroeconomic & Civic Thesis • Inspired by Vanessa Wingårdh’s 'The Whole World Is Protesting' & Verified Against UBS, INSEE, and Primary Election Records",
      "dedication": "Special thanks to Swedish software engineer, researcher, and commentator Vanessa Wingårdh (@VanessaWingardh), whose investigative synthesis 'The Whole World Is Protesting' directly inspired this song and visual chronicle—and dedicated to the farmers, truckers, students, teachers, and working families standing shoulder to shoulder across borders.",
      "telemetry": [
            {
                  "label": "Top 1.5% Wealth",
                  "value": "$251T (48%)",
                  "color_cls": "text-retinal-400"
            },
            {
                  "label": "Corporate Reach",
                  "value": "185 / 195 Nations",
                  "color_cls": "text-amber-400"
            },
            {
                  "label": "Fronts Audited",
                  "value": "9 Global Flashpoints",
                  "color_cls": "text-white"
            },
            {
                  "label": "Ballot Breakthrough",
                  "value": "53% Serbia Win",
                  "color_cls": "text-emerald-400"
            }
      ],
      "hero_art_caption_label": "35mm Neo-Realist Witness • International Plaza",
      "hero_art_caption_title": "The Bard, Elena, Marcus & Rufus Overlooking the Global 99%",
      "media": {
            "youtubeVideoUrl": "https://youtu.be/0m2QBXRQli8",
            "inspirationVideoUrl": "https://youtu.be/8GLahLkHvxg",
            "inspirationVideoId": "8GLahLkHvxg",
            "inspirationTitle": "The Whole World Is Protesting",
            "inspirationCreator": "Vanessa Wingårdh (@VanessaWingardh)",
            "inspirationChannelUrl": "https://www.youtube.com/@VanessaWingardh",
            "spotifyUrl": "[INSERT_SPOTIFY_URL_OR_LEAVE_PENDING]",
            "appleMusicUrl": "[INSERT_APPLE_MUSIC_URL_OR_LEAVE_PENDING]",
            "amazonMusicUrl": "[INSERT_AMAZON_MUSIC_URL_OR_LEAVE_PENDING]"
      },
      "art_banner": "assets/art/and-the-people-cry-out-banner.webp",
      "art_square": "assets/art/and-the-people-cry-out-cover.webp",
      "art_alt": "Seen from behind on a wet stone rooftop parapet at twilight, The Shady River Bard holding a dreadnought acoustic guitar and duet vocalist Elena stand beside stationary Australian Shepherds Marcus and Rufus, looking down over a vast rain-slicked international plaza waving US, Scottish, Italian, French, and Indian flags around a 'NO KINGS' banner.",
      "pillar_badges": [
            "$251T Wealth Concentration",
            "Sellers' Inflation Ratchet",
            "Media Lens & Suppression",
            "Novi Sad to Parliament"
      ],
      "tags": [
            "WorkingClassSolidarity",
            "NoKings",
            "NoFarmersNoFood",
            "VanessaWingardh",
            "UBSWealthReport",
            "SellersInflation",
            "NoviSadToParliament",
            "Global99Percent"
      ],
      "quote": "And the people cry out from the fields and the factories\nFrom the tents in Madrid to the docks in the rain\n(And the people cry out!)\nYou have traded our blood for your luxury galleries\nAnd left us the rubble, the rust, and the chain\nWe are ninety-nine strong at the gates of the manor\nThe funeral is over, the sleepers awake\n(Hear the people cry out!)\nRaise the ledger of truth like a workingman's banner\nIt is time that you pay for the world that you take",
      "bards_story": [
            "This song and 43-scene neo-realist film were directly sparked by Swedish software developer and independent commentator Vanessa Wingårdh (@VanessaWingardh) and her remarkable 11-minute dispatch, 'The Whole World Is Protesting' (https://youtu.be/8GLahLkHvxg). Watching her connect a firsthand message from a friend staring at bare supermarket shelves on Italy's Sorrento coast to farmer blockades, housing tent cities, crumbling European classrooms, billionaire coastal land grabs, and a historic student election triumph in Serbia, it hit me like a bell: we are living through a single, connected global story—yet algorithmic feeds and billionaire-owned broadcast networks work overtime to keep each country convinced its misery is local and isolated.",
            "Follow the empirical ledger beneath the lyrics and the pattern becomes undeniable. According to the UBS Global Wealth Report, roughly 58 to 60 million adult US-dollar millionaires—just ~1.5% of the adult global population—now control 48% of all household wealth on Earth, approximately $251 trillion. For sixty years after World War II, working families across the West signed onto a simple, honest bargain: work hard, pay your taxes, and there will be a school without rats or falling plaster for your children, an affordable key to a front door, and a pension before your body breaks down. Today, France carries €3.6 trillion in public debt (119% of GDP, per INSEE) and answers with tens of billions in public-service austerity; Portuguese Prime Minister Luís Montenegro declares 55 properties ('55 imóveis' across urban residences and inherited rural plots) while scolding citizens 'not to be selfish' in a country where minimum wage is €920/month and 'affordable' rents hit €2,300; and even in Sweden—which abolished its wealth and inheritance taxes and ranks among the world's top ten nations for net wealth inequality—bank surveys show 1 in 4 citizens have less than 500 kronor (~$50 USD) left at the end of the month.",
            "Meanwhile, every geopolitical shock—from the 2020 pandemic blueprint to supply-chain crises in Ukraine, the Red Sea, and the Persian Gulf—functions as what UMass Amherst economist Isabella Weber calls 'sellers' inflation': multinational giants like Nestlé (operating in 185+ of 195 recognized countries) use headline emergencies to permanently ratchet up food and household margins, never lowering prices when input shocks fade. When Italian truckers and farmers parked their rigs across Campania in October 2026 because Gulf-war diesel spikes made harvesting a net loss, Berlusconi-controlled legacy television (MFE-MediaForEurope / Mediaset) barely showed northern Italians the bare southern shelves while TikTok slapped Community Guidelines warnings on eyewitness grocery videos. And when 550,000 French workers and students marched for crumbling schools, broadcast lenses zoomed tightly onto cracked glass at Christian Dior—headed by Delphine Arnault inside Bernard Arnault's ~$218 billion LVMH empire—refusing to pan two feet left to show 'TAXEZ LES RICHES' painted in red on the stone.",
            "Yet 'And the People Cry Out' is not a song of despair; it is a funeral for the illusion that our neighbors are our enemies, and a march for what comes next. On November 1, 2024, at 11:52 AM, a newly renovated concrete canopy at Serbia's Novi Sad railway station collapsed, killing 16 people and exposing systemic state-contracting corruption. University students stood up in the autumn rain, held silent 16-minute roadblocks across the nation, walked from town to town to speak directly with rural farmers beyond state media's reach, and on October 25, 2026, their youth-backed Student List won an absolute parliamentary majority (~53% of the vote on 69% turnout), ending fourteen years of entrenched rule. In our music video—shot in gritty 35mm AI photojournalism (and please pardon any AI-generated quirks on background protest signs!)—my duet partner Elena and I stand strictly with our backs to the camera on wet slate rooftops beside our silent Australian Shepherd witnesses Marcus and Rufus, because this song belongs to the plaza below."
      ],
      "musical_direction": {
            "summary": "Somber Americana Funeral Dirge building into a Heavy Folk-Rock & Country-Blues Solidarity Stomp in D Minor (76–78 BPM, 05:02).",
            "details": "Opens with a close-mic'd fingerpicked acoustic guitar, mournful solo cello dirge, and slow muffled work-boot and floor-tom heartbeat. Builds across verses with octave mandolin, weeping blues harmonica, and aggressive power-folk banjo before igniting into a full male/female rock harmony chorus (62% duet unison, 29% weathered baritone, 8.9% soaring female lead), a hushed spoken-word Bridge ('Every war is a reason to ratchet the price'), a searing electric-guitar and sawed-cello duel, European accordion (3:58) and brass swells (4:09), and a stripped acoustic D-minor ultimatum: 'Pay your share of the table. Or tend it yourself.'"
      },
      "inspirationDispatch": {
            "badge": "THE SPARK // INVESTIGATIVE INSPIRATION & SOURCE CROSSWALK",
            "title": "Inspired by Vanessa Wingårdh’s “The Whole World Is Protesting”",
            "creator": "Vanessa Wingårdh",
            "handle": "@VanessaWingardh",
            "videoUrl": "https://youtu.be/8GLahLkHvxg",
            "videoId": "8GLahLkHvxg",
            "channelUrl": "https://www.youtube.com/@VanessaWingardh",
            "duration": "10:56",
            "summary": "When Swedish software engineer and commentator Vanessa Wingårdh published 'The Whole World Is Protesting,' she connected dots that legacy newsrooms deliberately keep in separate silos: an expat friend's empty supermarket shelves on Italy's Sorrento coast, Berlusconi media consolidation, Portugal's 55-property Prime Minister, Spain's housing encampments, France's €3.6 trillion debt and the LVMH storefront camera trick, Jared Kushner's $1.4B Albanian coastal resort deal, corporate crisis-ratcheting across 185+ countries, Bilderberg secrecy, and Serbia's two-year march from the Novi Sad station tragedy to parliamentary victory. Every stanza of 'And the People Cry Out' was forged as a musical mirror to her report.",
            "crosswalk": [
                  {
                        "vanessa_ts": "00:00 – 01:47",
                        "vanessa_segment": "Sorrento bare grocery aisles, Iran/Gulf diesel spike, parked Italian trucks/tractors ('No Farmers, No Food'), TikTok Community Guidelines flags & Silvio Berlusconi's €6B media empire.",
                        "song_section": "Intro & Verse 1 (0:00 – 1:09)",
                        "lyric_match": "The diesel costs more than the wheat in the furrow / From the plains of the Ganges to the Sorrento coast... While the family who owns all the television screens / Tells the north that the south still has plenty of apples"
                  },
                  {
                        "vanessa_ts": "01:47 – 03:49",
                        "vanessa_segment": "Portugal's PM declaring 55 properties, hiding transparency records & calling critics 'selfish' against €920 minimum wage vs. €2,300 rents; Madrid & Málaga rent tent cities; Albania's Zvërnec/Sazan luxury resort vs. pink flamingos.",
                        "song_section": "Verse 2 & Chorus (1:09 – 2:14)",
                        "lyric_match": "Now the prime minister counts up his fifty-five houses / And calls us all greedy for wanting a key... And the people cry out from the fields and the factories / From the tents in Madrid to the docks in the rain"
                  },
                  {
                        "vanessa_ts": "03:49 – 05:24",
                        "vanessa_segment": "France's €3.6T debt (119% GDP), austerity cuts, Paris students blockading crumbling rat-infested schools, 550,000 marching for the 60-year social contract, and cameras zooming on Delphine/Bernard Arnault's ($218B) Dior window instead of 'TAX THE RICH' on stone.",
                        "song_section": "Verse 3 (2:14 – 2:59)",
                        "lyric_match": "In the streets of old Paris the youth are assembling / Where the plaster falls down on the desks in the cold... So they point every lens at a cracked piece of glass / Refusing to pan where the workingmen pass / And the words on the stone where the paint is still red"
                  },
                  {
                        "vanessa_ts": "05:24 – 09:05",
                        "vanessa_segment": "Sweden's #7 wealth-inequality paradox (1 in 4 under 500 SEK left), UBS data (1.5% hold 48% / $251T), Bilderberg closed-door corporate governance, and Nestlé (185/195 countries) using COVID & wars to permanently ratchet prices.",
                        "song_section": "Verse 3 & Spoken Bridge (2:30 – 3:14)",
                        "lyric_match": "With two hundred-fifty-one trillion in gold... [Spoken] Every war is a reason to ratchet the price. / Every crisis a harvest for the men at the top."
                  },
                  {
                        "vanessa_ts": "09:05 – 10:56",
                        "vanessa_segment": "Serbia's Novi Sad railway canopy collapse (16 killed), two years of student-led anti-corruption vigils, and the historic parliamentary majority proving the 99% win when they refuse engineered division.",
                        "song_section": "Bridge Eruption & Outro (3:14 – 5:02)",
                        "lyric_match": "But remember the station where the canopy fell! / When the students stood up in the autumn alone... And they marched into parliament and took back their own! ... Pay your share of the table. Or tend it yourself."
                  }
            ]
      },
      "pillars_section": {
            "badge": "Interactive Framework I // 3-Pillar Macroeconomic & Media Matrix",
            "title": "The Extraction Architecture & The Awakening",
            "intro": "Across nine countries and three continents, seemingly separate cost-of-living protests trace back to the same three structural mechanisms: extreme asset concentration eroding the post-war social contract, crisis-driven corporate price ratcheting shielded by billionaire media capture, and a rising civic refusal to let culture-war wedges divide the 99%."
      },
      "pillars": [
            {
                  "number": "I",
                  "code": "PILLAR I // THE BROKEN BARGAIN",
                  "title": "The $251 Trillion Oligarchy & The Evaporating Social Contract",
                  "stat_highlight": "1.5% Own 48%",
                  "stat_sub": "~$251 Trillion held by top adult USD millionaires (UBS Global Wealth Report)",
                  "icon": "fa-solid fa-scale-unbalanced",
                  "summary": "For sixty years, working families traded decades of labor and honest taxation for public schools, reachable housing, and a dignified pension. Today, untaxed asset compounding has gutted public balance sheets while pricing workers out of shelter.",
                  "analysis": "UBS global wealth telemetry confirms that roughly 58–60 million adults (~1.5% of the adult world) hold 48% of global household wealth (~$251T). Meanwhile, sovereign states starve public goods to service debt—France's public debt hit €3.6T (119% of GDP, per INSEE), prompting school and service cuts, while Sweden's abolition of wealth and inheritance taxes produced top-tier wealth concentration alongside 1 in 4 citizens ending the month with under 500 SEK (~$50).",
                  "lyric_echo": "We signed on the line for the honest man's bargain / Sixty years at the wheel for a roof and a bed"
            },
            {
                  "number": "II",
                  "code": "PILLAR II // THE RATCHET & THE LENS",
                  "title": "Corporate 'Sellers' Inflation' & Billionaire Media Framing",
                  "stat_highlight": "185 / 195 Nations",
                  "stat_sub": "Multinational conglomerate reach (Nestlé) & coordinated crisis margin expansion",
                  "icon": "fa-solid fa-video-slash",
                  "summary": "Since 2020, global conglomerates have discovered that wars, bottlenecks, and energy shocks allow synchronized price hikes that never come back down—while billionaire-owned media hides the root cause.",
                  "analysis": "Documented by economist Isabella Weber as 'sellers' inflation,' firms spanning 185+ nations use geopolitical shocks in Ukraine, the Red Sea, and the Persian Gulf to expand profit margins over essential food and staples. When citizens protest, Berlusconi-built media networks in Italy underplay southern shortages, social algorithms throttle eyewitness clips, and French cameras fixate on cracked glass at Bernard & Delphine Arnault's ($218B) Dior boutique rather than panning to 'TAXEZ LES RICHES' on the wall.",
                  "lyric_echo": "Every war is a reason to ratchet the price. / Every crisis a harvest for the men at the top."
            },
            {
                  "number": "III",
                  "code": "PILLAR III // CIVIC SOLIDARITY",
                  "title": "From Novi Sad to Parliament: Refusing the Engineered Wedge",
                  "stat_highlight": "53% Majority",
                  "stat_sub": "Serbia's youth-led Student List wins ~140/250 seats on 69% turnout (Oct 25, 2026)",
                  "icon": "fa-solid fa-landmark-flag",
                  "summary": "Whenever working people compare notes, oligarchs deploy division by border, language, and scapegoating. Yet when students, farmers, and workers unite around material accountability, entrenched machines fall.",
                  "analysis": "After 16 commuters died beneath the collapsed Novi Sad railway station canopy on November 1, 2024, Serbian university students refused partisan co-optation—holding daily 11:52 AM silent vigils and marching on foot to rural villages bypassed by state TV. On October 25, 2026, their Student List won an absolute parliamentary majority (~53%), proving alongside Indian and Italian farmers ('No Farmers, No Food') that solidarity converts grief into democratic power.",
                  "lyric_echo": "They turned all their grief into a tolling of the bell / And they marched into parliament and took back their own!"
            }
      ],
      "globalFlashpoints": [
            {
                  "id": "global-wealth",
                  "num": "01",
                  "category": "wealth",
                  "region": "Global Wealth & Governance",
                  "title": "The $251 Trillion Apex & Closed-Door Oligarchy",
                  "metric": "1.5% Hold 48% ($251T)",
                  "still": "assets/stills/01-wealth-vault.webp",
                  "still_caption": "Scene S24 • Ornate bronze doors of European financial citadels",
                  "vanessa_ts": "06:34 – 07:45",
                  "bard_ts": "02:30 – 02:44",
                  "lyric": "And the men in the boardrooms of Europe are trembling / With two hundred-fifty-one trillion in gold",
                  "facts": "According to the UBS Global Wealth Report (2025/2026 editions), global household wealth surpassed $510 trillion, with roughly 58–60 million adult USD millionaires—representing approximately 1.5% to 1.6% of the global adult population—controlling 48% to 48.4% of all net household wealth (~$250.6–$251 trillion). Parallel to this asset pyramid sits transnational elite coordination: at annual Bilderberg Meetings governed by strict Chatham House non-attribution rules, unelected defense, banking, pharma, and Big Tech executives routinely outnumber elected public officials without public minutes or press oversight.",
                  "sources": [
                        {
                              "label": "UBS Global Wealth Report (Official Research Portal)",
                              "url": "https://www.ubs.com/global/en/wealthmanagement/insights/global-wealth-report.html"
                        },
                        {
                              "label": "Bilderberg Meetings Official Participant & Chatham House Rules Archive",
                              "url": "https://www.bilderbergmeetings.org/"
                        }
                  ]
            },
            {
                  "id": "italy-sorrento",
                  "num": "02",
                  "category": "food",
                  "region": "Southern Italy • Campania & Sorrento Coast",
                  "title": "The Diesel Strike, Hollowed Grocery Aisles & Mediaset Capture",
                  "metric": "€150M–€200M Emergency Fuel Decree",
                  "still": "assets/stills/02-sorrento-blockade.webp",
                  "still_secondary": "assets/stills/02b-grocery-chapel.webp",
                  "still_caption": "Scene S02 & S06 • Sorrento cliffside tractor blockade & bare Campanian supermarket aisles",
                  "vanessa_ts": "00:00 – 01:47",
                  "bard_ts": "00:09 – 01:09",
                  "lyric": "The grocery aisles stand like a hollowed-out chapel / While the family who owns all the television screens / Tells the north that the south still has plenty of apples",
                  "facts": "In mid-to-late October 2026, surging diesel prices driven by Persian Gulf / Strait of Hormuz conflict pushed freight and harvesting costs past farmgate crop returns across southern Italy. Under the banner 'No Agricoltori, No Cibo' ('No Farmers, No Food'), truckers, farmers, and fishermen blockaded ports and highways across Campania (Naples, Salerno, Sorrento), Apulia, Calabria, and Sicily—leaving Sorrento supermarket shelves stripped bare, halting pasta makers (Rummo, La Molisana) and Stellantis plants, and forcing Rome to pass emergency fuel tax-credit decrees. Yet many northern Italians remained unaware because Italy's largest private TV group—MFE-MediaForEurope (formerly Mediaset, built by late three-time PM Silvio Berlusconi and controlled via Fininvest alongside a ~€6B family fortune by Pier Silvio and Marina Berlusconi)—minimized coverage while TikTok flagged citizen grocery footage under 'Community Guidelines.'",
                  "sources": [
                        {
                              "label": "MFE-MediaForEurope / Fininvest Ownership & Italian Broadcast Concentration (RSF Italy Profile)",
                              "url": "https://rsf.org/en/country/italy"
                        },
                        {
                              "label": "Coldiretti & Italian Agrarian/Haulier Fuel Cost Mobilizations",
                              "url": "https://www.coldiretti.it/"
                        }
                  ]
            },
            {
                  "id": "india-ganges",
                  "num": "03",
                  "category": "food",
                  "region": "India • Indo-Gangetic Plain",
                  "title": "Plains of the Ganges & The Global Birth of 'No Farmers, No Food'",
                  "metric": "Millions Mobilized for MSP Parity",
                  "still": "assets/stills/03-ganges-farmers.webp",
                  "still_caption": "Scene S03 • Stationary tractor caravan along wheat fields of the Ganges plain ('किसान एकता')",
                  "vanessa_ts": "00:46 – 01:05",
                  "bard_ts": "00:19 – 00:39",
                  "lyric": "The diesel costs more than the wheat in the furrow / From the plains of the Ganges to the Sorrento coast",
                  "facts": "Across the fertile Indo-Gangetic Plain (Punjab, Haryana, and Uttar Pradesh), farmer unions under the Samyukt Kisan Morcha (2020–2021 historic Delhi siege and renewed 2024–2026 'Dilli Chalo' highway mobilizations) confronted the exact input-price vise squeezing European smallholders: soaring diesel, fertilizer, and seed costs paired with corporate market deregulation and the absence of a legally guaranteed Minimum Support Price (MSP) benchmarked to the Swaminathan C2+50% cost formula. Their rallying cry—'No Farmers, No Food'—became the transnational slogan painted on tractor convoys from Amritsar to Brussels and Sorrento.",
                  "sources": [
                        {
                              "label": "PRS Legislative Research — Swaminathan Commission MSP (C2+50%) & Indian Farm Input Economics",
                              "url": "https://prsindia.org/"
                        },
                        {
                              "label": "FAO Global Food Price & Agricultural Input Cost Monitoring",
                              "url": "https://www.fao.org/worldfoodsituation/foodpricesindex/en/"
                        }
                  ]
            },
            {
                  "id": "portugal-housing",
                  "num": "04",
                  "category": "housing",
                  "region": "Portugal • Lisbon & Porto",
                  "title": "The Prime Minister's 55 Properties & Bundles of Keys in the Street",
                  "metric": "55 Declared Properties vs. €920 Min. Wage",
                  "still": "assets/stills/04-portugal-housing.webp",
                  "still_caption": "Scene S11 • Lisbon housing demonstration ('HABITAÇÃO É UM DIREITO') beneath darkened luxury flats",
                  "vanessa_ts": "01:47 – 02:38",
                  "bard_ts": "01:26 – 01:44",
                  "lyric": "Now the prime minister counts up his fifty-five houses / And calls us all greedy for wanting a key",
                  "facts": "Filings with Portugal's Entidade para a Transparência revealed that Prime Minister Luís Montenegro declared 55 real-estate assets ('55 imóveis'—comprising 6 urban residences/apartments in Espinho, Lisbon, Bragança, and Resende alongside 49 inherited rural plots, 'prédios rústicos') and sought court/registry restrictions shielding property details from public scrutiny, alongside controversy over his family consultancy Spinumviva. While advancing landlord-friendly tax breaks and faster eviction laws, Montenegro urged critics 'não sejam egoístas' ('don't be selfish'). In response, tens of thousands in the 'Casa Para Viver' movement marched through Lisbon and Porto shaking house keys—noting that officials label €2,300/month rents 'moderate' while Portugal's 2026 statutory minimum wage is €920/month.",
                  "sources": [
                        {
                              "label": "Entidade para a Transparência (Constitutional Court of Portugal Asset Declarations)",
                              "url": "https://entidadetransparencia.tribunalconstitucional.pt/"
                        },
                        {
                              "label": "PORDATA / INE Portugal — Statutory Minimum Wage & Median Urban Rent Statistics",
                              "url": "https://www.pordata.pt/"
                        }
                  ]
            },
            {
                  "id": "spain-madrid",
                  "num": "05",
                  "category": "housing",
                  "region": "Spain • Madrid, Málaga & Barcelona",
                  "title": "Tent Cities on the Plaza & 'La Vivienda No Es Un Negocio'",
                  "metric": "Up to 80–100% of Youth Wages Spent on Rent",
                  "still": "assets/stills/05-madrid-tents.webp",
                  "still_caption": "Scene S14 • Madrid & Málaga housing tent encampment ('LA VIVIENDA NO ES UN NEGOCIO')",
                  "vanessa_ts": "02:38 – 03:02",
                  "bard_ts": "01:44 – 01:55",
                  "lyric": "And the people cry out from the fields and the factories / From the tents in Madrid to the docks in the rain",
                  "facts": "Across Madrid, Málaga, Barcelona, and the Canary Islands, tenants' unions (Sindicato de Inquilinas / 'Málaga para vivir') launched mass marches and pitched symbolic protest tent encampments ('acampadas por el derecho a la vivienda') after institutional private-equity landlords ('fondos buitre'), golden-visa speculation, and short-term tourist conversions drove urban rents to consume 60% to 100% of an average young worker's net paycheck. Demonstrators demanded indefinite lease protections, caps on speculative bulk purchases, and the reclamation of empty investment apartments.",
                  "sources": [
                        {
                              "label": "Banco de España & INE Housing Affordability Reports",
                              "url": "https://www.bde.es/"
                        },
                        {
                              "label": "Sindicato de Inquilinas e Inquilinos de Madrid",
                              "url": "https://www.inquilinato.org/"
                        }
                  ]
            },
            {
                  "id": "france-paris",
                  "num": "06",
                  "category": "schools",
                  "region": "France • Paris & Nationwide",
                  "title": "€3.6 Trillion Debt, Falling Classroom Plaster & The $218B Dior Lens",
                  "metric": "€3.6T Debt (119% GDP) • 550,000 Marching",
                  "still": "assets/stills/06-paris-lvmh-lens.webp",
                  "still_secondary": "assets/stills/06b-paris-classroom.webp",
                  "still_caption": "Scene S26 & S22 • 'TAXEZ LES RICHES' beside luxury boutique glass & crumbling Paris classroom plaster",
                  "vanessa_ts": "03:49 – 05:24",
                  "bard_ts": "02:14 – 02:59",
                  "lyric": "So they point every lens at a cracked piece of glass / On a boulevard storefront of velvet and thread / Refusing to pan where the workingmen pass / And the words on the stone where the paint is still red",
                  "facts": "France's national statistical institute (INSEE) reported public debt climbing to roughly €3.6 trillion (~119% of GDP), triggering multi-billion-euro austerity budgets (mirrored in Belgium and Austria) that hit public education and social services hardest. Students blockaded Paris lycées and universities over unheated rooms, falling ceiling plaster, flooding, and rats, joining ~550,000 union marchers nationwide defending the post-war bargain of taxes for schools and pensions. Yet legacy TV cameras zoomed tightly onto a few dozen black-bloc vandals cracking windows at Christian Dior, Burberry, and Foot Locker—refusing to pan slightly to show 'TAXEZ LES RICHES' painted on the stone wall. Christian Dior CEO Delphine Arnault is the daughter of LVMH Chair Bernard Arnault (~$218 billion family fortune), who personally holds stakes in major French news outlets including Les Échos and Le Parisien.",
                  "sources": [
                        {
                              "label": "INSEE (Institut national de la statistique et des études économiques) — Maastricht Public Debt & GDP",
                              "url": "https://www.insee.fr/en/accueil"
                        },
                        {
                              "label": "Forbes Real-Time Billionaires Profile — Bernard Arnault & Family (LVMH / Christian Dior)",
                              "url": "https://www.forbes.com/profile/bernard-arnault/"
                        }
                  ]
            },
            {
                  "id": "albania-coast",
                  "num": "07",
                  "category": "housing",
                  "region": "Albania • Zvërnec & Sazan Island (Vjosa-Narta)",
                  "title": "Carving Up the Protected Coast: The $1.4B 'Flamingo Revolution'",
                  "metric": "$1.4B Luxury Enclave on Protected Wetland",
                  "still": "assets/stills/07-albania-coast.webp",
                  "still_caption": "Scene S31 • Coastal residents & students defending the Adriatic shore ('BREGDETI NUK ËSHTË NË SHITJE')",
                  "vanessa_ts": "03:02 – 03:49",
                  "bard_ts": "03:28 – 03:42",
                  "lyric": "You want us divided by border and tongue / While you carve up the coast for a billionaire's view",
                  "facts": "Along Albania's southern Adriatic and Ionian coastline, Affinity Partners—the private equity firm founded by Jared Kushner—secured preliminary 'Strategic Investor' approval for a $1.4 billion ultra-luxury resort project spanning Sazan Island and the Zvërnec peninsula inside the Vjosa-Narta Protected Landscape, a vital sanctuary for over 3,000–10,000 greater pink flamingos, Dalmatian pelicans, and endangered Mediterranean monk seals. In February 2024, Prime Minister Edi Rama's parliament amended Law No. 81/2017 on Protected Areas to allow five-star luxury complexes inside protected habitats despite warnings from the Bern Convention and European Parliament, while Zvërnec residents alleged ancestral coastal land seizures through falsified title records—igniting youth and environmental demonstrations dubbed the 'Flamingo Revolution.'",
                  "sources": [
                        {
                              "label": "Council of Europe (Bern Convention) — Vjosa-Narta Protected Area & Airport/Resort Case File",
                              "url": "https://www.coe.int/en/web/bern-convention"
                        },
                        {
                              "label": "EuroNatur & PPNEA Conservation Dossier on Vjosa-Narta & Albanian Protected Areas Law",
                              "url": "https://www.euronatur.org/en/"
                        }
                  ]
            },
            {
                  "id": "sellers-inflation",
                  "num": "08",
                  "category": "wealth",
                  "region": "Sweden & Transnational Supply Chains",
                  "title": "Sweden's 500-Kronor Paradox, Nestlé (185 Nations) & 'Sellers' Inflation'",
                  "metric": "1 in 4 Under 500 SEK • 185/195 Countries",
                  "still": "assets/stills/08-war-price-ratchet.webp",
                  "still_caption": "Scene S27 • Diesel, milk, and bread price totem beside Strait tanker crisis broadcast",
                  "vanessa_ts": "05:24 – 09:05",
                  "bard_ts": "02:59 – 03:14",
                  "lyric": "Every war is a reason to ratchet the price. / Every crisis a harvest for the men at the top.",
                  "facts": "Even in Nordic social democracies, asset deregulation has hollowed household buffers: having abolished wealth, inheritance, gift, and national property taxes, Sweden ranks among the most unequal countries on Earth in net wealth distribution (top-10 globally in billionaire-per-capita and wealth Gini metrics), while Swedish consumer banking surveys report roughly 1 in 4 residents have less than 500 SEK (~$50 USD) left after monthly bills. Globally, UMass Amherst economist Isabella Weber demonstrated how dominant conglomerates—exemplified by Nestlé, selling essentials in 185–188 of 195 countries—use overlapping crises (COVID-19, Ukraine grain/energy shocks, Red Sea shipping, Persian Gulf oil, DRC minerals, Taiwan semiconductors) as implicit coordination signals to hike prices beyond input costs ('sellers' inflation'), locking in permanently higher price floors.",
                  "sources": [
                        {
                              "label": "Isabella Weber & Evan Wasner (UMass Amherst PERI) — 'Sellers’ Inflation, Profits and Conflict'",
                              "url": "https://peri.umass.edu/"
                        },
                        {
                              "label": "Nestlé Annual Review — Global Geographic Footprint (185+ Countries)",
                              "url": "https://www.nestle.com/investors/annual-report"
                        }
                  ]
            },
            {
                  "id": "serbia-novi-sad",
                  "num": "09",
                  "category": "ballot",
                  "region": "Serbia • Novi Sad to Belgrade Parliament",
                  "title": "Where the Canopy Fell: Two Years of Grief Turned Into a 53% Majority",
                  "metric": "16 Lives Mourned → 53% Parliamentary Majority",
                  "still": "assets/stills/09-novi-sad-serbia.webp",
                  "still_caption": "Scene S29 • Silent candlelight and white-rose vigil outside Novi Sad railway station",
                  "vanessa_ts": "09:05 – 10:56",
                  "bard_ts": "03:14 – 03:28",
                  "lyric": "But remember the station where the canopy fell! / When the students stood up in the autumn alone / They turned all their grief into a tolling of the bell / And they marched into parliament and took back their own!",
                  "facts": "At 11:52 AM on November 1, 2024, the newly reconstructed concrete exterior canopy of the Novi Sad main railway station collapsed, killing 16 people (14 at the scene and 2 later in hospital) just months after officials boasted of its state-backed renovation. Refusing to let the deaths be buried by state-aligned tabloids, students occupied more than 60 university faculties across Serbia, observed daily silent 11:52 AM traffic standstills (one minute per victim), marched hundreds of kilometers on foot into rural towns to break the information blockade, and forced Prime Minister Miloš Vučević's resignation. Two years later, in Serbia's October 25, 2026 parliamentary election, the civic 'Student List' ('Studentska lista') won a historic absolute majority—capturing ~53% of the popular vote (~140–141 of 250 seats) on record ~69% turnout and peacefully ending the 14-year dominance of Aleksandar Vučić's SNS coalition.",
                  "sources": [
                        {
                              "label": "CRTA (Center for Research, Transparency and Accountability — Serbia Election & Civic Observation)",
                              "url": "https://crta.rs/en/"
                        },
                        {
                              "label": "European Parliament Briefing — Novi Sad Canopy Collapse & Rule-of-Law Protests in Serbia",
                              "url": "https://www.europarl.europa.eu/thinktank/en/home"
                        }
                  ]
            }
      ],
      "timeline_section": {
            "badge": "Interactive Framework III // 4-Act Composition & Film Architecture",
            "title": "From Funeral Dirge to the Banquet Table (0:00 – 5:02)",
            "intro": "Trace the four musical and cinematic movements of 'And the People Cry Out' across all 43 35mm neo-realist scenes—evolving from a lone acoustic guitar and weeping cello into an international solidarity stomp."
      },
      "timeline": [
            {
                  "year": "0:00 – 1:44",
                  "era_badge": "ACT I // THE HOLLOWED-OUT CHAPEL",
                  "title": "Sorrento Rigs, Ganges Furrows & The 60-Year Bargain",
                  "location": "Rooftop Parapet • Sorrento Coast • Ganges Plains • Lisbon",
                  "icon": "fa-solid fa-tractor",
                  "narrative": "Opening at ~78 BPM in D Minor with a sparse fingerpicked acoustic guitar, mournful cello dirge, and slow boot-stomp heartbeat, The Shady River Bard and Elena stand with their backs to the lens beside silent Australian Shepherds Marcus and Rufus. Below them unfold parked tractors on the Sorrento cliffs ('NO AGRICOLTORI, NO CIBO'), Indian farmer convoys ('किसान एकता'), bare supermarket chapels, Berlusconi-era television screens, and 55 darkened luxury apartments in Lisbon while Gulf oil shocks send the invoice due.",
                  "artifact_note": "Acoustic Telemetry: Close-mic'd dreadnought guitar, low cello drone, double bass & weeping blues harmonica"
            },
            {
                  "year": "1:44 – 2:59",
                  "era_badge": "ACT II // THE MANOR GATES & THE LENS",
                  "title": "Madrid Tent Cities, Crumbling Paris Desks & The $251T Vault",
                  "location": "Madrid Plazas • Rain-Soaked Docks • Paris Lycées & Boulevards",
                  "icon": "fa-solid fa-camera",
                  "narrative": "Heavy tribal floor toms and distorted bass ignite Chorus 1 as male baritone and soaring female rock harmony unite ('We are ninety-nine strong at the gates of the manor'), followed by an aggressive power-folk banjo and cello duel. Verse 3 moves into freezing Paris classrooms where ceiling plaster falls onto wooden desks while corporate boardrooms guard $251 trillion—exposing broadcast cameras that fixate on cracked luxury boutique glass while refusing to pan two feet left to 'TAXEZ LES RICHES' painted in red on stone.",
                  "artifact_note": "Acoustic Telemetry: Male/female unison chorus (62% duet profile), industrial-folk banjo lead & snare rimshots"
            },
            {
                  "year": "2:59 – 3:58",
                  "era_badge": "ACT III // THE RATCHET & THE CANOPY",
                  "title": "Sellers' Inflation, Novi Sad's Vigil & The March Into Parliament",
                  "location": "Novi Sad Station • Belgrade Parliament • Zvërnec Coast (Albania)",
                  "icon": "fa-solid fa-bell",
                  "narrative": "The arrangement drops to a single pulsing cello note and marching floor tom for the hushed spoken-word indictment: 'Every war is a reason to ratchet the price. Every crisis a harvest for the men at the top.' Crashing cymbals and overdriven electric guitars erupt on 'But remember the station where the canopy fell!'—honoring the 16 victims of Novi Sad, Serbia's two-year student vigil, their October 25, 2026 parliamentary triumph, and Albanian villagers defending their coast ('BREGDETI NUK ËSHTË NË SHITJE'), culminating in a searing electric-guitar and sawed-cello duel.",
                  "artifact_note": "Acoustic Telemetry: Hushed spoken bridge, high-tenor/female rock eruption & electric guitar vs. sawed cello duel"
            },
            {
                  "year": "3:58 – 5:02",
                  "era_badge": "ACT IV // THE BANQUET TABLE ULTIMATUM",
                  "title": "\"Pay Your Share of the Table. Or Tend It Yourself.\"",
                  "location": "Scottish Highlands • Tuscany • US Heartland • Rain-Soaked Banquet Table",
                  "icon": "fa-solid fa-wheat-awn",
                  "narrative": "Backed by a European accordion swell (3:58) and brass surge (4:09), the final chorus brings international flags billowing across the twilight plaza beneath 'PAY YOUR SHARE — NO KINGS.' In the stripped D-minor Outro, heavy drums fall away to leave lone acoustic guitar, solemn cello, and marching boots—closing on a rain-slicked street where farmers, truckers, and students stand with crossed arms beside a long wooden banquet table and an empty gilded chair bearing a single plate marked 'BILL DUE.'",
                  "artifact_note": "Acoustic Telemetry: Accordion (3:58) & horn swells (4:09) stripping back to lone D-minor guitar & cello fade"
            }
      ],
      "poeticsCallout": {
            "badge": "EDITORIAL & STUDIO CALLOUT // WITNESS FRAMING, MORAL ARITHMETIC & AI NEO-REALISM",
            "title": "Backs to the Camera, The Empty Gilded Chair & Candid 35mm Studio Notes",
            "chorus_couple": "No farmers, no food / No workers, no wealth / Pay your share of the table. / Or tend it yourself.",
            "intro": "Designing 'And the People Cry Out' required matching the moral gravity of real-world working-class movements without centering ourselves as saviors or smoothing away the gritty texture of documentary street photography. Three deliberate artistic and studio choices define the release:",
            "pillars": [
                  {
                        "number": "01",
                        "title": "The Rooftop Witness Rule (Why Our Backs Face the Lens)",
                        "body": "Across all 43 scenes of the official video, whenever The Shady River Bard and duet partner Elena appear on wet slate rooftops alongside Marcus (Black Tri-Color Australian Shepherd) and Rufus (Blue Merle Australian Shepherd), our backs are strictly to the camera—and Marcus and Rufus sit completely still as silent sentinels. Only 5 scenes (11.6%) feature on-camera singing, performed by frontline crowd organizers Mateo and Claire. A solidarity anthem belongs to the plaza, never the performer's ego."
                  },
                  {
                        "number": "02",
                        "title": "The Moral Arithmetic of 'Or Tend It Yourself'",
                        "body": "Financialization convinces boardrooms that wealth originates in tickers, derivatives, and Chatham House salons. The Outro strips $251 trillion of paper claims back to physical first principles: diesel, wheat in the furrow, Tuscan olive trees, freight docks, classrooms, and bread. Oligarchs cannot eat a stock buyback or harvest grain with an algorithm. Either capital pays its honest share of the social contract, or it can pick up the wrench and tend the furrow itself."
                  },
                  {
                        "number": "03",
                        "title": "Candid Studio Note on 35mm AI Street Signs",
                        "body": "As noted candidly in our YouTube description—'please pardon any AI-generated misspellings on the multilingual protest signs!'—rendering crowds across nine nations in gritty 35mm photojournalistic grain pushed image-to-video synthesis to its edge. While hero banners in Italian ('NO AGRICOLTORI, NO CIBO'), Hindi ('किसान एकता'), Portuguese ('HABITAÇÃO É UM DIREITO'), Spanish ('LA VIVIENDA NO ES UN NEGOCIO'), French ('TAXEZ LES RICHES'), and Albanian ('BREGDETI NUK ËSHTË NË SHITJE') locked cleanly, background placards occasionally carry imperfect AI lettering—left untouched rather than sterilely airbrushed."
                  }
            ]
      },
      "clean_lyrics_stanzas": [
            "[Verse 1]\nThe diesel costs more than the wheat in the furrow\nFrom the plains of the Ganges to the Sorrento coast\nThe rigs are all parked on the shoulder til tomorrow\nAnd the middle-class dream is a ledger and a ghost\nThe grocery aisles stand like a hollowed-out chapel\nWhile the family who owns all the television screens\nTells the north that the south still has plenty of apples\nAnd the algorithm buries what the camera really means",
            "[Verse 2]\nWe signed on the line for the honest man's bargain\nSixty years at the wheel for a roof and a bed\nA school for the kids without rats in the garden\nAnd a pension to keep us when the iron runs red\nNow the prime minister counts up his fifty-five houses\nAnd calls us all greedy for wanting a key\nWhile the war in the gulf sends the oil to the clouds\nAnd the invoice comes due for the land of the free",
            "[Chorus]\nAnd the people cry out from the fields and the factories\nFrom the tents in Madrid to the docks in the rain\n(And the people cry out!)\nYou have traded our blood for your luxury galleries\nAnd left us the rubble, the rust, and the chain\nWe are ninety-nine strong at the gates of the manor\nThe funeral is over, the sleepers awake\n(Hear the people cry out!)\nRaise the ledger of truth like a workingman's banner\nIt is time that you pay for the world that you take",
            "[Instrumental Interlude]",
            "[Verse 3]\nIn the streets of old Paris the youth are assembling\nWhere the plaster falls down on the desks in the cold\nAnd the men in the boardrooms of Europe are trembling\nWith two hundred-fifty-one trillion in gold\nSo they point every lens at a cracked piece of glass\nOn a boulevard storefront of velvet and thread\nRefusing to pan where the workingmen pass\nAnd the words on the stone where the paint is still red",
            "[Bridge]\nEvery war is a reason to ratchet the price.\nEvery crisis a harvest for the men at the top.\nBut remember the station where the canopy fell!\nWhen the students stood up in the autumn alone\nThey turned all their grief into a tolling of the bell\nAnd they marched into parliament and took back their own!\nYou want us divided by border and tongue\nWhile you carve up the coast for a billionaire's view\n(Stand together as one!)\nFrom the old river valleys to the songs of the young\nThe bill for the century is coming for you!",
            "[Guitar and Cello Duel]",
            "[Chorus]\nAnd the people cry out from the fields and the factories\nFrom the tents in Madrid to the docks in the rain\n(And the people cry out!)\nYou have traded our blood for your luxury galleries\nAnd left us the rubble, the rust, and the chain\nWe are ninety-nine strong at the gates of the manor\nThe funeral is over, the sleepers awake\n(Hear the people cry out!)\nRaise the ledger of truth like a workingman's banner\nIt is time that you pay for the world that you take",
            "[Outro]\nFrom the hills of the Highlands to the Tuscan olive trees\nFrom the heartland of America to the eastern seas\n(And the people cry out)\nNo farmers, no food\nNo workers, no wealth\nPay your share of the table.\nOr tend it yourself."
      ],
      "copyright_notice": "© 2026 The Shady River Bard / Shady River Homestead LLC. All rights reserved."
    },

    // =========================================================================
    // SINGLE 04: THE SEVEN MEN OF GLENMORISTON
    // Permalink: https://theshadyriverbard.com/singles/the-seven-men-of-glenmoriston/
    // =========================================================================
    {
      "id": "the-seven-men-of-glenmoriston",
      "slug": "the-seven-men-of-glenmoriston",
      "permalink": "https://theshadyriverbard.com/singles/the-seven-men-of-glenmoriston/",
      "relative_url": "the-seven-men-of-glenmoriston/",
      "number": 4,
      "number_padded": "04",
      "badge": "STANDALONE SINGLE 04 // 1746 HIGHLAND SANCTUARY & HISTORICAL DOSSIER",
      "card_badge": "Single #04",
      "key_tempo_badge": "Key of D Minor / D Dorian // 103 BPM Celtic Folk-Rock",
      "key": "D Minor / D Dorian",
      "bpm": 103,
      "duration": "06:20",
      "release_year": 2026,
      "release_status": "Official Audio & Music Video Out Now",
      "title": "The Seven Men of Glenmoriston",
      "title_accent_split": [
            "The Seven Men of",
            "Glenmoriston"
      ],
      "subtitle": "July–August 1746 at the Cave of Coiraghoth (Coire Dho): Seven Starving Highland Outlaws, a £30,000 Hanover Crown Bounty, and the Unshakeable Right Hand of Ancient Sanctuary",
      "location": "Cave of Coiraghoth (Coire Dho) • Braes of Glenmoriston • Fort Augustus • Loch Ness • Drummossie Moor (Culloden) • Loch nan Uamh (Arisaig)",
      "genre": "Modal D-Dorian / D-Minor Celtic Folk-Rock & 1746 Highland Ballad",
      "thesis": "In late July 1746, seven outlawed, starving Highlanders hiding in the stream-cut boulder cave of Coiraghoth above Loch Ness held a £30,000 Hanover Crown bounty in the palms of their hands—enough gold to buy an earldom or rebuild every burned steading in Inverness-shire. The man kneeling by their embers was a Roman-born prince whose fatal command at Culloden had cost them their cattle, their roofs, and their brothers. Yet for three weeks they hid, fed, and guided him to safety without touching a single Hanover guinea—not out of courtly worship for a Stuart throne, but because the ancient Highland law of sanctuary (Aos-dàna / guest-right) and a Highlander's sworn word cannot be purchased by any king.",
      "thesis_attribution": "— Historical & Moral Thesis • Cave of Coiraghoth (Coire Dho), Braes of Glenmoriston, July–August 1746",
      "dedication": "Dedicated to the memory of the Seven Men of Glenmoriston—Hugh Chisholm, Patrick Grant ('Black Peter of Craskie'), Alexander MacDonald, Donald MacDonald, John MacDonald, Gregor MacGregor, and Alexander MacMillan—and to all who keep their sworn word when the price of betrayal could buy the world.",
      "telemetry": [
            {
                  "label": "Hanover Crown Bounty",
                  "value": "£30,000 Gold",
                  "color_cls": "text-retinal-400"
            },
            {
                  "label": "Sanctuary Span",
                  "value": "3 Weeks (1746)",
                  "color_cls": "text-amber-400"
            },
            {
                  "label": "Musical Pulse",
                  "value": "103 BPM • D Dorian",
                  "color_cls": "text-white"
            },
            {
                  "label": "Outlaws Sworn",
                  "value": "7 Highlanders",
                  "color_cls": "text-emerald-400"
            }
      ],
      "hero_art_caption_label": "Cave of Coiraghoth (Coire Dho) • Braes of Glenmoriston, July 1746",
      "hero_art_caption_title": "Hugh Chisholm, the Outlaws of Glenmoriston, the Fugitive & Silent Witness Glen",
      "media": {
            "youtubeVideoUrl": "https://youtu.be/v5B4_pDW8Ho",
            "spotifyUrl": "[INSERT_SPOTIFY_URL_OR_LEAVE_PENDING]",
            "appleMusicUrl": "[INSERT_APPLE_MUSIC_URL_OR_LEAVE_PENDING]",
            "amazonMusicUrl": "[INSERT_AMAZON_MUSIC_URL_OR_LEAVE_PENDING]"
      },
      "art_banner": "assets/art/the-seven-men-of-glenmoriston-banner.webp",
      "art_square": "assets/art/the-seven-men-of-glenmoriston-cover.webp",
      "art_alt": "Inside the wet black basalt mouth of the Cave of Coiraghoth in 1746, gaunt Highland outlaw Hugh Chisholm with his peat-blackened right hand stands unbowed beside fellow outlaws in amber peat firelight as a mud-caked fugitive kneels by the embers and Glen, a black-and-white Scottish Border Collie, keeps watch at the rain-lashed cave lip.",
      "pillar_badges": [
            "£30,000 Hanover Bounty Refused",
            "Cave of Coiraghoth (July–Aug 1746)",
            "Law of Sanctuary (Aos-dàna)",
            "Hugh Chisholm's Unshaken Hand"
      ],
      "tags": [
            "SevenMenOfGlenmoriston",
            "Coiraghoth",
            "CoireDho",
            "HughChisholm",
            "PatrickGrant",
            "Culloden1746",
            "LHeureux",
            "HighlandSanctuary"
      ],
      "quote": "Keep your thirty thousand pounds of the Butcher's blood coin!\nThere is no winter cold enough to make a Highlander join!\nYou can burn down the cottage and outlaw the clan\nYou can hunt us with dragoons across our own land\nWe swore on the dirk in the dark of the glen\nThat a king cannot purchase the honor of men!\nLet the Hanover magistrates count out their fee\nOur roofs are in ashes, our souls are still free!",
      "bards_story": [
            "In the brutal summer following the Battle of Culloden (April 16, 1746), government Redcoat columns and Campbell militia operating out of Fort Augustus scoured the Great Glen and Inverness-shire under the orders of Prince William Augustus, Duke of Cumberland—burning steadings, driving off cattle, gutting parish kirks, and hunting Jacobite survivors. High in the rocky mountain braes of Glenmoriston, sheltering in the stream-hidden boulder cave of Coiraghoth (Coire Dho), seven outlawed, starving Highlanders banded together to protect their families and survive on wild roots, marrow cracked from bones, coarse barley oatcakes, and brine salt smuggled past night pickets: Hugh Chisholm, Patrick Grant ('Black Peter of Craskie'), Alexander MacDonald, Donald MacDonald, John MacDonald, Gregor MacGregor, and Alexander MacMillan.",
            "In late July 1746, an exhausted, lice-ridden fugitive stumbled through the weeping mountain mist into their basalt sanctuary carrying a £30,000 Hanover Crown bounty on his head—a sum sufficient in 1746 to purchase a Scottish earldom or rebuild every burned roof in Inverness-shire (tens of millions of dollars in modern purchasing power). One whisper down by the loch at Fort Augustus would have ransomed their flocks, bought back their rusted ploughshares, and fed their wives and children digging wild nettles from the sod.",
            "The tragic irony at the heart of the Glenmoriston chronicle is that the seven broken-down outlaws who risked the gallows to shelter Charles Edward Stuart were protecting a Roman-born aristocrat who had never set foot in Scotland until fourteen months earlier, spoke with an Italian-French accent, overrode his best field commander Lord George Murray to force a suicidal stand on Drummossie Moor, and would soon sail back to French velvet and wine aboard the 34-gun Saint-Malo privateer frigate L'Heureux. Yet for three weeks they hid, fed, and guided him safely through the cordon of patrols without touching a penny of Hanover blood coin.",
            "Why? As the bridge of the song declares: 'For it was not for Charlie we stood in that cave! / It was for the old law that our ancestors gave!' They stood for the ancient Highland covenant of sanctuary, hospitality (Aos-dàna / guest-right), and a sworn word that no German king in London or Butcher's garrison could buy. According to Highland tradition, Hugh Chisholm vowed never again to shake another man's hand with the right hand that had pledged that oath—not for silver, and not for fear. Throughout the accompanying music video, our silent witness Glen—a black-and-white Scottish Border Collie seated on wet black basalt at the lip of Coiraghoth cave—watches the rain wash thirty thousand pounds from the palms of seven free men."
      ],
      "musical_direction": {
            "summary": "Modal D-Minor / D-Dorian Celtic Folk-Rock & 1746 Highland Ballad at 103 BPM (06:20).",
            "details": "Opens with a stark spoken cold open over rain-lashed acoustic guitar and low bass drone ('Thirty thousand pounds of Hanover gold...'), erupting at 0:27 into a mournful yet defiant Highland fiddle, cello, and European accordion theme. Driven by a weathered male baritone and a relentless 103 BPM folk-rock heartbeat, the arrangement builds across three narrative verses and roaring D-Dorian choruses—including the crag-top vocal echo at 3:01 ('Our souls are still free!'), a dramatic hospitality-oath pause at 3:51, a soaring historical bridge at 4:36, a searing guitar and fiddle solo over the upright Highland dirk at 5:05, and a stripped spoken epilogue at 6:05: 'They took the cattle. They took the tartan. They never got the word.'"
      },
      "sevenMenDossier": {
            "badge": "PART I // THE CAVE OF COIRAGHOTH (COIRE DHO) & THE LAW OF SANCTUARY",
            "title": "The Seven Men of Glenmoriston (July–August 1746)",
            "location": "Cave of Coiraghoth (Coire Dho), Braes of Glenmoriston, Inverness-shire",
            "bounty": "£30,000 Hanover Crown Bounty (Equivalent to a Scottish Earldom / Tens of Millions Today)",
            "intro": "In the brutal summer following the Battle of Culloden (April 16, 1746), government Redcoat columns and Campbell militia operating out of Fort Augustus scoured the Great Glen and Inverness-shire—burning steadings, driving off cattle, and hunting Highland Jacobite fugitives. High in the rocky mountain braes of Glenmoriston, first sheltering in the stream-hidden boulder cave of Coiraghoth (Coire Dho), seven outlawed, starving Highlanders banded together to protect their families and survive on wild roots, cracked marrow bones, coarse barley oatcakes, and brine salt smuggled past night pickets.",
            "irony_and_oath": "In late July 1746, an exhausted, lice-ridden fugitive stumbled into their mountain sanctuary carrying a £30,000 Hanover Crown bounty on his head. The tragic irony at the heart of the Glenmoriston dossier is that the seven outlawed Highlanders who risked the gallows to shelter Charles Edward Stuart were protecting a prince who had never set foot in Scotland until a year earlier, spoke with an Italian-French accent, and ultimately left their shattered clan society behind. Yet for three weeks they hid, fed, and guided him safely through the cordon of patrols without touching a penny of Hanover blood money—not out of blind courtly worship ('It was not for Charlie we stood in that cave / It was for the old law that our ancestors gave'), but out of the ancient Highland law of sanctuary, hospitality (Aos-dàna / guest-right), and sworn honor. According to Highland tradition, Hugh Chisholm vowed never again to shake another man's hand with the right hand that had pledged that oath—not for silver, and not for fear.",
            "men": [
                  {
                        "num": "01",
                        "name": "Hugh Chisholm",
                        "epithet": "The Unshakeable Right Hand of Coiraghoth",
                        "clan_note": "Strathglass / Glenmoriston Outlaw & Sanctuary Oath-Keeper",
                        "role": "Looked into the sunken eyes of the ragged fugitive without bowing as a courtier bows, clasped his hand in sanctuary with a palm blistered and blackened by peat soot, and vowed never again to shake another man's right hand for silver or fear."
                  },
                  {
                        "num": "02",
                        "name": "Patrick Grant",
                        "epithet": "\"Black Peter of Craskie\" (Pàdraig Dubh)",
                        "clan_note": "Grant of Craskie, Glencannich / Glenmoriston Night Scout",
                        "role": "Crept by night past the scarlet picket lines and Campbell militia campfires a mile from Fort Augustus to smuggle back a coarse barley oatcake and a horn of brine salt to season the cave vault."
                  },
                  {
                        "num": "03",
                        "name": "Donald MacDonald",
                        "epithet": "Defender of the Hearth Covenant",
                        "clan_note": "Glengarry / Glenmoriston Clansman",
                        "role": "Watched the smoke of burned kinsmen's roofs curling through the birches while families dug weeds from the sod, yet swore that the waters of Loch Ness would run backward in shame before they sold out a guest at their fire."
                  },
                  {
                        "num": "04",
                        "name": "Alexander MacDonald",
                        "epithet": "Sentinel of the Braes",
                        "clan_note": "Glengarry / Glenmoriston Outlaw Brother",
                        "role": "Stood watch on the rain-lashed granite crags above the Great Glen, tracking dragoon patrols along the flooded military road between Fort Augustus and Inverness."
                  },
                  {
                        "num": "05",
                        "name": "John MacDonald",
                        "epithet": "Keeper of the Stream-Hidden Vault",
                        "clan_note": "Glengarry / Glenmoriston Outlaw Kinsman",
                        "role": "Guarded the boulder-strewn threshold of Coiraghoth where the mountain burn poured past heather bedding and wet black basalt doors."
                  },
                  {
                        "num": "06",
                        "name": "Gregor MacGregor",
                        "epithet": "Outlaw of the Children of the Mist",
                        "clan_note": "Clan Gregor Fugitive in the Great Glen",
                        "role": "Already bearing a proscribed surname under royal decree, he shared cracked marrow bones and wild roots in the dark of the glen rather than touch the Butcher's blood coin."
                  },
                  {
                        "num": "07",
                        "name": "Alexander MacMillan",
                        "epithet": "Guide Through the Mountain Cordon",
                        "clan_note": "Lochaber / Glenmoriston Highlander",
                        "role": "Helped guide the fugitive across the sodden braes and mountain passes out of Cumberland's net toward Lochaber and the west coast."
                  }
            ]
      },
      "pillars_section": {
            "badge": "Interactive Framework I // 3-Pillar Moral & Historical Matrix",
            "title": "The £30,000 Temptation, The Tragic Irony & The Old Law",
            "intro": "Why did seven starving men whose cottages were in ashes and whose families were digging wild nettles in the mud refuse thirty thousand pounds of gold for a prince who had led their clans to ruin? Three historical pillars unlock the Cave of Coiraghoth."
      },
      "pillars": [
            {
                  "number": "I",
                  "code": "PILLAR I // THE ECONOMIC TEMPTATION",
                  "title": "£30,000 of Hanover Gold vs. Seven Starving Men in the Basalt",
                  "stat_highlight": "£30,000 Bounty",
                  "stat_sub": "Enough in 1746 to buy a Scottish earldom or rebuild every burned roof in Inverness-shire",
                  "icon": "fa-solid fa-coins",
                  "summary": "Following Culloden, the British Crown under George II and the Duke of Cumberland weaponized famine and an astronomical £30,000 treason reward to shatter Highland clan solidarity.",
                  "analysis": "To impoverished tenant farmers whose cattle had been driven off to Fort Augustus and whose steadings were smoking rubble, £30,000 (tens of millions of dollars in modern purchasing power) was an unimaginable fortune. One quiet word to the garrison a mile away by Loch Ness meant instant royal pardon, a warm hearth, and bread for starving children—yet not one of the seven men of Coiraghoth broke ranks.",
                  "lyric_echo": "One whisper at Fort Augustus down by the loch / Would have bought back our ploughshares and ransomed our flock"
            },
            {
                  "number": "II",
                  "code": "PILLAR II // THE TRAGIC IRONY",
                  "title": "A Roman-Born Courtier Who Cost Them Their Sons & Sailed Back to Velvet",
                  "stat_highlight": "Rome → Coire Dho → Paris",
                  "stat_sub": "Born at Palazzo Muti (1720) • Defeated at Drummossie Moor (April 1746) • Rescued on L'Heureux (Sept 1746)",
                  "icon": "fa-solid fa-crown",
                  "summary": "The fugitive kneeling by their peat embers was no native Highland chieftain; he was an Italian-raised aristocrat whose fatal tactical arrogance at Culloden destroyed clan society.",
                  "analysis": "Raised in Rome on a Vatican pension speaking Italian and French, Charles Edward Stuart overruled his brilliant field commander Lord George Murray to fight on flat, boggy Drummossie Moor against British artillery. Five months later, after Highlanders died or starved to keep him alive, he boarded the 34-gun French privateer L'Heureux at Loch nan Uamh back to continental velvet and wine.",
                  "lyric_echo": "He had cost us our sons and the roofs overhead / He had marched us on biscuits to sleep with the dead"
            },
            {
                  "number": "III",
                  "code": "PILLAR III // AOS-DÀNA & THE RIGHT HAND",
                  "title": "\"It Was Not for Charlie We Stood in That Cave—It Was for the Old Law\"",
                  "stat_highlight": "Aos-dàna Sanctuary",
                  "stat_sub": "Ancient Highland guest-right & Hugh Chisholm's lifelong vow never to shake hands for silver",
                  "icon": "fa-solid fa-hand-fist",
                  "summary": "The Seven Men did not guard the cave out of servile royalism; they guarded their own souls and the ancient ancestral law of Highland sanctuary.",
                  "analysis": "Under the Highland code of hospitality and sanctuary, once a stranger in flight knelt by your embers and received your word, selling him for 'the coin of a German or fear of the law' would dishonor every ancestor in the glen. When Hugh Chisholm pledged that oath with his blistered, peat-blackened right hand, he vowed never again to let another man's hand touch it for silver or fear.",
                  "lyric_echo": "For it was not for Charlie we stood in that cave! / It was for the old law that our ancestors gave!"
            }
      ],
      "historicalDeepDive": [
            {
                  "id": "origins-rome",
                  "num": "01",
                  "category": "prince",
                  "region": "Rome (Palazzo Muti) to the Outer Hebrides",
                  "title": "1. His Origins: A Scottish Prince Born in Rome (December 31, 1720)",
                  "metric": "Born in Rome • Landed in Scotland July 1745 (Age 24)",
                  "still": "assets/stills/01-roman-courtier-vs-fugitive.webp",
                  "still_secondary": "assets/stills/film-s18-fugitive-embers.webp",
                  "still_caption": "The Roman Courtier of Palazzo Muti vs. The Lice-Ridden Fugitive of Coire Dho",
                  "era_tag": "1688 – July 1745",
                  "bard_ts": "01:34 – 02:24",
                  "lyric": "Then down through the bracken a beggar man crept / In a lice-ridden plaid where the mountain mist wept ... Hugh Chisholm stepped forward and looked in his eyes / No bow to a palace, no courtier's lies",
                  "lead": "Charles Edward Stuart—known to history as 'Bonnie Prince Charlie' or 'The Young Pretender'—was the grandson of the deposed Catholic King James II and VII, making him the figurehead of the final armed bid to reclaim the British throne for the exiled Stuart dynasty. Although the Stuart dynasty was originally Scottish (descending from Robert the Bruce's family and ruling Scotland since 1371 before inheriting the English crown in 1603), Charles Edward Louis John Casimir Sylvester Severino Maria Stuart was born in Rome on December 31, 1720, at the Palazzo Muti.",
                  "bullets": [
                        {
                              "heading": "The Exile (1688)",
                              "text": "In 1688, his Catholic grandfather, King James II & VII, was overthrown by the Protestant British Parliament in the 'Glorious Revolution.'"
                        },
                        {
                              "heading": "His Parents",
                              "text": "Charles's father was James Francis Edward Stuart ('The Old Pretender'—meaning 'claimant,' from the French prétendant), and his mother was Maria Clementina Sobieska, a Polish princess and granddaughter of the Polish king Jan III Sobieski."
                        },
                        {
                              "heading": "Upbringing in the Papal States",
                              "text": "Raised in the papal states of Italy as a Catholic aristocrat on a Vatican pension, Charles grew up speaking Italian, French, and accented English. Before landing in the Hebrides in July 1745 at age 24, he had only ever known Scotland through stories told by exiled Jacobite courtiers."
                        }
                  ],
                  "sources": [
                        {
                              "label": "Charles Edward Stuart ('Bonnie Prince Charlie') — Biographical & Historical Archive",
                              "url": "https://en.wikipedia.org/wiki/Charles_Edward_Stuart"
                        },
                        {
                              "label": "Palazzo Muti (Rome) — Birthplace & Papal Exile Residence of the Stuart Court",
                              "url": "https://en.wikipedia.org/wiki/Palazzo_Muti"
                        }
                  ]
            },
            {
                  "id": "hanover-bounty",
                  "num": "02",
                  "category": "bounty",
                  "region": "London, Hanover & Fort Augustus (Loch Ness)",
                  "title": "2. Why the 'Germans' (House of Hanover) Put a £30,000 Bounty on His Head",
                  "metric": "1701 Act of Settlement • £30,000 Crown Treason Bounty",
                  "still": "assets/stills/02-hanover-bounty-fort-augustus.webp",
                  "still_secondary": "assets/stills/film-s16-hanover-bounty.webp",
                  "still_caption": "The £30,000 Hanover Gold Bounty & Redcoat Columns at Fort Augustus",
                  "era_tag": "1701 – Summer 1746",
                  "bard_ts": "00:06 – 00:27 & 02:24 – 03:06",
                  "lyric": "Keep your thirty thousand pounds of the Butcher's blood coin! / There is no winter cold enough to make a Highlander join! ... Let the Hanover magistrates count out their fee / Our roofs are in ashes, our souls are still free!",
                  "lead": "The 'Hanover gold' and 'coin of a German' in the song refer to the British Crown, which was ruled at the time by the German House of Hanover.",
                  "bullets": [
                        {
                              "heading": "The 1701 Act of Settlement",
                              "text": "To guarantee a permanent Protestant monarchy and prevent the Catholic Stuarts from returning, the English Parliament passed a law bypassing over fifty closer Catholic relatives to hand the British succession to Sophia of Hanover (a German granddaughter of King James I) and her heirs."
                        },
                        {
                              "heading": "King George II & 'Butcher' Cumberland",
                              "text": "In 1714, George Louis, Elector of Hanover, became King George I of Great Britain. By 1745, his son, King George II—who was born in Hanover, Germany, and spoke English with a thick German accent—sat on the throne in London. The commander who crushed the Highlanders at Culloden and ordered the burning of Inverness-shire from Fort Augustus was George II's younger son, Prince William Augustus, Duke of Cumberland."
                        },
                        {
                              "heading": "The £30,000 Bounty",
                              "text": "To the Hanoverian government in London, Charles wasn't a foreign prince of war; he was an existential threat to the Protestant state and a rebel guilty of high treason. The £30,000 bounty offered by the Crown was designed to shatter Highland clan loyalty with a sum of money incomprehensible to impoverished tenant farmers."
                        }
                  ],
                  "sources": [
                        {
                              "label": "UK Statute Law Database — The Act of Settlement (1701) Original Statutory Text",
                              "url": "https://www.legislation.gov.uk/aep/Will3/12-13/2/contents"
                        },
                        {
                              "label": "Prince William Augustus, Duke of Cumberland & The Fort Augustus Pacification Campaign",
                              "url": "https://en.wikipedia.org/wiki/Prince_William,_Duke_of_Cumberland"
                        }
                  ]
            },
            {
                  "id": "culloden-stand",
                  "num": "03",
                  "category": "culloden",
                  "region": "Glenfinnan, Derby & Drummossie Moor (Culloden)",
                  "title": "3. Why He Led the Scots at the Battle of Culloden (April 16, 1746)",
                  "metric": "Glenfinnan to Derby (125 mi from London) • Fatal Stand at Culloden",
                  "still": "assets/stills/03-culloden-drummossie-moor.webp",
                  "still_secondary": "assets/stills/film-s17-culloden-bonnet.webp",
                  "still_caption": "The Sleet-Lashed Charge on Drummossie Moor & The Burned Croft Aftermath",
                  "era_tag": "July 1745 – April 16, 1746",
                  "bard_ts": "00:59 – 01:55",
                  "lyric": "Our cattle were driven, our brothers lay cold / Where the sleet of Culloden turned heather to mold ... He had cost us our sons and the roofs overhead / He had marched us on biscuits to sleep with the dead",
                  "lead": "The supporters of the exiled Stuarts were called Jacobites (from Jacobus, the Latin name for King James). Charles landed in Scotland in July 1745 to launch a rising on behalf of his aging father, intending to march on London and overthrow George II.",
                  "bullets": [
                        {
                              "heading": "Why the Highlanders Joined Him",
                              "text": "Many Highland clans (both Catholic and Episcopalian, alongside anti-Union Presbyterians) despised the 1707 Act of Union that abolished the Scottish Parliament, resented London's heavy taxation and military garrisons, and viewed the Stuarts as Scotland's rightful, native bloodline. Even reluctant chiefs like Donald Cameron of Lochiel were won over by Charles's personal charisma and the realization that he had landed without a French army, throwing himself entirely on Highland honor."
                        },
                        {
                              "heading": "The Road to Culloden (April 16, 1746)",
                              "text": "After raising his standard at Glenfinnan, Charles's Highland army captured Edinburgh, routed government forces at Prestonpans, and marched into England as far south as Derby (just 125 miles from London). When promised French reinforcements and English Jacobite recruits failed to materialize, his clan chiefs forced a retreat back into Scotland."
                        },
                        {
                              "heading": "The Fatal Mistake on Drummossie Moor",
                              "text": "Exhausted, starving (rationed to a single biscuit per man on the eve of battle), and out of money, the Jacobite army made a final stand on Drummossie Moor (Culloden) near Inverness. Against the fierce protests of his best field commander, Lord George Murray—who warned that the flat, boggy moor was suicide against British artillery and cavalry—Charles insisted on taking supreme command and fighting on open ground. In less than an hour, Cumberland's artillery shredded the Highland charge, destroying the Jacobite cause forever."
                        }
                  ],
                  "sources": [
                        {
                              "label": "Battle of Culloden (Drummossie Moor, April 16, 1746) — Campaign & Battlefield Record",
                              "url": "https://en.wikipedia.org/wiki/Battle_of_Culloden"
                        },
                        {
                              "label": "Lord George Murray — Jacobite General & Tactician of the 1745 Rising",
                              "url": "https://en.wikipedia.org/wiki/Lord_George_Murray"
                        }
                  ]
            },
            {
                  "id": "flight-to-france",
                  "num": "04",
                  "category": "france",
                  "region": "Outer Hebrides, Skye, Glenmoriston & Paris",
                  "title": "4. Why He Went Back to France: Survival & The Treaty of Aix-la-Chapelle",
                  "metric": "5 Months on the Run • 1748 Expulsion from France • Died in Rome (1788)",
                  "still": "assets/stills/film-s48-velvet-and-wine.webp",
                  "still_secondary": "assets/stills/film-s35-fort-augustus.webp",
                  "still_caption": "'Back to Velvet and Wine That the Glen Never Knew' vs. Fort Augustus Garrison",
                  "era_tag": "April 1746 – 1748 (d. 1788)",
                  "bard_ts": "04:36 – 04:51",
                  "lyric": "The Prince sailed for France when the autumn wind blew / Back to velvet and wine that the glen never knew / And Hugh Chisholm walked onward through exile and years / Never shaking that right hand for silver or fears",
                  "lead": "Charles fled back to France in September 1746 for two distinct reasons: immediate physical survival and European geopolitical strategy.",
                  "bullets": [
                        {
                              "heading": "Immediate Survival Against Tower Hill",
                              "text": "After Culloden, Scotland became a death trap. Thousands of government Redcoats and Campbell militia scoured the Highlands and islands, burning steadings and executing rebels. After five months on the run across the Outer Hebrides, Skye (aided by Flora MacDonald), and the mainland braes of Glenmoriston and Badenoch, staying meant inevitable capture and execution on Tower Hill in London."
                        },
                        {
                              "heading": "The French Alliance & War of the Austrian Succession",
                              "text": "Throughout the 1740s, Britain and France were locked in the War of the Austrian Succession. France was the primary financial and military backer of the Jacobites, using the Stuart claim to destabilize Britain. Charles returned to Paris hoping to convince King Louis XV to give him a full French army to invade Britain a second time."
                        },
                        {
                              "heading": "The 1748 Treaty of Aix-la-Chapelle",
                              "text": "Instead, when Britain and France signed the Treaty of Aix-la-Chapelle in 1748, Louis XV agreed to expel Charles from France as a condition of peace—leaving the prince to spend the rest of his life drifting into bitter, alcoholic exile in Italy until his death in 1788, while the Highland clans bore the Disarming Act and the destruction of their way of life."
                        }
                  ],
                  "sources": [
                        {
                              "label": "Treaty of Aix-la-Chapelle (1748) — Anglo-French Peace & Expulsion of the Stuart Claimant",
                              "url": "https://en.wikipedia.org/wiki/Treaty_of_Aix-la-Chapelle_(1748)"
                        },
                        {
                              "label": "The Jacobite Rising of 1745 — Post-Culloden Flight & Highland Pacification",
                              "url": "https://en.wikipedia.org/wiki/Jacobite_rising_of_1745"
                        }
                  ]
            },
            {
                  "id": "ship-lheureux",
                  "num": "05",
                  "category": "france",
                  "region": "Loch nan Uamh (Arisaig) to Roscoff, Brittany",
                  "title": "5. What Sort of Ship Carried Him Back to France? (The Frigate L'Heureux)",
                  "metric": "30-to-34-Gun Saint-Malo Privateer Frigate • Sept 20 – Oct 10, 1746",
                  "still": "assets/stills/04-lheureux-frigate-arisaig.webp",
                  "still_secondary": "assets/stills/film-s47-lheureux-frigate.webp",
                  "still_caption": "The 34-Gun Saint-Malo Privateer Frigate L'Heureux & Consort Le Prince de Conti at Loch nan Uamh",
                  "era_tag": "Sept 20 – Oct 10, 1746",
                  "bard_ts": "04:33 – 04:46",
                  "lyric": "The Prince sailed for France when the autumn wind blew / Back to velvet and wine that the glen never knew",
                  "lead": "In the early hours of September 20, 1746 (often recorded as September 19 in naval logs), Charles boarded the L'Heureux ('The Happy' or 'The Fortunate') at Loch nan Uamh in Arisaig—the exact same sea loch where he had first stepped ashore fourteen months earlier.",
                  "bullets": [
                        {
                              "heading": "The Vessel Type (Frégate Corsaire)",
                              "text": "L'Heureux was a 30-to-34-gun French privateer frigate operating out of Saint-Malo in Brittany, sailing alongside a smaller 30-gun consort vessel named Le Prince de Conti."
                        },
                        {
                              "heading": "How She Was Built and Armed",
                              "text": "In 1746, a Saint-Malo privateer frigate (frégate corsaire) was a sleek, three-masted, square-rigged wooden warship built specifically for speed, weatherliness, and outrunning heavy British Royal Navy ships-of-the-line in the rough waters of the North Atlantic and the Minch. Roughly 100 to 115 feet along the gun deck and displacing around 300 to 400 tons, she carried iron nine-pounder or six-pounder cannons along a single main gun deck, with lighter swivel guns mounted on the quarterdeck and forecastle rails."
                        },
                        {
                              "heading": "The Rescue Mission to Roscoff",
                              "text": "The two ships were organized and commanded by Colonel Richard Warren, an Irish Jacobite officer in the French service, and captained by Beaulieu Tremegon. Slipping through the Royal Navy blockade under cover of autumn fog and heavy weather, L'Heureux took Charles, Lochiel, and roughly a hundred other Jacobite fugitives aboard, landing them safely at Roscoff in Brittany on October 10, 1746."
                        }
                  ],
                  "sources": [
                        {
                              "label": "Loch nan Uamh (Arisaig) — Landing (1745) & Final Embarkation aboard L'Heureux (Sept 20, 1746)",
                              "url": "https://en.wikipedia.org/wiki/Loch_nan_Uamh"
                        },
                        {
                              "label": "Colonel Richard Warren — Commander of the French Rescue Expedition (L'Heureux & Le Prince de Conti)",
                              "url": "https://en.wikipedia.org/wiki/Richard_Warren_(Jacobite)"
                        }
                  ]
            },
            {
                  "id": "sanctuary-relics-hand",
                  "num": "06",
                  "category": "sanctuary",
                  "region": "Cave of Coiraghoth (Coire Dho) & Strathglass",
                  "title": "6. The Unshakeable Right Hand, The Sanctuary Relics & Silent Witness Glen",
                  "metric": "Bog-Oak Dirk • Barley Oatcake & Brine Salt • Untouched Gold Guinea",
                  "still": "assets/stills/05-sanctuary-relics-dirk-glen.webp",
                  "still_secondary": "assets/stills/film-s64-glen-and-dirk.webp",
                  "still_caption": "Upright Bog-Oak Dirk, Oatcake, Brine Salt, Untouched Guinea & Silent Witness Glen",
                  "era_tag": "August 1746 – Lifelong Oath",
                  "bard_ts": "02:07 – 02:24 & 05:59 – 06:19",
                  "lyric": "And Hugh Chisholm walked onward through exile and years / Never shaking that right hand for silver or fears ... They took the cattle. They took the tartan. They never got the word.",
                  "lead": "At the threshold of Coiraghoth cave, four physical relics anchor the visual story alongside Glen, our black-and-white Scottish Border Collie witness:",
                  "bullets": [
                        {
                              "heading": "The Upright Bog-Oak Highland Dirk",
                              "text": "Driven upright into a crevice of wet black basalt at the cave lip—the blade upon which the seven men swore in the dark of the glen that 'a king cannot purchase the honor of men.'"
                        },
                        {
                              "heading": "The Coarse Barley Oatcake & Pinch of Brine Salt",
                              "text": "Smuggled past Campbell militia pickets at night by Patrick Grant ('Black Peter of Craskie'). Under Highland guest-right (Aos-dàna), once bread and salt were shared by the peat embers, the guest's life was sacred above £30,000 of gold."
                        },
                        {
                              "heading": "Hugh Chisholm's Peat-Blackened Right Hand",
                              "text": "Blistered and blackened with ground-in peat soot, Hugh's right hand steadied the fugitive's wrist in sanctuary and later clenched in refusal when offered lace-cuffed silver coins—honoring his lifelong vow never to shake another man's hand with the hand that had sealed that oath."
                        }
                  ],
                  "sources": [
                        {
                              "label": "Bishop Robert Forbes (1708–1775) — 'The Lyon in Mourning' Vol. I (Digitized Primary Source, Internet Archive)",
                              "url": "https://archive.org/details/lyoninmourningor01forb"
                        },
                        {
                              "label": "Glenmoriston & The Seven Men of Glenmoriston — Historical Geography & Clan Tradition",
                              "url": "https://en.wikipedia.org/wiki/Glenmoriston"
                        }
                  ]
            }
      ],
      "storyChapters": [
            {
                  "time": "0:00",
                  "title": "Thirty Thousand Pounds of Hanover Gold",
                  "scenes": "Chapter I",
                  "note": "Spoken Cold Open over rain-lashed acoustic guitar; a Hanover gold guinea lies beside an upright bog-oak dirk and watchful Border Collie Glen."
            },
            {
                  "time": "0:27",
                  "title": "Highland Fiddle in the Burned Braes",
                  "scenes": "Chapter II",
                  "note": "Soot-stained Highlander hands draw a horsehair bow across an 18th-century fiddle as steading smoke hangs in wet silver birches above Loch Ness."
            },
            {
                  "time": "0:59",
                  "title": "Verse I: Smoke in the Birch & Marrow Bone",
                  "scenes": "Chapter III",
                  "note": "Seven gaunt outlaws in the Cave of Coiraghoth survive on wild roots and marrow cracked from bone after the sleet of Culloden."
            },
            {
                  "time": "1:34",
                  "title": "Verse II: A Beggar in the Bracken",
                  "scenes": "Chapter IV",
                  "note": "A lice-ridden fugitive with a £30,000 bounty from the German King's throne creeps through weeping mountain mist and kneels by the cave embers."
            },
            {
                  "time": "2:07",
                  "title": "Hugh Chisholm's Peat-Blackened Hand",
                  "scenes": "Chapter V",
                  "note": "No bow to a palace, no courtier's lies—Hugh Chisholm's blistered, peat-blackened right hand clasps the stranger's wrist in sanctuary."
            },
            {
                  "time": "2:24",
                  "title": "Chorus: Keep the Butcher's Blood Coin",
                  "scenes": "Chapter VI",
                  "note": "Full D-Dorian folk-rock eruption at the cave mouth: 'We swore on the dirk in the dark of the glen / That a king cannot purchase the honor of men!'"
            },
            {
                  "time": "3:01",
                  "title": "Echo on the Crag: Our Souls Are Still Free",
                  "scenes": "Chapter VII",
                  "note": "Unscripted crag-top baritone echo over storm-swept Loch Ness before a lone golden eagle glides above the Coiraghoth cliffs."
            },
            {
                  "time": "3:07",
                  "title": "Verse III: Three Weeks Above Fort Augustus",
                  "scenes": "Chapter VIII",
                  "note": "Patrick Grant creeps past Redcoat pickets for an oatcake and brine salt while Highland wives dig weeds from the sod a mile from Fort Augustus."
            },
            {
                  "time": "3:51",
                  "title": "Oath on the Hilt: The Law of Sanctuary",
                  "scenes": "Chapter IX",
                  "note": "Hugh lays his cold palm on his dirk hilt: 'If we sell out a guest, then our fathers have died!' leading into the second chorus."
            },
            {
                  "time": "4:33",
                  "title": "Bridge: Not for Charlie—For the Old Law",
                  "scenes": "Chapter X",
                  "note": "The 34-gun frigate L'Heureux sails for French velvet and wine while Hugh Chisholm refuses silver handshakes for life: 'It was not for Charlie we stood in that cave!'"
            },
            {
                  "time": "5:11",
                  "title": "Final Chorus: Honor Beyond Purchase",
                  "scenes": "Chapter XI",
                  "note": "After the searing guitar and fiddle solo over Glen and the upright dirk, seven poor outlaws let £30,000 wash from their open palms in the Highland rain."
            },
            {
                  "time": "5:59",
                  "title": "Spoken Epilogue: They Never Got the Word",
                  "scenes": "Chapter XII",
                  "note": "Rainwater fills empty cattle hoofprints as Glen keeps final watch beside the upright dirk: 'They took the cattle. They took the tartan. They never got the word.'"
            }
      ],
      "timeline_section": {
            "badge": "Interactive Framework III // 4-Act Historical & Musical Arc",
            "title": "From the Ashes of Culloden to the Cave of Coiraghoth (0:00 – 6:20)",
            "intro": "Follow the four dramatic movements of 'The Seven Men of Glenmoriston' from the smoking steadings of Inverness-shire to the autumn gale at Loch nan Uamh."
      },
      "timeline": [
            {
                  "year": "0:00 – 1:34",
                  "era_badge": "ACT I // THE ASHES OF INVERNESS-SHIRE",
                  "title": "£30,000 of Hanover Gold & Seven Shadows in Coiraghoth Cave",
                  "location": "Fort Augustus Magistrate Chamber • Burned Braes • Cave of Coiraghoth",
                  "icon": "fa-solid fa-fire-flame-simple",
                  "narrative": "Opening in cold storm-slate and wet black basalt, Hanoverian magistrate hands stack 1746 gold guineas beside brass scales while rain lashes the smoking, roofless stone steadings of Inverness-shire. At the lip of Coiraghoth cave, Scottish Border Collie Glen watches the rain before seven gaunt outlaw silhouettes surviving on wild roots and marrow cracked from bone as Highland fiddle and cello ignite the 103 BPM pulse.",
                  "artifact_note": "Spoken Cold Open, Highland Fiddle Intro & Verse 1"
            },
            {
                  "year": "1:34 – 3:07",
                  "era_badge": "ACT II // THE BEGGAR IN THE BRACKEN",
                  "title": "The Lice-Ridden Fugitive, The Peat-Blackened Hand & Chorus I",
                  "location": "Weeping Mountain Bracken • Coiraghoth Cave Embers • Crags Above Loch Ness",
                  "icon": "fa-solid fa-hand-holding-hand",
                  "narrative": "Out of the sodden russet bracken creeps a broken 26-year-old fugitive carrying a £30,000 price from the German King's throne—the very commander who had marched the clans on biscuits to sleep with the dead at Culloden. When he kneels half-blind by the peat embers, Hugh Chisholm steps forward without a courtier's bow, steadying the stranger's wrist with his blistered, peat-blackened right hand before belting the defiant Chorus 1 anthem and its crag-top echo at 3:01: 'Our souls are still free!'",
                  "artifact_note": "Verse 2, The Sanctuary Clasp & Chorus 1 + Crag Echo"
            },
            {
                  "year": "3:07 – 4:33",
                  "era_badge": "ACT III // THREE WEEKS ABOVE FORT AUGUSTUS",
                  "title": "Black Peter's Night Salt, Starving Kin & The Oath on the Dirk Hilt",
                  "location": "Campbell Picket Lines • Fort Augustus Bastions • Coiraghoth Vault",
                  "icon": "fa-solid fa-dagger",
                  "narrative": "For three weeks the outlaws hide him where eagles scarce fly while Campbell militia march below. Patrick Grant ('Black Peter of Craskie') slips past redcoat sentry fires by night for a barley oatcake and brine salt while Highland wives dig wild nettles in the mud. When Donald MacDonald points to the smoke over starving homes, Hugh lays his cold palm on his bog-oak dirk hilt: 'If we sell out a guest, then our fathers have died!'",
                  "artifact_note": "Verse 3, The Hospitality Oath & Chorus 2 Climax"
            },
            {
                  "year": "4:33 – 6:20",
                  "era_badge": "ACT IV // L'HEUREUX & THE UNSHAKEN HAND",
                  "title": "Velvet and Wine, The Ancient Law & 'They Never Got the Word'",
                  "location": "Loch nan Uamh (Frigate L'Heureux) • Lonely Highland Ridge • Coiraghoth Threshold",
                  "icon": "fa-solid fa-ship",
                  "narrative": "In September 1746 the 34-gun French privateer frigate L'Heureux carries the Prince back to 'velvet and wine that the glen never knew,' while Hugh Chisholm walks onward through exile and years—refusing lace-cuffed silver coins with his clenched right hand ('For it was not for Charlie we stood in that cave / It was for the old law that our ancestors gave!'). After a searing guitar and fiddle solo over Glen and the upright dirk, Highland rain washes Hugh's empty palm clean as the spoken epilogue seals the chronicle: 'They took the cattle. They took the tartan. They never got the word.'",
                  "artifact_note": "Bridge, Guitar & Fiddle Solo, Final Chorus & Spoken Epilogue"
            }
      ],
      "poeticsCallout": {
            "badge": "EDITORIAL CALLOUT // HIGHLAND CHIAROSCURO, SILENT WITNESS GLEN & DUAL LYRIC ARCHIVE",
            "title": "Peat Embers & Wet Basalt: Silent Witness Glen, Sanctuary Relics & The Two Lyric Texts",
            "chorus_couple": "For it was not for Charlie we stood in that cave! / It was for the old law that our ancestors gave!",
            "intro": "Bringing the 1746 chronicle of 'The Seven Men of Glenmoriston' to life rests on three deliberate historical, visual, and archival threads:",
            "pillars": [
                  {
                        "number": "01",
                        "title": "Silent Witness Glen & The 4 Sanctuary Relics",
                        "body": "Throughout the visual chronicle, Glen—a black-and-white Scottish Border Collie seated on wet black basalt at the threshold of Coiraghoth cave—serves as our silent witness. Keeping watch over the mist-choked glen above Loch Ness, Glen sits beside four recurring physical symbols of Highland honor: the upright bog-oak dirk, Patrick Grant's coarse barley oatcake and pinch of white brine salt, and a single mud-splattered Hanover gold guinea left untouched in the rain."
                  },
                  {
                        "number": "02",
                        "title": "Peat Embers vs. Storm-Slate Chiaroscuro",
                        "body": "The visual aesthetic contrasts the cold storm-slate blues, wet black basalt, weeping mountain mist, and bruised autumn bracken of hunted Inverness-shire against the warm, low-key peat-ember firelight inside the cave of Coiraghoth and the tarnished gleam of Hanover gold—mirroring the moral divide between Fort Augustus and the sanctuary fire."
                  },
                  {
                        "number": "03",
                        "title": "Studio Master Audio Lyrics vs. Extended Ballad Manuscript",
                        "body": "In the Lyrics Vault below, we preserve both versions of the ballad: (1) the Studio Master Audio Lyrics sung word-for-word on the 6:20 recording, and (2) the Extended Literary Ballad Manuscript from the songwriter's notebook (which includes Donald MacDonald's extended speech: 'Then the water of Ness would run backward in shame!'). Toggle freely between both editions."
                  }
            ]
      },
      "listenerContributions": {
            "badge": "LISTENER CONTRIBUTIONS & HISTORICAL DISPATCHES // ARCHIVAL FIELD NOTES",
            "title": "Why So Many Clans Stayed Neutral—Yet Refused the £30,000 Betrayal",
            "intro": "Frequent listener, researcher, and collaborator Bob McNair (@bobmcnair9234)—whose family archives and Royal Navy logbooks previously illuminated Single #01 ('The Greenock Slate and the Gold Watch') and Single #02 ('The Guns of Loch Fyne')—shared this vital historical dispatch explaining the broken promises on both sides of the 1745 Rising: the British Crown's 1743 betrayal of the Black Watch in London, Charles Edward Stuart's unkept promise to stop at the Scottish border and dissolve the 1707 Act of Union, and the unbreakable code of Highland honor that still shielded the fugitive afterwards.",
            "items": [
                  {
                        "id": "bob-mcnair-dispatch",
                        "contributor": "Bob McNair",
                        "handle": "@bobmcnair9234",
                        "role": "Frequent Listener, Clan Historian & Singles Vault Collaborator",
                        "heritage_link_label": "Explore Bob's Family Chronicles in Single #01 & Single #02",
                        "heritage_link_url": "../the-guns-of-loch-fyne/",
                        "subject": "The 1743 Black Watch Deception, Prince Charlie's 1707 Union Promise & The Code of Highland Honor",
                        "salutation": "Tony,",
                        "letter_paragraphs": [
                              "A crucial factor in all of this was what was probably deception on the part of Prince Charlie—set against an earlier betrayal by the British Crown.",
                              "First, let me talk about one of the finest Highland regiments: the Black Watch, or 'Am Freiceadan Dubh.' They were formed from the finest of the healthier and wealthier Highlanders (commissioned into a regular regiment in 1739–1740 and marched south in 1742–1743) on the strict understanding that their duty was solely to keep the peace in the Highlands. However, the British Crown wanted these fighting men as crack troops to fight in Europe, so they ordered them down to London under the pretext of a 'Royal Review.' This met with deep derision and suspicion, as the troops had all sworn never to leave Scottish soil. Counter to their misgivings, however, they marched south to London for the Review.",
                              "There, their worst fears were confirmed. After parading, they learned they were to be shipped abroad—and over a hundred of them seemingly vanished from the streets of London to march back home to Scotland. When the British army finally cornered most of them in the Midlands of England, they suffered mercilessly. Three leaders were executed at the Tower of London, and the rest were sent to the swamps of the West Indies and colonial garrisons to die of tropical disease, or subjected to immediate and severe punishment.",
                              "So... enter Prince Charlie. Bonnie Prince Charlie (Charles Edward Stuart) promised to dissolve the 1707 Act of Union between Scotland and England if the Jacobites succeeded. He told the Scots he was going to set Scotland free once Edinburgh and Scotland were his. He could have stopped right there at the border.",
                              "Maybe that is why, before Culloden, so many clans—in fact, the vast majority—were indifferent or reluctant toward his dynastic cause, yet still would not betray him for thirty thousand pounds—except the Campbells, who, as you know, aligned their ambitions with the British Crown while the German Hanoverian King remained deeply unpopular among many nobles in England.",
                              "Those Highland men were like the Native Americans: they held fast to their code of honour, even when they knew it meant ultimate failure."
                        ],
                        "signoff": "Best Wishes, Bob",
                        "historical_notes": [
                              {
                                    "num": "01",
                                    "tag": "MAY – JULY 1743 // FINCHLEY COMMON, LADY WOOD & THE TOWER OF LONDON",
                                    "title": "The Black Watch ('Am Freiceadan Dubh') Royal Review Deception & The 1743 Mutiny",
                                    "summary": "Originally raised from loyal Highland clans (including Grants, Munros, Frasers, and Campbells) as Independent Highland Companies to police the glens and prevent cattle raiding, the regiment (the 43rd, later renumbered the 42nd Royal Highland Regiment) was enlisted under the understanding that they would never serve outside Scotland. In spring 1743, the British Crown ordered them to march to London under the pretext that King George II wished to inspect them.",
                                    "details": "When they arrived in London, King George II had already sailed for Hanover. Reviewed instead on Finchley Common on May 14, 1743, by General Wade, the Highlanders discovered they had been deceived and were ordered to board ships at Gravesend to fight in Flanders in the War of the Austrian Succession—while Londoners mocked their plaids and rumours spread that they were actually being transported to the disease-ridden West Indies. On the night of May 17–18, 1743, over 100 Highlanders assembled at Finchley and marched north in tactical formation toward Scotland. Surrounded by government cavalry at Lady Wood near Oundle in Northamptonshire (the English Midlands) on May 22, they were marched back to the Tower of London. On July 18, 1743, Corporals Samuel and Malcolm Macpherson and Private Farquhar Shaw were shot by firing squad on Tower Green while their fellow prisoners were forced to watch; the remaining ~100 Highlanders were banished to colonial garrisons in Georgia and the West Indies (Jamaica and the Leeward Islands), where most died of yellow fever and malaria.",
                                    "sources": [
                                          {
                                                "label": "The Black Watch Castle & Museum (Perth) — Official Regimental Archive & History",
                                                "url": "https://theblackwatch.co.uk/"
                                          },
                                          {
                                                "label": "42nd Regiment of Foot ('Am Freiceadan Dubh') — 1739 Muster, 1743 London Review & Tower Mutiny",
                                                "url": "https://en.wikipedia.org/wiki/42nd_Regiment_of_Foot"
                                          },
                                          {
                                                "label": "Independent Highland Companies — Origins of the Highland Watch inside Scotland",
                                                "url": "https://en.wikipedia.org/wiki/Independent_Highland_Companies"
                                          }
                                    ]
                              },
                              {
                                    "num": "02",
                                    "tag": "OCTOBER – NOVEMBER 1745 // HOLYROODHOUSE & THE SCOTTISH BORDER",
                                    "title": "The Promise to Dissolve the 1707 Act of Union—and the Refusal to Stop at the Border",
                                    "summary": "When Charles Edward Stuart captured Edinburgh and held court at the Palace of Holyroodhouse in autumn 1745, his greatest political magnet in Scotland was his formal pledge to repeal the unpopular 1707 Act of Union and restore an independent Scottish Parliament.",
                                    "details": "Many Scottish Jacobites and clan leaders—including Lord George Murray and the Duke of Perth's council—urged Charles to consolidate his victory in Scotland, summon a Scottish Parliament in Edinburgh, abolish the 1707 Union, and defend the Scottish border against King George II's forces. For Charles, however, Scotland was merely a stepping-stone to the British throne in Westminster. Overruling his Scottish commanders with false assurances that English Tories and a French fleet were waiting to rise for him, he crossed the border into England in November 1745 by a single vote—setting in motion the long retreat from Derby to the slaughter on Drummossie Moor.",
                                    "sources": [
                                          {
                                                "label": "UK Statute Law Database — The Union with Scotland Act (1706 / 1707) Original Text",
                                                "url": "https://www.legislation.gov.uk/aep/Ann/6/11/contents"
                                          },
                                          {
                                                "label": "Acts of Union 1707 — Abolition of the Scottish Parliament & Jacobite Repeal Pledges",
                                                "url": "https://en.wikipedia.org/wiki/Acts_of_Union_1707"
                                          },
                                          {
                                                "label": "Charles Edward Stuart — The 1745 Holyrood Declarations & Council Debates at the Border",
                                                "url": "https://en.wikipedia.org/wiki/Charles_Edward_Stuart"
                                          }
                                    ]
                              },
                              {
                                    "num": "03",
                                    "tag": "1745 – 1746 // CLAN REALPOLITIK VS. ANCIENT HIGHLAND HONOUR",
                                    "title": "Why Most Clans Stayed Neutral Before Culloden—Yet Never Touched the £30,000 Blood Money",
                                    "summary": "Caught between a British Crown that had betrayed the Black Watch in 1743 and a Roman-born Stuart prince gambling Scotland for London in 1745, the majority of Scottish clans either remained neutral, hedged their bets across family branches, or sided with the government.",
                                    "details": "Led by Archibald Campbell, 3rd Duke of Argyll (often called 'the Uncrowned King of Scotland' for his mastery of Westminster patronage) and John Campbell, 4th Earl of Loudoun, Clan Campbell raised the pro-government Argyll Militia and 64th Highlanders—calculating that Hanoverian alignment secured Campbell preeminence in Scotland. Yet across the wider Highlands, even clans that had refused to march for Charles before Culloden refused to betray him afterward. Like the Native American nations whose treaties and hospitality codes were repeatedly broken by imperial powers, Highland society treated a sworn word and guest-right (Aos-dàna) as sacred—meaning seven starving outlaws in Glenmoriston would rather face extinction than sell a hunted guest for £30,000.",
                                    "sources": [
                                          {
                                                "label": "The Jacobite Rising of 1745 — Clan Alignments, Neutrality & The Aftermath of Culloden",
                                                "url": "https://en.wikipedia.org/wiki/Jacobite_rising_of_1745"
                                          },
                                          {
                                                "label": "Archibald Campbell, 3rd Duke of Argyll — Hanoverian Patronage & The Argyll Militia",
                                                "url": "https://en.wikipedia.org/wiki/Archibald_Campbell,_3rd_Duke_of_Argyll"
                                          },
                                          {
                                                "label": "John Campbell, 4th Earl of Loudoun — Commander of Government Highland Forces in 1745–1746",
                                                "url": "https://en.wikipedia.org/wiki/John_Campbell,_4th_Earl_of_Loudoun"
                                          }
                                    ]
                              }
                        ]
                  }
            ]
      },
      "clean_lyrics_stanzas": [
            "[Spoken Cold Open (0:06 – 0:27)]\nThirty thousand pounds of Hanover gold.\nEnough to buy an earldom.\nEnough to rebuild every burned roof in Inverness.\nAnd seven starving men in a hole in the rock,\nwith nothing left to their names but the rain.",
            "[Instrumental Intro — Highland Fiddle, Cello & Accordion (0:27 – 0:59)]",
            "[Verse 1 (0:59 – 1:29)]\nThe smoke of our steadings still hung in the birch\nFrom the Braes of Glenmoriston down to the church\nOur cattle were driven, our brothers lay cold\nWhere the sleet of Culloden turned heather to mold\nSeven gaunt outlaws in that mountain cave\nWith no roof for the winter, no harvest to save\nChisholms and Grants with our backs to the stone\nEating wild roots and marrow we cracked from the bone",
            "[Verse 2 (1:34 – 2:24)]\nThen down through the bracken a beggar man crept\nIn a lice-ridden plaid where the mountain mist wept\nWith a price on his head from the German King's throne\nThirty thousand in gold if we gave up his bone\nHe had cost us our sons and the roofs overhead\nHe had marched us on biscuits to sleep with the dead\nYet he knelt by our embers, half-blind in the rain\nAnd asked for the shelter of broken-down men\nHugh Chisholm stepped forward and looked in his eyes\nNo bow to a palace, no courtier's lies\nJust a hand that was blistered and blackened with peat\nThat refused to take bread from a traitor's receipt",
            "[Chorus 1 (2:24 – 3:06)]\nKeep your thirty thousand pounds of the Butcher's blood coin!\nThere is no winter cold enough to make a Highlander join!\nYou can burn down the cottage and outlaw the clan\nYou can hunt us with dragoons across our own land\nWe swore on the dirk in the dark of the glen\nThat a king cannot purchase the honor of men!\nLet the Hanover magistrates count out their fee\nOur roofs are in ashes, our souls are still free!\n(Our souls are still free!)",
            "[Verse 3 (3:10 – 3:57)]\nFor three weeks we hid him where eagles scarce fly\nWhile Campbell militia men marched under sky\nPatrick Grant crept by night past the red picket line\nTo bring back an oatcake and salt from the brine\nWe watched our own wives digging weeds from the sod\nWhile we guarded a fortune that answered to God\nOne whisper at Fort Augustus down by the loch\nWould have bought back our ploughshares and ransomed our flock\nMy young brother whispered, look down at the smoke\nOur children are starving beneath the King's yoke\nI laid my cold palm on the hilt at my side\nIf we sell out a guest, then our fathers have died",
            "[Chorus 2 (3:57 – 4:32)]\nKeep your thirty thousand pounds of the Butcher's blood coin!\nThere is no winter cold enough to make a Highlander join!\nYou can burn down the cottage and outlaw the clan\nYou can hunt us with dragoons across our own land\nWe swore on the dirk in the dark of the glen\nThat a king cannot purchase the honor of men!\nLet the Hanover magistrates count out their fee\nOur roofs are in ashes, our souls are still free!",
            "[Bridge (4:36 – 5:05)]\nThe Prince sailed for France when the autumn wind blew\nBack to velvet and wine that the glen never knew\nAnd Hugh Chisholm walked onward through exile and years\nNever shaking that right hand for silver or fears\nFor it was not for Charlie we stood in that cave!\nIt was for the old law that our ancestors gave!",
            "[Guitar & Highland Fiddle Solo (5:05 – 5:11)]",
            "[Final Chorus (5:11 – 5:59)]\nKeep your thirty thousand pounds of the Butcher's blood coin!\nThere is no winter cold enough to make a Highlander join!\nYou can burn down the cottage and outlaw the clan\nYou can hunt us with dragoons across our own land\nWe swore on the dirk in the dark of the glen\nThat a king cannot purchase the honor of men!\nLet the Hanover magistrates count out their fee\nOur roofs are in ashes, our souls are still free!\nSeven poor outlaws in Glenmoriston stone\nNot a penny of silver, not an acre to own",
            "[Spoken Outro (6:05 – 6:14)]\nThey took the cattle.\nThey took the tartan.\nThey never got the word."
      ],
      "manuscript_lyrics_stanzas": [
            "[Spoken Cold Open (0:06 – 0:27)]\n\"Thirty thousand pounds of Hanover gold. Enough to buy an earldom. Enough to rebuild every burned roof in Inverness. And seven starving men in a hole in the rock, with nothing left to their names but the rain.\"",
            "[Verse 1 (0:59 – 1:34)]\nThe smoke was still curling through Glenmoriston's birch\nWhere the dragoons had ridden and gutted the kirk\nWe were seven gaunt shadows with prices to pay\nSince the sleet on the moorland had washed us away\nIn the cave of Coiraghoth where the mountain stream pours\nWith the heather for bedding and basalt for doors\nWe were chewing on roots and the marrow of bone\nWhile the patrols of the Butcher went riding alone",
            "[Verse 2 (1:34 – 2:24)]\nThen out of the bracken, half-blind in the mist\nCame a beggar in rags with a price on his wrist\nWith the lice in his plaid and the mud on his knees\nAnd a thirty-thousand-pound bounty carried on the breeze\nEnough gold to buy back the cattle they drove\nEnough for a pardon, a hearth, and a stove\nSeven broken-down outlaws, and there at our feet\nWas the head that could purchase the bread we could eat\nAnd Hugh Chisholm looked down at the hand at his side\nAll blackened with peat-smoke and blistered and dried\nThey did not bow down as a courtier bows\nIn a palace of velvet and easily-made vows\nThey took the cold hand of a stranger in flight\nAnd they gave him the word of the hills in the night",
            "[Chorus (2:24 – 3:06)]\nKeep your thirty thousand pounds of the Butcher's blood coin!\nThere is gold in London that we'll never join!\nThough our steadings are ashes and the gallows stand high\nAnd the redcoats are hunting beneath the grey sky\nYou can starve seven men in the rocks of the glen\nTill we're nothing but shadows and ghosts of clan men\nA king cannot purchase the honor of men\nYou have taken our land, our souls are still free!\n(Echo: Our souls are still free!)",
            "[Verse 3 (3:07 – 4:18)]\nFor three weeks we kept him where the eagles look down\nWith the pickets of Campbell a mile from the town\nPatrick Grant crept by night for a handful of salt\nAnd an oatcake of barley to season the vault\nWhile our wives in the valley dug weeds from the sod\nAnd the garrisons marched by the bayonets' nod\nNot a whisper went down to the fort by the loch\nThough the famine was grinding our bones on the rock\nDonald MacDonald looked out at the smoke in the trees\nWhere the roofs of his kinsmen were brought to their knees\nHe said, \"If I traded a guest at my fire\nFor the cattle of Stirling or gold of the shire\nThen the water of Ness would run backward in shame\nAnd my children would spit when they spoke of my name!\"\nSo I'll tighten my belt on the hunger inside\nBefore I would sell out a guest at my door\nFor the coin of a German or fear of the law\nWhat we swore in the heather, we keep in the straw\nWith our backs to the stone and the rain in our eyes\nWhere the oath of a Highlander never dies!",
            "[Chorus 2 (4:18 – 4:33)]\nA king cannot purchase the honor of men\nYou have taken our land, our souls are still free!",
            "[Bridge (4:33 – 5:11)]\nHe sailed back to France when the autumn winds blew\nTo the velvet and wine that a prince always knew\nAnd Hugh Chisholm walked out through the long lonely years\nAnd he never shook hands for their silver or fears\nFor it was not for Charlie we stood in that cave!\nIt was for the old law that our ancestors gave!",
            "[Final Chorus (5:33 – 5:59)]\nA king cannot purchase the honor of men\nYou have taken our land, our souls are still free!\nJust seven poor outlaws in Glenmoriston stone\nWho had thirty thousand pounds in the palms of their hands\nAnd let it wash out in the rain...",
            "[Spoken Outro (6:05 – 6:13)]\n\"They took the cattle. They took the tartan. They never got the word.\""
      ],
      "copyright_notice": "© 2026 The Shady River Bard / Shady River Homestead LLC. All rights reserved."
    },

    // =========================================================================
    // SINGLE 05: THE WEAVER'S SECRET (DYED IN THE HODDEN GREY)
    // Permalink: https://theshadyriverbard.com/singles/the-weavers-secret/
    // =========================================================================
    {
      "id": "the-weavers-secret",
      "slug": "the-weavers-secret",
      "permalink": "https://theshadyriverbard.com/singles/the-weavers-secret/",
      "relative_url": "the-weavers-secret/",
      "number": 5,
      "number_padded": "05",
      "badge": "STANDALONE SINGLE 05 // 1746–1782 HIGHLAND PROSCRIPTION & DYER'S CODEX",
      "card_badge": "Single #05 • Out Now",
      "key_tempo_badge": "Highland Folk-Rock Duet // 62 BPM • 1746–1782",
      "key": "D Minor / Modal",
      "bpm": 62,
      "duration": "05:48",
      "release_year": 2026,
      "release_date_display": "November 14, 2026 (11/14/26)",
      "release_status": "Official Audio & Music Video Out Now",
      "hasHistoryBook": true,
      "historyBookTitle": "The Dyer's Secret Codex (1746–1782)",
      "title": "The Weaver's Secret (Dyed in the Hodden Grey)",
      "title_accent_split": [
            "The Weaver's Secret",
            "(Dyed in the Hodden Grey)"
      ],
      "subtitle": "August 1, 1747 – July 1, 1782: The Post-Culloden Dress Act, Tilbury Prison Hulks, the Midnight Botanical Dye Cauldron, and the Crimson Thread Against the Heart",
      "location": "Culloden Moor • Scottish Highlands • Tilbury Fort (River Thames) • Early Scottish Water-Frame Mills (1746–1782)",
      "genre": "Cinematic Scottish Highland Folk-Rock Duet (Soprano/Alto & Weathered Baritone)",
      "thesis": "In August 1746, four months after sleet and grapeshot swept Culloden Moor, Westminster passed the Act of Proscription (19 Geo. 2. c. 39)—criminalizing the belted plaid, kilt, and tartan coat for every civilian man and boy in Scotland under pain of six months in irons without bail, or seven years' penal transportation across the Atlantic. Forced into coarse, undyed 'hodden grey' wool the color of wet peat ash, Highland mothers, widows, and midnight dyers answered with thirty-five winters of quiet defiance: boiling wild madder root, heather bloom, bog myrtle, and stream crottle lichen after dark, and stitching a single crimson thread inside the grey coat lining directly over the beating heart—woven by hand, unbroken by law.",
      "thesis_attribution": "— Historical & Moral Thesis • Act of Proscription (19 Geo. 2. c. 39) to Repeal (22 Geo. 3. c. 63), 1746–1782",
      "dedication": "Dedicated to the unnamed Highland mothers, widows, spinners, and midnight dyers who carried forbidden botanical lore, notched pattern sticks (maide-àireimh), and ancestral memory across thirty-five winters of ash (1747–1782).",
      "telemetry": [
            {
                  "label": "Proscription Span",
                  "value": "35 Years (1747–82)",
                  "color_cls": "text-retinal-400"
            },
            {
                  "label": "Statutory Penalty",
                  "value": "6 Mo / 7 Yr Exile",
                  "color_cls": "text-rose-400"
            },
            {
                  "label": "Tilbury Captives",
                  "value": "3,400+ Held / 936 Exiled",
                  "color_cls": "text-amber-400"
            },
            {
                  "label": "Secret Relic",
                  "value": "1 Crimson Stitch",
                  "color_cls": "text-emerald-400"
            }
      ],
      "hero_art_caption_label": "Midnight Kettle Tenebrism • Scottish Highlands, 1747–1782",
      "hero_art_caption_title": "Mairi, Callum, the Crimson Madder Stitch & Silent Witness Coll",
      "media": {
            "youtubeVideoUrl": "https://youtu.be/t5lDNZ6OtPw",
            "spotifyUrl": "[INSERT_SPOTIFY_URL_OR_LEAVE_PENDING]",
            "appleMusicUrl": "[INSERT_APPLE_MUSIC_URL_OR_LEAVE_PENDING]",
            "amazonMusicUrl": "[INSERT_AMAZON_MUSIC_URL_OR_LEAVE_PENDING]"
      },
      "art_banner": "assets/art/the-weavers-secret-banner.webp",
      "art_square": "assets/art/the-weavers-secret-cover.webp",
      "art_alt": "Inside a pitch-black 1746 Highland stone croft lit by tallow candlelight and peat embers beneath a steaming iron dye cauldron, red-haired Highland dyer Mairi and grizzled croftsman Callum stand beside a coarse ash-grey hodden wool coat whose inner lining gleams with one vivid blood-red madder stitch while silent Border Collie Coll keeps watch.",
      "pillar_badges": [
            "Official Video Out Now",
            "1746 Dress Act (19 Geo. 2. c. 39)",
            "Tilbury Hulks & 1-in-20 Lottery",
            "Midnight Botanical Apothecary",
            "Interactive History Book"
      ],
      "tags": [
            "TheWeaversSecret",
            "HoddenGrey",
            "DressAct1746",
            "ActOfProscription",
            "Culloden1746",
            "TilburyFort",
            "MadderRoot",
            "HighlandHistory"
      ],
      "quote": "Oh, dye the wool in hodden grey to blind the bailiff's eye!\nSpin the coarse and bitter coat beneath a watching sky!\nBut deep inside the lining seam where magistrates can't see\nI weave a single crimson thread of who we used to be!\nMadder root and heather bloom, boiled in the dark of night\nYou can outlaw every pattern, you can burn the colors bright\nBut every throw of shuttle wood remembers who was slain\nThe secret in the hodden grey will rise in us again!",
      "bards_story": [
            "Empires rarely stop at winning a battle. Once the cannons cool and the dead are buried under sleet, an anxious parliament almost always turns its eyes toward the cottage—toward the cradle song, the spoken tongue, the gathering hall, and the cloth on a working family's shoulders. In August 1746, four months after Government artillery shattered the last Jacobite rising on Culloden Moor, Westminster enacted the Act of Proscription (19 Geo. 2. c. 39). Under Section 17—the Dress Act, taking full effect on August 1, 1747—no civilian man or boy anywhere in Scotland could wear the belted plaid, little kilt (feileadh-beag), tartan trews, or tartan greatcoat. A first conviction meant six months in prison without bail; a second meant seven years of forced penal transportation across the Atlantic.",
            "Behind the lyrics of Verse 2 ('My eldest boy lies under turf where sleet on Culloden fell / My youngest chained in Tilbury hold, bound for a southern hell') lies the documented horror of the Thames prison hulks and Tilbury Fort (1746–1749). Over 3,400 Jacobite men, women, and teenaged boys were crammed into coastal transports like the Pamela, Margaret & Mary, Jane of Leith, and Thane of Fife and anchored off Tilbury and Woolwich or packed into Tilbury Fort's damp brick gunpowder magazines. Amid raging typhus and scurvy, Crown officials administered the infamous 1-in-20 'lotting' lottery—drawing one man in twenty to stand trial for High Treason while contracting the remaining nineteen to merchants like Samuel Smith and Richard Gildart, shipping roughly 936 surviving captives to sugar and tobacco plantations in Barbados, Antigua, Jamaica, Virginia, and Maryland.",
            "Stripped of regional setts in daylight, impoverished Highland parishes dressed in 'hodden grey'—coarse homespun wool carded from undyed white and black sheep fleeces (~12:1 ratio), the color of wet peat ash and winter mist. Yet notice the wording of Section 17: Parliament wrote 'no man or boy.' In pre-industrial Highland life, dyeing and spinning were women's sacred domestic domain. Behind shuttered windows after midnight, mothers and widows scraped crottle lichen and fir clubmoss (a natural aluminum mordant) along rocky burns, steeped aromatic bog myrtle and heather bloom, and simmered wild madder root (Rubia tinctorum and native Highland bedstraw, Gaelic Rù) until a single skein glowed blood-crimson—stitching one hidden red thread inside the coarse grey coat seam right over the heart.",
            "Most remarkably, 'The Weaver's Secret' captures the exact thirty-five-year horizon (1747–1782) where two revolutions collided within a single Highland mother's lifetime: in 1769, while the tartan ban was still strictly enforced, Richard Arkwright patented the iron water frame, and by 1778–1786 water-powered spinning mills at Penicuik, Rothesay, Deanston, and New Lanark were rising alongside the Highland sheep clearances. Against both Westminster's proscription and the coming factory gears stood 'a mother's thumb upon the yarn'—until the repeal of July 1, 1782 (22 Geo. 3. c. 63) proved that Parliament could burn the plaids, but never get the thread out from against the heart."
      ],
      "musical_direction": {
            "summary": "Cinematic Scottish Highland Folk-Rock Duet at ~62 BPM (05:48).",
            "details": "Opens with a stark spoken historical cold open over rain-lashed acoustic guitar and low drone ('In seventeen and forty-six, the Parliament in London outlawed the very cloth on our backs...'), answered at 0:30 by a weeping croft fiddle lament. A weathered Highland male baritone (Callum) and a fiery, soaring Scottish female vocalist (Mairi) trade intimate candlelit verses over fingerpicked guitar, low whistle, cello, and bodhrán before uniting in thunderous folk-rock choruses, an anthemic Tilbury-to-water-frame bridge, a midnight hearth fiddle solo at 4:26, and a breathtaking 3.62-second sustained soprano belt on 'slain' before the whispered coda: 'One crimson thread against the heart... Woven by hand. Unbroken by law.'"
      },
      "pillars_section": {
            "badge": "Interactive Framework I // 3-Pillar Historical Matrix",
            "title": "The Statute, The Thames Hulks & The Midnight Cauldron (1746–1782)",
            "intro": "Every line in 'The Weaver's Secret (Dyed in the Hodden Grey)' rests on primary-source 18th-century statutory law, State Paper prisoner transport ledgers, and authentic Highland botanical chemistry."
      },
      "pillars": [
            {
                  "number": "I",
                  "code": "PILLAR I // STATUTORY ERASURE",
                  "title": "The Dress Act of 1746 (19 Geo. 2. c. 39, Section 17)",
                  "stat_highlight": "6 Mo / 7 Yr Exile",
                  "stat_sub": "Effective Aug 1, 1747 – July 1, 1782 • Criminalized tartan for every civilian 'man or boy'",
                  "icon": "fa-solid fa-gavel",
                  "summary": "To ensure Highland society could never recognize itself again after Culloden, Westminster criminalized civilian Highland dress while exempting only Crown soldiers fighting for the British Empire overseas.",
                  "analysis": "Under Section 17 of the Act of Proscription, any civilian man or boy caught wearing the plaid, philibeg (little kilt), trews, shoulder-belt, or tartan coat faced six months' imprisonment without bail on a first offense and seven years' transportation to overseas plantations on a second—paired with a terrifying iron oath invoking a coward's death without Christian burial.",
                  "lyric_echo": "Wear nothing now but hodden grey, coarse wool of mud and ash / Or feel the prison hulk on Thames and taste the planter's lash"
            },
            {
                  "number": "II",
                  "code": "PILLAR II // IMPERIAL TRANSPORT",
                  "title": "Tilbury Fort, Thames Hulks & The 1-in-20 'Lotting' Lottery",
                  "stat_highlight": "3,400+ Captives",
                  "stat_sub": "1-in-20 drawn for treason trial • ~936 survivors contracted to Caribbean & Tidewater plantations",
                  "icon": "fa-solid fa-anchor-lock",
                  "summary": "Packed into coastal transports (Pamela, Margaret & Mary, Jane of Leith, Thane of Fife) and Tilbury Fort's damp gunpowder magazines, Highland prisoners faced typhus, 'lotting,' and plantation indentures.",
                  "analysis": "Rather than try 3,000+ prisoners individually, Crown officials at Tilbury drew slips from a hat: one man in twenty stood trial for High Treason, while the remaining nineteen were pressured to petition for 'Mercy'—meaning lifelong penal transportation under contractors Samuel Smith and Richard Gildart to sugar and tobacco estates in Barbados, Jamaica, Antigua, Virginia, and Maryland.",
                  "lyric_echo": "My eldest boy lies under turf where sleet on Culloden fell / My youngest chained in Tilbury hold, bound for a southern hell"
            },
            {
                  "number": "III",
                  "code": "PILLAR III // BOTANICAL DEFIANCE",
                  "title": "Hodden Grey, Madder Root & The Collision With Arkwright's Water Frame",
                  "stat_highlight": "1747 – 1782",
                  "stat_sub": "Madder (crimson), bog myrtle (green), heather (ochre) & crottle moss vs. 1769 iron water frames",
                  "icon": "fa-solid fa-mortar-pestle",
                  "summary": "While men and boys wore undyed ash-colored hodden grey (12:1 white-to-black fleece) in daylight, Highland women boiled native plant dyes after midnight and hid thread-counts on notched sticks (maide-àireimh).",
                  "analysis": "Because Section 17 specified 'no man or boy,' mothers and dyers became the keepers of memory—simmering Rubia tinctorum (madder root), Myrica gale (bog myrtle), Calluna vulgaris (heather), and stream crottle lichen with fir clubmoss mordants, holding the human line right as Richard Arkwright's 1769 water frames and Highland sheep clearances arrived to industrialize Britain.",
                  "lyric_echo": "One strand of blood-red madder root, one strand of myrtle green / Sewn tight against the beating heart where redcoats never been"
            }
      ],
      "clean_lyrics_stanzas": [
            "[Spoken]\nIn seventeen and forty-six,\nthe Parliament in London outlawed the very cloth on our backs.\nSix months in irons if you wore the tartan. Seven years in chains across the sea if you wore it twice.\nThey thought if they burned the colors,\nwe would forget our names.",
            "[Verse 1]\nThe magistrate rode up the hill with soldiers at his side\nTo search the rafters of the croft where broken memories hide\nThey dragged the ancestral tartan out and threw it on the flame\nAnd read the King's Proscription out to blot our fathers' name\nWear nothing now but hodden grey, coarse wool of mud and ash\nOr feel the prison hulk on Thames and taste the planter's lash",
            "[Verse 2]\nMy eldest boy lies under turf where sleet on Culloden fell\nMy youngest chained in Tilbury hold, bound for a southern hell\nBecause he wrapped his shoulders in the cloth I spun by hand\nBefore the iron water frames came chewing up the land\nNow soldiers tap my wooden loom and check the shuttle thread\nAnd see an old wife spinning grey to earn her winter bread",
            "[Pre-Chorus]\nThey watch the spindle turn by day, they inspect every seam\nThey do not know what hides inside the kettle's midnight steam",
            "[Chorus]\nOh, dye the wool in hodden grey to blind the bailiff's eye!\nSpin the coarse and bitter coat beneath a watching sky!\nBut deep inside the lining seam where magistrates can't see\nI weave a single crimson thread of who we used to be!\n(Who we used to be!)\nMadder root and heather bloom, boiled in the dark of night\nYou can outlaw every pattern, you can burn the colors bright\nBut every throw of shuttle wood remembers who was slain\nThe secret in the hodden grey will rise in us again!",
            "[Verse 3]\nI gather crowdie moss by night down by the rocky stream\nAnd whisper every outlawed name into the rising steam\nBefore the great gears cage the men and rivers turn the mill\nA mother's thumb upon the yarn holds all the country still\nOne strand of blood-red madder root, one strand of myrtle green\nSewn tight against the beating heart where redcoats never been",
            "[Pre-Chorus]\nLet grey coats walk the parish road and bow before the law\nThey carry fire against their ribs the trooper never saw",
            "[Chorus]\nOh, dye the wool in hodden grey to blind the bailiff's eye!\nSpin the coarse and bitter coat beneath a watching sky!\nBut deep inside the lining seam where magistrates can't see\nI weave a single crimson thread of who we used to be!\n(Who we used to be!)\nMadder root and heather bloom, boiled in the dark of night\nYou can outlaw every pattern, you can burn the colors bright\nBut every throw of shuttle wood remembers who was slain\nThe secret in the hodden grey will rise in us again!",
            "[Bridge]\nA coat of grey for Tilbury dock\n(A crimson thread inside)\nA coat of grey for the debtor's block\n(Where Highland ghosts abide)\nNo Parliament in Westminster, no spindle turned by steam\nCan tear the human warp and weft out of a mother's dream!",
            "[Chorus]\nOh, dye the wool in hodden grey to blind the bailiff's eye!\nSpin the coarse and bitter coat beneath a watching sky!\nBut deep inside the lining seam where magistrates can't see\nI weave a single crimson thread of who we used to be!\n(Who we used to be!)\nMadder root and heather bloom, boiled in the dark of night\nYou can outlaw every pattern, you can burn the colors bright\nBut every throw of shuttle wood remembers who was slain\nThe secret in the hodden grey will rise in us again!",
            "[Outro]\nOne crimson thread against the heart...\nWoven by hand. Unbroken by law."
      ],
      "copyright_notice": "© 2026 The Shady River Bard / Shady River Homestead LLC. All rights reserved."
},

    // =========================================================================
    // SINGLE 06: THE SILVER OF SKULLYVILLE
    // Permalink: https://theshadyriverbard.com/singles/the-silver-of-skullyville/
    // =========================================================================
    {
      "id": "the-silver-of-skullyville",
      "slug": "the-silver-of-skullyville",
      "permalink": "https://theshadyriverbard.com/singles/the-silver-of-skullyville/",
      "relative_url": "the-silver-of-skullyville/",
      "number": 6,
      "number_padded": "06",
      "badge": "STANDALONE SINGLE 06 // INTERNATIONAL SINGLES VOL. 1 • CHOCTAW & IRISH SOLIDARITY",
      "card_badge": "Single #06 • Out Now",
      "key_tempo_badge": "Key of E Minor // 68 BPM Transatlantic Duet",
      "key": "E Minor",
      "bpm": 68,
      "duration": "06:58",
      "release_year": 2026,
      "release_date_display": "November 21, 2026 (11/21/26)",
      "release_status": "Official Audio & Music Video Out Now",
      "hasHistoryBook": true,
      "historyBookTitle": "The Skullyville & Black '47 Chronicle (1831–2020)",
      "title": "The Silver of Skullyville",
      "title_accent_split": [
            "The Silver of",
            "Skullyville"
      ],
      "subtitle": "March 23, 1847 (Skullyville, Choctaw Nation to County Cork & Doolough Pass, Ireland): Sixteen Winters After the Trail of Tears, $170 in Tarnished Iskuli Silver, and the 173-Year Circle of Grace",
      "location": "Skullyville, Choctaw Nation (Oklahoma) • Memphis, TN • Midleton & Skibbereen (County Cork) • Doolough Pass (County Mayo) • Navajo & Hopi Nations",
      "genre": "Transatlantic Celtic-Americana Folk-Rock Ballad Duet (Cedar Wood Flute & Uilleann Pipes)",
      "thesis": "On March 23, 1847, inside a rain-lashed log council agency at Skullyville in the Choctaw Nation (from the Choctaw word iskuli, meaning 'silver coin'), families who had survived the brutal 1831 Trail of Tears blizzard across the Mississippi just sixteen winters earlier gathered by whale-oil lantern light to hear a famine relief circular from across the Atlantic. In Ireland, Black '47 was turning potato fields black while guarded grain ships sailed out of Irish harbors. Having almost nothing left on earth themselves, the Choctaw people untied knotted linen rags and pooled $170 in tarnished silver—routing it via Memphis and New York to Quaker soup cauldrons in starving Irish parishes. One hundred and seventy years later, nine twenty-foot steel eagle feathers rose in County Cork in the shape of an empty bowl—and when pandemic sickness struck Native nations in 2020, thousands of Irish families sent millions back across the sea in $17 and $170 gifts.",
      "thesis_attribution": "— Historical & Moral Thesis • Single #01 of International Singles Volume 1 (1831 – March 23, 1847 – May 2020)",
      "dedication": "Dedicated to the Choctaw Nation elders and families of Skullyville (March 23, 1847), the starving parishioners of County Cork and Doolough Pass (1847–1849), the Society of Friends, and the thousands of Irish citizens who honored a 173-year debt of grace in 2020.",
      "telemetry": [
            {
                  "label": "Skullyville Gift",
                  "value": "$170 Silver (1847)",
                  "color_cls": "text-retinal-400"
            },
            {
                  "label": "Precursor Wound",
                  "value": "16 Yrs Post-Trail",
                  "color_cls": "text-amber-400"
            },
            {
                  "label": "Doolough Foil",
                  "value": "600 in Sleet (1849)",
                  "color_cls": "text-rose-400"
            },
            {
                  "label": "173-Yr Circle",
                  "value": "2017 Cork & 2020 Aid",
                  "color_cls": "text-emerald-400"
            }
      ],
      "hero_art_caption_label": "Skullyville Council Agency • Choctaw Nation, March 23, 1847",
      "hero_art_caption_title": "Tushka, Caleb, the Knotted Linen Rag of Iskuli Silver & Silent Witnesses Marcus and Bram",
      "media": {
            "youtubeVideoUrl": "https://youtu.be/RpsSzZZvjRY",
            "substackUrl": "https://theshadyriverbard.substack.com/p/the-liner-notes-the-silver-of-skullyville",
            "spotifyUrl": "[INSERT_SPOTIFY_URL_OR_LEAVE_PENDING]",
            "appleMusicUrl": "[INSERT_APPLE_MUSIC_URL_OR_LEAVE_PENDING]",
            "amazonMusicUrl": "[INSERT_AMAZON_MUSIC_URL_OR_LEAVE_PENDING]"
      },
      "art_banner": "assets/art/the-silver-of-skullyville-banner.webp",
      "art_square": "assets/art/the-silver-of-skullyville-cover.webp",
      "art_alt": "Inside a rough-hewn 1847 Indian Territory log council hall lit by warm amber whale-oil lantern light while freezing March rain streaks the window, weathered Choctaw elder Tushka holds a tarnished silver coin above an open burlap collection bag beside an untied linen rag.",
      "pillar_badges": [
            "Official Video Out Now",
            "March 23, 1847 ($170 Iskuli Silver)",
            "16 Winters After Trail of Tears",
            "Doolough Pass (1849) & Kindred Spirits (2017)",
            "Interactive History Book"
      ],
      "tags": [
            "TheSilverOfSkullyville",
            "ChoctawNation",
            "Black47",
            "AnGortaMor",
            "KindredSpiritsCork",
            "DooloughPass",
            "Iskuli",
            "InternationalSinglesVol1"
      ],
      "quote": "One hundred seventy in silver!\n(Silver on the wood)\nFrom empty coats of broken-hearted men!\nWhen London locked its granary doors\nAnd drove the starving from the glen!\nFour thousand miles across the sea\n(Four thousand miles away)\nThose on the Trail of Tears still knew the feel!\nWhen empires turn away from pain\nThe wounded share their final meal!",
      "bards_story": [
            "History books are filled with treaties signed by kings, loans negotiated by imperial banks, and charity dispensed from marble palaces by empires trying to burnish their image. 'The Silver of Skullyville'—launching International Singles Volume 1—tells the exact opposite of imperial charity. In the early spring of 1847, during the darkest winter of the Irish Great Famine (An Gorta Mór, 'Black '47'), word of starving Irish families dying beside cold turf hearths while guarded ships of oats and beef sailed out of County Cork harbors crossed four thousand miles of ocean and reached a frontier log agency town on the Arkansas River in Indian Territory called Skullyville.",
            "The people gathered inside that timber hall were Choctaws. Just sixteen winters earlier (1831–1833), following the Treaty of Dancing Rabbit Creek, the United States government had uprooted 15,000 Choctaws from ancestral Mississippi and marched them barefoot into the ferocious December 1831 Memphis blizzard—witnessed firsthand by Alexis de Tocqueville and described by Choctaw Chief Harkins as 'a trail of tears and death.' Between 2,500 and 6,000 Choctaws died along that frozen road. Even the name 'Skullyville' came from the Choctaw word 'iskuli-felah' ('iskuli' meaning silver coin, where meager treaty annuities were paid). Yet on March 23, 1847, when Indian Agent Major William Armstrong read the Memphis Irish Relief circular aloud by whale-oil flame, Choctaw elders, families, traders, and missionaries untied knotted linen rags and pooled $170 in silver (verified in the Arkansas Intelligencer on April 3, 1847: 'Truly, the poor help the poor').",
            "Routed downriver through Memphis and New York to the Society of Friends (Quakers), that Choctaw iskuli bought sacks of American Indian cornmeal for non-sectarian Quaker soup cauldrons across County Cork and western Ireland—standing in searing moral contrast to the March 30–31, 1849 Doolough Pass tragedy in County Mayo, where two well-fed Poor Law inspectors at Delphi Lodge ordered 600 starving parishioners to walk twelve miles overnight through howling sleet, only to turn them back empty-handed at dawn.",
            "One hundred and seventy winters later, that sacred bond came full circle: in 1990 and 1992 Choctaw and Irish walkers retraced Doolough Pass and 500 miles of the Trail of Tears; in June 2017 Midleton, County Cork unveiled Alex Pentek's 'Kindred Spirits'—nine twenty-foot stainless-steel eagle feathers forming an empty famine bowl reaching skyward; and in May 2020, when COVID-19 swept the Navajo and Hopi Nations, tens of thousands of Irish families sent over $2.6 million across the ocean in exact $17 and $170 increments, writing: 'From Ireland, 173 years later. The debt of grace is never forgotten.'"
      ],
      "musical_direction": {
            "summary": "Transatlantic Celtic-Americana Folk-Rock Ballad Duet in E Minor at 68 BPM (06:58).",
            "details": "Pairs a calm, warm, unhurried American storyteller baritone (Caleb) with a clear, haunting Irish-accented female mezzo-soprano (Maeve). Opens with a spoken cold open over fingerpicked acoustic guitar, cello drone, and a call-and-response between Native cedar wood flute and Irish low D whistle across four thousand miles of ocean. Hide frame drum and acoustic guitar carry the Skullyville council gathering before uilleann pipes, bodhrán, bass, and warm classic-rock electric guitar swells ignite the transatlantic duet choruses, the soaring County Cork 'Nine Steel Feathers' bridge, a trading uilleann-pipe/cedar-flute/guitar solo, and the quiet spoken coda: 'The empire had the ships. The Choctaw had the soul.'"
      },
      "pillars_section": {
            "badge": "Interactive Framework I // 3-Pillar Historical Matrix",
            "title": "The Memphis Blizzard, The $170 in Iskuli Silver & The 173-Year Circle",
            "intro": "Every verse of 'The Silver of Skullyville' is anchored in primary-source 1831–1849 dispatches, avoiding internet myths to honor the documented bond between the Choctaw Nation and Ireland."
      },
      "pillars": [
            {
                  "number": "I",
                  "code": "PILLAR I // SHARED DISPOSSESSION",
                  "title": "The 1831 Memphis Blizzard & Ireland's Black '47 Export Quays",
                  "stat_highlight": "1831 & 1847",
                  "stat_sub": "2,500–6,000 Choctaw dead on the Trail of Tears • 1M+ Irish dead while guarded grain ships sailed",
                  "icon": "fa-solid fa-snowflake",
                  "summary": "Why did Choctaw elders in 1847 immediately recognize the ache of Irish starvation? Because sixteen winters earlier they had buried their own kin in the frozen mud between Mississippi and Indian Territory.",
                  "analysis": "Witnessed by Alexis de Tocqueville at the icy Mississippi River crossing in Memphis in December 1831, the Choctaw Nation was the first Native nation forced down the Trail of Tears. Across the ocean in 1847, British laissez-faire policy under Sir Charles Trevelyan shut down relief depots while armed redcoats guarded ships of oats, wheat, and butter sailing out of Cork, Waterford, and Limerick.",
                  "lyric_echo": "No elder there had need to ask / How hunger cuts into the bone / They still could feel the Memphis snow / Where half their frozen kin had gone"
            },
            {
                  "number": "II",
                  "code": "PILLAR II // SKULLYVILLE VS. DELPHI LODGE",
                  "title": "March 23, 1847 ($170 in Iskuli) vs. Doolough Pass (600 in Sleet)",
                  "stat_highlight": "$170 vs. 600",
                  "stat_sub": "Verified April 3, 1847 in the Arkansas Intelligencer • Routed via Memphis & NY to Quaker soup kettles",
                  "icon": "fa-solid fa-Scale-balanced",
                  "summary": "At Skullyville (from Choctaw 'iskuli' = silver coin), impoverished Choctaw families pooled $170 for Quaker relief ships—contrasting with Poor Law inspectors at Delphi Lodge turning 600 starving neighbors into sleet.",
                  "analysis": "Recorded contemporaneously in the Arkansas Intelligencer ('The whole amount subscribed was $170! Truly, the poor help the poor'), the gift bought sacks of Indian meal distributed by non-sectarian Quakers in Cork and Mayo—while on March 30–31, 1849, inspectors Hogrove and Primrose forced 600 starving people to walk 12 miles along Doolough Pass in freezing sleet only to deny them bread.",
                  "lyric_echo": "While up on dark Doolough's pass / Six hundred walked the freezing sleet / Turned back from Delphi's lighted lodge / Yet strangers sent us bread to eat!"
            },
            {
                  "number": "III",
                  "code": "PILLAR III // THE UNBROKEN CIRCLE",
                  "title": "Doolough (1990), 'Kindred Spirits' (2017) & The $2.6M Return Gift (2020)",
                  "stat_highlight": "173 Winters",
                  "stat_sub": "Nine 20-ft steel eagle feathers in Midleton, Cork (2017) • Thousands of $17 & $170 Irish gifts in 2020",
                  "icon": "fa-solid fa-feather-pointed",
                  "summary": "Empires decay, but a debt of grace between wounded peoples never dies: from the 1990–1992 walks and Midleton's nine steel feathers to Ireland's 2020 pandemic relief to the Navajo and Hopi Nations.",
                  "analysis": "In June 2017, sculptor Alex Pentek and Choctaw Chief Gary Batton unveiled 'Kindred Spirits' in Bailick Park, Midleton—nine 20-foot stainless-steel eagle feathers forming an empty famine bowl. Three years later in May 2020, ordinary Irish families sent over $2.6M to COVID-stricken Native reservations in $17 and $170 increments: 'From Ireland, 173 years later.'",
                  "lyric_echo": "Nine steel feathers touch the skies / Like an empty bowl that never dies! / A hundred seventy winters turned ... And Ireland sent the millions home"
            }
      ],
      "clean_lyrics_stanzas": [
            "[Spoken Intro]\nMarch twenty-third, eighteen forty-seven, at Skullyville in the Choctaw Nation.\nSixteen winters after the Trail of Tears, people with almost nothing left\ncounted out one hundred and seventy dollars in silver for a starving island they would never see.",
            "[Verse 1]\nThe blight fell down on County Cork\nAnd turned the dark drills cold and dead\nDown on the misty harbour quay\nThe redcoats watched the grain and bread\nThe manor gates were bolted tight\nWhile ships of oats sailed out to sea\nAnd mothers knelt by cold turf ash\nWith nothing left for family",
            "[Verse 2]\nFour thousand miles across the foam\nMarch rain tapped on a timber hall\nIn Skullyville by whale-oil flame\nAn agent read the famine call\nNo elder there had need to ask\nHow hunger cuts into the bone\nThey still could feel the Memphis snow\nWhere half their frozen kin had gone",
            "[Pre-Chorus]\nAn old chief walked across the boards\nUntied a knotted linen rag\nAnd laid his tarnished silver down\nInside that rough collection bag!",
            "[Chorus]\nOne hundred seventy in silver!\n(Silver on the wood)\nFrom empty coats of broken-hearted men!\nWhen London locked its granary doors\nAnd drove the starving from the glen!\nFour thousand miles across the sea\n(Four thousand miles away)\nThose on the Trail of Tears still knew the feel!\nWhen empires turn away from pain\nThe wounded share their final meal!",
            "[Verse 3]\nFrom Skullyville that iskuli rolled\nTo Quaker ships in New York bay\nAnd bought the sacks of Indian meal\nTo keep the parish graves at bay\nWhile up on dark Doolough's pass\nSix hundred walked the freezing sleet\nTurned back from Delphi's lighted lodge\nYet strangers sent us bread to eat!",
            "[Chorus]\nOne hundred seventy in silver!\n(Silver on the wood)\nFrom empty coats of broken-hearted men!\nWhen London locked its granary doors\nAnd drove the starving from the glen!\nFour thousand miles across the sea\n(Four thousand miles away)\nThose on the Trail of Tears still knew the feel!\nWhen empires turn away from pain\nThe wounded share their final meal!",
            "[Bridge]\nNow empires rot and thrones decay\nWhile down in County Cork today\nNine steel feathers touch the skies\nLike an empty bowl that never dies!\nA hundred seventy winters turned\nWhen sickness swept the desert wind\nAnd Ireland sent the millions home\nTo heal the debt of ancient kin!",
            "[Chorus]\nOne hundred seventy in silver!\n(Silver on the wood)\nFrom empty coats of broken-hearted men!\nWhen London locked its granary doors\nAnd drove the starving from the glen!\nFour thousand miles across the sea\n(Four thousand miles away)\nThose on the Trail of Tears still knew the feel!\nWhen empires turn away from pain\nThe wounded share their final meal!",
            "[Outro]\nFrom Skullyville to County Cork\nThe tarnished silver never rusts",
            "[Spoken Outro]\nSixteen winters after the Trail of Tears.\nOne hundred and seventy dollars from pockets lined with dust.\nThe empire had the ships.\nThe Choctaw had the soul."
      ],
      "copyright_notice": "© 2026 The Shady River Bard / Shady River Homestead LLC. All rights reserved."
}

,

    // =========================================================================
    // SINGLE 07: JAMES STEWART OF THE GLENS (SEUMAS A' GHLINNE)
    // Permalink: https://theshadyriverbard.com/singles/james-stewart-of-the-glens/
    // =========================================================================
    {
      "id": "james-stewart-of-the-glens",
      "slug": "james-stewart-of-the-glens",
      "permalink": "https://theshadyriverbard.com/singles/james-stewart-of-the-glens/",
      "relative_url": "james-stewart-of-the-glens/",
      "number": 7,
      "number_padded": "07",
      "badge": "STANDALONE SINGLE 07 // 1752 APPIN JUDICIAL MURDER & THE PSALM OF BALLACHULISH",
      "card_badge": "Single #07 • Out Now",
      "key_tempo_badge": "Key of D Minor // 70 BPM Scottish Celtic Folk-Rock Duet",
      "key": "D Minor",
      "bpm": 70,
      "duration": "07:15",
      "release_year": 2026,
      "release_date_display": "November 28, 2026 (11/28/2026)",
      "release_status": "Official Audio & Music Video Out Now",
      "hasHistoryBook": true,
      "historyBookTitle": "The Psalm of Ballachulish & The 1752 Appin Judicial Murder Codex",
      "title": "James Stewart of the Glens (Seumas a' Ghlinne)",
      "title_accent_split": [
            "James Stewart of the Glens",
            "(Seumas a' Ghlinne)"
      ],
      "subtitle": "May 14 – November 8, 1752 (Glen Duror & Inveraray to Ballachulish Narrows, Appin): Eleven Jurors of One Clan, Psalm 35 in the Sleet, Wired Bones Above the Tide, and Daft MacPhee's Midnight Mercy",
      "location": "Lettermore Wood • Acharn (Glen Duror) • Fort William • Inveraray Courthouse • Ballachulish Narrows (Loch Leven) • Keil Churchyard (Appin)",
      "genre": "Cinematic Scottish Celtic Folk-Rock Duet (18th-Century Reed Harmonium, Celtic Harp, Highland Fiddle & Low D Whistle)",
      "thesis": "On May 14, 1752, a single musket shot fired from the birch and hazel trees of Lettermore Wood killed the Crown's land factor as he rode toward Appin with Whitsunday eviction writs—and produced the most notorious judicial murder in Scottish history. Though 50-year-old bilingual farmer James Stewart of the Glens (Seumas a' Ghlinne) was miles away working peacefully at his farm in Glen Duror with an ironclad alibi, Hanoverian London demanded a neck for the rope. Held four months incommunicado at Fort William and tried inside Inveraray before Archibald Campbell, 3rd Duke of Argyll, and a fifteen-man jury packed with eleven Campbells, James kept his peace—offering one quiet neck upon the hill so dragoons would not burn every cottage in Appin. Singing Psalm 35 in Gaelic into a freezing November gale, his wired remains hung above the Ballachulish ferry for years until parish outcast 'Daft' MacPhee tore the gibbet into Loch Leven in a midnight tempest and James's wife Margaret laid him to rest at ruined Keil Churchyard.",
      "thesis_attribution": "— Historical & Moral Thesis • Sequel Companion to 'The Guns of Loch Fyne' • Researched with Bob McNair (@bobmcnair9234)",
      "dedication": "Dedicated to the memory of James Stewart of the Glens (Seumas a' Ghlinne, d. November 8, 1752), his faithful wife Margaret Cameron Stewart, parish outcast MacPhee, and our Scottish friend and historian Bob McNair (@bobmcnair9234) for shining light into the glens.",
      "telemetry": [
            {
                  "label": "Inveraray Jury",
                  "value": "11 of 15 One Clan",
                  "color_cls": "text-rose-400"
            },
            {
                  "label": "Counsel Blockade",
                  "value": "50-Hr Nonstop Trial",
                  "color_cls": "text-amber-400"
            },
            {
                  "label": "Scaffold Defiance",
                  "value": "Psalm 35 in Gaelic",
                  "color_cls": "text-retinal-400"
            },
            {
                  "label": "Gibbet Vigil",
                  "value": "18–36 Mos. Wired",
                  "color_cls": "text-emerald-400"
            }
      ],
      "hero_art_caption_label": "Ballachulish Narrows (Cnap a' Chaolais) • Appin, 1752–1755",
      "hero_art_caption_title": "Seumas of the Glens, Margaret's White Linen, the Iron Cage & Silent Witness Bram",
      "media": {
            "youtubeVideoUrl": "https://youtu.be/6OpbYyquSSg",
            "spotifyUrl": "[INSERT_SPOTIFY_URL_OR_LEAVE_PENDING]",
            "appleMusicUrl": "[INSERT_APPLE_MUSIC_URL_OR_LEAVE_PENDING]",
            "amazonMusicUrl": "[INSERT_AMAZON_MUSIC_URL_OR_LEAVE_PENDING]"
      },
      "art_banner": "assets/art/james-stewart-of-the-glens-banner.webp",
      "art_square": "assets/art/james-stewart-of-the-glens-cover.webp",
      "art_alt": "On a rain-lashed black basalt hillock above the misty slate-blue sea narrows of Ballachulish at dusk, a weathered dark oak gallows suspends a rusted wrought-iron cage holding an empty storm-soaked hodden-grey woollen coat in diagonal sleet, while down on the stone ferry slipway beside an amber tallow post-lantern sits stationary Scottish Border Collie Bram watching the hill.",
      "pillar_badges": [
            "Official Video Out Now",
            "1752 Appin Judicial Murder",
            "11 of 15 Inveraray Jury",
            "Salm Seumas a' Ghlinne (Psalm 35)",
            "Interactive History Book"
      ],
      "tags": [
            "JamesStewartOfTheGlens",
            "SeumasAGhlinne",
            "AppinMurder1752",
            "Ballachulish",
            "BobMcNair",
            "Psalm35",
            "DaftMacPhee",
            "KeilChurchyard"
      ],
      "quote": "Let the thirty-fifth Psalm ring out across the narrows in the rain\nFalse witnesses have risen up to bind an innocent in chain\nYou can wire the cold white bones together high above the tide\nWhere the ferry crosses Ballachulish and the grey sea-eagles glide\nThe King's court wrote a lie in ink, the wind will wash it clean\nRemember Seumas of the Glens where the birch and heather lean",
      "bards_story": [
            "Six years after the cannon smoke cleared from Culloden Moor and the shores of Loch Fyne, a single musket ball fired from the birch and hazel trees of Lettermore Wood on May 14, 1752 gave Scotland its most notorious judicial murder. When our Scottish friend and contributor Bob McNair (@bobmcnair9234)—whose ancestral family records inspired 'The Guns of Loch Fyne'—suggested the Appin Murder, he pointed out a hidden family thread linking the two stories directly together: Lachlan MacLachlan, 17th Chief of Clan MacLachlan who fell at Culloden, was married to Mary Stewart of Appin. When Castle Lachlan was abandoned on Loch Fyne, it was the Appin Stewarts—the household and kin of James Stewart of the Glens (Seumas a' Ghlinne)—who gave shelter to widowed families of the Rising.",
            "On May 14, 1752, Crown factor Colin Roy Campbell of Glenure ('The Red Fox') rode toward Appin carrying Whitsunday eviction writs to clear loyal Stewart tenants off forfeited Ardsheal lands. Shot in the back from the hillside trees, he died on the road while the unseen marksman vanished into the mist and James's volatile foster-son, Alan Breck Stewart, slipped away toward France. Hanoverian London demanded swift political terror. Even though 50-year-old farmer James Stewart was miles away working peacefully at his farm in Glen Duror with an ironclad alibi, troops locked him in Fort William incommunicado for four months—barring his lawyers and wife until the eve of trial. Marched to Inveraray, the stronghold of the dead man's clan, James stood before Archibald Campbell, 3rd Duke of Argyll, presiding on the velvet bench as Lord Justice General, facing a fifteen-man jury packed with eleven Campbells. After sitting for fifty continuous hours without sleep, the court convicted James 'in airts and pairts' (as an accessory) so the Crown would have its example.",
            "Why didn't an educated man fluent in both Gaelic and English tear the prosecution apart or point toward the hot-blooded young conspirators in the parish? Because James of the Glens knew Hanoverian military policy in his bones: if he exposed a clan plot without handing over a fugitive, King George's dragoons would burn every thatched roof in Appin to the ground. He offered one quiet neck upon the hill to save the roofs of all. On November 8, 1752, marched through a howling sleet gale to the rocky knoll (Cnap a' Chaolais) overlooking the Ballachulish ferry narrows, James read his calm written declaration of complete innocence and sang Psalm 35 in Scottish Gaelic ('False witnesses did rise up; they laid to my charge things that I know not')—singing with such unearthly dignity that the Redcoat guards stared down at their boots in shame and grief.",
            "Even death did not satisfy London's desire to terrorize the Highlands. James's body was hung in iron chains on the hilltop gibbet above the Ballachulish narrows for eighteen months to nearly three years, guarded by soldiers who wired his bleached shoulder and rib bones back together whenever winter storms shook them loose—forcing every mother and child crossing the ferry to look up in silence. Strong Highland men were too terrified of the gallows law to touch that cursed timber. Finally, on a roaring black night of Highland gale, a gentle, simple-minded parish outcast remembered in folklore as 'Daft' MacPhee climbed the hill alone, wrenched the rotted gibbet out of the earth, and hurled it into Loch Leven. Gathering the bones that washed and fell onto the stones in clean white linen, James's faithful wife Margaret laid him quietly beneath the grass at ruined Keil Churchyard by the Appin sea—where the Duke's court is long forgotten dust, and Salm Seumas a' Ghlinne is still sung."
      ],
      "musical_direction": {
            "summary": "Cinematic Scottish Celtic Folk-Rock Duet in D Minor at 70 BPM (07:15).",
            "details": "Blends Bob McNair's 18th-century Scottish musical clues—a breathing reed harmonium drone, plucked Celtic clàrsach harp, and a brief chamber-string nod to the Duke of Argyll's court—with fingerpicked acoustic guitar, mournful cello, weeping Highland fiddle, low D tin whistle, bodhrán heartbeat, and folk-rock electric guitar swells. A deep, warm Scottish male baritone (James Stewart) and a haunting Scottish female mezzo-soprano (Margaret Cameron Stewart) trade candlelit verses before uniting in soaring two-part harmony across the Ballachulish narrows."
      },
      "pillars_section": {
            "badge": "Interactive Framework I // 3-Pillar Historical Matrix",
            "title": "The Kinship, The Rigged Inveraray Jury & The Psalm in the Sleet (1752–1755)",
            "intro": "Every verse of 'James Stewart of the Glens (Seumas a' Ghlinne)' is anchored in the 1752 Inveraray trial record, James's verbatim November 8, 1752 scaffold speech, and Appin parish archives—avoiding sectarianism to indict institutional courtroom corruption."
      },
      "pillars": [
            {
                  "number": "I",
                  "code": "PILLAR I // THE KINSHIP & THE TRAP (MAY 1752)",
                  "title": "From Loch Fyne's Widows to the Shot in Lettermore Wood",
                  "stat_highlight": "May 14, 1752",
                  "stat_sub": "Appin Stewarts sheltered Chief Lachlan MacLachlan's household • Whitsunday eviction writs",
                  "icon": "fa-solid fa-tree",
                  "summary": "Directly linked to 'The Guns of Loch Fyne'—Chief Lachlan MacLachlan's wife was Mary Stewart of Appin—50-year-old farmer James Stewart cared for war widows and fought tenant evictions peacefully through Edinburgh courts until his legal Bill of Suspension was quashed.",
                  "analysis": "On May 14, 1752, Crown factor Colin Roy Campbell of Glenure ('The Red Fox') rode south from Ballachulish ferry toward Duror carrying writs to evict five loyal Stewart tenant families on Whitsunday. Struck from behind by two musket balls fired from Lettermore birchwood while Alan Breck Stewart slipped into the mist, Glenure bled to death on the road—handing Hanoverian prosecutors the pretext they wanted.",
                  "lyric_echo": "I kept a roof in Glen Duror for the widows of the war / For MacLachlan's grieving household when they fled Loch Fyne's dark shore"
            },
            {
                  "number": "II",
                  "code": "PILLAR II // INSTITUTIONAL CORRUPTION (SEPT 1752)",
                  "title": "Eleven of Fifteen on the Jury & Fifty Continuous Sleepless Hours",
                  "stat_highlight": "11 of 15 Jurors",
                  "stat_sub": "3rd Duke of Argyll on the bench • 4 months incommunicado at Fort William • 50-hr nonstop trial",
                  "icon": "fa-solid fa-scale-unbalanced",
                  "summary": "Despite dozens of witnesses proving James never left his farm in Glen Duror on May 14, Crown officials locked him incommunicado in Fort William for four months and moved his trial into Clan Campbell headquarters at Inveraray.",
                  "analysis": "Presiding on the crimson velvet bench as Lord Justice General was Archibald Campbell, 3rd Duke of Argyll, overlooking a 15-man jury packed with 11 Campbells. Rather than expose the young hotbloods of Appin (including marksman Donald Stewart, whom kinsmen had to physically tie down to stop him from confessing) and trigger a military burning of every roof in the glen, James kept his peace as the 50-hour trial ground to a foregone conviction 'in airts and pairts.'",
                  "lyric_echo": "Eleven out of fifteen men all bore one chieftain's crest / I knew if I named the hotblood boys, they'd burn out every nest"
            },
            {
                  "number": "III",
                  "code": "PILLAR III // THE PSALM, THE WIRE & THE OUTCAST (1752–1755)",
                  "title": "Salm Seumas a' Ghlinne (Psalm 35), Daft MacPhee & Old Keil Churchyard",
                  "stat_highlight": "Nov 8, 1752 – 1755",
                  "stat_sub": "Psalm 35 sung in Gaelic in a sleet gale • Wired skeleton felled by 'Daft' MacPhee • Buried at Keil",
                  "icon": "fa-solid fa-church",
                  "summary": "Hanged in a howling November sleet storm above the Ballachulish narrows after singing Psalm 35 in Scottish Gaelic, James's remains were kept wired together inside an iron gibbet cage for years as a warning to every passing ferry.",
                  "analysis": "Whenever winter gales shook the bleached joints loose, garrison soldiers were ordered up ladders to twist wire through shoulder and rib. When strong Highland men were too terrified of the gallows law to touch the timber, a gentle parish outcast called 'Daft' MacPhee climbed the knoll in a midnight tempest, tore the rotted gibbet into Loch Leven, and allowed James's wife Margaret to wrap what fell in clean white linen and bury him at ruined Keil Churchyard.",
                  "lyric_echo": "Strong Highland men grew terrified to touch that cursed tree / So it took a gentle simple soul the parish called MacPhee"
            }
      ],
      "clean_lyrics_stanzas": [
            "[Spoken Intro]\nFourteen of May, seventeen fifty-two, in Lettermore Wood.\nOne musket shot from the bracken took the King's factor from his saddle, and nobody saw the marksman run.\nLondon demanded a neck for the rope.\nSo they took a quiet farmer miles away in Glen Duror, and put eleven men of the dead man's clan into a fifteen-man jury box.",
            "[Verse 1]\nI kept a roof in Glen Duror for the widows of the war\nFor MacLachlan's grieving household when they fled Loch Fyne's dark shore\nI had a pen for both our tongues, a plowshare in the peat\nAnd miles of open heather between me and Glenure's seat\nWhen the Red Fox rode with eviction writs to take our children's bread\nSomeone answered from the hazel wood with a ball of musket lead\nAlan Breck went through the mist before the redcoat dragoons came\nAnd they locked me in the garrison to pay the Crown a name",
            "[Verse 2]\nThey gave you thirty-six short hours to read the twisted charge\nWhile silk and powdered chamber strings played down the Duke's grand barge\nInside the hall at Inveraray, justice wore a mask\nThe judge upon the velvet bench already knew his task\nEleven out of fifteen men all bore one chieftain's crest\nI knew if I named the hotblood boys, they'd burn out every nest\nSo I kept my peace beneath their eyes and let the gavel fall\nOne quiet neck upon the hill to save the roofs of all",
            "[Chorus]\nLet the thirty-fifth Psalm ring out across the narrows in the rain\nFalse witnesses have risen up to bind an innocent in chain\nYou can wire the cold white bones together high above the tide\nWhere the ferry crosses Ballachulish and the grey sea-eagles glide\nThe King's court wrote a lie in ink, the wind will wash it clean\nRemember Seumas of the Glens where the birch and heather lean\n(Remember Seumas of the Glens)",
            "[Verse 3]\nNovember eighth upon the knoll, the gale blew stinging sleet\nThe redcoat drummers beat their skins beside the ferry fleet\nI sang the Gaelic words of David loud enough to hear\nTill even soldiers with their pikes looked downward in their fear\nThen eighteen months of winter gales rolled on toward three long years\nThey wired your shoulder to your rib whenever storms drew near\nSo every mother on the boat and every child ashore\nWould look up at the iron cage and dare not speak no more",
            "[Bridge]\nStrong Highland men grew terrified to touch that cursed tree\nSo it took a gentle simple soul the parish called MacPhee\nIn the roaring black of a midnight gale, where no wise man would tread\nHe tore the rotted timber down and gave Loch Leven's bed\nThe gallows wood of tyranny, while I knelt on the shore\nAnd wrapped what fell in clean white linen by the broken kirk's stone door!",
            "[Chorus]\nLet the thirty-fifth Psalm ring out across the narrows in the rain\nFalse witnesses have risen up to bind an innocent in chain\nYou wired the cold white bones together high above the tide\nWhere the ferry crosses Ballachulish and the grey sea-eagles glide\nThe King's court wrote a lie in ink, the wind has washed it clean\nRemember Seumas of the Glens where the birch and heather lean\n(Where the birch and heather lean)",
            "[Spoken Outro]\nIn the ruined churchyard down at Keil, beside the Appin sea...\nMargaret laid his gathered bones beneath the turf at last.\nTwo hundred and seventy winters gone, the Duke's court is dust... and the Psalm is still sung."
      ],
      "copyright_notice": "© 2026 The Shady River Bard / Shady River Homestead LLC. All rights reserved."
}
,

    // =========================================================================
    // SINGLE 08: GRACE'S LAST WALK AT KILMAINHAM
    // Permalink: https://theshadyriverbard.com/singles/graces-last-walk-at-kilmainham/
    // =========================================================================
    {
      "id": "graces-last-walk-at-kilmainham",
      "slug": "graces-last-walk-at-kilmainham",
      "permalink": "https://theshadyriverbard.com/singles/graces-last-walk-at-kilmainham/",
      "relative_url": "graces-last-walk-at-kilmainham/",
      "number": 8,
      "number_padded": "08",
      "badge": "STANDALONE SINGLE 08 // INTERNATIONAL SINGLES VOL. 1 • KILMAINHAM GAOL (MAY 3–4, 1916)",
      "card_badge": "Single #08 • Out Now",
      "key_tempo_badge": "Key of A Minor // 66 BPM Irish Celtic Folk-Rock Duet",
      "key": "A Minor",
      "bpm": 66,
      "duration": "05:58",
      "release_year": 2026,
      "release_date_display": "December 1, 2026 (12/01/2026)",
      "release_status": "Official Audio & Music Video Out Now",
      "hasHistoryBook": true,
      "historyBookTitle": "The Kilmainham Gaol & Grafton Street Historical Codex (1913–1955)",
      "title": "Grace's Last Walk at Kilmainham",
      "title_accent_split": [
            "Grace's Last Walk",
            "at Kilmainham"
      ],
      "subtitle": "May 3–4, 1916 (Grafton Street & Kilmainham Gaol, Dublin to 1923 & 1955): Five Hours Waiting in the Rain, A Soldier's Tallow Candle at Midnight, Fifteen Guards Counting Ten Minutes on a Pocket Watch, and Thirty-Nine Winters Faithful",
      "location": "Grafton Street (Dublin) • Kilmainham Gaol Victorian Chapel • East Wing Condemned Cell • Stonebreakers' Yard • Glasnevin Cemetery",
      "genre": "Cinematic Irish Celtic Folk-Rock Duet (Uilleann Pipes, Low D Whistle, Weeping Fiddle, Cello, Bodhrán & Overdriven Electric Guitar)",
      "thesis": "On the rainy afternoon of May 3, 1916—hours after British firing squads executed her brother-in-law Thomas MacDonagh—twenty-eight-year-old Slade-trained Dublin artist Grace Evelyn Gifford walked into a Grafton Street jeweler under martial law and bought a plain gold wedding band for her condemned fiancé, mystic poet and Easter Rising signatory Joseph Mary Plunkett. Arriving at Kilmainham Gaol at 6:00 PM, Grace waited five and a half freezing hours until 11:30 PM, when soldiers holding flickering tallow candles and fixed bayonets led her into the pitch-dark prison chapel. Weak from emergency tuberculosis throat surgery and wrapped in white surgical neck linen, Joseph had his iron handcuffs unlocked solely for Father Eugene McCarthy to read the vows before guards separated them without a single private word. Awakened at 2:00 AM inside Joseph's narrow 8×10-foot stone cell packed with fifteen armed soldiers while an officer held an open pocket watch and announced 'Ten minutes,' Grace walked out to become a bride and dawn widow in a single night—returning to Kilmainham Gaol as a Republican prisoner herself in 1923 to paint the Mother and Child onto her cell plaster, and wearing her Grafton Street gold ring across thirty-nine winters until 1955.",
      "thesis_attribution": "— Historical & Moral Thesis • Single #03 of International Singles Volume 1 • Anchored in Grace Gifford's Sworn 1949 Eyewitness Testimony (BMH W.S. 395)",
      "dedication": "Dedicated to the enduring memory of Grace Evelyn Gifford Plunkett (1888–1955) and Joseph Mary Plunkett (1887–1916)—proof that a plain gold ring, a single candle, and an artist's brush outlive every empire.",
      "telemetry": [
            {
                  "label": "Chapel Vigil",
                  "value": "5.5-Hr Rain Wait",
                  "color_cls": "text-retinal-400"
            },
            {
                  "label": "2:00 AM Farewell",
                  "value": "15 Guards • 10 Min",
                  "color_cls": "text-rose-400"
            },
            {
                  "label": "1923 Return",
                  "value": "Cell Wall Fresco",
                  "color_cls": "text-amber-400"
            },
            {
                  "label": "Grafton Gold",
                  "value": "39 Winters Worn",
                  "color_cls": "text-emerald-400"
            }
      ],
      "hero_art_caption_label": "Kilmainham Gaol Victorian Chapel • Dublin, May 3, 1916 (11:30 PM)",
      "hero_art_caption_title": "Grace Gifford, Bandaged Poet Joseph Plunkett, One Tallow Candle & Silent Witness Bran",
      "media": {
            "youtubeVideoUrl": "https://youtu.be/_kGbli5nQGg",
            "spotifyUrl": "[INSERT_SPOTIFY_URL_OR_LEAVE_PENDING]",
            "appleMusicUrl": "[INSERT_APPLE_MUSIC_URL_OR_LEAVE_PENDING]",
            "amazonMusicUrl": "[INSERT_AMAZON_MUSIC_URL_OR_LEAVE_PENDING]"
      },
      "art_banner": "assets/art/graces-last-walk-at-kilmainham-banner.webp",
      "art_square": "assets/art/graces-last-walk-at-kilmainham-cover.webp",
      "art_alt": "Inside the pitch-dark Victorian limestone chapel of Kilmainham Gaol in Dublin at 11:30 PM on May 3, 1916, illuminated solely by a single dripping tallow candle on the dark oak altar rail, 28-year-old Dublin artist Grace Gifford in a rain-damp charcoal wool cloche hat and coat extends her hand as slender gaunt poet Joseph Mary Plunkett—wearing wire-rimmed spectacles, white linen surgical bandages wrapped around his throat, and unlocked iron handcuffs—slides a plain gold Grafton Street wedding band onto her finger while armed 1916 British sentries with fixed bayonets stand behind oxidized emerald-patina prison bars.",
      "pillar_badges": [
            "Official Video Out Now",
            "May 3–4, 1916 (BMH W.S. 395)",
            "15 Guards & 10-Minute Watch",
            "1923 Kilmainham Cell Mural",
            "Interactive History Book"
      ],
      "tags": [
            "KilmainhamGaol",
            "GraceGifford",
            "JosephPlunkett",
            "IrishHistory",
            "1916EasterRising",
            "GraftonStreetGold",
            "StonebreakersYard",
            "InternationalSinglesVol1"
      ],
      "quote": "Ten minutes by a soldier's watch! (Candle in the dark)\nWith bayonets around the chapel rail!\nThey locked your wrists in iron cuffs and led me through Kilmainham Gaol!\nLet empires count the final breath (Ticking toward the dawn)\nNo firing squad can break the vow we made!\nThirty-nine winters on my hand — that Grafton gold will never fade!",
      "bards_story": [
            "At 6:00 PM on Wednesday, May 3, 1916, in a Dublin still smelling of cordite and wet brick ash from Easter Week, twenty-eight-year-old Slade-trained illustrator Grace Evelyn Gifford stepped through the fortress gates of Kilmainham Gaol. Tucked inside her rain-damp wool coat pocket was a plain gold wedding band she had bought hours earlier on Grafton Street under British martial law. What makes Grace's true story transcend every political and sectarian boundary of her era is where she began and how she finished: raised in an affluent Rathmines home by a Catholic solicitor father and a staunchly Protestant Unionist mother, she crossed every divide in Dublin to keep her vow to mystic poet and Proclamation signatory Joseph Mary Plunkett—hours after a dawn firing squad in the same prison yard had already executed her brother-in-law, Thomas MacDonagh.",
            "Kept waiting alone in a freezing prison room for five and a half hours until 11:30 PM, Grace was finally led upstairs into Kilmainham's Victorian chapel where the lights had failed. In pitch darkness broken only by flickering tallow candles held in the hands of armed British soldiers—with twenty fixed bayonets lining the walls and St. James's curate Father Eugene McCarthy whispering the rite—gaunt, twenty-eight-year-old Joseph Plunkett, still wrapped in white surgical neck bandages from emergency tuberculosis throat surgery before Easter Week, had his iron handcuffs unlocked strictly for the exchange of the ring. Forbidden to speak a single private word at the altar rail, the newlyweds had the cuffs clicked shut again and were torn apart into the night.",
            "Two hours later, around 2:00 AM on Thursday, May 4, military police roused Grace from nearby lodgings on Inchicore Road for their only married farewell inside Joseph's narrow eight-by-ten-foot stone cell. As Grace testified in her unsentimental 1949 sworn Bureau of Military History Witness Statement (Document No. W.S. 395), fifteen armed British soldiers packed the tiny cell while an officer held an open brass pocket watch in his palm and announced coldly: 'Ten minutes.' Walking alone back down that echoing iron-railed gallery into the rain, Grace heard the dawn volley ninety minutes later as Joseph fell in the Stonebreakers' Yard at age twenty-eight.",
            "Most retellings end at dawn on May 4, 1916—missing the extraordinary thirty-nine-year second act that defines Grace Gifford Plunkett's quiet courage. Seven winters later during the Irish Civil War (February–May 1923), fellow Irishmen arrested and interned Grace without trial inside Kilmainham Gaol itself—walking the exact iron tiers yards from the chapel where she had become bride and widow. Rather than answering grief with bitterness, Grace borrowed pigment inside her cold cell and painted a luminous fresco of the Mother and Child ('The Kilmainham Grace') directly onto the rough prison lime—a sanctuary visitors still stand before today. She wore her plain Grafton Street gold ring faithfully across thirty-nine winters until her death in December 1955, borne to Glasnevin Cemetery with full military honors."
      ],
      "musical_direction": {
            "summary": "Cinematic Irish Celtic Folk-Rock Duet in A Minor at 66 BPM (05:58).",
            "details": "Anchored directly in Grace's sworn 1949 eyewitness testimony (BMH W.S. 395), the arrangement builds from a hushed, candlelit acoustic chamber opening—bowed cello, fingerpicked acoustic guitar, breathy Irish low D whistle, and weeping fiddle—into a soaring, defiant folk-rock chorus propelled by uilleann pipes, bodhrán pulse, and warm overdriven electric guitar. A clear, haunting Irish-accented female mezzo-soprano (Grace) trades sequential verses with a calm, tender, earnest Irish male baritone (Joseph) before their voices lock in rock harmony across the midnight chapel rail, trading uilleann pipes and electric guitar into her 1923 cell-painting triumph."
      },
      "pillars_section": {
            "badge": "Interactive Framework I // 3-Pillar Historical Matrix",
            "title": "Grafton Street Gold, The 2:00 AM Pocket Watch & The 1923 Cell Fresco (1916–1955)",
            "intro": "Every verse of 'Grace's Last Walk at Kilmainham' is grounded in Grace Gifford's sworn 1949 Bureau of Military History Witness Statement (W.S. 395), Kilmainham Gaol archives, and primary 1916–1923 Dublin records—honoring an unbreakable human vow that transcended sectarian and political lines."
      },
      "pillars": [
            {
                  "number": "I",
                  "code": "PILLAR I // THE RING & THE UNLIT CHAPEL (MAY 3, 1916)",
                  "title": "Grafton Street Gold, 5.5 Hours Waiting & One Tallow Candle",
                  "stat_highlight": "6:00 – 11:30 PM",
                  "stat_sub": "Plain gold band under martial law • Lights failed in chapel • Handcuffs unlocked strictly for vows",
                  "icon": "fa-solid fa-ring",
                  "summary": "Hours after her brother-in-law Thomas MacDonagh fell at dawn, artist Grace Gifford bought a plain gold ring on shell-scarred Grafton Street, waited five and a half freezing hours inside Kilmainham Gaol, and married bandaged poet Joseph Plunkett in pitch darkness.",
                  "analysis": "Because chapel lighting had failed, armed British soldiers held dripping tallow candles while twenty fixed bayonets lined the walls and St. James's curate Father Eugene McCarthy whispered the rite. Guards unlocked Joseph's cuffs solely to slide the ring onto Grace's finger—forbidding a single private word before locking the iron shut again.",
                  "lyric_echo": "The chapel lamps had all gone dark / A soldier raised a tallow light / They slipped the cuffs off both my wrists / To make you mine before the night"
            },
            {
                  "number": "II",
                  "code": "PILLAR II // THE IMPERIAL FOIL (2:00 AM, MAY 4, 1916)",
                  "title": "Fifteen Soldiers Inside an 8×10-Foot Cell & An Officer's Watch",
                  "stat_highlight": "15 Guards • 10 Min",
                  "stat_sub": "Verified verbatim in BMH W.S. 395 • Separate 2:00 AM cell farewell • Dawn volley at ~3:30–4:00 AM",
                  "icon": "fa-solid fa-stopwatch",
                  "summary": "Far from being left alone after the altar, Grace was woken at 2:00 AM for one final farewell inside Joseph's narrow condemned cell—crowded with fifteen armed British soldiers while an officer counted down seconds on an open brass pocket watch.",
                  "analysis": "In her sworn 1949 testimony (W.S. 395), Grace recalled with piercing clarity: 'a man stood there, with his watch in his hand, and said: Ten minutes.' Ninety minutes after she walked down the echoing iron gallery alone, gunfire rang across the wet limestone of the Stonebreakers' Yard, taking Joseph at age twenty-eight.",
                  "lyric_echo": "With fifteen soldiers round the door / To guard the last goodbye we tell / An officer held out his palm / And called ten minutes on the dial"
            },
            {
                  "number": "III",
                  "code": "PILLAR III // ARTISTIC DEFIANCE & 39 WINTERS (1923–1955)",
                  "title": "Prisoner in Her Wedding Gaol, The Cell Mural & Glasnevin Honors",
                  "stat_highlight": "1923 & 39 Winters",
                  "stat_sub": "Interned 3 months in Kilmainham • Painted 'Mother and Child' on cell lime • Never took off the ring",
                  "icon": "fa-solid fa-paintbrush",
                  "summary": "Seven years after becoming a bride and dawn widow inside Kilmainham Gaol, Grace was arrested during the 1923 Irish Civil War and locked inside the very same fortress—answering confinement by painting the Mother and Child onto her rough cell wall.",
                  "analysis": "Enduring years of poverty after Joseph's hurried final will lacked witnesses, Grace supported herself with her Slade-trained pen and brush, wore her plain Grafton Street wedding band faithfully for thirty-nine winters until December 13, 1955, and received full military honors at Glasnevin Cemetery.",
                  "lyric_echo": "Seven winters turned to rain / They locked me in those walls alone! / I took a brush inside my cell / And painted grace upon the stone!"
            }
      ],
      "clean_lyrics_stanzas": [
            "[Spoken Intro]\nSix in the evening, May the third, nineteen sixteen, at the gates of Kilmainham Gaol in Dublin.\nIn her coat pocket lay a plain gold wedding band bought on Grafton Street under martial law.\nThey gave them a single candle at midnight, fifteen armed guards, and ten minutes by an officer's watch before dawn.",
            "[Verse 1]\nThe Grafton jeweler closed his case\nAnd asked me who the band was for\nWhile rain ran down the blackened brick\nWhere shells had torn the week before\nAt six o'clock the iron gate\nClosed hard behind my soaked wool hem\nFive hours inside a freezing room\nI waited just to stand by him",
            "[Verse 2]\nWhite linen wrapped around my throat\nFrom hospital to burning hall\nThey marched me down the iron tier\nBetween the rifles on the wall\nThe chapel lamps had all gone dark\nA soldier raised a tallow light\nThey slipped the cuffs off both my wrists\nTo make you mine before the night",
            "[Pre-Chorus]\nFather McCarthy read the vows\nNo private word allowed to speak!\nJust warm gold sliding on your hand\nAnd cold steel gleaming near your cheek!",
            "[Chorus]\nTen minutes by a soldier's watch!\n(Candle in the dark)\nWith bayonets around the chapel rail!\nThey locked your wrists in iron cuffs\nAnd led me through Kilmainham Gaol!\nLet empires count the final breath\n(Ticking toward the dawn)\nNo firing squad can break the vow we made!\nThirty-nine winters on my hand\nThat Grafton gold will never fade!",
            "[Verse 3]\nAt two o'clock they brought you back\nInside my narrow eight-foot cell\nWith fifteen soldiers round the door\nTo guard the last goodbye we tell\nAn officer held out his palm\nAnd called ten minutes on the dial\nThen down that echoing iron walk\nI left behind your quiet smile!",
            "[Chorus]\nTen minutes by a soldier's watch!\n(Candle in the dark)\nWith bayonets around the chapel rail!\nThey locked your wrists in iron cuffs\nAnd led me through Kilmainham Gaol!\nLet empires count the final breath\n(Ticking toward the dawn)\nNo firing squad can break the vow we made!\nThirty-nine winters on my hand\nThat Grafton gold will never fade!",
            "[Bridge]\nSeven winters turned to rain\nThey locked me in those walls alone!\nI took a brush inside my cell\nAnd painted grace upon the stone!\nThe Mother and the Child in light\nAbove the yard where rifles rang\nStill shining on that prison lime\nLong after every jailer sang!",
            "[Chorus]\nTen minutes by a soldier's watch!\n(Candle in the dark)\nWith bayonets around the chapel rail!\nThey locked your wrists in iron cuffs\nAnd led me through Kilmainham Gaol!\nLet empires count the final breath\n(Ticking toward the dawn)\nNo firing squad can break the vow we made!\nThirty-nine winters on my hand\nThat Grafton gold will never fade!",
            "[Outro]\nI saw your blood upon the rose\nAlong my last walk home",
            "[Spoken Outro]\nA man stood there with his watch in his hand, and said: Ten minutes.\nJoseph Plunkett fell at dawn in the Stonebreakers' Yard, age twenty-eight.\nAnd for thirty-nine winters, Grace never took off the ring."
      ],
      "copyright_notice": "© 2026 The Shady River Bard / Shady River Homestead LLC. All rights reserved."
}
,

    // =========================================================================
    // SINGLE 09: THE LINTEL OF FEARN ABBEY
    // Permalink: https://theshadyriverbard.com/singles/the-lintel-of-fearn-abbey/
    // =========================================================================
    {
      "id": "the-lintel-of-fearn-abbey",
      "slug": "the-lintel-of-fearn-abbey",
      "permalink": "https://theshadyriverbard.com/singles/the-lintel-of-fearn-abbey/",
      "relative_url": "the-lintel-of-fearn-abbey/",
      "number": 9,
      "number_padded": "09",
      "badge": "STANDALONE SINGLE 09 // OCT 10, 1742 FEARN ABBEY & AM MINISTEAR LÀIDIR",
      "card_badge": "Single #09 • Out Now",
      "key_tempo_badge": "Key of G Major // 72 BPM Scottish Folk-Rock Duet",
      "key": "G Major",
      "bpm": 72,
      "duration": "05:54",
      "release_year": 2026,
      "release_date_display": "December 5, 2026 (12/05/2026)",
      "release_status": "Official Audio & Music Video Out Now",
      "hasHistoryBook": true,
      "historyBookTitle": "The Fearn Abbey & Lochbroom Interactive Historical Chronicle (1238–1772)",
      "title": "The Lintel of Fearn Abbey",
      "title_accent_split": [
            "The Lintel of",
            "Fearn Abbey"
      ],
      "subtitle": "October 10, 1742 (Fearn Abbey, Easter Ross) to Autumn 1746 (Lochbroom & Tilbury, London): Lightning Through Five Centuries of Stone, Oak Pew Canopies, Rev. James Robertson ('Am Ministear Làidir'), and Five Hundred Miles to Save His Flock",
      "location": "Fearn Abbey (Easter Ross) • Clachan Lochbroom (Wester Ross) • Culloden Moor • Tilbury Prison Hulks & London",
      "genre": "Cinematic Scottish Celtic Folk-Rock Duet (Highland Smallpipes, Low D Whistle, Highland Fiddle, Bodhrán, Bowed Cello & Acoustic/Electric Guitar)",
      "thesis": "On Sunday, October 10, 1742, lightning split the five-hundred-year-old stone-flagged roof of Fearn Abbey ('The Lamp of the North') in Easter Ross mid-sermon, killing between 36 and 50 parishioners while sparing the Gaelic-speaking folk waiting outdoors in the kirkyard. Visiting his former mentor Rev. Donald Ross that day, broad-shouldered Highland preacher James Robertson—remembered across Ross-shire as Am Ministear Làidir ('The Strong Minister')—stepped beneath the collapsing eastern doorway lintel to hold the stone open until the living escaped. Four years later, after Culloden left defiant young Lochbroom rebels who had marched against his own warning rotting in chains aboard the Thames prison hulks at Tilbury, that staunch Hanoverian minister walked five hundred miles south to London to confront the Duke of Cumberland face-to-face—proving that any man can preach when the rafters hold, while a true shepherd holds the doorway when the sky comes down.",
      "thesis_attribution": "— Historical & Moral Thesis • Sparked on the Porch by Subscriber @sarakdemir7987 • Easter Ross & Lochbroom, 1742–1772",
      "dedication": "Inspired by subscriber @sarakdemir7987 and dedicated to the enduring memory of Rev. James Robertson (Am Ministear Làidir, c. 1701–1776), Rev. Donald Ross, and the parishes of Fearn Abbey in Easter Ross and Clachan Lochbroom.",
      "telemetry": [
            {
                  "label": "Black Sunday",
                  "value": "Oct 10, 1742",
                  "color_cls": "text-rose-400"
            },
            {
                  "label": "Lives Lost",
                  "value": "36–50 Parishioners",
                  "color_cls": "text-amber-400"
            },
            {
                  "label": "Mercy March",
                  "value": "500+ Mi to London",
                  "color_cls": "text-retinal-400"
            },
            {
                  "label": "Kirk Rebuilt",
                  "value": "30 Winters (1772)",
                  "color_cls": "text-emerald-400"
            }
      ],
      "hero_art_caption_label": "Fearn Abbey (Manachainn Fheàrna) • Easter Ross, October 10, 1742",
      "hero_art_caption_title": "Rev. James Robertson ('Am Ministear Làidir') Bracing the Cracked Lintel & Silent Witness Bran",
      "media": {
            "youtubeVideoUrl": "https://youtu.be/yJ9yozgvfL8",
            "spotifyUrl": "[INSERT_SPOTIFY_URL_OR_LEAVE_PENDING]",
            "appleMusicUrl": "[INSERT_APPLE_MUSIC_URL_OR_LEAVE_PENDING]",
            "amazonMusicUrl": "[INSERT_AMAZON_MUSIC_URL_OR_LEAVE_PENDING]"
      },
      "art_banner": "assets/art/the-lintel-of-fearn-abbey-banner.webp",
      "art_square": "assets/art/the-lintel-of-fearn-abbey-cover.webp",
      "art_alt": "In pouring October Highland rain at medieval Fearn Abbey in Easter Ross, broad-shouldered 41-year-old Scottish parish minister Rev. James Robertson—dusted in chalk-white lime mortar over his black wool clerical coat and white linen preaching bands—braces his muscular shoulder upward beneath a massive cracked red-and-grey sandstone doorway lintel lit from behind by warm 2400K amber lantern glow, while stationary Scottish Border Collie Bran watches steadily from wet mossy stone beside a brass storm lantern.",
      "pillar_badges": [
            "Official Video Out Now",
            "Oct 10, 1742 Fearn Abbey",
            "Am Ministear Làidir",
            "500 Miles to London (1746)",
            "Sparked by @sarakdemir7987",
            "Interactive Archival Chronicle"
      ],
      "tags": [
            "FearnAbbey",
            "EasterRoss",
            "AmMinistearLaidir",
            "JamesRobertson",
            "Lochbroom",
            "ScottishHistory",
            "TilburyHulks",
            "HighlandSmallpipes"
      ],
      "quote": "Put your shoulder to the lintel when the ancient rafters give!\nHold the doorway in the rubble so the helpless ones may live!\nNot for silver on a cushion or a title carved in brass\nJust a shepherd in the falling dust until the last ones pass!\nFrom the shattered walls of Fearn unto the dark Thames prison tide\nA man is measured by the weight he carries for his side!",
      "bards_story": [
            "This ballad began right on the porch. Channel regular and subscriber @sarakdemir7987 left a note under 'The Weaver's Secret (Dyed in the Hodden Grey)' wondering if Fearn (Fern) Abbey in Easter Ross—deriving from the Scottish Gaelic Feàrna ('Alder tree,' pronounced locally like 'Fern')—might hold the spark for a song. Digging beneath the stones of that medieval Premonstratensian abbey known as 'The Lamp of the North' led straight to October 10, 1742 and one of the most unforgettable portraits of physical grit and moral grace in Scottish Highland history: Rev. James Robertson (c. 1701–1776), remembered across Ross-shire as Am Ministear Làidir—'The Strong Minister.'",
            "On Sunday, October 10, 1742, a ferocious autumn thunderstorm swept off the Moray and Dornoch Firths while parishioners gathered inside Fearn Abbey's 500-year-old stone-flagged nave. Contemporary Edinburgh letters printed in The Ipswich Journal recorded that lightning split the northern sandstone wall nearly five feet deep and dropped the entire stone roof straight inward without warning—killing between 36 and 50 people. Two stark ironies marked that day: local gentry survived by dropping beneath the stout oak canopies and tables of their private enclosed pews while poorer crofters in the open aisle bore the full weight; and dozens of native Gaelic-speaking Highlanders were spared by mere yards because they stood waiting outdoors on the wet kirkyard grass during the English-language sermon.",
            "Pinned and badly injured near the shattered pulpit lay Fearn's newly transferred minister, Rev. Donald Ross. Visiting from Lochbroom to hear his former mentor preach was James Robertson, renowned for extraordinary physical strength. As Easter Ross tradition still tells, when the cracked sandstone lintel of the eastern doorway began shifting downward to seal the only exit, Robertson stepped beneath the collapsing arch, braced his broad shoulder against the falling stone until surviving neighbors cleared the threshold into the rain, and then returned into the choking lime dust to dig Donald Ross out alive.",
            "Yet physical strength alone is not why Highland memory still speaks his name. Ordained as minister of Clachan Lochbroom in 1745 just as Bonnie Prince Charlie raised the standard at Glenfinnan, Robertson was a staunch Hanoverian who pleaded from his pulpit with his young parish boys NOT to march. Many defied his counsel and joined Cromartie's regiment anyway. When Culloden left those same boys rotting in irons aboard the Thames prison hulks at Tilbury facing hanging or plantation exile, Robertson owed their rebellion nothing—yet refused to abandon his flock. Walking over 500 miles south to London to confront the Duke of Cumberland face-to-face, Highland lore remembers the hand that braced the Fearn kirk arch closing around the Duke's wrist until sweat broke on his brow and pardons were signed to bring the Lochbroom lads home. Fearn Abbey lay roofless for thirty winters until rebuilt in 1771–1772, but the measure of a shepherd still stands."
      ],
      "musical_direction": {
            "summary": "Cinematic Scottish Celtic Folk-Rock Duet in G Major at 72 BPM (05:54).",
            "details": "Honoring @sarakdemir7987's love of authentic traditional Scottish instrumentation, the track opens over sparse bowed cello, fiddle, and breathy low D whistle before warm Highland smallpipes, acoustic guitar, bodhrán pulse, and soaring folk-rock electric guitar lift a weathered Scottish male baritone (Rev. James Robertson) and an emotive Scottish female mezzo-soprano (Mairead Ross) from the rain-lashed kirkyard of Easter Ross all the way to London and back to Lochbroom."
      },
      "pillars_section": {
            "badge": "Interactive Framework I // 3-Pillar Historical Matrix",
            "title": "Black Sunday (1742), Am Ministear Làidir & The 500-Mile Mercy March (1746)",
            "intro": "Every verse of 'The Lintel of Fearn Abbey' cleanly distinguishes contemporary 1742 newspaper and parish records from cherished Ross-shire oral tradition—celebrating moral courage that rises above class and political faction."
      },
      "pillars": [
            {
                  "number": "I",
                  "code": "PILLAR I // BLACK SUNDAY AT FEARN (OCT 10, 1742)",
                  "title": "Lightning, Oak Pew Canopies & The Gaelic Grace Note",
                  "stat_highlight": "36–50 Killed",
                  "stat_sub": "500-yr flagstone roof collapsed • Gentry sheltered under oak canopies • Gaels spared outdoors",
                  "icon": "fa-solid fa-bolt",
                  "summary": "During Sunday worship on October 10, 1742, lightning split the north wall of medieval Fearn Abbey ('The Lamp of the North') nearly five feet deep and brought the heavy stone-flagged roof crashing inward onto the nave.",
                  "analysis": "Contemporary Edinburgh dispatches in The Ipswich Journal recorded two searing ironies: wealthy gentry survived by ducking under heavy oak tables inside their enclosed pews while barefoot crofters in the open center aisle bore the full weight, and dozens of Gaelic speakers escaped because they were waiting outside in the rain during the English sermon.",
                  "lyric_echo": "Inside the gentry took their seats beneath oak canopies / While barefoot crofters knelt below upon their calloused knees"
            },
            {
                  "number": "II",
                  "code": "PILLAR II // AM MINISTEAR LÀIDIR (1742 TRADITION)",
                  "title": "The Broad Shoulder Beneath the Falling Sandstone Lintel",
                  "stat_highlight": "Bone & Iron Will",
                  "stat_sub": "Visiting Lochbroom catechist James Robertson • Rescued mentor Rev. Donald Ross from pulpit",
                  "icon": "fa-solid fa-landmark",
                  "summary": "Visiting Easter Ross to hear his former mentor Rev. Donald Ross preach, James Robertson raced to the cracking eastern doorway where panicked families scrambled through chalk-white lime dust.",
                  "analysis": "As enduring Easter Ross oral tradition recalls, Robertson planted his broad shoulder squarely beneath the shifting sandstone lintel to hold the exit open until the living escaped into the rain—before going back into the rubble to lift the splintered oak pulpit off injured Donald Ross.",
                  "lyric_echo": "He set his broad back to the jamb, his shoulder to the sill / And held that broken lintel up by bone and iron will!"
            },
            {
                  "number": "III",
                  "code": "PILLAR III // SHEPHERD OVER FACTION (1745–1746)",
                  "title": "Five Hundred Miles to London for Rebels Who Defied Him",
                  "stat_highlight": "500+ Miles South",
                  "stat_sub": "Hanoverian minister of Lochbroom • Interceded for Tilbury prisoners • The Cumberland grip lore",
                  "icon": "fa-solid fa-handshake",
                  "summary": "Ordained minister of Clachan Lochbroom in 1745, staunch Hanoverian James Robertson begged his parish boys not to join Bonnie Prince Charlie's Rising—yet walked over 500 miles to London after Culloden to save them from Tilbury's prison hulks.",
                  "analysis": "Leveraging his unimpeachable government loyalty to win clemency for Lochbroom prisoners (including local smith Alexander Gower), Ross-shire folklore remembers Robertson gripping Duke Cumberland's dismissive hand until sweat broke on the general's brow and pardons were sealed.",
                  "lyric_echo": "I stood against their war, my Lord, I never wore their plaid / Yet I'll not leave this London room without each Lochbroom lad!"
            }
      ],
      "clean_lyrics_stanzas": [
            "[Spoken Intro]\nSunday, October tenth, seventeen forty-two, at Fearn Abbey in Easter Ross.\nWhile Gaelic folk waited on the wet grass outside, lightning split that five hundred year sandstone roof in two.",
            "[Verse 1]\nOut in the kirkyard stood the Gaels beneath October rain\nWaiting their turn to hear the Word across the Ross-shire plain\nInside the gentry took their seats beneath oak canopies\nWhile barefoot crofters knelt below upon their calloused knees\nThen thunder tore the northern wall five feet from eave to floor\nNo cry was heard before the sky came crashing through the door\nGrey flagstones fell like winter hail across the crowded aisle\nAnd turned five hundred years of prayer into a burial pile",
            "[Verse 2]\nOld Donald Ross lay pinned beneath the pulpit's splintered oak\nWhile forty neighbors breathed no more inside the mortar smoke\nYoung James had walked from Lochbroom's shore to hear his mentor preach\nAnd saw the eastern doorway arch begin to crack and breach\nAnd down in Easter Ross today the parish elders tell\nHow James stepped underneath the beam before the archway fell\nHe set his broad back to the jamb, his shoulder to the sill\nAnd held that broken lintel up by bone and iron will!",
            "[Chorus]\nPut your shoulder to the lintel when the ancient rafters give!\nHold the doorway in the rubble so the helpless ones may live!\nHold the doorway open wide\nNot for silver on a cushion or a title carved in brass\nJust a shepherd in the falling dust until the last ones pass!\nFrom the shattered walls of Fearn unto the dark Thames prison tide\nA man is measured by the weight he carries for his side!",
            "[Verse 3]\nThree winters turned in Lochbroom's glen when Charlie raised his blade\nJames stood behind his pulpit rail against the white cockade\nI begged those boys to keep their plows and spare their mothers' tears\nThey marched against my word at dawn and met the redcoat spears\nWhen dark Culloden broke their ranks and locked them down below\nAboard the rotting Tilbury hulks where Thames's dead waters flow\nI hated every foolish drum that led my lads astray\nYet no true shepherd leaves his sheep to hang on judgement day!",
            "[Bridge]\nFive hundred miles through mire and frost he walked to London town\nAnd stood before Duke Cumberland beneath a royal frown\nThe Butcher waved a soft white hand to bid the preacher go\nAnd Highland memory still recalls the grip that answered no!\nThe hand that braced the Fearn kirk arch closed round that royal bone\nTill sweat broke on the general's brow like water wrung from stone!\nI stood against their war, my Lord, I never wore their plaid\nYet I'll not leave this London room without each Lochbroom lad!",
            "[Chorus]\nPut your shoulder to the lintel when the ancient rafters give!\nHold the doorway in the rubble so the helpless ones may live!\nHold the doorway open wide\nNot for silver on a cushion or a title carved in brass\nJust a shepherd in the falling dust until the last ones pass!\nFrom the shattered walls of Fearn unto the dark Thames prison tide\nA man is measured by the weight he carries for his side!",
            "[Outro]\nThirty winters lay the roofless walls beneath the northern rain\nBefore they raised the Lamp of Ross above the fields again",
            "[Spoken Outro]\nIn Easter Ross and Lochbroom, they still call James Robertson the Strong Minister.\nAny man can preach when the rafters hold.\nA shepherd holds the doorway when the sky comes down."
      ],
      "copyright_notice": "© 2026 The Shady River Bard / Shady River Homestead LLC. All rights reserved."
},

    // =========================================================================
    // SINGLE 10: THE BEASTS OF HOLM
    // Permalink: https://theshadyriverbard.com/singles/the-beasts-of-holm/
    // =========================================================================
    {
      "id": "the-beasts-of-holm",
      "slug": "the-beasts-of-holm",
      "permalink": "https://theshadyriverbard.com/singles/the-beasts-of-holm/",
      "relative_url": "the-beasts-of-holm/",
      "number": 10,
      "number_padded": "10",
      "badge": "STANDALONE SINGLE 10 // JAN 1, 1919 HMY IOLAIRE & ISLE OF LEWIS",
      "card_badge": "Single #10 • Out Now",
      "key_tempo_badge": "Key of D Minor // 72 BPM Scottish Folk-Rock Ballad",
      "key": "D Minor",
      "bpm": 72,
      "duration": "05:33",
      "release_year": 2026,
      "release_date_display": "December 9, 2026 (12/09/2026)",
      "release_status": "Official Audio & Music Video Out Now",
      "hasHistoryBook": true,
      "historyBookTitle": "HMY Iolaire & The Beasts of Holm Interactive Historical Chronicle (1914–2019)",
      "title": "The Beasts of Holm",
      "title_accent_split": [
            "The Beasts of",
            "Holm"
      ],
      "subtitle": "New Year's Morning, January 1, 1919 (Stornoway, Isle of Lewis): HMY Iolaire ('The Eagle'), Seaman John Finlay Macleod's Lifeline, Donald 'Am Patch' Morrison, and the Painted Wooden Horses in the Surf",
      "location": "Kyle of Lochalsh • The Minch • Biastan Thuilm (Holm) • Stornoway, Isle of Lewis",
      "genre": "Scottish Folk-Rock & Dark Celtic-Americana Ballad (Fingerpicked Acoustic Guitar, Bowed Cello, Metallic Resonator Slide, Weeping Fiddle, Bodhrán & Floor Toms)",
      "thesis": "An Empire that could mobilize five million men across three oceans could not spare lifebelts or a second passenger steamer to carry three hundred Hebridean sailors the last forty miles home—leaving painted wooden toys in the kelp twenty yards from their own front doors, and sealing the Admiralty inquiry for fifty years.",
      "thesis_attribution": "— Historical Thesis • Sparked on the Porch in Scots by Subscriber @MoiraMacGillivray • HMY Iolaire (January 1, 1919, Stornoway, Isle of Lewis)",
      "dedication": "Sparked by subscriber @MoiraMacGillivray (commenting in Scots under 'The Greenock Slate and the Gold Watch') and dedicated to the memory of the men of HMY Iolaire, Seaman John Finlay Macleod CGM, Donald 'Am Patch' Morrison, and the families of Lewis, Harris, and Berneray.",
      "telemetry": [
            {
                  "label": "Impact Time",
                  "value": "1:55 AM, Jan 1, 1919",
                  "color_cls": "text-rose-400"
            },
            {
                  "label": "Distance to Shore",
                  "value": "< 20 Yards",
                  "color_cls": "text-amber-400"
            },
            {
                  "label": "Souls Lost",
                  "value": "205 of ~284 Aboard",
                  "color_cls": "text-retinal-400"
            },
            {
                  "label": "Saved on Rope",
                  "value": "~40 via J.F. Macleod",
                  "color_cls": "text-emerald-400"
            }
      ],
      "hero_art_caption_label": "Biastan Thuilm (The Beasts of Holm) • Stornoway, Isle of Lewis, Jan 1, 1919",
      "hero_art_caption_title": "John Finlay Macleod Bracing the Hempen Hawser, HMY Iolaire in the Surf & Painted Wooden Horse in the Kelp",
      "media": {
            "youtubeVideoUrl": "https://youtu.be/ZFxk827iM1U",
            "spotifyUrl": "[INSERT_SPOTIFY_URL_OR_LEAVE_PENDING]",
            "appleMusicUrl": "[INSERT_APPLE_MUSIC_URL_OR_LEAVE_PENDING]",
            "amazonMusicUrl": "[INSERT_AMAZON_MUSIC_URL_OR_LEAVE_PENDING]"
      },
      "art_banner": "assets/art/the-beasts-of-holm-banner.webp",
      "art_square": "assets/art/the-beasts-of-holm-cover.webp",
      "art_alt": "At grey January 1, 1919 dawn on wet black Lewisian gneiss rock outside Stornoway harbour on the Isle of Lewis, barefoot 32-year-old Scottish Royal Naval Reserve seaman John Finlay Macleod crouches with kicked-off leather sea boots beside him, gripping a taut wet hempen hawser stretching toward the stricken black-hulled steam yacht HMY Iolaire tilted at a forty-degree starboard list in crashing white Atlantic breakers twenty yards offshore, while in the kelp-strewn foreground beside a glowing brass storm lantern lie a chipped painted wooden toy horse and stationary Scottish Border Collie Fraoch beneath distant warm harbour lights.",
      "pillar_badges": [
            "Official Video Out Now",
            "1:55 AM, Jan 1, 1919 (HMY Iolaire)",
            "John Finlay Macleod CGM (~40 Saved)",
            "Sparked by @MoiraMacGillivray",
            "Interactive Archival Chronicle"
      ],
      "tags": [
            "HMYIolaire",
            "TheBeastsOfHolm",
            "BiastanThuilm",
            "IsleOfLewis",
            "Stornoway",
            "JohnFinlayMacleod",
            "DonaldMorrisonAmPatch",
            "ScottishHistory"
      ],
      "quote": "So close you could smell the sweet smoke on the gale\nSo close you could hear the old harbour bell wail\nTwenty yards from the heather, twenty yards from the shore\nWhere the Beasts of Holm wait in the black winter roar\nAnd the Eagle went down in the foam and the stone\nIn sight of the windows we called our own",
      "bards_story": [
            "Under my WWI ballad 'The Greenock Slate and the Gold Watch,' subscriber @MoiraMacGillivray left a heartfelt note in Scots asking if I knew the history of the HMY Iolaire—and once you read what washed up on the stones outside Stornoway harbour on New Year's morning, 1919, it never leaves you. Seven weeks after the Armistice of November 11, 1918 ended the First World War, nearly five hundred Royal Naval Reservists—crofters' sons and deep-sea fishermen from Lewis, Harris, and Berneray who had spent four brutal years sweeping mines, hunting U-boats, and fighting from Jutland to Gallipoli—stepped off the Highland Railway trains onto the pier at Kyle of Lochalsh on Hogmanay (December 31, 1918). Their canvas kitbags were stuffed with tins of sweets, ribbons, dolls, and small painted wooden horses for children some of them had never yet held.",
            "When the regular mail steamer SS Sheila filled to capacity, roughly 280 to 284 remaining islanders—95% to 98% of them genuine Royal Naval Reserve and Royal Navy sailors—were packed shoulder-to-shoulder onto an aging, 37-year-old requisitioned iron steam yacht: HMY Iolaire ('The Eagle' in Scottish Gaelic). Nobody took a passenger manifest. For nearly three hundred men sailing into a rising winter gale across the Minch, the Admiralty vessel carried fewer than a hundred lifebelts and two small lifeboats capable of holding barely fifty souls between them.",
            "By 1:50 AM on New Year's Day (January 1, 1919), the worst of the open sea was behind them. Across the dark water, the welcoming streetlights of Stornoway shimmered scarcely a mile away, and the smell of burning peat smoke drifted off the island on the southerly gale. Then, in a blinding rain squall at 1:55 AM, instead of swinging safely past Arnish Point Lighthouse into the sheltered bay, the Iolaire failed to alter course in time and drove straight onto the jagged coastal reef known locally as The Beasts of Holm (Biastan Thuilm)—less than twenty yards from the rocky shore of their own island.",
            "Weighted down in heavy naval greatcoats and hobnailed sea boots, unable to swim against vertical cliffs and violent backwash breakers, men who had survived every shell and torpedo of a world war drowned within stone's throw of the heather. Amid the terror, 32-year-old Seaman John Finlay Macleod of Port of Ness kicked off his boots, knotted a light heaving line around his body, and swam through freezing surf onto razor-sharp rock—hauling across a thick hempen hawser from the foremast so roughly forty brothers could pull themselves hand-over-hand to life—while 19-year-old Donald 'Am Patch' Morrison clung alone to the swaying iron mast for nearly eight hours until rescued at grey daylight as the 79th and final survivor.",
            "When morning broke on January 1, 1919, mothers, wives, and fathers walked down toward Stornoway expecting pipes and a homecoming, only to meet carts coming back from the Holm cliffs and 205 dead (201 confirmed on the modern CWGC Roll of Honour) laid out along the shore—while tangled in the kelp and cold winter spindrift lay the painted wooden toy horses and Hogmanay presents bought on the mainland. Nearly one in five Lewis men who served and survived the Great War died at their own threshold that morning, leaving roughly ninety widows and nearly three hundred fatherless children across an island whose sorrow was compounded when the Admiralty sealed its internal Court of Inquiry for fifty-one years."
      ],
      "musical_direction": {
            "summary": "Scottish Folk-Rock & Dark Celtic-Americana Ballad in D Minor at 72 BPM (05:33).",
            "details": "Opens over close-mic fingerpicked acoustic guitar and a mournful bowed cello drone, rising through earthy bodhrán heartbeat and weeping roots fiddle into a sweeping folk-rock chorus with soaring female harmony and a nineteen-second metallic resonator slide guitar and bowed cello storm duel, before stripping back to a lone weeping headland fiddle and wordless female elegy hum over the coiled rope memorial."
      },
      "pillars_section": {
            "badge": "Interactive Framework I // 3-Pillar Historical Matrix",
            "title": "Transport Neglect at Kyle, Macleod's Lifeline & Fifty Sealed Years (1914–1970)",
            "intro": "Every verse of 'The Beasts of Holm' is anchored in the 1919 Stornoway Fatal Accident Inquiry, the 1970 declassified Admiralty Court of Inquiry, and Hebridean oral and CWGC Roll of Honour records."
      },
      "pillars": [
            {
                  "number": "I",
                  "code": "PILLAR I // IMPERIAL SERVICE VS. TRANSPORT NEGLECT",
                  "title": "Packed Like Cargo After Four Years of War",
                  "stat_highlight": "6,200+ Lewis Men",
                  "stat_sub": "21%+ of island population served • ~284 packed on 37-yr-old yacht • <100 lifebelts & 0 manifest",
                  "icon": "fa-solid fa-ship",
                  "summary": "No community in Britain gave more per capita in WWI than the Isle of Lewis—over 6,200 men in uniform, two-thirds of them Royal Naval Reserve sailors. Yet on Hogmanay 1918, ~284 returning sailors were packed onto a requisitioned 1881 pleasure yacht.",
                  "analysis": "While civilians and Army troops filled the regular mail steamer SS Sheila, Admiralty authorities loaded overflow RNR and RN drafts onto HMY Iolaire (ex-Iolanthe / Amalthaea) with zero boarding manifest, only two small boats (~50 seats total), and fewer than 100 lifebelts stowed mostly below deck.",
                  "lyric_echo": "The Crown took their youth for a foreign king's fight / Then packed them like cargo into the dark night"
            },
            {
                  "number": "II",
                  "code": "PILLAR II // COURAGE IN THE SURF (1:55 AM, JAN 1, 1919)",
                  "title": "A Heaving Line Through the Teeth of the Wave",
                  "stat_highlight": "~40 Saved on Rope",
                  "stat_sub": "John Finlay Macleod (32, CGM) swam line ashore • Donald 'Am Patch' Morrison (19) 8 hrs on mast",
                  "icon": "fa-solid fa-anchor",
                  "summary": "Twenty yards off the vertical Holm cliffs in a midnight force-8 gale, heavy sodden greatcoats and hobnailed boots dragged veteran fishermen under the violent backwash.",
                  "analysis": "Seaman John Finlay Macleod of Port of Ness kicked off his sea boots and swam a light heaving line onto razor-sharp Lewisian gneiss so a heavy foremast hawser could be rigged ashore, saving ~40 brothers (earning the Conspicuous Gallantry Medal), while 19-year-old Donald Morrison clung eight hours to the masthead until daylight as the 79th and last survivor.",
                  "lyric_echo": "While John Finlay swam through the teeth of the wave / With a rope in his hand for the forty he saved"
            },
            {
                  "number": "III",
                  "code": "PILLAR III // THE THRESHOLD & THE SILENCE (1919–1970)",
                  "title": "Toys in the Kelp & Fifty Sealed Years",
                  "stat_highlight": "205 (201 CWGC) Lost",
                  "stat_sub": "~90 widows & ~300 fatherless children • Toys in tideline • Admiralty inquiry sealed until 1970",
                  "icon": "fa-solid fa-landmark",
                  "summary": "At grey daybreak on New Year's Day 1919, families walking down to Stornoway pier met over two hundred dead laid along the shore beside painted wooden horses and Hogmanay sweets tangled in the kelp.",
                  "analysis": "While a February 1919 Stornoway Sheriff Court jury courageously censured both the navigation and lack of safety gear, the Royal Navy shielded its Kyle of Lochalsh logistics behind closed doors and kept its internal Court of Inquiry sealed for fifty-one years until 1970.",
                  "lyric_echo": "And there in the tangle of kelp and cold spray / Lay the painted wood horses they bought for the day"
            }
      ],
      "clean_lyrics_stanzas": [
            "[Verse 1]\nFour winters of iron, four summers of mud\nWe paid the King's ledger in Hebridean blood\nFrom the Kyle of Lochalsh on a Hogmanay tide\nThree hundred tall sailors packed shoulder to side\nWith presents in canvas and sweets in our coats\nThe salt of the Minch burning cold in our throats",
            "[Verse 2]\nWe had crossed every ocean the Empire could claim\nSurvived every shell that was carved with our name\nNow the lanterns of Stornoway shimmered ahead\nWhere the peat fires burned warm and the tables were spread\nJust one mile to the pier where our mothers stood fast\nThe war was behind us, we were homeward at last",
            "[Chorus]\nSo close you could smell the sweet smoke on the gale\nSo close you could hear the old harbour bell wail\nTwenty yards from the heather, twenty yards from the shore\nWhere the Beasts of Holm wait in the black winter roar\nAnd the Eagle went down in the foam and the stone\nIn sight of the windows we called our own",
            "[Verse 3]\nAt two in the morning the keel struck the fang\nThe iron plates shattered, the dark water sprang\nIn heavy grey greatcoats and nail-studded boots\nThe breakers tore brothers away by the roots\nWhile John Finlay swam through the teeth of the wave\nWith a rope in his hand for the forty he saved",
            "[Verse 4]\nWhen the grey dawn of January broke on the strand\nThe women came down to the lip of the land\nNo pipes on the quay and no laughter to greet\nJust two hundred sons lying still at their feet\nAnd there in the tangle of kelp and cold spray\nLay the painted wood horses they bought for the day",
            "[Chorus]\nSo close you could smell the sweet smoke on the gale\nSo close you could hear the old harbour bell wail\nTwenty yards from the heather, twenty yards from the shore\nWhere the Beasts of Holm wait in the black winter roar\nAnd the Eagle went down in the foam and the stone\nIn sight of the windows we called our own",
            "[Bridge]\nThe Crown took their youth for a foreign king's fight\nThen packed them like cargo into the dark night\nNo lifeboats could launch in that merciless swell\nJust a hawser of hemp through the gates of salt hell\nThrough the gates of salt hell",
            "[Outro]\nEvery village on Lewis went dark with the tide\nTwo hundred and five on the threshold had died\nWith toys in the tideline and bells in the bay\nOn the first morning light of the New Year's Day"
      ],
      "copyright_notice": "© 2026 The Shady River Bard / Shady River Homestead LLC. All rights reserved."
},

    // =========================================================================
    // SINGLE 11: THE CROSS OF KILMUIR (FLORA'S RETURN)
    // Permalink: https://theshadyriverbard.com/singles/the-cross-of-kilmuir/
    // =========================================================================
    {
      "id": "the-cross-of-kilmuir",
      "slug": "the-cross-of-kilmuir",
      "permalink": "https://theshadyriverbard.com/singles/the-cross-of-kilmuir/",
      "relative_url": "the-cross-of-kilmuir/",
      "number": 11,
      "number_padded": "11",
      "badge": "STANDALONE SINGLE 11 // 1774–1790 FLORA MACDONALD • SKYE, CAROLINA & NOVA SCOTIA",
      "card_badge": "Single #11 • Out Now",
      "key_tempo_badge": "Key of E Minor // 74 BPM Transatlantic Scottish Folk-Rock Ballad",
      "key": "E Minor",
      "bpm": 74,
      "duration": "06:55",
      "release_year": 2026,
      "release_date_display": "December 12, 2026 (12/12/2026)",
      "release_status": "Official Audio & Music Video Out Now",
      "hasHistoryBook": true,
      "historyBookTitle": "The Cross of Kilmuir (Flora's Return) Interactive Historical Chronicle (1773–1790)",
      "title": "The Cross of Kilmuir (Flora's Return)",
      "title_accent_split": [
            "The Cross of",
            "Kilmuir"
      ],
      "subtitle": "1774–1790 (Isle of Skye to North Carolina, Nova Scotia, and Home Again): The Unbroken Highland Oath, Moore's Creek Bridge, Cannon Smoke on the Lord Dunmore, and Forty-Four Years of Folded White Linen",
      "location": "Kingsburgh & Kilmuir (Isle of Skye) • Campbeltown • Cross Creek & Killiegrey (NC) • Moore's Creek Bridge • Fort Edward (Nova Scotia) • North Atlantic",
      "genre": "Cinematic Scottish-Appalachian Folk-Rock Ballad (Solo Scottish Female Mezzo-Soprano, Smallpipes, Celtic Harp, Cape Fear Fiddle, Cello & Acoustic Guitar)",
      "thesis": "History froze Flora MacDonald at twenty-four in a rowboat off Skye, because empires prefer a romantic fairytale to what came thirty years later: a fifty-two-year-old mother priced off her own island by Highland rack-rents, crushed in North Carolina for keeping a sworn Highland oath she refused to break, blasted by cannon fire on the North Atlantic, and sailing home with a shattered arm and one folded linen sheet to claim six feet of Skye earth.",
      "thesis_attribution": "— Historical Thesis • Inspired & Researched With Bob McNair (@bobmcnair9234) • Skye, North Carolina & Nova Scotia (1774–1790)",
      "dedication": "Dedicated to the memory of Flora MacDonald (Fionnghal NicDhòmhnaill, 1722–1790) and Allan MacDonald of Kingsburgh, to every emigrant caught between two empires by a sworn word of honor, and to our Scottish friend Bob McNair (@bobmcnair9234) for pointing us to the windswept cross on Trotternish.",
      "telemetry": [
            {
                  "label": "Carolina Exile",
                  "value": "1774–1779 (Age 52–57)",
                  "color_cls": "text-amber-400"
            },
            {
                  "label": "Moore's Creek",
                  "value": "Feb 27, 1776 Ambush",
                  "color_cls": "text-rose-400"
            },
            {
                  "label": "Sea Skirmish",
                  "value": "Broken Arm on Deck",
                  "color_cls": "text-retinal-400"
            },
            {
                  "label": "Burial Shroud",
                  "value": "44-Yr Folded Linen",
                  "color_cls": "text-emerald-400"
            }
      ],
      "hero_art_caption_label": "Aboard the Lord Dunmore • North Atlantic Approaching Skye, Autumn 1779",
      "hero_art_caption_title": "57-Year-Old Flora MacDonald in Her White Linen Sling, The 44-Year Burial Sheet & Silent Witness Cuillin",
      "media": {
            "youtubeVideoUrl": "https://youtu.be/OZGVJVoE_qU",
            "spotifyUrl": "[INSERT_SPOTIFY_URL_OR_LEAVE_PENDING]",
            "appleMusicUrl": "[INSERT_APPLE_MUSIC_URL_OR_LEAVE_PENDING]",
            "amazonMusicUrl": "[INSERT_AMAZON_MUSIC_URL_OR_LEAVE_PENDING]"
      },
      "art_banner": "assets/art/the-cross-of-kilmuir-banner.webp",
      "art_square": "assets/art/the-cross-of-kilmuir-cover.webp",
      "art_alt": "On the rain-slicked oak quarterdeck of the armed sailing ship Lord Dunmore approaching dark basalt cliffs crowned by the Cross of Kilmuir in autumn 1779, resolute 57-year-old Flora MacDonald stands unbowed in a dark wool cloak beside a glowing brass storm lantern with her broken left forearm resting in a clean white linen sling, while an open iron-bound sea chest holding her 44-year folded white linen shroud sits beside stationary Border Collie Cuillin.",
      "pillar_badges": [
            "Official Video Out Now",
            "Flora MacDonald (1774–1790)",
            "Moore's Creek Bridge (1776)",
            "44-Year White Linen Shroud",
            "Interactive Archival Chronicle"
      ],
      "tags": [
            "FloraMacDonald",
            "CrossOfKilmuir",
            "IsleOfSkye",
            "MooresCreekBridge",
            "NorthCarolinaHighlanders",
            "LordDunmore1779",
            "FortEdwardNovaScotia",
            "BobMcNair"
      ],
      "quote": "Fold the white linen inside the oak chest\nThrough two broken empires, no harbor of rest\nTen thousand sailed west when the glens bled us dry\nAnd scarce one in a thousand came homeward to Skye\nFrom the Cape Fear pine shadows to Trotternish foam\nTo the Cross of Kilmuir, at last I came home",
      "bards_story": [
            "Everybody knows the song about twenty-four-year-old Flora MacDonald rowing a hunted Stuart prince 'over the sea to Skye' in the summer rain of 1746. What almost nobody in America or Scotland knows—until my good Scottish friend and subscriber Bob McNair (@bobmcnair9234), who previously shared the stories behind 'The Guns of Loch Fyne' and 'James Stewart of the Glens' as well as his own family history that formed 'The Greenock Slate and the Gold Watch,' sent over notes and photographs from Kilmuir—is what happened to Flora twenty-eight winters later. When Dr. Samuel Johnson and James Boswell visited Flora and her husband Allan MacDonald at Kingsburgh House on Skye in September 1773, they were sleeping under the roof of a 51-year-old Highland mother being squeezed dry by soaring clan-chief rack-rents, cattle murrain, and post-Culloden debt. Less than a year later, in August 1774, Scotland's most famous heroine boarded the emigrant ship Baliol at Campbeltown and sailed across the Atlantic to the pine forests of North Carolina.",
            "Bob asked a question that stops every thoughtful student of history dead in their tracks: Why on earth did Scottish Highlanders—whose fathers and brothers had been butchered by British redcoats at Culloden thirty years earlier—fight as Loyalists for King George III in the American Revolution? The answer isn't love for Hanoverian London—it is the sacred gravity of a Highland Oath and the terror of losing a second home. After 1746, pardoned Jacobites and emigrants sailing for royal land grants along North Carolina's Cape Fear River had to swear a solemn oath before God never again to raise steel against the Crown. Barely settled at their new plantation, Killiegrey, on Cheek's Creek in 1775, Allan and son Alexander answered the royal summons in February 1776 and marched with roughly 1,600 Highlanders toward Wilmington—only to charge before dawn on February 27, 1776 onto Moore's Creek Bridge, where Patriot militia had stripped the pine planks, greased the bare log stringers with soft soap and beef tallow, and shattered the column with swivel cannon in three dreadful minutes.",
            "For the next two years, while Allan and Alexander sat locked in Rebel prisons from Halifax, North Carolina to Reading and Philadelphia (before an August 1777 Congressional prisoner exchange sent Allan to British-held New York), 54-year-old Flora bore the storm alone as armed raiders confiscated Killiegrey, plundered her silver, and hauled her before the Committee of Safety. Reuniting with Allan in New York in early 1778, she braved a brutal sub-zero winter beside him at Fort Edward in Windsor, Nova Scotia (1778–1779), where active-duty Captain Allan in the 84th Royal Highland Emigrants had to remain on post while seeing his ailing wife off at Halifax in October 1779 aboard the armed vessel Lord Dunmore. Attacked mid-Atlantic by a French privateer, 57-year-old Flora refused the captain's order to hide below deck, tended wounded sailors in the cannon smoke until the heaving timber snapped her arm, and wryly observed afterward that she had hazarded her life for both the House of Stuart and the House of Hanover—and gained little from either.",
            "Even safe on Skye, the Atlantic claimed two of her five sons at sea in 1781–1782 (Lt. Alexander and Royal Marines Capt. Ranald aboard the captured flagship Ville de Paris), before Allan returned poor from Nova Scotia in 1784 after the 84th disbanded and their youngest son Lt. Col. John MacDonald supported his aging parents in comfort from India. When Flora died at Peinduin on March 5, 1790 at age sixty-seven, over three thousand mourners walked across the moor to Kilmuir Churchyard to lay her beneath the Skye turf wrapped in the one clean white linen sheet she had guarded inside her oak chest for forty-four years—watched over today by a 28-foot Aberdeen granite ringed Celtic Cross, an ancient Christian emblem from Iona older than every denominational divide."
      ],
      "musical_direction": {
            "summary": "Transatlantic Scottish-Appalachian Folk-Rock Ballad in E Minor (lifting into relative G Major choruses) at 74 BPM (06:55).",
            "details": "Anchored by a rich, weathered solo Scottish female mezzo-soprano voice spanning Flora's youth and homecoming, weaving Celtic harp, Cape Fear fiddle, bowed cello, low D tin whistle, bellows-blown Scottish smallpipes, reed harmonium, and fingerpicked acoustic guitar from rain-swept 1746 Skye across North Carolina pine shadows and North Atlantic cannon fire back to Kilmuir headland."
      },
      "pillars_section": {
            "badge": "Interactive Framework I // 3-Pillar Historical Matrix",
            "title": "The Unbroken Highland Oath, Cannon Smoke on the Lord Dunmore & 44 Years of White Linen",
            "intro": "Every verse of 'The Cross of Kilmuir (Flora's Return)' traces the rarely told second half of Flora MacDonald's life (1774–1790) through primary eyewitness accounts, Revolutionary prison and Loyalist records, and Bob McNair's Kilmuir notes."
      },
      "pillars": [
            {
                  "number": "I",
                  "code": "PILLAR I // THE UNBROKEN HIGHLAND OATH (1774–1776)",
                  "title": "Priced Off Skye, Bound by Honour on the Cape Fear",
                  "stat_highlight": "Feb 27, 1776",
                  "stat_sub": "Sailed on Baliol (Aug 1774, age 52) • Killiegrey on Cheek's Creek • 3-min Moore's Creek ambush",
                  "icon": "fa-solid fa-scroll",
                  "summary": "Post-Culloden rack-rents and cattle disease drove 52-year-old Flora and Allan MacDonald from Kingsburgh aboard the emigrant ship Baliol to North Carolina's Cape Fear backcountry—where sworn Oaths of Allegiance bound Highland families to King George III.",
                  "analysis": "Marching with ~1,600 Highlanders toward Wilmington before dawn on February 27, 1776, Allan and son Alexander charged onto Widow Moore's Creek Bridge—only to find the pine planks stripped and bare log stringers greased with soft soap and beef tallow under hidden Patriot swivel cannon.",
                  "lyric_echo": "Folks ask why our men wore King George's red coat / They had sworn on the Word when we stepped on that boat"
            },
            {
                  "number": "II",
                  "code": "PILLAR II // EXILE, NOVA SCOTIA & CANNON SMOKE (1776–1779)",
                  "title": "Two Years Alone, Fort Edward Snow & The Lord Dunmore",
                  "stat_highlight": "Broken Arm on Deck",
                  "stat_sub": "Killiegrey confiscated • Allan exchanged Aug 1777 • Fort Edward 84th Regt • Oct 1779 French privateer",
                  "icon": "fa-solid fa-anchor",
                  "summary": "While Allan endured ~18 months of Rebel imprisonment before his August 1777 Congressional exchange to New York, Flora stood unbowed before the Committee of Safety as raiders stripped Killiegrey—guarding her white linen sheet inside her oak chest.",
                  "analysis": "After enduring a brutal winter beside active-duty Captain Allan at Fort Edward in Windsor, Nova Scotia, 57-year-old Flora sailed home from Halifax in October 1779 aboard the Lord Dunmore—refusing to go below during a French privateer broadside until the heaving deck snapped her left arm.",
                  "lyric_echo": "The captain cried get every woman below / I stood in my cloak and I answered him no"
            },
            {
                  "number": "III",
                  "code": "PILLAR III // THE LINEN SHROUD & KILMUIR CROSS (1780–1790)",
                  "title": "The Rare Emigrant Who Came Home to Skye",
                  "stat_highlight": "44-Yr White Linen",
                  "stat_sub": "Allan returned 1784 • Died Mar 5, 1790 (3,000+ mourners) • 28-ft Aberdeen Granite Celtic Cross",
                  "icon": "fa-solid fa-landmark",
                  "summary": "Ten thousand Highlanders sailed west when the glens bled dry, and scarce one in a thousand ever returned to Skye. Supported in old age by youngest son Lt. Col. John MacDonald from India, Flora and Allan shared six final quiet winters together.",
                  "analysis": "On March 5, 1790, over 3,000 mourners walked behind Flora's coffin wrapped in her 44-year folded linen sheet to Kilmuir Churchyard—crowned today by a 28-foot Aberdeen granite ringed Celtic Cross symbolizing early Iona Gaelic Christianity older than every sectarian divide.",
                  "lyric_echo": "Where a ringed Christian cross of grey granite will stand / Older than factions that divide up this land"
            }
      ],
      "clean_lyrics_stanzas": [
            "[Spoken Intro]\nFolks still sing of the summer rain in forty-six, when I was twenty-four and rowed a hunted prince over the sea to Skye.\nAlmost nobody remembers what came twenty-eight winters later, when Highland rents drove Allan and me across the ocean at fifty-two, carrying one folded white linen sheet to North Carolina, and through cannon smoke home again.",
            "[Verse 1]\nWe survived the red heather, then factors raised rent\nTill our silver was gone and our cattle were spent\nAt fifty-two summers from Campbeltown quay\nWe boarded the Baliol for the Carolina sea\nFolks ask why our men wore King George's red coat\nThey had sworn on the Word when we stepped on that boat\nBefore dawn at Moore's Creek rebels stripped every plank\nGreased the stringers with tallow and fired from the bank\nThree minutes of grape shot tore Killiegrey's dream\nAnd they marched my dear Allan in chains from that stream",
            "[Chorus]\nFold the white linen inside the oak chest\nThrough two broken empires, no harbor of rest\nTen thousand sailed west when the glens bled us dry\nAnd scarce one in a thousand came homeward to Skye\nFrom the Cape Fear pine shadows to northern white foam\nKeep the sheet for my burying, carry me home\nCarry me home",
            "[Verse 2]\nTwo winters I walked through a plundered pine hall\nWhile Allan lay locked behind Philadelphia's wall\nArmed horsemen rode up to our Killiegrey door\nTook the silver and deed, left me naught on the floor\nThey summoned me in for a rebel decree\nI stood in my shawl and I bent not a knee\nKept my white linen shroud through the Nova Scotia snow\nTill Allan whispered sail before winter lays you low",
            "[Chorus]\nFold the white linen inside the oak chest\nThrough two broken empires, no harbor of rest\nTen thousand sailed west when the glens bled us dry\nAnd scarce one in a thousand came homeward to Skye\nFrom the Cape Fear pine shadows to northern white foam\nTo the Cross of Kilmuir, oh carry me home",
            "[Verse 3]\nIn October of seventy-nine on the main\nThe good ship Lord Dunmore rode into the rain\nWhen a fast French privateer ran cannon ports wide\nAnd hammered iron shot through our splintering side\nThe captain cried get every woman below\nI stood in my cloak and I answered him no\nI tended the wounded till timbers gave way\nAnd snapped my left arm in the smoke and the spray\nI risked my young neck for the Stuart's lost name\nRisked my bones for King George, and they paid me the same",
            "[Bridge]\nIn eighty-four Allan came poor from the west\nSix quiet grey winters we leaned on our rest\nWhen my last breath is drawn in the March-bitten heather\nWrap me deep in the sheet that I kept through all weather\nWhere a ringed Christian cross of grey granite will stand\nOlder than factions that divide up this land\nOlder than every divide",
            "[Chorus]\nFold the white linen inside the oak chest\nThrough two broken empires, at last I found rest\nTen thousand sailed west when the glens bled us dry\nYet I made it back through the storm to old Skye\nFrom the Cape Fear pine shadows to Trotternish foam\nTo the Cross of Kilmuir, at last I came home",
            "[Spoken Outro]\nFour thousand miles out, and four thousand miles home...\nJust six feet of Skye earth above the wild Minch, where courage and fidelity are remembered with honour."
      ],
      "copyright_notice": "© 2026 The Shady River Bard / Shady River Homestead LLC. All rights reserved."
},

    // =========================================================================
    // SINGLE 12: THE RAZOR AND THE PSALM (THE CHRISTMAS TRUCE)
    // Permalink: https://theshadyriverbard.com/singles/the-razor-and-the-psalm/
    // =========================================================================
    {
      "id": "the-razor-and-the-psalm",
      "slug": "the-razor-and-the-psalm",
      "permalink": "https://theshadyriverbard.com/singles/the-razor-and-the-psalm/",
      "relative_url": "the-razor-and-the-psalm/",
      "number": 12,
      "number_padded": "12",
      "badge": "STANDALONE SINGLE 12 // DEC 25, 1914 – JAN 3, 1915 • 6TH GORDON HIGHLANDERS, FLEURBAIX",
      "card_badge": "Single #12 • Premiering Christmas Day",
      "key_tempo_badge": "Key of E Minor // 86 BPM Stoic Scottish Highland War-Pipe Ballad",
      "key": "E Minor",
      "bpm": 86,
      "duration": "06:49",
      "release_year": 2026,
      "release_date_display": "Premiering Christmas Day — December 25, 2026",
      "release_status": "Official Music Video Premiering Christmas Day, Dec 25, 2026",
      "hasHistoryBook": true,
      "historyBookTitle": "The Razor and the Psalm (The Christmas Truce) Interactive Historical Chronicle (1914–1915)",
      "title": "The Razor and the Psalm (The Christmas Truce)",
      "title_accent_split": [
            "The Razor and the",
            "Psalm"
      ],
      "subtitle": "Ten Days at Fleurbaix (Dec 25, 1914 – Jan 3, 1915): The 6th Gordon Highlanders, No Man's Land Barbers, Bilingual Psalm 23, and Sixty Final Quiet Minutes",
      "location": "Keith & Buckie (Banffshire) • Aberdeen • Fleurbaix & Sailly-sur-la-Lys, French Flanders",
      "genre": "Stoic Scottish Highland Folk-Rock & War-Pipe Historical Ballad (Weathered Scottish Male Baritone, Great Highland Bagpipes, Muted Military Snare, Bowed Cello, Scottish Fiddle & Acoustic Guitar)",
      "thesis": "Left to the Banffshire ploughmen and the pre-war German barbers shivering fifty yards apart in the Flanders clay, nobody would have pulled a trigger again—until two captains stood in the frozen cabbages with misaligned pocket watches, shook hands on sixty last quiet minutes, and let the pipes of war call them back to an empire's schedule.",
      "thesis_attribution": "— Historical Thesis • 6th Battalion, Gordon Highlanders (Dec 25, 1914 – Jan 3, 1915, Fleurbaix, France)",
      "dedication": "Inspired and shaped by longtime Scottish supporter and historian Bob McNair—who shared both the regimental accounts of the 1914 Scottish Christmas Truce and the Highland insight on the war-pipes ('if it has to be, it has to be') at the heart of the chorus.",
      "telemetry": [
            {
                  "label": "Truce Duration",
                  "value": "10 Days (Dec 25–Jan 3)",
                  "color_cls": "text-amber-400"
            },
            {
                  "label": "Buried Side by Side",
                  "value": "~100 Fallen Soldiers",
                  "color_cls": "text-rose-400"
            },
            {
                  "label": "Watch Difference",
                  "value": "~2 Hours (Berlin/GMT)",
                  "color_cls": "text-retinal-400"
            },
            {
                  "label": "Final Agreed Peace",
                  "value": "60 Quiet Minutes",
                  "color_cls": "text-emerald-400"
            }
      ],
      "hero_art_caption_label": "Dec 26–31, 1914 • No Man's Land Outside Fleurbaix, French Flanders",
      "hero_art_caption_title": "A 6th Gordon Highlander Shaved by a Pre-War German Barber Beside Witness Dog Bran",
      "media": {
            "youtubeVideoUrl": "",
            "comingSoonBadge": "Premiering Dec 25",
            "comingSoonLabel": "Official 24fps Cinema Music Video Premiering Christmas Day, December 25, 2026",
            "spotifyUrl": "[INSERT_SPOTIFY_URL_OR_LEAVE_PENDING]",
            "appleMusicUrl": "[INSERT_APPLE_MUSIC_URL_OR_LEAVE_PENDING]",
            "amazonMusicUrl": "[INSERT_AMAZON_MUSIC_URL_OR_LEAVE_PENDING]"
      },
      "art_banner": "assets/art/the-razor-and-the-psalm-banner.webp",
      "art_square": "assets/art/the-razor-and-the-psalm-cover.webp",
      "art_alt": "In a frosted December 1914 Flanders cabbage patch, a 6th Gordon Highlander sits calmly on an upturned wooden ammunition crate with white shaving lather on his jaw as a pre-war German barber in field-grey holds an open steel straight razor gently to his cheek, watched over by Border Collie Bran beside a glowing iron trench lantern and a distant Highland piper.",
      "pillar_badges": [
            "Premiering Christmas Day (Dec 25)",
            "6th Gordon Highlanders (1914–1915)",
            "Bilingual Psalm 23",
            "No Man's Land Barbers",
            "Highland War-Pipes"
      ],
      "tags": [
            "ChristmasTruce1914",
            "GordonHighlanders",
            "Fleurbaix1914",
            "RevJohnEsslemontAdams",
            "CaptainJamesDawson",
            "GreatHighlandBagpipes",
            "FlowersOfTheForest",
            "TheBlackBear",
            "BobMcNair"
      ],
      "quote": "Oh the pipes were never made for peace, they are instruments of war\nThey raise the hair along your neck for what still waits before\nWith a razor at an open throat and a bonnet card for a cigar\nTen winter days we held the line beneath a quiet star\nNot raging at the lad in grey, just resigned and cold to see\nWhen the Highland drones begin to hum, what has to be must be",
      "bards_story": [
            "Almost everyone knows the commercialized postcard version of the 1914 Christmas Truce—a quick kickabout with a tin can or football in the frost before the guns started up again on Boxing Day. When longtime Scottish supporter Bob McNair sent me a set of regimental accounts from December 1914, I went digging into the battalion diaries of the 6th Gordon Highlanders near Fleurbaix in French Flanders—and uncovered a ten-day micro-history far stranger, deeper, and more human than any holiday myth.",
            "The men of the 6th Gordons were Territorial ploughboys, farmhands, crofters, and fishermen from rural Banffshire and West Aberdeenshire—Keith, Buckie, Banff, Dufftown, and Huntly. After a costly attack on December 18 left roughly one hundred British and German dead unburied in a flooded cabbage patch barely fifty yards wide, 49-year-old Aberdeen volunteer chaplain Rev. John Esslemont Adams climbed unarmed out of the trenches on Christmas morning to arrange a joint burial ceasefire. At 4:00 PM in winter dusk, both armies stood bareheaded across a dividing ditch while Rev. Adams read Psalm 23 in English and a young German divinity student answered in German ('Der Herr ist mein Hirte'), ending with a bonnet prayer card traded for a German major's cigar.",
            "While fighting resumed elsewhere by Boxing Day dusk, the 6th Gordons' peace held for ten full days. Discovering pre-war barbers among the opposing German riflemen, Highlanders sat on upturned crates in No Man's Land and tilted their bare throats back to open steel straight razors. On New Year's Day, the Scots walked out again with brown envelopes of developed photographs they had snapped of the German soldiers on Christmas afternoon—before a reluctant German officer met Captain James Dawson on January 3, 1915, discovered their Berlin and Greenwich pocket watches sat nearly two hours apart, and shook hands on sixty final quiet minutes.",
            "After hearing an early major-key draft on December 10, 2026, Bob McNair gave me the exact insight that unlocked the soul of the finished E Minor song: the Great Highland bagpipes were never parlor instruments—they are instruments of war, raising the hair along the back of your neck not with anger, but with a cold, stoic resignation to walk toward whatever waits when the hour runs out ('if it has to be, it has to be')."
      ],
      "musical_direction": {
            "summary": "Stoic Scottish Highland Folk-Rock & War-Pipe Historical Ballad in E Minor at 86 BPM (06:49).",
            "details": "Stripped of all major-key Irish session triggers in favor of Great Highland war-pipes (low drone + haunting chanter), muted Scottish military snare, fingerpicked and palm-muted guitars, deep bowed cello, and mournful Scottish fiddle—threading the funeral lament 'The Flowers o' the Forest' alongside the roaring barracks march-off 'The Black Bear' through a hushed pocket-watch ticking outro."
      },
      "pillars_section": {
            "badge": "Interactive Framework I // 3-Pillar Historical Matrix",
            "title": "The Psalm, The Straight Razor & Sixty Final Quiet Minutes",
            "intro": "Every verse of 'The Razor and the Psalm (The Christmas Truce)' follows the verified ten-day truce of Scotland's 6th Battalion, Gordon Highlanders near Fleurbaix (Dec 25, 1914 – Jan 3, 1915)."
      },
      "pillars": [
            {
                  "number": "I",
                  "code": "PILLAR I // CHRISTMAS DAY BURIAL (DEC 25, 1914)",
                  "title": "Rev. Esslemont Adams & Bilingual Psalm 23",
                  "stat_highlight": "~100 Dead Buried",
                  "stat_sub": "49yo Aberdeen Chaplain • 4:00 PM Ditch Service • Prayer Card for German Major's Cigar",
                  "icon": "fa-solid fa-book-bible",
                  "summary": "Following a costly Dec 18 attack that left roughly 100 British and German soldiers unburied in a flooded cabbage patch fifty yards wide, Rev. John Esslemont Adams climbed out unarmed on Christmas morning to arrange a joint burial.",
                  "analysis": "At 4:00 PM in winter dusk, tartan and field-grey lined opposite banks of a ditch while Adams read Psalm 23 in English and a German divinity student answered in German ('Der Herr ist mein Hirte').",
                  "lyric_echo": "At four o'clock our padre read, The Lord shall shepherd me / Der Herr ist mein Hirte came a student's German plea"
            },
            {
                  "number": "II",
                  "code": "PILLAR II // TEN UNBROKEN DAYS (DEC 26 – JAN 1)",
                  "title": "Open Straight Razors & New Year's Day Photographs",
                  "stat_highlight": "10 Winter Days",
                  "stat_sub": "Pre-War German Barbers in No Man's Land • Developed Prints Handed Over Jan 1, 1915",
                  "icon": "fa-solid fa-handshake",
                  "summary": "While most sectors returned to gunfire by Boxing Day dusk, the 6th Gordons' peace held unbroken for ten days—long enough for Highlanders to sit on ammo crates for open straight-razor shaves from German barbers.",
                  "analysis": "On New Year's morning, Scottish soldiers walked back out with brown envelopes of developed Christmas photographs so the German troops opposite could keep proof of that brief human hour.",
                  "lyric_echo": "White lather on his weathered jaw, bare throat tilted high / Clean-shaven by an enemy beneath a winter sky"
            },
            {
                  "number": "III",
                  "code": "PILLAR III // JANUARY 3 & THE WAR-PIPES",
                  "title": "Two Misaligned Pocket Watches & What Has to Be",
                  "stat_highlight": "60 Quiet Minutes",
                  "stat_sub": "Capt. James Dawson ('D' Coy) • Berlin vs. GMT Watches • Bob McNair's War-Pipes Insight",
                  "icon": "fa-solid fa-clock",
                  "summary": "When High Command ordered hostilities resumed on January 3, 1915, Captain James Dawson and a reluctant German officer found their Berlin and London pocket watches set two hours apart—and shook hands on one last hour.",
                  "analysis": "When the high warning shot cracked into the clouds, the Highland drones rose not in rage, but in the neck-hair-raising stoicism Bob McNair described: 'If it has to be, it has to be.'",
                  "lyric_echo": "Not raging at the lad in grey, just resigned and cold to see / When the Highland drones begin to hum, what has to be must be"
            }
      ],
      "clean_lyrics_stanzas": [
            "[Verse 1]\nYoung ploughmen out of Keith and fishers off the Buckie shore\nStood knee-deep in the Flanders clay outside Fleurbaix at war\nJust fifty yards of frozen mud to dark grey German wire\nWhere a hundred fallen brothers lay since the eighteenth under fire\nNo stretcher team could reach them through the drowned green cabbage rows\nTill Esslemont at forty-nine stepped unarmed through the snows",
            "[Verse 2]\nOur preacher out of Aberdeen held up an empty palm\nAnd tartan kilts and coats of grey stepped down into the calm\nSide by side we laid a hundred brothers in the clay\nWhile a lone pipe wept The Flowers o' the Forest far away\nAt four o'clock our padre read, The Lord shall shepherd me\nDer Herr ist mein Hirte came a student's German plea",
            "[Chorus]\nOh the pipes were never made for peace, they are instruments of war\nThey raise the hair along your neck for what still waits before\nWith a razor at an open throat and a bonnet card for a cigar\nTen winter days we held the line beneath a quiet star\nNot raging at the lad in grey, just resigned and cold to see\nWhen the Highland drones begin to hum, what has to be must be",
            "[Verse 3]\nMost trenches down the Western Front went back to lead and smoke\nBefore the dusk of Boxing Day, yet ours remained unbroke\nTurned out among their riflemen stood barbers trained by trade\nSo a Gordon sat upon a crate beneath an open blade\nWhite lather on his weathered jaw, bare throat tilted high\nClean-shaven by an enemy beneath a winter sky",
            "[Verse 4]\nOn New Year's morn we met again with envelopes in hand\nTo pass out printed photographs we took across the land\nFor one brief hour the lads laughed bright as marching off the square\nHalf ready to kick up the mud and step the old Black Bear\nWe tucked those faces in our wool against each beating chest\nProof nobody down in that ditch wished death upon the rest",
            "[Chorus]\nOh the pipes were never made for peace, they are instruments of war\nThey raise the hair along your neck for what still waits before\nWith a razor at an open throat and a bonnet card for a cigar\nTen winter days we held the line beneath a quiet star\nNot raging at the lad in grey, just resigned and cold to see\nWhen the Highland drones begin to hum, what has to be must be",
            "[Bridge]\nFar back in warm chateaux the generals signed the stern decree\nNo crown can rule when soldiers see who stands across the lee\nOne tune to dance us back to camp, one lament for the dead\nAnd a slow chill climbing up the spine for the iron road ahead",
            "[Verse 5]\nOn the third of January out walked their officer in rime\nTo warn our Captain Dawson that high command had called the time\nThey drew two brass pocket watches out, two hours out of line\nBerlin and London could not even share one clock's design\nSo they shook hands on sixty quiet minutes left to bide\nSaluted in the cabbage rows and walked back to their side",
            "[Outro]\nSixty slow minutes ticking down across the frozen clay\nWith Christmas pictures pressed inside the tartan and the grey\nThen one high warning rifle shot cracked out into the cloud\nAnd the piper set the chanter to his shoulder cold and proud\nKeep your head down, boys\nIf it has to be, it has to be"
      ],
      "copyright_notice": "© 2026 The Shady River Bard / Shady River Homestead LLC. All rights reserved."
},

    // =========================================================================
    // SINGLE 13: NINE MEN ON THE HARDANGERVIDDA (GROUSE IN THE BLIZZARD)
    // Permalink: https://theshadyriverbard.com/singles/nine-men-on-the-hardangervidda/
    // =========================================================================
    {
      "id": "nine-men-on-the-hardangervidda",
      "slug": "nine-men-on-the-hardangervidda",
      "permalink": "https://theshadyriverbard.com/singles/nine-men-on-the-hardangervidda/",
      "relative_url": "nine-men-on-the-hardangervidda/",
      "number": 13,
      "number_padded": "13",
      "badge": "STANDALONE SINGLE 13 // OCT 1942 – MAR 1943 • OPERATION GROUSE & GUNNERSIDE, NORWAY",
      "card_badge": "Single #13 • Coming Soon",
      "key_tempo_badge": "Key of E Minor (Dorian) // 88 BPM Norwegian Dark-Folk Rock Stomp",
      "key": "E Minor (Dorian)",
      "bpm": 88,
      "duration": "05:49",
      "release_year": 2026,
      "release_date_display": "Coming Soon",
      "release_status": "Official Music Video Coming Soon",
      "hasHistoryBook": true,
      "historyBookTitle": "Nine Men on the Hardangervidda Interactive Historical Chronicle (1942–1943)",
      "practice_url": "../practice.html?album=singles&song=nine-men-on-the-hardangervidda",
      "title": "Nine Men on the Hardangervidda",
      "title_accent_split": [
            "Nine Men on the",
            "Hardangervidda"
      ],
      "subtitle": "Operation Grouse & Gunnerside (Oct 1942 – Mar 1943, Telemark, Norway): Four Months Eating Reindeer Moss at -30°C, the 600-Foot Måna Gorge, Watchman Gustav Johansen's Spectacles, and Zero Shots Fired",
      "location": "Hardangervidda Plateau • Svensbu Hut • Måna River Gorge & Vemork (Rjukan, Telemark, Norway) • Swedish Border",
      "genre": "Norwegian Dark-Folk Rock Stomp (Hardanger Fiddle, Willow Overtone Flute, Tagelharpa, Reindeer-Hide Frame Drum, Scandinavian Baritone & Crystalline Nordic Folk-Soprano)",
      "thesis": "Before nine Norwegian ski commandos could slip inside Vemork and drain half a ton of Nazi heavy water into the Måna River without firing a single fatal shot, four starving sons of Rjukan spent four minus-thirty-degree Arctic months scraping bitter reindeer moss off frozen granite—and paused with their charges coiled to find an elderly night watchman's lost eyeglasses.",
      "thesis_attribution": "— Historical Thesis • Operation Grouse / Swallow & Operation Gunnerside • Hardangervidda & Vemork, Telemark, Norway (1942–1943)",
      "dedication": "Dedicated to the ten Norwegian commandos of Operation Grouse/Swallow and Operation Gunnerside, to resident Rjukan agent Einar Skinnarland, and to night watchman Gustav Johansen—ordinary Norwegians who proved you can stop an empire's darkest weapon without forfeiting your humanity.",
      "telemetry": [
            {
                  "label": "Arctic Winter Exile",
                  "value": "4 Months (-30°C)",
                  "color_cls": "text-amber-400"
            },
            {
                  "label": "Måna Gorge Wall",
                  "value": "600 ft (200m) Ice",
                  "color_cls": "text-sky-400"
            },
            {
                  "label": "Heavy Water Lost",
                  "value": "~500 kg • 0 Shots",
                  "color_cls": "text-retinal-400"
            },
            {
                  "label": "Ski Escape",
                  "value": "250 Mi to Sweden",
                  "color_cls": "text-emerald-400"
            }
      ],
      "hero_art_caption_label": "Night of Feb 27–28, 1943 • Rim of the 600-Foot Måna River Gorge",
      "hero_art_caption_title": "Nine White-Parka Ski Commandos & Silent Witness Trygve Above Vemork's Glowing Powerhouse Windows",
      "media": {
            "youtubeVideoUrl": "",
            "comingSoonBadge": "Coming Soon",
            "comingSoonLabel": "Official 24fps Cinema Music Video Coming Soon",
            "spotifyUrl": "[INSERT_SPOTIFY_URL_OR_LEAVE_PENDING]",
            "appleMusicUrl": "[INSERT_APPLE_MUSIC_URL_OR_LEAVE_PENDING]",
            "amazonMusicUrl": "[INSERT_AMAZON_MUSIC_URL_OR_LEAVE_PENDING]"
      },
      "art_banner": "assets/art/nine-men-on-the-hardangervidda-banner.webp",
      "art_square": "assets/art/nine-men-on-the-hardangervidda-cover.webp",
      "art_alt": "Along the snow-corniced granite cliff rim of the 600-foot Måna River gorge in February 1943, nine Norwegian ski commandos in white snow-parkas and wooden hickory skis crouch beside Norwegian Elkhound Trygve above Vemork's glowing copper-amber hydroelectric powerhouse windows.",
      "pillar_badges": [
            "Coming Soon",
            "International Singles Vol. 1",
            "4 Months on Reindeer Moss",
            "600-ft Måna Gorge",
            "Zero Shots Fired"
      ],
      "tags": [
            "OperationGunnerside",
            "OperationGrouse",
            "Hardangervidda",
            "VemorkHeavyWater",
            "JoachimRonneberg",
            "RjukanNorway",
            "NordicFolkRock",
            "HardangerFiddle",
            "TrygveElkhound"
      ],
      "quote": "Nine men in the blizzard, ghosts against the white!\nHardangervidda!\nSix hundred feet down the gorge at dead of night!\nFour months eating moss on a frozen mountain floor\nTo drown the heavy water beneath the turbine roar!\nNot a shot was fired! Not a word was said!\nZero shots in the snow!\nNine men in the blizzard, where no guard would tread!",
      "bards_story": [
            "Before nine Norwegian commandos could slip inside the Nazi-guarded Vemork hydroelectric plant on the night of February 27–28, 1943 and destroy the heavy water needed for a German atomic reactor, four young men from Rjukan—Jens-Anton Poulsson, Arne Kjelstrup, Knut Haugland, and Claus Helberg—had to survive four brutal Arctic winter months stranded on the treeless Hardangervidda plateau.",
            "Cut off after British glider troops crashed in a November storm and hunted in minus-thirty-degree blizzards, they stayed alive inside a snow-buried mountain hut called Svensbu by scraping bitter reindeer moss off frozen granite until a single Christmas Eve reindeer saved them from starvation, while Haugland warmed frozen wet-cell batteries inside sleeping bags to keep their bare-handed Morse radio link to London alive.",
            "Joined in February by twenty-three-year-old Joachim Rønneberg and five Gunnerside skiers (leaving Haugland up on the plateau by the radio while nine men descended the canyon), the raiders scaled the sheer six-hundred-foot icy gorge of the Måna River that German guards deemed unclimbable, paused with their charges set to help elderly Norwegian night watchman Gustav Johansen find his misplaced eyeglasses, drained half a ton of heavy water into the river beneath the roar of the turbines without firing a single fatal shot, left a British submachine gun behind to spare local villagers from reprisal, and skied two hundred and fifty miles across the mountains into neutral Sweden."
      ],
      "musical_direction": {
            "summary": "Norwegian Dark-Folk Rock Stomp in Dorian-inflected E minor at 88 BPM (05:49).",
            "details": "Opens with a hushed Norwegian baritone spoken cold open over glacial cello and willow overtone flute (seljefløyte), erupting into a whistleable double-stop Hardanger fiddle (Hardingfele) hook, reindeer-hide Nordic frame drum stomp, bowed tagelharpa, Scandinavian male baritone, crystalline Norwegian female folk-soprano, and thunderous brotherhood chorus."
      },
      "pillars_section": {
            "badge": "Interactive Framework I // 3-Pillar Historical Matrix",
            "title": "Arctic Survival, Moral Restraint & 250 Miles to Freedom",
            "intro": "Every verse of 'Nine Men on the Hardangervidda' follows the verified winter survival and heavy-water sabotage epic of Operation Grouse and Operation Gunnerside (Oct 1942 – Mar 1943)."
      },
      "pillars": [
            {
                  "number": "I",
                  "code": "PILLAR I // SVENSBU SURVIVAL (OCT 1942 – FEB 1943)",
                  "title": "Four Months Eating Reindeer Moss at -30°C",
                  "stat_highlight": "4 Arctic Months",
                  "stat_sub": "Poulsson, Kjelstrup, Helberg & Haugland • Svensbu Hut • Bare-Handed Morse",
                  "icon": "fa-solid fa-snowflake",
                  "summary": "After British gliders crashed in November 1942 (Operation Freshman), four local Rjukan youths refused to abandon the mountain—surviving minus-thirty-degree blizzards on boiled reindeer moss and a single Christmas reindeer.",
                  "analysis": "Wireless wizard Knut Haugland slept with wet-cell batteries inside his sleeping bag and tapped bare-handed Morse updates to London so his radio 'fist' stayed unmistakable.",
                  "lyric_echo": "They scraped the bitter reindeer moss off granite under crusted snow / While Haugland tapped his freezing key to keep the London wire aglow!"
            },
            {
                  "number": "II",
                  "code": "PILLAR II // THE 600-FT GORGE & CELLAR PAUSE",
                  "title": "Pausing by Coiled Charges for Watchman Johansen's Glasses",
                  "stat_highlight": "30-Second Fuse",
                  "stat_sub": "600-ft (200m) Ice Gorge • 18 Heavy-Water Cells • Gustav Johansen's Spectacles",
                  "icon": "fa-solid fa-glasses",
                  "summary": "Leaving Haugland by the plateau radio, nine skiers descended and climbed the 'unclimbable' 600-foot Måna River ice gorge and crawled an overhead cable duct into Vemork's heavy-water basement.",
                  "analysis": "With Nobel 808 explosives laced around all 18 stainless cells and German sentries yards away, Joachim Rønneberg paused to find and return 62-year-old caretaker Gustav Johansen's lost eyeglasses before trimming the fuses to 30 seconds.",
                  "lyric_echo": "With charges coiled around the tanks, they paused to find the old man's glass! / Trimmed down the fuse to thirty ticks and pushed him safely up the pass!"
            },
            {
                  "number": "III",
                  "code": "PILLAR III // ZERO SHOTS & 250-MILE SKI",
                  "title": "The Deliberate British Gun & Escape to Neutral Sweden",
                  "stat_highlight": "250 Mi on Skis",
                  "stat_sub": "~500 kg D2O Destroyed • 0 Shots Fired • All 10 Commandos Survived WWII",
                  "icon": "fa-solid fa-person-skiing-nordic",
                  "summary": "Roaring turbines masked the blast as half a ton of heavy water drained harmlessly into the Måna River without a single shot fired. Leaving a British Thompson gun behind shielded Rjukan civilians from reprisal.",
                  "analysis": "While 3,000 Wehrmacht soldiers hunted empty snowdrifts, five raiders skied 250 miles (400 km) in full British uniform across the winter mountains to Sweden—and all ten men survived the war.",
                  "lyric_echo": "They left a British gun behind to spare Rjukan from the pain! / While five men skied two hundred fifty miles to Sweden and their rest!"
            }
      ],
      "clean_lyrics_stanzas": [
            "[Spoken Intro]\nSix hundred feet of vertical ice above a frozen river gorge.\nThirty degrees below zero on the Hardangervidda.\nAnd four starving Norwegians scraping reindeer moss off the granite, so the world would never see a Nazi sun.",
            "[Verse 1]\nFour sons of Rjukan dropped in white\nWhen the autumn gliders fell\nStranded inside the Svensbu hut\nIn a thirty-below winter hell!\nThey scraped the bitter reindeer moss\nOff granite under crusted snow\nWhile Haugland tapped his freezing key\nTo keep the London wire aglow!",
            "[Verse 2]\nOne bull reindeer on Christmas Eve\nKept four hollow men alive\nTill Rønneberg came through the gale\nWith plastic charges and his five!\nTen brothers met inside the storm\nLeft Haugland by the radio wire\nWhile nine men waxed their wooden skis\nTo kill an empire's wicked fire!",
            "[Pre-Chorus]\nHigh above the mined suspension bridge\nWhere German searchlights swept the snow\nNine white parkas gripped the icy cliff\nWhere no living guard would go!",
            "[Chorus]\nNine men in the blizzard, ghosts against the white!\nHardangervidda!\nSix hundred feet down the gorge at dead of night!\nFour months eating moss on a frozen mountain floor\nTo drown the heavy water beneath the turbine roar!\nNot a shot was fired! Not a word was said!\nZero shots in the snow!\nNine men in the blizzard, where no guard would tread!",
            "[Verse 3]\nThrough narrow iron cable ducts\nWhere eighteen steel cylinders hum\nOld Johansen searched his cellar desk\nWith trembling fingers cold and numb\nWith charges coiled around the tanks\nThey paused to find the old man's glass!\nTrimmed down the fuse to thirty ticks\nAnd pushed him safely up the pass!",
            "[Chorus]\nNine men in the blizzard, ghosts against the white!\nHardangervidda!\nSix hundred feet down the gorge at dead of night!\nFour months eating moss on a frozen mountain floor\nTo drown the heavy water beneath the turbine roar!\nNot a shot was fired! Not a word was said!\nZero shots in the snow!\nNine men in the blizzard, where no guard would tread!",
            "[Bridge]\nOne muffled thump beneath the floor!\nHalf a ton ran down the drain!\nThey left a British gun behind\nTo spare Rjukan from the pain!\nThree thousand soldiers hunted ghosts\nAcross the blinding winter crest\nWhile five men skied two hundred fifty miles\nTo Sweden and their rest!",
            "[Chorus]\nNine men in the blizzard, ghosts against the white!\nHardangervidda!\nSix hundred feet down the gorge at dead of night!\nFour months eating moss on a frozen mountain floor\nTo drown the heavy water beneath the turbine roar!\nNot a shot was fired! Not a word was said!\nZero shots in the snow!\nNine men in the blizzard, where no guard would tread!",
            "[Outro]\nNine men in the blizzard\nHardangervidda\nGhosts against the white",
            "[Spoken Outro]\nFebruary twenty-eighth, nineteen forty-three.\nHalf a ton of heavy water drained into the Måna River without a single fatal shot.\nThey paused with the charges set to find an old watchman's glasses.\nAnd skied two hundred and fifty miles across the mountains into freedom."
      ],
      "copyright_notice": "© 2026 The Shady River Bard / Shady River Homestead LLC. All rights reserved."
},

    // =========================================================================
    // SINGLE 14: THE BOATMEN OF BALTIMORE (THE NIGHT THE OARS WENT SILENT)
    // Permalink: https://theshadyriverbard.com/singles/the-boatmen-of-baltimore/
    // =========================================================================
    {
      "id": "the-boatmen-of-baltimore",
      "slug": "the-boatmen-of-baltimore",
      "permalink": "https://theshadyriverbard.com/singles/the-boatmen-of-baltimore/",
      "relative_url": "the-boatmen-of-baltimore/",
      "number": 14,
      "number_padded": "14",
      "badge": "STANDALONE SINGLE 14 // JUNE 20, 1631 • THE SACK OF BALTIMORE, WEST CORK, IRELAND",
      "card_badge": "Single #14 • Out Now",
      "key_tempo_badge": "Key of D Minor // 74 BPM Nocturnal Maritime Celtic Folk-Rock Duet",
      "key": "D Minor",
      "bpm": 74,
      "duration": "06:10",
      "release_year": 2026,
      "release_date_display": "December 18, 2026 (12/18/2026)",
      "release_status": "Official Audio & Music Video Out Now",
      "hasHistoryBook": true,
      "historyBookTitle": "The Boatmen of Baltimore (The Night the Oars Went Silent) Interactive Historical Chronicle (1631–1646)",
      "practice_url": "../practice.html?album=singles&song=the-boatmen-of-baltimore",
      "title": "The Boatmen of Baltimore",
      "title_accent_split": [
            "The Boatmen of",
            "Baltimore"
      ],
      "subtitle": "June 20, 1631 – 1646 (Baltimore & Skibbereen, West Cork to Algiers): Canvas-Muffled Oars at 2:00 AM, 107 Villagers Stolen Before Dawn, Idle Royal Warships at Kinsale, and the Two Women Who Came Home Fifteen Winters Later",
      "location": "Baltimore Cove & Skibbereen (West Cork) • Kinsale Harbor • Algiers, North Africa",
      "genre": "Nocturnal Maritime Celtic Folk-Rock Duet (Irish Storyteller Baritone, Haunting Irish Female Mezzo-Soprano, 8-String Irish Bouzouki, Low D Whistle, Fiddle, Cello & Muffled Bodhrán)",
      "thesis": "At two in the morning on the shortest summer night of 1631, corsairs wrapped coarse canvas around their oars and carried 107 villagers out of Baltimore Cove while Royal Navy warships slept forty miles up the coast in Kinsale. One musket and one neighbor's alarm drum saved the upper town—yet fifteen winters passed before ransom silver reached Algiers, and only two women ever saw Ireland again.",
      "thesis_attribution": "— Historical Thesis • The Sack of Baltimore (June 20, 1631) & Edmond Cason's 1646 Redemption Roll",
      "dedication": "Dedicated to the 107 men, women, and children taken from Baltimore, West Cork on June 20, 1631—especially Joan Broadbrook, Ellen Hawkins, William Gunter's seven lost sons, and the ordinary neighbors who beat a lone warning drum in the dark when empires looked away.",
      "telemetry": [
            {
                  "label": "The Raid",
                  "value": "June 20, 1631 (2 AM)",
                  "color_cls": "text-amber-400"
            },
            {
                  "label": "Souls Abducted",
                  "value": "107 (51 Children)",
                  "color_cls": "text-rose-400"
            },
            {
                  "label": "Wait for Ransom",
                  "value": "15 Winters (1646)",
                  "color_cls": "text-retinal-400"
            },
            {
                  "label": "Returned Home",
                  "value": "Only 2 Women",
                  "color_cls": "text-emerald-400"
            }
      ],
      "hero_art_caption_label": "2:00 AM, June 20, 1631 • Baltimore Cove Slipway, West Cork",
      "hero_art_caption_title": "Canvas-Muffled Corsair Longboats Gliding Out of Sea Fog Beside Boatbuilder William Gunter & Silent Witness Bran",
      "media": {
            "youtubeVideoUrl": "https://youtu.be/c7PIrlmJfRQ",
            "spotifyUrl": "[INSERT_SPOTIFY_URL_OR_LEAVE_PENDING]",
            "appleMusicUrl": "[INSERT_APPLE_MUSIC_URL_OR_LEAVE_PENDING]",
            "amazonMusicUrl": "[INSERT_AMAZON_MUSIC_URL_OR_LEAVE_PENDING]"
      },
      "art_banner": "assets/art/the-boatmen-of-baltimore-banner.webp",
      "art_square": "assets/art/the-boatmen-of-baltimore-cover.webp",
      "art_alt": "On the wet black slate slipway of Baltimore Cove in West Cork at 2:00 AM on June 20, 1631, boatbuilder William Gunter holds a brass tallow lantern beside stationary Border Collie Bran as Barbary corsair longboats with canvas-muffled oars glide silently ashore out of thick Atlantic sea fog.",
      "pillar_badges": [
            "Official Video Out Now",
            "International Singles Vol. 1",
            "Sack of Baltimore (1631)",
            "107 Taken • Only 2 Home",
            "1631 Headland Watchfires"
      ],
      "tags": [
            "SackOfBaltimore",
            "BoatmenOfBaltimore",
            "WestCorkHistory",
            "BaltimoreIreland1631",
            "Skibbereen",
            "MuradReis",
            "JoanBroadbrook",
            "CelticFolkRockDuet",
            "InternationalSingles"
      ],
      "quote": "Silent rowed the boats to Baltimore!\nCanvas on the oars\nOn the shortest night along that misty shore!\nOne hundred seven taken, fifty-one were young!\nWhile Kinsale's royal warships held their tongue!\nLight up the watchfire where the slipway lies!\nBurning on the cliff\nFor a hundred five who dream of Irish skies!",
      "bards_story": [
            "At two in the morning on June 20, 1631—the shortest summer night of the Irish year—two Barbary corsair warships under renegade admiral Murad Reis dropped anchor outside the sleeping pilchard-fishing cove of Baltimore, West Cork. Wrapping strips of coarse canvas around their wooden oars so not a splash or creak would carry across the fog, two hundred raiders guided by captured Dungarvan fisherman John Hackett glided onto the shingle beach and smashed open cottage doors in the dark.",
            "Though Timothy Curlew and John Davys died fighting on their thresholds and settler William Gunter lost his wife and all seven of his sons, upper-town planter William Harris opened fire with his musket while a neighbor thundered a military alarm drum through the sea fog—driving over a hundred forty raiders back to their longboats and saving the rest of the village while King Charles I's Royal Navy guardship HMS Fifth Whelp sat idle forty miles away in Kinsale harbor.",
            "Survivors moved upriver along the River Ilen to build up Skibbereen and stacked timber-and-furze coastal watchfires across the headlands every summer night (more than two centuries before the 1849 white stone Baltimore Beacon was built). Fifteen winters passed before Parliamentary envoy Edmond Cason finally reached Algiers with ransom silver in 1646: out of 107 men, women, and children stolen on the night the oars went silent—fifty-one of them children—only two women, Joan Broadbrook and Ellen Hawkins, ever came home."
      ],
      "musical_direction": {
            "summary": "Nocturnal Maritime Celtic Folk-Rock Duet in D Minor at 74 BPM (06:10).",
            "details": "Pairs a dark-warm Irish storyteller baritone (voicing William Gunter and the upper-town defenders) with a clear, haunting Irish female mezzo-soprano (voicing captive mother Joan Broadbrook across fifteen winters in Algiers) over 8-string Irish bouzouki, low D whistle, weeping fiddle, bowed cello, muffled bodhrán heartbeat, snare alarm tattoo, and soaring folk-rock electric guitar."
      },
      "pillars_section": {
            "badge": "Interactive Framework I // 3-Pillar Historical Matrix",
            "title": "Canvas on the Oars, Idle Royal Warships & Fifteen Winters to Algiers",
            "intro": "Every verse of 'The Boatmen of Baltimore (The Night the Oars Went Silent)' follows primary 1631 state papers, Father Pierre Dan's 1637 eyewitness chronicle, and Edmond Cason's 1647 Parliamentary redemption roll."
      },
      "pillars": [
            {
                  "number": "I",
                  "code": "PILLAR I // 2:00 AM STEALTH RAID (JUNE 20, 1631)",
                  "title": "Canvas on the Oars & 107 Stolen Before Dawn",
                  "stat_highlight": "107 Taken",
                  "stat_sub": "51 Children • 66 Cottages Broken • Curlew & Davys Fell • William Gunter's 7 Sons",
                  "icon": "fa-solid fa-water",
                  "summary": "Guided past fortified Kinsale by coerced Dungarvan pilot John Hackett, Murad Reis's boat crews wrapped coarse sacking around their oars to glide silently into Baltimore Cove on the shortest night of summer.",
                  "analysis": "Simultaneously breaking open twenty-six Cove doors with iron bars, the raiders killed Timothy Curlew and John Davys on their doorsteps and carried off William Gunter's wife and all seven of his sons.",
                  "lyric_echo": "With strips of sacking round the oars / Twenty longboats kissed the stone"
            },
            {
                  "number": "II",
                  "code": "PILLAR II // VILLAGE DEFIANCE VS. CROWN PARALYSIS",
                  "title": "One Musket & One Drum vs. Idle Ships at Kinsale",
                  "stat_highlight": "40 Miles East",
                  "stat_sub": "William Harris's Musket & Alarm Drum • Idle HMS Fifth Whelp • Flight to Skibbereen",
                  "icon": "fa-solid fa-drum",
                  "summary": "While King Charles I's patrol warship HMS Fifth Whelp sat unready in Kinsale harbor just forty miles east, planter William Harris fired into the lane and a neighbor beat a rolling military alarm drum through the fog.",
                  "analysis": "Convinced relief troops were descending the ridge, Murad Reis sounded retreat before sunrise—saving half the upper town, while survivors fled upriver to Skibbereen and lit 1631 cliff watchfires.",
                  "lyric_echo": "Up on the ridge young Harris fired / A neighbor beat a warning drum! / While Kinsale's royal warships held their tongue!"
            },
            {
                  "number": "III",
                  "code": "PILLAR III // ALGIERS & 1646 REDEMPTION",
                  "title": "Fifteen Winters Turned to Salt — Only Two Came Home",
                  "stat_highlight": "Only 2 Home",
                  "stat_sub": "Fr. Pierre Dan (1637) • Edmond Cason (1646) • Joan Broadbrook & Ellen Hawkins",
                  "icon": "fa-solid fa-fire",
                  "summary": "Marched onto the Algiers slave blocks on August 10, 1631—witnessed by Trinitarian priest Father Pierre Dan—Baltimore's 107 captives waited fifteen full winters without royal ransom.",
                  "analysis": "When Parliamentary envoy Edmond Cason brought ransom silver in 1646, only two Baltimore women—Joan Broadbrook and Ellen Hawkins—survived to walk home; 105 souls vanished forever.",
                  "lyric_echo": "Just Ellen Hawkins and Joan Broadbrook walking weeping toward their home!"
            }
      ],
      "clean_lyrics_stanzas": [
            "[Spoken Intro]\nTwo in the morning, June twentieth, sixteen thirty-one.\nThe shortest night of the summer, in the sleeping cove of Baltimore, West Cork.\nThey wrapped coarse canvas around their oars so the wood would never creak.\nAnd before dawn, one hundred and seven souls were gone.",
            "[Verse 1]\nThe pilchard nets hung wet with salt\nAbove the shingle of the Cove\nOut past the cliffs two foreign hulls\nDropped anchor in the misty drove\nDungarvan's captive pilot steered\nPast Kinsale's guns to save his own\nWith strips of sacking round the oars\nTwenty longboats kissed the stone",
            "[Verse 2]\nIron bars broke twenty doors at once\nBrave Curlew died upon his sill\nPoor William Gunter searched the straw\nWhere seven sons lay gone and still!\nUp on the ridge young Harris fired\nA neighbor beat a warning drum!\nThat rolling thunder through the fog\nSaved half the town from kingdom come!",
            "[Pre-Chorus]\nThey hung John Hackett on the cliff\nAbove the channel he betrayed\nWhile forty miles up Kinsale coast\nThe King's own warships stayed!",
            "[Chorus]\nSilent rowed the boats to Baltimore!\nCanvas on the oars\nOn the shortest night along that misty shore!\nOne hundred seven taken, fifty-one were young!\nWhile Kinsale's royal warships held their tongue!\nLight up the watchfire where the slipway lies!\nBurning on the cliff\nFor a hundred five who dream of Irish skies!",
            "[Verse 3]\nBy August on the Algiers block\nThey tore our daughters from our hands\nI held my baby born in chains\nAnd wept across those burning sands\nBack home we fled to Skibbereen\nAnd stacked the furze upon the height\nTo keep a faithful watchfire lit\nAcross each solstice night!",
            "[Chorus]\nSilent rowed the boats to Baltimore!\nCanvas on the oars\nOn the shortest night along that misty shore!\nOne hundred seven taken, fifty-one were young!\nWhile Kinsale's royal warships held their tongue!\nLight up the watchfire where the slipway lies!\nBurning on the cliff\nFor a hundred five who dream of Irish skies!",
            "[Bridge]\nFifteen winters turned to salt\nBefore the ransom silver came!\nWhen Cason read the parish roll\nAnd called each stolen sleeper's name!\nNo answer from the seven boys\nBeneath that blinding foreign dome\nJust Ellen Hawkins and Joan Broadbrook\nWalking weeping toward their home!",
            "[Chorus]\nSilent rowed the boats to Baltimore!\nCanvas on the oars\nOn the shortest night along that misty shore!\nOne hundred seven taken, fifty-one were young!\nWhile Kinsale's royal warships held their tongue!\nLight up the watchfire where the slipway lies!\nBurning on the cliff\nFor a hundred five who dream of Irish skies!",
            "[Outro]\nTwo women from a hundred seven\nCame back across the foam",
            "[Spoken Outro]\nFifteen years before a ransom ship ever reached Algiers.\nOut of one hundred and seven taken from their beds, only two women ever saw home again.\nThey wrapped their oars in canvas so the cove would never wake.\nAnd West Cork still listens to the tide."
      ],
      "copyright_notice": "© 2026 The Shady River Bard / Shady River Homestead LLC. All rights reserved."
},

    // =========================================================================
    // SINGLE 15: THE LAST CHORD OF KHARKIV (THREE HUNDRED KOBZARS IN THE SNOW)
    // Permalink: https://theshadyriverbard.com/singles/the-last-chord-of-kharkiv/
    // =========================================================================
    {
      "id": "the-last-chord-of-kharkiv",
      "slug": "the-last-chord-of-kharkiv",
      "permalink": "https://theshadyriverbard.com/singles/the-last-chord-of-kharkiv/",
      "relative_url": "the-last-chord-of-kharkiv/",
      "number": 15,
      "number_padded": "15",
      "badge": "STANDALONE SINGLE 15 // INTERNATIONAL HISTORICAL CHRONICLE",
      "card_badge": "Single #15 • Coming Soon",
      "key_tempo_badge": "Key of E Minor // 72 BPM Defiant Ukrainian-Rooted Folk-Rock Ballad",
      "key": "Em",
      "bpm": 72,
      "duration": "06:38",
      "release_year": 2026,
      "release_date_display": "Coming Soon",
      "release_status": "Official Music Video Coming Soon • 4-Stem Practice Live",
      "hasHistoryBook": true,
      "historyBookTitle": "The Last Chord of Kharkiv (Three Hundred Kobzars in the Snow) Interactive Historical Chronicle (1934 & 1997)",
      "practice_url": "../practice.html?album=singles&song=the-last-chord-of-kharkiv",
      "title": "The Last Chord of Kharkiv",
      "title_accent_split": [
            "The Last Chord of",
            "Kharkiv"
      ],
      "subtitle": "Three Hundred Kobzars in the Snow — December 1934, Kharkiv to Cossack Lopan, Ukraine",
      "location": "Kharkiv • Cossack Lopan (Kozacha Lopan) • Taras Shevchenko City Garden, Ukraine",
      "genre": "Defiant Ukrainian-Rooted Historical Folk-Rock Ballad (60-String Bandura, Wheel-Lira, Cello & Classic Rock)",
      "thesis": "When an empire wants to steal a country's land, it sends soldiers. When it wants to steal a country's memory, it invites three hundred blind village bards to a winter concert hall and puts them on a midnight train into the pines. Yet carved in Kharkiv's granite block, a broken bronze bandura stands—and sixty living strings still wake up in free hands.",
      "thesis_attribution": "— Historical Thesis • December 1934 Kharkiv & Cossack Lopan • Oct 14, 1997 Shevchenko Garden Memorial",
      "dedication": "Dedicated from one bard to three hundred silenced blind Ukrainian Kobzars and Lirnyks, to master bandurist Hnat Khotkevych (1877–1938), to ethnologist Kostiantyn Cheremsky, and to the creators of Kharkiv's 1997 Repressed Kobzars Monument.",
      "telemetry": [
            {
                  "label": "Lineage & Memory",
                  "value": "16th C. – 1934 – 1997",
                  "color_cls": "text-amber-400"
            },
            {
                  "label": "Silenced in the Snow",
                  "value": "200–300 Blind Bards",
                  "color_cls": "text-rose-400"
            },
            {
                  "label": "Fretless Bandura",
                  "value": "60-String Cherry & Willow",
                  "color_cls": "text-retinal-400"
            },
            {
                  "label": "Shevchenko Garden",
                  "value": "Oct 14, 1997 Memorial",
                  "color_cls": "text-emerald-400"
            }
      ],
      "hero_art_caption_label": "December 1934 • Pine Ravine Outside Cossack Lopan",
      "hero_art_caption_title": "Blind Master Kobzar Ostap Cradles His Fretless 60-String Cherry-Wood Bandura Beside Burning Embers & Carpathian Shepherd Sich",
      "media": {
            "youtubeVideoUrl": "",
            "comingSoonBadge": "Coming Soon",
            "comingSoonLabel": "Official 24fps Cinema Music Video Coming Soon",
            "spotifyUrl": "[INSERT_SPOTIFY_URL_OR_LEAVE_PENDING]",
            "appleMusicUrl": "[INSERT_APPLE_MUSIC_URL_OR_LEAVE_PENDING]",
            "amazonMusicUrl": "[INSERT_AMAZON_MUSIC_URL_OR_LEAVE_PENDING]"
      },
      "art_banner": "assets/art/the-last-chord-of-kharkiv-banner.webp",
      "art_square": "assets/art/the-last-chord-of-kharkiv-cover.webp",
      "art_alt": "In a snow-drifted December 1934 Ukrainian pine ravine, blind master Kobzar Ostap cradles his fretless 60-string cherry-wood bandura beside burning shattered instruments and Carpathian Shepherd witness dog Sich.",
      "pillar_badges": [
            "4-Stem Practice Live",
            "International Singles Vol. 1",
            "60-String Fretless Bandura",
            "Kharkiv & Cossack Lopan 1934",
            "1997 Shevchenko Garden Memorial"
      ],
      "tags": [
            "LastChordOfKharkiv",
            "ExecutedKobzars1934",
            "UkrainianBandura",
            "CossackLopan",
            "HnatKhotkevych",
            "RepressedKobzarsMonument",
            "UkrainianHistory",
            "WheelLira",
            "InternationalSingles"
      ],
      "quote": "You can burn the cherry wood! (Sparks against the pines)\nYou can bury sixty strings beneath the snow!\nThree hundred blind Kobzars on the Cossack Lopan line\nSinging truths the tyrant tried to overthrow!\nBreak the willow soundboard, strike the final blow! (Strike the final chord)\nStill the song has no eyes, and it knows where to go!",
      "bards_story": [
            "For four hundred years, Ukraine's living historical memory walked the country roads in the hands of the Kobzars and Lirnyks—blind wandering village bards in heavy sheepskin coats (kozhukhy) who played hand-carved sixty-string willow and cherry-wood banduras, singing epic dumy of Cossack freedom that no imperial censor could rewrite.",
            "In the winter of 1934, amid the devastation of the Holodomor famine, Soviet authorities lured nearly three hundred blind Kobzars to Kharkiv under the false promise of an 'All-Ukrainian Ethnographic Congress of Folk Singers.' Loaded onto unheated midnight boxcars and hauled north into a frozen pine ravine outside Cossack Lopan (Kozacha Lopan), the blind elders had their wooden instruments smashed and burned in the snow before being executed among the pines.",
            "Though secret police destroyed the paper records—and executed master Kharkiv bandurist Hnat Khotkevych on October 8, 1938—citizens unveiled the Monument to the Repressed Kobzars, Bandurists, and Lyre Players (Пам'ятний знак репресованим кобзарям, бандуристам, лірникам) in Kharkiv's Taras Shevchenko City Garden on October 14, 1997 (Feast of Pokrova, honoring both the 120th anniversary of Khotkevych's birth and the 95th anniversary of his 1902 Congress concert). Created by sculptors Valerii Bondar (Valery Bondar), Vasyl Semeniuk (Vasily Semenyuk), and Oleksa Shaulis (Alexey Shaulis) with architect Oleksii Morus (Alexei Morus) and inscribed 'Пам'яті репресованих кобзарів' ('In memory of repressed kobzars'), its scarred granite monolith pierced by a mutilated bronze bandura stands beside the Kharkiv Opera House (KhNATOB) today—and the strings they tried to bury still ring across the world."
      ],
      "musical_direction": {
            "summary": "Defiant Ukrainian-Rooted Historical Folk-Rock Ballad in E Minor at 72 BPM (06:38).",
            "details": "Opens with a calm Ukrainian-accented baritone spoken cold open over crystalline 60-string plucked bandura, bowed Slavic cello, and cranked walnut wheel-lira, building through driving acoustic rock drums, warm overdriven electric guitar, and roaring male Cossack guild choir harmonies before decaying to a lone E minor bandura chord."
      },
      "pillars_section": {
            "badge": "Interactive Framework I // 3-Pillar Historical Matrix",
            "title": "The Walking Guild, The Midnight Train & The Pierced Granite",
            "intro": "Every verse of 'The Last Chord of Kharkiv' honors four centuries of Ukrainian kobzardom, the burned NKVD ledgers and execution of Hnat Khotkevych (1938), and Kharkiv's Oct 14, 1997 Repressed Kobzars Monument."
      },
      "pillars": [
            {
                  "number": "I",
                  "code": "PILLAR I // THE WALKING MEMORY (16TH C. – 1933)",
                  "title": "Sixty Strings Carved From Single-Block Willow & Cherry Wood",
                  "stat_highlight": "60 Strings",
                  "stat_sub": "Blind Kobzars & Lirnyks • Tsekhi Brotherhoods • Holodomor Instrument Decrees",
                  "icon": "fa-solid fa-music",
                  "summary": "Blind village bards in patched sheepskin kozhukhy walked country roads led by young povodyri guides, playing fretless banduras and walnut wheel-liras to sing epic dumy of Cossack freedom.",
                  "analysis": "Unable to read party newspapers during the 1932–1933 Holodomor famine, independent Kobzars sang unvarnished grief—leading Soviet authorities to outlaw itinerant singing and order folk banduras registered like firearms.",
                  "lyric_echo": "They could not read the censor's page or printed lies the party spun / Their history lived in willow wood and sixty strings beneath the thumb"
            },
            {
                  "number": "II",
                  "code": "PILLAR II // KHARKIV TO COSSACK LOPAN (DEC 1934)",
                  "title": "The Ethnographic Congress Trap & Cherry Wood Burning in Snow",
                  "stat_highlight": "200–300 Bards",
                  "stat_sub": "Midnight Freight Boxcars • Cossack Lopan Pine Ravine • No Blindfolds Needed",
                  "icon": "fa-solid fa-fire",
                  "summary": "Summoned to Kharkiv under the false promise of an 'All-Ukrainian Ethnographic Congress of Folk Singers,' hundreds of blind elders tuned their strings row on row before midnight boxcar bolts slammed shut.",
                  "analysis": "Hauled north into frozen winter pines near Cossack Lopan (Kozacha Lopan), their carved instruments were smashed and burned in the snow while blind elders raised a defiant Cossack chant before the rifles.",
                  "lyric_echo": "You can burn the cherry wood! You can bury sixty strings beneath the snow! / Still the song has no eyes, and it knows where to go!"
            },
            {
                  "number": "III",
                  "code": "PILLAR III // BURNED LEDGERS & 1997 KHARKIV MEMORIAL",
                  "title": "Hnat Khotkevych (1938) & The Shevchenko Garden Granite Block",
                  "stat_highlight": "Oct 14, 1997",
                  "stat_sub": "Bondar, Semeniuk, Shaulis & Morus • Beside KhNATOB • 'In Memory of Repressed Kobzars'",
                  "icon": "fa-solid fa-landmark",
                  "summary": "Secret police purged the paper rolls and executed Kharkiv's master bandurist Hnat Khotkevych on Oct 8, 1938—yet Kostiantyn Cheremsky (Return of the Tradition, 1999) and Ukrainian luthiers revived the guild.",
                  "analysis": "Unveiled on Pokrova (Oct 14, 1997) in Taras Shevchenko City Garden beside KhNATOB by sculptors Valerii Bondar, Vasyl Semeniuk, and Oleksa Shaulis with architect Oleksii Morus, the scarred granite block pierced by a bronze bandura honors repressed kobzars forever.",
                  "lyric_echo": "Yet carved in Kharkiv's granite block a broken bronze bandura stands! / And sixty living strings wake up inside a free musician's hands!"
            }
      ],
      "clean_lyrics_stanzas": [
            "[Spoken Intro]\nDecember, nineteen thirty-four. Kharkiv, Ukraine.\nWhen an empire wants to steal a country's land, it sends soldiers.\nWhen it wants to steal a country's memory, it invites three hundred blind village bards to a winter concert hall... and puts them on a midnight train into the pines.",
            "[Verse 1]\nIn sheepskin coats along the frost\nA guide boy's hand upon their sleeve\nThey walked through starving village squares\nWhere empty granaries would grieve\nThey could not read the censor's page\nOr printed lies the party spun\nTheir history lived in willow wood\nAnd sixty strings beneath the thumb",
            "[Verse 2]\nA stamped decree from Kharkiv came\nTo call the ancient guild inside\nA congress hall of warmth and bread\nTo sing the songs that never died\nThree hundred blind elders tuned by ear\nAnd stood together row on row\nTill iron boxcar bolts slammed shut\nAcross the midnight tracks of snow!",
            "[Pre-Chorus]\nOut past the dark rail siding lights\nWhere Cossack Lopan's ravines freeze\nThey tore the carved wood from their arms\nAnd smashed the soundboards on their knees!",
            "[Chorus]\nYou can burn the cherry wood!\n(Sparks against the pines)\nYou can bury sixty strings beneath the snow!\nThree hundred blind Kobzars on the Cossack Lopan line\nSinging truths the tyrant tried to overthrow!\nBreak the willow soundboard, strike the final blow!\n(Strike the final chord)\nStill the song has no eyes, and it knows where to go!",
            "[Verse 3]\nNo blindfold needs to bind a man\nWho walks in darkness all his years\nWho knows the road by winter wind\nAnd hears the trembling rifle gears\nBefore the captain barked the word\nBeside that blazing wooden pyre\nOne elder raised a Cossack chant\nAnd three hundred answered through the fire!",
            "[Chorus]\nYou can burn the cherry wood!\n(Sparks against the pines)\nYou can bury sixty strings beneath the snow!\nThree hundred blind Kobzars on the Cossack Lopan line\nSinging truths the tyrant tried to overthrow!\nBreak the willow soundboard, strike the final blow!\n(Strike the final chord)\nStill the song has no eyes, and it knows where to go!",
            "[Bridge]\nThey burned the paper files that night\nSo not a single roll remained!\nFour winters on in thirty-eight\nThey shot Khotkevych in the rain!\nYet carved in Kharkiv's granite block\nA broken bronze bandura stands!\nAnd sixty living strings wake up\nInside a free musician's hands!",
            "[Chorus]\nYou can burn the cherry wood!\n(Sparks against the pines)\nYou can bury sixty strings beneath the snow!\nThree hundred blind Kobzars on the Cossack Lopan line\nSinging truths the tyrant tried to overthrow!\nBreak the willow soundboard, strike the final blow!\n(Strike the final chord)\nStill the song has no eyes, and it knows where to go!",
            "[Outro]\nThree hundred voices in the pines\nStill ringing through the cold",
            "[Spoken Outro]\nThe secret police burned the files so no official roll of names would ever be found.\nToday in Kharkiv stands a block of scarred granite pierced by a broken bronze bandura... for three hundred blind bards who could not see the rifles, and refused to change the song."
      ],
      "copyright_notice": "© 2026 The Shady River Bard / Shady River Homestead LLC. All rights reserved."
},

    // =========================================================================
    // SINGLE 16: THE GREEN FLAG OF SAN PATRICIO (GALWAY TO MEXICO)
    // Permalink: https://theshadyriverbard.com/singles/the-green-flag-of-san-patricio/
    // =========================================================================
    {
      "id": "the-green-flag-of-san-patricio",
      "slug": "the-green-flag-of-san-patricio",
      "permalink": "https://theshadyriverbard.com/singles/the-green-flag-of-san-patricio/",
      "relative_url": "the-green-flag-of-san-patricio/",
      "number": 16,
      "number_padded": "16",
      "badge": "STANDALONE SINGLE 16 // INTERNATIONAL HISTORICAL CHRONICLE",
      "card_badge": "Single #16 • Coming Soon",
      "key_tempo_badge": "Key of E Minor // 117 BPM Bilingual Mexican Bolero-Ranchera & Celtic Folk-Rock",
      "key": "Em",
      "bpm": 117,
      "duration": "06:04",
      "release_year": 2026,
      "release_date_display": "Coming Soon",
      "release_status": "Official Music Video Coming Soon • 4-Stem Practice Live",
      "hasHistoryBook": true,
      "historyBookTitle": "The Green Flag of San Patricio (Galway to Mexico) Interactive Historical Chronicle (1846–1847)",
      "practice_url": "../practice.html?album=singles&song=the-green-flag-of-san-patricio",
      "title": "The Green Flag of San Patricio",
      "title_accent_split": [
            "The Green Flag of",
            "San Patricio"
      ],
      "subtitle": "Galway to Mexico — April 12, 1846 to September 13, 1847: Clifden-Born John Riley, Three Torn White Flags at Churubusco, Fifty Nooses Facing Chapultepec, and Plaza San Jacinto",
      "location": "Clifden (County Galway, Ireland) • Matamoros • Convent of Churubusco • San Ángel & Veracruz, México",
      "genre": "Defiant Bilingual Mexican Bolero-Ranchera & Celtic Folk-Rock Ballad (Nylon Requinto, Vihuela, Mariachi Trumpet, Low D Whistle, Bellows Uilleann Pipes & Classic Rock)",
      "thesis": "On Palm Sunday, April 12, 1846—one full month before war was declared—starving Galway artilleryman John Riley swam the Rio Grande toward the ringing parish bells of Matamoros. Sixteen months later inside the shattered Convent of Churubusco, two hundred brothers of the Batallón de San Patricio tore down white surrender flags three times with their bare hands.",
      "thesis_attribution": "— Historical Thesis • Batallón de San Patricio (1846–1847) • Churubusco, San Ángel & Veracruz, México",
      "dedication": "Dedicated to the 200+ brothers of the Batallón de San Patricio, to Major John Riley (Seán Ó Raghaillaigh) and Captain Patrick Dalton, to General Pedro María Anaya, and to the merciful women of San Ángel who kept their green silk harp alive across two oceans.",
      "telemetry": [
            {
                  "label": "Rio Grande Crossing",
                  "value": "Apr 12, 1846 (Pre-War)",
                  "color_cls": "text-amber-400"
            },
            {
                  "label": "Churubusco Stand",
                  "value": "3 Torn White Flags",
                  "color_cls": "text-emerald-400"
            },
            {
                  "label": "San Ángel & Chapultepec",
                  "value": "50 Hanged • 4 Hrs",
                  "color_cls": "text-rose-400"
            },
            {
                  "label": "Plaza San Jacinto",
                  "value": "71 Names in Stone",
                  "color_cls": "text-retinal-400"
            }
      ],
      "hero_art_caption_label": "August 20, 1847 • Convent of Churubusco Courtyard, Mexico City",
      "hero_art_caption_title": "Major John Riley Clutches the Emerald Silk Golden-Harp Banner Beside Witness Dog Sombra & a Smoking Brass Cannon",
      "media": {
            "youtubeVideoUrl": "",
            "comingSoonBadge": "Coming Soon",
            "comingSoonLabel": "Official 24fps Cinema Music Video Coming Soon",
            "spotifyUrl": "[INSERT_SPOTIFY_URL_OR_LEAVE_PENDING]",
            "appleMusicUrl": "[INSERT_APPLE_MUSIC_URL_OR_LEAVE_PENDING]",
            "amazonMusicUrl": "[INSERT_AMAZON_MUSIC_URL_OR_LEAVE_PENDING]"
      },
      "art_banner": "assets/art/the-green-flag-of-san-patricio-banner.webp",
      "art_square": "assets/art/the-green-flag-of-san-patricio-cover.webp",
      "art_alt": "In the rain-wet courtyard of Churubusco Convent on August 20, 1847, Major John Riley clutches the emerald-green silk golden-harp banner beside stationary Mexican parish witness dog Sombra and a smoking brass field cannon.",
      "pillar_badges": [
            "4-Stem Practice Live",
            "International Singles Vol. 1",
            "Batallón de San Patricio",
            "Churubusco (Aug 20, 1847)",
            "Plaza San Jacinto (71 Names)"
      ],
      "tags": [
            "SanPatricios",
            "BatallonDeSanPatricio",
            "JohnRiley",
            "PatrickDalton",
            "BattleOfChurubusco",
            "PlazaSanJacinto",
            "IrishMexicanHistory",
            "UilleannPipesMariachi",
            "InternationalSingles"
      ],
      "quote": "Raise the green silk banner high above the cannon smoke! (¡San Patricio!)\nGolden harp and eagle stitched before the rampart broke!\nFrom Galway Bay to Churubusco, when every round ran dry\nTore the white flag down three times beneath a burning sky!\n¡Viva el Batallón de San Patricio en el cañón! (¡Tierra y libertad!)\n¡Vaya con Dios, hermanos de mi corazón!",
      "bards_story": [
            "In April 1846, as the Great Hunger devastated western Ireland, Galway-born artilleryman John Riley (Seán Ó Raghaillaigh) of Clifden, Connemara and over two hundred Irish Famine immigrants and European Catholics crossed the Rio Grande to defend Mexican parishes rather than turn cannons on fellow Catholic families.",
            "Fighting as the Batallón de San Patricio beneath an emerald-green silk banner stitched with a golden Irish Harp, the Mexican Eagle, and 'Erin Go Bragh,' they made their immortal stand on August 20, 1847 at the Convent of Churubusco outside Mexico City—tearing down white surrender flags three times with their bare hands under Captain Patrick Dalton of County Mayo and fighting until every cartridge box ran dry.",
            "Fifty captured San Patricios were hanged at San Ángel, Mixcoac, and before the towers of Chapultepec while Riley—spared hanging only because he crossed 31 days before Congress declared war—was lashed fifty times and twice branded on the cheek with red-hot iron before resting forever in Veracruz parish earth (August 31, 1850, Book 15, Entry 583). Today, from Plaza San Jacinto in Mexico City to Clifden Bay in Galway, Irish pipes and Mexican trumpets still play together for the men who stood beneath the green silk harp."
      ],
      "musical_direction": {
            "summary": "Bilingual Mexican Bolero-Ranchera & Celtic Folk-Rock Ballad in E Minor at 117 BPM (06:04).",
            "details": "Told through the grateful, grieving voice of San Ángel parish women by a native Mexican female ranchera contralto backed by Mexican male mariachi harmonies, braiding high-register Mexican nylon requinto guitar, 5-string vihuela, and mournful mariachi trumpet with Irish low D whistle, bellows-blown uilleann pipes, cello, and classic rock guitars."
      },
      "pillars_section": {
            "badge": "Interactive Framework I // 3-Pillar Historical Matrix",
            "title": "The Rio Grande Crossing, Three Torn White Flags & Two Nations Remembering",
            "intro": "Every verse of 'The Green Flag of San Patricio (Galway to Mexico)' follows primary 1846–1847 records, General Orders No. 281, and historian Michael Hogan's discovery of John Riley's Veracruz burial entry."
      },
      "pillars": [
            {
                  "number": "I",
                  "code": "PILLAR I // RIO GRANDE CROSSING (APR 12, 1846)",
                  "title": "Thirty-One Days Pre-War Toward Matamoros Church Bells",
                  "stat_highlight": "Apr 12, 1846",
                  "stat_sub": "Clifden, Galway • Great Hunger Exiles • Emerald Silk Harp & Eagle",
                  "icon": "fa-solid fa-bell",
                  "summary": "Fleeing Ireland's Great Hunger and facing Nativist abuse and barred Sunday Mass along the Rio Grande, Galway gunner John Riley crossed to Matamoros on Palm Sunday—31 days before war was declared.",
                  "analysis": "Joined by over 200 Irish and European Catholic brothers, the Batallón de San Patricio marched beneath emerald silk bearing Ireland's golden harp, the Mexican Eagle, and 'Erin Go Bragh.'",
                  "lyric_echo": "Along the Rio Grande's north bank men cursed their beads and barred their prayer / Aimed brass field guns at our church bells, so Riley swam the current there!"
            },
            {
                  "number": "II",
                  "code": "PILLAR II // CHURUBUSCO STAND (AUG 20, 1847)",
                  "title": "Three Torn White Flags & Empty Cartridge Boxes",
                  "stat_highlight": "3 White Flags",
                  "stat_sub": "204 San Patricios • Capt. Patrick Dalton • Gen. Pedro María Anaya",
                  "icon": "fa-solid fa-flag",
                  "summary": "Outnumbered four-to-one inside Churubusco's Franciscan convent, Captain Patrick Dalton and his gunners ripped down white surrender rags three times with bare hands after damp reserves ran dry.",
                  "analysis": "Fighting hand-to-hand until 60% lay dead or wounded, they inspired Gen. Pedro María Anaya's immortal reply to Gen. Twiggs: 'Si hubiera parque, no estaría usted aquí.'",
                  "lyric_echo": "From Galway Bay to Churubusco, when every round ran dry / Tore the white flag down three times beneath a burning sky!"
            },
            {
                  "number": "III",
                  "code": "PILLAR III // SAN ÁNGEL TO CLIFDEN BAY",
                  "title": "Fifty Nooses, Twice-Branded Iron & 71 Names in Stone",
                  "stat_highlight": "71 Names",
                  "stat_sub": "50 Hanged • Veracruz Burial Entry 583 (1850) • Plaza San Jacinto (1959)",
                  "icon": "fa-solid fa-monument",
                  "summary": "Fifty captured brothers were hanged in September 1847—thirty standing four hours on carts facing Chapultepec—while Riley endured 50 lashes and two red-hot iron 'D' brands before resting in Veracruz (Aug 31, 1850).",
                  "analysis": "Every September from Plaza San Jacinto in San Ángel to Clifden Bay in Galway, Irish pipes and Mexican mariachi trumpets play together for the brothers from across the sea.",
                  "lyric_echo": "He sleeps today in Veracruz inside the land he bled to spare / While pipes and Mexican trumpets rise on Clifden breeze and mountain air!"
            }
      ],
      "clean_lyrics_stanzas": [
            "[Verse 1]\nVaya con Dios, across the sea\nFrom Clifden's rocky Galway shore\nThey took hard pay for daily bread\nFour thousand miles from cabin door!\nAlong the Rio Grande's north bank\nMen cursed their beads and barred their prayer\nAimed brass field guns at our church bells\nSo Riley swam the current there!",
            "[Verse 2]\nWe welcomed brothers from the sea\nWho knelt beside our altar rail\nAnd stitched in silk a golden harp\nOn emerald green against the gale!\nWith Patrick Dalton on the wall\nTwo hundred held our bridgehead gate\nAt Churubusco's convent yard\nWhere August cannon sealed their fate!",
            "[Pre-Chorus]\nWhen damp reserves and cartridge crates\nLeft every smoking barrel bare\nThree times a white cloth climbed the pole\nThree times rough hands tore through the air!",
            "[Chorus]\nRaise the green silk banner high above the cannon smoke!\n(¡San Patricio!)\nGolden harp and eagle stitched before the rampart broke!\nFrom Galway Bay to Churubusco, when every round ran dry\nTore the white flag down three times beneath a burning sky!\n¡Viva el Batallón de San Patricio en el cañón!\n(¡Tierra y libertad!)\n¡Vaya con Dios, hermanos de mi corazón!",
            "[Verse 3]\nWe brought clean water to their cells\nIn San Ángel we knelt to pray\nWhile fifty hemp ropes kissed the beam\nAcross the valley bleak and grey\nFour hours standing on the carts\nToward Chapultepec's high tower wall\nBound hands reached out and cheered the green\nBefore the mule whips let them fall!",
            "[Chorus]\nRaise the green silk banner high above the cannon smoke!\n(¡San Patricio!)\nGolden harp and eagle stitched before the rampart broke!\nFrom Galway Bay to Churubusco, when every round ran dry\nTore the white flag down three times beneath a burning sky!\n¡Viva el Batallón de San Patricio en el cañón!\n(¡Tierra y libertad!)\n¡Vaya con Dios, hermanos de mi corazón!",
            "[Bridge]\nJohn Riley crossed before the war\nSo martial law forbade the tree\nFifty lashes tore his back\nTwice branded with a burning D!\nHe sleeps today in Veracruz\nInside the land he bled to spare\nWhile pipes and Mexican trumpets rise\nOn Clifden breeze and mountain air!",
            "[Chorus]\nRaise the green silk banner high above the cannon smoke!\n(¡San Patricio!)\nGolden harp and eagle stitched before the rampart broke!\nFrom Galway Bay to Churubusco, when every round ran dry\nTore the white flag down three times beneath a burning sky!\n¡Viva el Batallón de San Patricio en el cañón!\n(¡Tierra y libertad!)\n¡Vaya con Dios, hermanos de mi corazón!",
            "[Outro]\nVaya con Dios, on Mexican earth\n(¡San Patricio!)\nWe keep their green silk harp",
            "[Spoken Outro]\nAugust twentieth, eighteen forty-seven. Churubusco, México.\nEvery September in Plaza San Jacinto, our trumpets and their pipes still play together for the two hundred brothers from across the sea who tore the white flag down."
      ],
      "copyright_notice": "© 2026 The Shady River Bard / Shady River Homestead LLC. All rights reserved."
},
    // =========================================================================
    // SINGLE 17: THE GOLD OF LOCH ARKAIG (COMING SOON)
    // Permalink: https://theshadyriverbard.com/singles/the-gold-of-loch-arkaig/
    // =========================================================================
    {
      "id": "the-gold-of-loch-arkaig",
      "slug": "the-gold-of-loch-arkaig",
      "permalink": "https://theshadyriverbard.com/singles/the-gold-of-loch-arkaig/",
      "relative_url": "the-gold-of-loch-arkaig/",
      "number": 17,
      "number_padded": "17",
      "badge": "STANDALONE SINGLE 17 // SCOTTISH HISTORICAL CHRONICLE",
      "card_badge": "Single #17",
      "key_tempo_badge": "Key of D Minor // 96 BPM",
      "key": "D Minor",
      "bpm": 96,
      "duration": "05:30",
      "release_year": 2026,
      "release_date_display": "Coming Soon",
      "release_status": "Official Music Video Coming Soon",
      "hasHistoryBook": true,
      "historyBookTitle": "The Gold of Loch Arkaig — Interactive Historical Chronicle (1746–1850s)",
      "title": "The Gold of Loch Arkaig",
      "title_accent_split": [
        "The Gold of",
        "Loch Arkaig"
      ],
      "subtitle": "April 30, 1746 to the 1850s (Loch nan Uamh, Loch Arkaig & Ben Alder): Seven Casks of French Jacobite Gold, Nine Winters in Cluny's Cage, Dr. Archibald Cameron's 1753 Betrayal, and a Mountain Burn That Keeps Its Secret",
      "location": "Loch nan Uamh (Arisaig) • Loch Arkaig (Lochaber) • Ben Alder • Tyburn, London",
      "genre": "Driving Scottish Male/Female Storytelling Folk-Rock Duet (Smallpipes, Fiddle, Low D Whistle, Cello & Classic Rock)",
      "thesis": "Fourteen days after Culloden, seven iron-hooped casks of French gold hit the shingle at Loch nan Uamh—too late to save a rebellion, just in time to ignite three centuries of loyalty, suspicion, betrayal, and Highland mystery.",
      "thesis_attribution": "— Historical Thesis • Inspired by Subscriber @sarakdemir7987 • Lochaber & Badenoch, Scotland (1746–1850s)",
      "dedication": "Suggested on the porch by repeat subscriber @sarakdemir7987 (who previously sparked 'The Lintel of Fearn Abbey'), and dedicated to the memory of Dr. Archibald Cameron of Lochiel, Ewen MacPherson of Cluny, and the Highland families who endured the bitter winters after Culloden.",
      "media": {
        "youtubeId": "[INSERT_YOUTUBE_ID_OR_LEAVE_PENDING]",
        "youtubeUrl": "[INSERT_YOUTUBE_URL_OR_LEAVE_PENDING]",
        "spotifyUrl": "[INSERT_SPOTIFY_URL_OR_LEAVE_PENDING]",
        "appleMusicUrl": "[INSERT_APPLE_MUSIC_URL_OR_LEAVE_PENDING]",
        "amazonMusicUrl": "[INSERT_AMAZON_MUSIC_URL_OR_LEAVE_PENDING]"
      },
      "art_banner": "assets/art/the-gold-of-loch-arkaig-banner.webp",
      "art_square": "assets/art/the-gold-of-loch-arkaig-cover.webp",
      "art_alt": "Beneath gnarled Scots pines beside Loch Arkaig in 1753, Dr. Archibald Cameron's hooded brass lantern illuminates a half-buried iron-hooped oak specie cask and spilled French Louis d'or gold coins beside silent witness sheepdog Dougal, rendered in 1753 Jacobite copperplate engraving and Prussian-indigo watercolor wash.",
      "pillar_badges": [
        "Coming Soon",
        "Scottish Historical Series",
        "Loch nan Uamh (Apr 30, 1746)",
        "Cluny's Cage (1746–1755)",
        "Dr. Archibald Cameron (1753)"
      ],
      "tags": [
        "LochArkaig",
        "JacobiteGold",
        "ClunyMacPherson",
        "ClunysCage",
        "ArchibaldCameron",
        "LochNanUamh",
        "PickleTheSpy",
        "ScottishFolkRock",
        "PorchInspired"
      ],
      "quote": "Guard well, guard well, you dark pine roots around Loch Arkaig's shore!\nSix iron chests of French gold crowns that kings will see no more!\nBeneath the moss and pine\nDid Cluny rob a royal prince or feed the hunted clan?\nWhat worth is gold beside the blood of one true Highland man?",
      "bards_story": [
        "Suggested on the porch by repeat subscriber @sarakdemir7987 (who previously sparked The Lintel of Fearn Abbey), 'The Gold of Loch Arkaig' explores Scotland's most enduring Jacobite mystery across nearly three centuries. On April 30, 1746—just fourteen days after Culloden—the French ships Le Mars and La Bellone landed seven iron-hooped coopered casks of gold (~35,000 Louis d'or and Spanish coins) on the shingle at Loch nan Uamh while battling Royal Navy warships led by HMS Greyhound in the narrows.",
        "One cask was plundered amid chaos on the shore; six were carried inland and buried beneath the dark pines of Loch Arkaig. Entrusted to Ewen MacPherson of Cluny, who lived hidden for nine winters inside his woven birch-and-turf 'Cage' on Ben Alder, the vanishing of the gold triggered bitter accusations of theft from an exiled Bonnie Prince Charlie—even as Cluny swore the coins had gone to keep burnt-out Highland widows and hunted clansmen alive before dying impoverished in Dunkirk in 1764.",
        "In 1753, gentle physician Dr. Archibald Cameron—remembered for tending wounded men on both sides of the '45—returned to Lochaber while the exiled court hunted for the hidden casks, only to be betrayed by Alastair Ruadh MacDonell of Glengarry ('Pickle the Spy') and executed at Tyburn on June 7, 1753 as the last Jacobite ever put to death for treason. From scattered French gold coins unearthed among Loch Arkaig's pine roots in the 1850s to a lone modern walker catching one fleeting glint in a tumbling mountain burn before peat water washes it away, the ballad honors a truth every Highlander understands: some treasures bought bread in the winter, and all good myths need their mystery intact."
      ],
      "musical_direction": {
        "summary": "Driving Scottish Male/Female Storytelling Folk-Rock Duet in D Minor at 96 BPM (05:30).",
        "details": "Built around urgent acoustic guitar, punchy bodhrán and drums, Highland smallpipes, fiery fiddle, bowed cello, low D whistle, and overdriven classic-rock electric guitar swells—alternating between female mezzo-soprano and male baritone verses before uniting on the anthemic choruses."
      },
      "historical_pillars_intro": "Every verse of 'The Gold of Loch Arkaig' follows primary 1746–1755 Jacobite memoirs, Stuart Papers correspondence at Windsor Castle, Royal Navy logs, and Lochaber oral tradition.",
      "historical_pillars": [
        {
          "badge": "PILLAR I // APRIL 30, 1746 • LOCH NAN UAMH",
          "title": "Seven Coopered Casks Under HMS Greyhound's Guns",
          "stat_highlight": "~35,000 Coins",
          "stat_sub": "Le Mars & La Bellone • 1 Plundered on Shore • 6 Buried Inland",
          "icon": "fa-solid fa-anchor",
          "summary": "Fourteen days after Culloden, French privateers landed ~1,200,000 livres in seven iron-hooped coopered oak casks (watertight 75–90 lb naval specie kegs built for rocky surf and pack-pony saddles) while fighting off HMS Greyhound, Baltimore, and Terror.",
          "analysis": "Amid chaos on the shingle beach, Barrisdale's armed men seized one cask while six were hauled across rugged mountain passes and buried beneath the Scots pines around Loch Arkaig.",
          "lyric_echo": "One cask was plundered on the beach before the oars pulled clear / Six vanished up Loch Arkaig's pines through heather, sleet, and fear!"
        },
        {
          "badge": "PILLAR II // 1746–1755 • BEN ALDER",
          "title": "Nine Winters in Cluny's Cage: Thief or Shepherd?",
          "stat_highlight": "9 Winters",
          "stat_sub": "Ewen MacPherson of Cluny • £1,000 Bounty • Impoverished Exile (1764)",
          "icon": "fa-solid fa-mountain",
          "summary": "After Hanoverian troops burned Cluny Castle in June 1746, Clan MacPherson chief Ewen MacPherson hid nine straight years in Badenoch—most famously in his two-story woven birch-and-holly 'Cage' on Ben Alder.",
          "analysis": "Exiled Bonnie Prince Charlie later accused Cluny of embezzling the hidden gold; Cluny swore it bled out coin by coin keeping destitute Highland widows and hunted clansmen alive, and died in poverty in Dunkirk.",
          "lyric_echo": "Though Bonnie Charlie in his court cried thief across the sea / Did Cluny hoard a royal prize or keep the starving free?"
        },
        {
          "badge": "PILLAR III // 1753 & 1850s • TYBURN TO THE BURN",
          "title": "Dr. Cameron's Lantern, Pickle's Betrayal & Pine-Root Gold",
          "stat_highlight": "June 7, 1753",
          "stat_sub": "Last Jacobite Executed for Treason • 1850s Lochaber Coin Find",
          "icon": "fa-solid fa-fire-flame-curved",
          "summary": "Humane physician Dr. Archibald Cameron returned to Scotland in 1753 amid searches for the hidden casks, was sold out by Hanoverian double agent 'Pickle the Spy' (Glengarry), and drawn on a hurdle to Tyburn.",
          "analysis": "A century later in the 1850s, local woodmen unearthed genuine French gold Louis d'or coins among pine roots near Loch Arkaig—yet the main hoard, if any remained, kept its Highland mystery intact.",
          "lyric_echo": "Let the cold burn keep what the pines buried. All good myths need their mystery intact."
        }
      ],
      "clean_lyrics_stanzas": [
        "[Verse 1]\nTwo weeks past dark Culloden Moor, two frigates rode the gale\nWhile cannon from the Greyhound tore across each tattered sail\nWhen seven chests of French gold crowns came crashing through the foam\nAt Loch nan Uamh's shingle shore, too late to bring men home\nOne cask was plundered on the beach before the oars pulled clear\nSix vanished up Loch Arkaig's pines through heather, sleet, and fear!",
        "[Chorus]\nGuard well, guard well, you dark pine roots around Loch Arkaig's shore!\nSix iron chests of French gold crowns that kings will see no more!\nBeneath the moss and pine\nDid Cluny rob a royal prince or feed the hunted clan?\nWhat worth is gold beside the blood of one true Highland man?\nFrom Loch nan Uamh's cannon smoke unto the Tyburn tree\nThe mountain keeps its iron oath and sets no secret free!",
        "[Verse 2]\nNine winters up Ben Alder's crag inside a woven cave\nOld Cluny watched the redcoat files patrol an open grave\nDown every glen the roof-trees burned, the bairns were blue with cold\nWhile letters came from Paris courts demanding back their gold\nThough Bonnie Charlie in his court cried thief across the sea\nDid Cluny hoard a royal prize or keep the starving free?",
        "[Chorus]\nGuard well, guard well, you dark pine roots around Loch Arkaig's shore!\nSix iron chests of French gold crowns that kings will see no more!\nBeneath the moss and pine\nDid Cluny rob a royal prince or feed the hunted clan?\nWhat worth is gold beside the blood of one true Highland man?\nFrom Loch nan Uamh's cannon smoke unto the Tyburn tree\nThe mountain keeps its iron oath and sets no secret free!",
        "[Verse 3]\nIn seventeen and fifty-three when frost lay on the ferns\nGood Doctor Cameron came back where dark Loch Arkaig turns\nBy hooded lantern through the woods he searched the mossy bank\nA healer who had bound the wounds of every fallen rank\nHe carried mercy in his hands, no claymore, gun, or pike\nYet Pickle's whisper sold his trail before the dawn could strike!",
        "[Bridge]\nThey drew the gentle doctor south upon a London sledge\nTo pay the last blood price of all beside the gallows' edge!\nA hundred winters passed away till woodmen cleared the glade\nAnd eighteen-fifties Louis gold flashed bright beneath their spade!",
        "[Chorus]\nGuard well, guard well, you dark pine roots around Loch Arkaig's shore!\nSix iron chests of French gold crowns that kings will see no more!\nBeneath the moss and pine\nDid Cluny rob a royal prince or feed the hunted clan?\nWhat worth is gold beside the blood of one true Highland man?\nFrom Loch nan Uamh's cannon smoke unto the Tyburn tree\nThe mountain keeps its iron oath and sets no secret free!",
        "[Outro]\nToday a walker climbs the glen beside a tumbling burn\nHis boot slips on the peaty bank where autumn brackens turn\nOne sudden glint of yellow gold shines upward through the spray\nThen silt and amber mountain stream wash all that gleam away",
        "[Spoken Outro]\nLet the cold burn keep what the pines buried.\nAll good myths need their mystery intact."
      ],
      "copyright_notice": "© 2026 The Shady River Bard / Shady River Homestead LLC. All rights reserved."
    }
  ];

  const bySlug = {};
  singlesList.forEach(s => {
    bySlug[s.slug] = s;
  });

  window.SINGLES_DATA = {
    hub: {
      title: "The Singles Vault",
      subtitle: "Standalone Narrative Singles, Global Dispatches & Listener Heritage Chronicles",
      artist: "The Shady River Bard",
      canonicalUrl: "https://theshadyriverbard.com/singles/",
      description: "Beyond the 27-album conceptual tapestry, The Singles Vault houses standalone narrative ballads, historical inquiries, and listener heritage chronicles—songs born directly from family heirlooms, clan histories, working-class archives, and lived memory shared on the porch."
    },
    singles: singlesList,
    bySlug: bySlug,
    featuredSingle: bySlug["the-greenock-slate-and-the-gold-watch"]
  };
})();

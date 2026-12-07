/* Arena layer: short, attributed lines from Suzanne Collins' Hunger Games books
   (brief quotations for a personal study aid) + original arena-style analogies
   that map each unit's concepts onto the story world. */
(function(){
  const HG='The Hunger Games', CF='Catching Fire', MJ='Mockingjay', BSS='The Ballad of Songbirds and Snakes';
  const Q=(q,who,src)=>({q,who,src});
  window.ISM.arena={
    quotes:{
      // shown under the title when a topic opens
      start:[
        Q('Up, up, up! It’s going to be a big, big, big day!','Effie Trinket',HG),
        Q('Happy Hunger Games! And may the odds be ever in your favor!','Effie Trinket',HG),
        Q('Here’s some advice. Stay alive.','Haymitch Abernathy',HG),
        Q('I volunteer as tribute!','Katniss Everdeen',HG),
        Q('Ladies and gentlemen, let the Seventy-fourth Hunger Games begin!','Claudius Templesmith',HG),
        Q('Remember who the real enemy is.','Haymitch Abernathy',CF)
      ],
      // the moment a topic is marked cleared
      cleared:[
        Q('Fire is catching! And if we burn, you burn with us!','Katniss Everdeen',MJ),
        Q('It must be very fragile, if a handful of berries can bring it down.','Katniss Everdeen',CF),
        Q('Here’s some advice. Stay alive.','Haymitch Abernathy',HG),
        Q('But there are much worse games to play.','Katniss Everdeen',MJ),
        Q('Happy Hunger Games! And may the odds be ever in your favor!','Effie Trinket',HG)
      ],
      // every topic in a unit cleared
      unit:[
        Q('I’ll be your Mockingjay.','Katniss Everdeen',MJ),
        Q('Fire is catching! And if we burn, you burn with us!','Katniss Everdeen',MJ),
        Q('Snow lands on top.','Snow family saying',BSS)
      ],
      quizStart:[Q('Ladies and gentlemen, let the Seventy-fourth Hunger Games begin!','Claudius Templesmith',HG)],
      quizHigh:[Q('It must be very fragile, if a handful of berries can bring it down.','Katniss Everdeen',CF),Q('Snow lands on top.','Snow family saying',BSS)],
      quizLow:[Q('Here’s some advice. Stay alive.','Haymitch Abernathy',HG),Q('Remember who the real enemy is.','Haymitch Abernathy',CF)],
      // fixed epigraphs for two lesson steps
      mistakes:Q('Remember who the real enemy is.','Haymitch Abernathy',CF),
      check:Q('Real or not real?','Peeta Mellark',MJ),
      home:Q('Happy Hunger Games! And may the odds be ever in your favor!','Effie Trinket',HG)
    },
    // original analogies: each unit's ideas seen through the arena
    lens:{
      1:{line:'Before the Games, every tribute learns what they are carrying and how to pack it. Unit 1 is that packing lesson.',rows:[
        ['Data vs information','Loose berries are data. Knowing which ones are safe to eat is information: data with meaning you can act on.'],
        ['Disk drive & cache','The Cornucopia holds everything but is far away (disk). Your backpack is small and close (cache): fast to reach, so keep what you use most in it.'],
        ['RAID 0 · striping','Two allies split one load between them. Twice as fast to carry, but if either falls, the whole load is lost.'],
        ['RAID 1 · mirroring','Your ally carries an exact copy of your pack. Lose one pack, you still have everything (50% capacity).'],
        ['RAID 5 / 6 · parity','A clever ally keeps notes that let the team rebuild any one lost pack (two for RAID 6) from what the others still hold.'],
        ['Hot spare','A reserve who steps in the moment a teammate drops, and the rebuild starts at once.'],
        ['Intelligent storage system','The Gamemakers’ control room: front end takes requests, cache holds what is hot, back end talks to the disks.']]},
      2:{line:'Supplies have to move between districts. Unit 2 is about the routes they travel.',rows:[
        ['FC SAN','A private, dedicated rail line between districts: very fast, lossless and only for cargo (block data).'],
        ['IP SAN · iSCSI','The same crates sent on ordinary public roads (Ethernet/IP), sealed inside an outer box (encapsulation).'],
        ['FCIP / FCoE','FCIP tunnels the private line across a long public road between sites; FCoE runs FC crates on the shared Ethernet road inside one site.'],
        ['Zoning & LUN masking','Arena sectors with force fields: each host may only reach the storage it is zoned to see.'],
        ['NAS','A shared depot that hands out whole, named items (files) over the network: NFS for Linux, CIFS/SMB for Windows.'],
        ['Object storage / CAS','Each sponsor gift gets a unique tag (object ID / content hash). Find it by the tag, not by a shelf path; the tag also proves it was never altered.']]},
      3:{line:'Surviving one day is luck. Surviving every day is a plan. Unit 3 is that plan, plus the records the Capitol keeps.',rows:[
        ['Business continuity','Staying in the Games no matter what the Gamemakers throw at you: planned, tested, rehearsed.'],
        ['RPO','How many days of supplies you can afford to lose. RPO 1 hour = at most 1 hour of data lost.'],
        ['RTO','How fast you must be back on your feet after a trap. RTO 4 hours = service back within 4 hours.'],
        ['Backup','A hidden stash in a tree. It is a copy taken at a point in time, kept somewhere else, so one disaster does not take both.'],
        ['Replication','An ally at a different camp carrying an identical pack, updated as you go (synchronous) or a little behind (asynchronous).'],
        ['Multipathing / failover','Two escape routes from the same camp: if one path is blocked, traffic moves to the surviving one.'],
        ['ESI & legal hold','The Capitol keeps every recording. Once a case starts, nothing relevant may be deleted (legal hold); destroying it is spoliation.']]},
      4:{line:'The arena is full of traps and the Capitol is always watching. Unit 4 is defence, and how evidence is collected without being touched.',rows:[
        ['Confidentiality','Keeping your strategy secret from other tributes (encryption, access control).'],
        ['Integrity','Making sure nobody swapped your berries for poisoned ones (hashes, checksums, signatures).'],
        ['Availability','Water and supplies there when you need them (redundancy, backup, DoS protection).'],
        ['Authentication & authorisation','The checkpoint asks who you are (authentication), then what you are allowed to enter (authorisation).'],
        ['Forensic acquisition','Investigators copy the evidence bit-for-bit without changing it, and seal it with a hash so any later change shows.'],
        ['Chain of custody','A signed log of every hand that touched the evidence, so it stays admissible in court.']]},
      5:{line:'Districts don’t build their own Capitol; they use what it provides. Unit 5 is renting infrastructure instead of building it.',rows:[
        ['Cloud computing','On-demand resources from a provider’s pool, paid for by use, ready in minutes.'],
        ['IaaS / PaaS / SaaS','IaaS: you get land and tools and build your own camp. PaaS: a training centre is ready, you just bring your skills (code). SaaS: the meal is cooked and served.'],
        ['Public / private / hybrid','Capitol-run and shared by all (public), owned by one district (private), or a mix of both (hybrid).'],
        ['Pay-per-use & usage monitor','Sponsors are billed per parachute sent; the usage monitor counts every one.'],
        ['Cloud storage gateway','The tribute train: it links the district (on-prem) to the Capitol (cloud) and translates between them.'],
        ['Resource pooling & elasticity','One shared stockpile handed out as needed, scaled up when the arena gets busy and back down after.']]}
    }
  };
})();

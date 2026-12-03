export interface MissionaryData {
  name: string;
  displayName: string;
  nickName: string;
  role: string;
  location: string;
  homeTown: string;
  birthYear: number;
  familyContext: string;
  graduationDate: string;
  trainingOrg: string;
  headline: string;
  supportingText: string;
  missionStatement: string;
  testimonyShort: string;
  testimonyFull: string[];
  ministryJourney: string[];
  heartForYouth: string;
  heartForChildren: string;
  prayerAndExpectation: string;
  scripture: {
    text: string;
    reference: string;
  };
  contactEmail: string;
  locationDetails: string;
}

export const MISSIONARY: MissionaryData = {
  name: "Sunday",
  displayName: "Sunday",
  nickName: "Sunday",
  role: "Christian Missionary",
  location: "Choma, Zambia",
  homeTown: "Choma, Southern Province, Zambia",
  birthYear: 1997,
  familyContext: "Family of eight children",
  graduationDate: "October 2026",
  trainingOrg: "Youth With A Mission (YWAM)",
  headline: "From the Streets to the Harvest.",
  supportingText: "My name is Sunday. I am a Christian missionary from Choma, Zambia, called to share the Gospel, disciple young people, reach those struggling with addiction, and nurture vulnerable children in Christ.",
  missionStatement: "My mission is to share the Gospel of Jesus Christ, disciple young people, support those struggling with addiction, and help vulnerable children discover their God-given purpose. Through evangelism, mentorship, education, skills development, and children's ministry, I desire to see lives transformed and communities strengthened by the love of God.",
  testimonyShort: "Before I came to know Jesus Christ, I was living on the streets, battling drug addiction and rejection. In 2012, an evangelist shared the Gospel with me, and Christ transformed my life. My past does not define my future—it is now part of my testimony to show that transformation is possible through Jesus.",
  testimonyFull: [
    "Before I came to know Jesus Christ, I was living a worldly life. Due to difficulties surrounding my family beliefs, I left home and began spending time on the streets. During that season of my life, I became addicted to drugs and faced many struggles.",
    "In 2012, an Evangelist shared the Gospel of Jesus Christ with me. Through that encounter, I received Jesus Christ as my Lord and personal Savior. My life began to take a new direction as I started growing in my faith and discovering God's purpose for my life.",
    "My past experiences have given me a deep desire to reach people who are struggling with addiction, rejection, and difficult circumstances. I understand that people need love, encouragement, guidance, and an opportunity to rebuild their lives."
  ],
  ministryJourney: [
    "In 2015, I joined an organization that became part of my journey of growth and service. I later became involved in a group called Brothers for Life, where we shared our difficulties, personal struggles, and life experiences while encouraging one another in faith.",
    "After that organization ended, I continued my journey with other organizations. Over the years, I have worked with three organizations, gaining valuable experience in Christian fellowship, personal growth, and serving others.",
    "These experiences have strengthened my faith and increased my passion for helping people who are facing challenges similar to those I once experienced.",
    "In 2026, I completed missionary training with Youth With A Mission (YWAM) and graduated in October 2026. This training deepened my understanding of frontline missions, discipleship, evangelism, and serving through the love of Jesus Christ."
  ],
  heartForYouth: "I have a special burden for young people struggling with addiction because I understand how difficult life can become when someone feels lost or faces challenges at home. I want to be an instrument in God's hands to help them find hope, healing, direction, and a new beginning.",
  heartForChildren: "I love children because I believe they are the next generation. When children receive spiritual guidance, love, encouragement, and a strong foundation in God's Word, they can grow into responsible people who positively influence their communities.",
  prayerAndExpectation: "My desire is to remain faithful to God's calling and serve wherever He leads me. I pray for wisdom, strength, provision, and opportunities to reach those who need hope. I believe that my past does not define my future. Instead, I desire to allow God to use my testimony to encourage others and demonstrate that transformation is possible through Jesus Christ.",
  scripture: {
    text: "Therefore, if anyone is in Christ, the new creation has come: The old has gone, the new is here!",
    reference: "2 Corinthians 5:17 (NIV)"
  },
  contactEmail: "sundaymunsaka87@gmail.com",
  locationDetails: "Choma, Southern Province, Zambia"
};

export interface MinistryVisionPillar {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  scripture: string;
  image: string;
}

export const MINISTRY_VISION_PILLARS: MinistryVisionPillar[] = [
  {
    id: "addiction-recovery",
    title: "Reaching Youth in Addiction",
    subtitle: "Hope and Healing for Those on the Streets",
    description: "Sharing the Gospel, praying with, and discipling young people trapped in drug addiction, rejection, and street life. Having walked that dark path myself, I offer unconditional Christian love, guidance, and a pathway to freedom in Christ.",
    scripture: "John 8:36 — So if the Son sets you free, you will be free indeed.",
    image: "/images/sunday-field.jpg"
  },
  {
    id: "mentorship-discipleship",
    title: "Mentorship & Discipleship",
    subtitle: "Walking Alongside Young Believers",
    description: "Helping young people grow in their personal relationship with God, develop positive biblical values, and make responsible life choices through consistent personal mentorship and accountability.",
    scripture: "2 Timothy 2:2 — Entrust to faithful men who will be able to teach others also.",
    image: "/images/sunday-worship-gathering.jpg"
  },
  {
    id: "childrens-ministry",
    title: "Children's Ministry",
    subtitle: "Nurturing the Next Generation",
    description: "Teaching children the Word of God through acoustic songs, Bible stories, and joyful fellowship. Giving young children a strong foundation in Christian values before the world pulls them away.",
    scripture: "Proverbs 22:6 — Start children off on the way they should go, and even when they are old they will not turn from it.",
    image: "/images/sunday-teaching-kids.jpg"
  },
  {
    id: "education-support",
    title: "Education Encouragement",
    subtitle: "Helping School Dropouts Return to Class",
    description: "Encouraging children and youth who have dropped out of school due to street life, poverty, or family difficulties to resume their education and discover their God-given potential.",
    scripture: "Proverbs 4:13 — Hold on to instruction, do not let it go; guard it, for it is your life.",
    image: "/images/sunday-entrance.jpg"
  },
  {
    id: "skills-development",
    title: "Vocational Skills Development",
    subtitle: "Practical Independence and Dignity",
    description: "Connecting young people with vocational training and practical skills that empower them to earn an honest living, gain independence, and support themselves and their families.",
    scripture: "1 Thessalonians 4:11-12 — Work with your hands... so that your daily life may win the respect of outsiders.",
    image: "/images/sunday-vocational-skills.jpg"
  },
  {
    id: "community-transformation",
    title: "Community & Church Partnership",
    subtitle: "Creating Supportive Environments",
    description: "Collaborating with local churches, families, and Christian fellowships in Choma and surrounding communities to create safe, supportive environments where young people find hope.",
    scripture: "Ecclesiastes 4:9-10 — Two are better than one, because they have a good return for their labor.",
    image: "/images/sunday-missionary-team.jpg"
  }
];

export interface FieldStory {
  id: string;
  slug: string;
  title: string;
  location: string;
  date: string;
  summary: string;
  fullStory: string[];
  image: string;
  quote: string;
}

export const REAL_STORIES: FieldStory[] = [
  {
    id: "story-encounter-2012",
    slug: "the-day-everything-changed",
    title: "A Meeting on the Streets: How an Evangelist Pointed Me to Christ",
    location: "Choma, Zambia",
    date: "Personal Testimony",
    summary: "In 2012, while lost in drug addiction and living away from home, an evangelist stopped to share the love of Christ with me. That single encounter redirected my entire eternity.",
    fullStory: [
      "I was born in 1997 in Choma, Zambia, into a family of eight children. Due to painful difficulties surrounding family beliefs, I felt forced to leave home at a young age. Life on the streets was harsh, cold, and unforgiving.",
      "To numb the pain of rejection and loneliness, I turned to drugs. Soon, addiction had me in chains. I had no direction, no peace, and no hope for tomorrow.",
      "Then in 2012, an evangelist approached me. He didn’t look down on me with condemnation or disgust. Instead, he shared the Gospel of Jesus Christ with genuine love. For the first time, I understood that God saw me, loved me, and gave His Son to rescue me.",
      "I knelt right there and received Jesus Christ as my Lord and personal Savior. The chains of addiction were broken, and God began a profound work of healing in my heart. He took a broken boy off the streets and gave me a divine calling."
    ],
    image: "/images/sunday-worship-portrait.jpg",
    quote: "“The evangelist saw beyond my addiction to a soul redeemed by Christ. That is why I cannot rest until I reach others trapped where I once was.”"
  },
  {
    id: "story-ywam-2026",
    slug: "ywam-missionary-graduation",
    title: "Commissioned for the Harvest: Graduating YWAM Missionary Training",
    location: "YWAM Missions Base",
    date: "Graduation — October 2026",
    summary: "After intensive months of prayer, discipleship, and cross-cultural ministry training with Youth With A Mission (YWAM), stepping into full-time missionary service.",
    fullStory: [
      "In 2026, the Lord opened the door for me to undergo missionary training with Youth With A Mission (YWAM). It was a season of deep spiritual refinement, study of God's Word, and practical outreach.",
      "During our outreach phases, we lived simply, prayed for the sick, preached in open spaces, and learned what it truly means to be poured out for the sake of the Gospel.",
      "In October 2026, I stood alongside fellow missionary brothers and sisters to graduate. As hands were laid on us in prayer, I felt the Lord confirm His calling on my life: to return to Choma and vulnerable communities across Zambia to preach Christ and disciple the next generation.",
      "This training equipped me with biblical tools, deeper compassion, and a clear vision to serve young people and vulnerable children."
    ],
    image: "/images/sunday-missionary-team.jpg",
    quote: "“Missionary training strengthened my understanding of evangelism and discipleship. Now, it is time to put it into practice on the frontline.”"
  },
  {
    id: "story-children",
    slug: "nurturing-the-next-generation",
    title: "Songs of Hope: Teaching Children the Word of God in Choma",
    location: "Choma Village Outreach",
    date: "Children's Outreach",
    summary: "Gathering children under the trees with an acoustic guitar, teaching them scriptures, praise choruses, and the assurance that they are deeply loved by God.",
    fullStory: [
      "Whenever I bring my acoustic guitar into a village or community center in Choma, children come running with smiles and open hearts. Music is a bridge that immediately creates joy and fellowship.",
      "We teach them songs about the love of Jesus, memorize Bible verses together, and remind them that no matter what challenges their families face, they have a Father in heaven who watches over them.",
      "I have a deep burden for children because they are the future of our nation and our churches. If we invest in them now with sound doctrine and authentic love, we protect them from the traps of the street and raise up leaders who will transform Zambia for Christ."
    ],
    image: "/images/sunday-teaching-kids.jpg",
    quote: "“When children receive love, guidance, and God’s Word, they grow into pillars of strength for their entire community.”"
  }
];

export interface SupportOption {
  id: string;
  title: string;
  description: string;
  actionText: string;
  actionHref: string;
}

export const SUPPORT_OPTIONS: SupportOption[] = [
  {
    id: "once-off",
    title: "Give Once-Off",
    description: "Support immediate outreach travel, bibles, children's ministry materials, and urgent assistance for youth transitioning out of street addiction.",
    actionText: "Give Direct Gift",
    actionHref: "#banking"
  },
  {
    id: "monthly",
    title: "Partner Monthly",
    description: "Walk alongside Sunday as a regular monthly supporter. Monthly partnership provides vital stability for living, travel, and continuous youth discipleship in Choma.",
    actionText: "Monthly Partner",
    actionHref: "#banking"
  },
  {
    id: "prayer",
    title: "Join Sunday's Prayer Team",
    description: "Spiritual warfare on the streets requires intercession. Pray for spiritual protection, wisdom in counseling youth in addiction, and open doors for Gospel ministry.",
    actionText: "Join Prayer Circle",
    actionHref: "#contact"
  },
  {
    id: "newsletter",
    title: "Receive Personal Letters",
    description: "Receive periodic email and WhatsApp prayer updates written directly by Sunday, sharing real testimonies of young lives being rebuilt through Christ.",
    actionText: "Subscribe for Updates",
    actionHref: "#contact"
  }
];

export const BANKING_DETAILS = {
  accountHolder: "Sunday",
  bankName: "First National Bank (FNB) Zambia",
  accountType: "Missionary Ministry Account",
  branchLocation: "Choma Branch, Zambia",
  accountNumber: "630-891-44210",
  branchCode: "260001",
  swiftCode: "FIRNZMLX",
  currency: "ZMW / USD Accepted",
  reference: "Sunday Mission Choma"
};

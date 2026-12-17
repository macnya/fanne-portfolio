// ============================================================
//  BUILT-IN WEBSITE CONTENT (the starting version).
//  Once Supabase is connected, edit the content at yoursite/admin/ instead.
//  This file is only used when Supabase is not set up or cannot be reached.
// ============================================================

export const person = {
  name: 'Fanne K. Nyamwamu-Mwambi',
  shortName: 'Fanne Mwambi',
  role: 'Editor, broadcast journalist and narrator',
  location: 'Nairobi, Kenya',
  phone: '+254 700 337 557',
  phoneLink: '+254700337557',
  whatsapp: '254700337557',
  email: 'fannemwambi@gmail.com',
  linkedin: 'https://www.linkedin.com/in/fanne-mwambi-93669439',
  mediaLibrary: 'https://drive.google.com/drive/u/0/folders/1KQSPEfZgxsJcdvRLXYU710X8gMHm0qNI',
}

export const hero = {
  headline: 'Stories that people read, watch and hear.',
  intro:
    'For 12 years I have edited books and reports, written a weekly newspaper column, and produced video and voice work for organisations across Kenya and East Africa.',
  image: 'images/hero.jpg',
}

export const statement =
  'I listen, I simplify, and I deliver work that feels true. Writing, editing, publishing support, narration and design: you get one person who handles it all, professionally, warmly and with intention.'

// Services are grouped by what the audience does with the work.
export const disciplines = [
  {
    id: 'words',
    title: 'Words',
    blurb: 'For people who read.',
    services: [
      {
        name: 'Copyediting and proofreading',
        text: 'AP Style editing and formatting for books, reports, company profiles and articles. More than 30 published books and corporate documents so far.',
      },
      {
        name: 'Publishing support',
        text: 'I help self-published authors and organisations shape manuscripts, structure books and get through edits, formatting and production.',
      },
      {
        name: 'Strategic communications',
        text: 'Press releases, speeches, op-eds and media briefs, plus handling journalist queries and press conferences.',
      },
      {
        name: 'Web and social copy',
        text: 'Newsletters, blogs and social posts written for each platform and audience.',
      },
    ],
  },
  {
    id: 'picture',
    title: 'Picture',
    blurb: 'For people who watch.',
    services: [
      {
        name: 'Scripting and video production',
        text: 'Interviews, shooting and scripts for news and documentary-style stories and short social video.',
      },
      {
        name: 'Post-production',
        text: 'Editing in Adobe Premiere Pro and Final Cut Pro.',
      },
      {
        name: 'Design and motion graphics',
        text: 'Posters, social posts, company profiles, logos and data visuals in Canva, with light animation where it helps.',
      },
    ],
  },
  {
    id: 'voice',
    title: 'Voice',
    blurb: 'For people who listen.',
    services: [
      {
        name: 'Voice narration',
        text: 'Natural, well-paced voiceovers for documentaries, stories and multimedia projects.',
      },
      {
        name: 'Podcast hosting',
        text: 'Host of Millennial Tapestry, a podcast on personal growth, life challenges and modern adulthood.',
      },
      {
        name: 'On-screen work',
        text: 'Acting debut in a 2014 Santa Lucia Spaghetti commercial, now focused on African stories about women and families.',
      },
    ],
  },
]

// Portfolio pieces. "type" must match one of the discipline ids above.
// size: "tall" for portrait images, "wide" for landscape, or leave out.
// video (optional): a YouTube link. The piece then plays the video when clicked.
// focus (optional): which part of the photo to keep when cropped, e.g. '50% 20%' keeps the top.
export const work = [
  { type: 'words', title: 'Mum in the Mix', text: 'Weekly lifestyle column in People Daily, 2011 to 2025.', image: 'images/column.jpg', size: 'tall' },
  { type: 'words', title: 'Book launch', text: 'Handing over a finished book at its launch.', image: 'images/publishing.jpg', size: 'wide', focus: '50% 15%' },
  { type: 'voice', title: 'Millennial Tapestry', text: 'Recording an episode of the podcast.', image: 'images/podcast.jpg' },
  { type: 'picture', title: 'Chaka Ranch', text: 'Thank-you poster for social media.', image: 'images/design-chaka.jpg', size: 'tall' },
  { type: 'picture', title: 'Santa Lucia commercial', text: 'On-screen debut, 2014.', image: 'images/acting.jpg', size: 'wide', focus: '50% 30%' },
  { type: 'voice', title: 'Voiceover sample', text: 'Press play to hear a narration.', video: 'https://youtu.be/gbMRM8DZd4U', size: 'wide' },
  { type: 'voice', title: 'Narration', text: 'Voiceovers for documentaries and stories.', image: 'images/mic.jpg' },
  { type: 'picture', title: 'Mostfit', text: 'Campaign poster for a physiotherapy centre.', image: 'images/design-mostfit.jpg', size: 'tall' },
  { type: 'words', title: 'Author support', text: 'From manuscript to finished book.', image: 'images/book-launch.jpg' },
]

export const column = {
  title: 'Mum in the Mix',
  years: '2011 to 2025',
  publication: 'People Daily, Mediamax Network',
  text: 'For fourteen years I wrote a weekly lifestyle column about family, women and the social issues that shape both. It taught me to meet a deadline every week, to write for a broad audience, and to say difficult things kindly.',
  image: 'images/columns.jpg',
}

export const career = [
  {
    when: '2025',
    role: 'Journalist on attachment',
    org: 'Kenya News Agency, Ministry of Information and the Digital Economy',
    text: 'News gathering and writing, documentary scripts, voice narration, press reviews and county reports.',
  },
  {
    when: '2019 to now',
    role: 'Copyeditor and communications associate',
    org: 'Freelance and consulting',
    text: 'Editing and communications for publishers, NGOs and companies including AAR Kenya, Trademark East Africa, Old Mutual and ICEA.',
  },
  {
    when: '2011 to 2025',
    role: 'Columnist',
    org: 'People Daily, Mediamax Network',
    text: 'The weekly Mum in the Mix column.',
  },
  {
    when: '2011 to 2019',
    role: 'Head of administration, communications and research',
    org: 'Khweza Consulting, Nairobi',
    text: 'Ran administration and communications, wrote proposals and tenders, and compiled research for decisions.',
  },
  {
    when: '2009 to 2011',
    role: 'Customer service executive',
    org: 'Airtel Kenya',
    text: 'Inbound and outbound customer support.',
  },
]

export const education = [
  { title: 'Diploma in Broadcast Journalism', place: 'Kenya Institute of Mass Communication', when: 'Final year, completing 2027' },
  { title: 'International Computer Driving Licence', place: 'Institute of Advanced Technology', when: '2005' },
  { title: 'KCSE, grade B (plain)', place: 'Kaaga Girls’ High School, Meru', when: '2004' },
]

export const tools = ['Adobe Premiere Pro', 'Final Cut Pro', 'Canva', 'Photoshop', 'GIMP', 'Inkscape', 'Microsoft Office']

export const clients = [
  'AAR Kenya', 'Trademark East Africa', 'Old Mutual', 'ICEA Kenya and Uganda', 'Prudential',
  'Policyholders Compensation Fund', 'Renaissance Capital', 'Black Bow Insurance', 'Chaka Ranch',
  'Mostfit', 'Bespoke Crafts', 'Diabetes Management Centre', 'Tech Tidy', 'Khweza Consulting',
  'Kanalya Builders', 'Coffee Xpress', 'Smirnoff',
]

export const contact = {
  headline: 'Tell me about your project.',
  text: 'A manuscript, a campaign, a documentary or a voiceover. Send a few lines about what you need and when.',
  image: 'images/portrait-sofa.jpg',
  topics: ['Editing or publishing', 'Communications', 'Video', 'Voice narration', 'Something else'],
}

export const defaultContent = {
  person, hero, statement, disciplines, work, column, career, education, tools, clients, contact,
}

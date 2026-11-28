// Edit agency details, services and packages here.
export const AGENCY = {
  name: 'Prime Content Management Agency',
  phone: '7720820781',
  whatsapp: '917720820781', // country code + number
  email: 'team.contentmanager@gmail.com',
}

export const waLink = (text = 'Hello Prime Content Management Agency, I want to know about your services.') =>
  `https://wa.me/${AGENCY.whatsapp}?text=${encodeURIComponent(text)}`

export const SERVICES = [
  { icon: 'cut', tone: 'lime', title: 'Professional Video Editing', text: 'Clean cuts, colour correction, clear audio, captions and motion graphics for any video.' },
  { icon: 'reel', tone: 'lilac', title: 'Instagram Reels & YouTube Shorts', text: 'Vertical videos with strong openings, readable captions and pacing that holds attention.' },
  { icon: 'cap', tone: 'peach', title: 'Educational Lecture Editing', text: 'Lectures with noise removed, on-screen notes, chapter markers and your institute branding.' },
  { icon: 'chat', tone: 'sky', title: 'Social Media Management', text: 'We look after your pages: posts, captions, hashtags and replies to routine queries.' },
  { icon: 'thumb', tone: 'peach', title: 'YouTube Thumbnail Designing', text: 'Sharp thumbnails with readable text that match your channel style.' },
  { icon: 'pen', tone: 'lilac', title: 'Graphic Design & Creative Branding', text: 'Posts, posters, banners, logos and a consistent look across every platform.' },
  { icon: 'plan', tone: 'sky', title: 'Content Planning & Strategy', text: 'A monthly content calendar built around your audience, goals and important dates.' },
  { icon: 'send', tone: 'lime', title: 'Content Scheduling & Publishing', text: 'Approved content scheduled and published on time, so your pages stay active.' },
]

export const REASONS = [
  ['Dedicated Creative Team', 'People who learn your brand, so you do not have to explain it every time.'],
  ['Professional Editing Quality', 'Every video and design is checked before it reaches you.'],
  ['Consistent Content Delivery', 'A planned schedule, so your audience keeps hearing from you.'],
  ['Affordable Monthly Packages', 'Budget-friendly plans that you can change as your needs grow.'],
  ['Reliable Communication', 'Share files, give feedback and get updates directly on WhatsApp.'],
  ['Long-Term Business Partnership', 'We aim to grow with your institute, channel or company.'],
]

export const AUDIENCE = ['Coaching Institutes', 'Educational Institutions', 'Teachers and Educators', 'Personal Brands', 'YouTubers and Content Creators', 'Small and Medium Businesses', 'Corporate Companies']

// Sample package contents: change to match what you actually offer.
export const PACKAGES = [
  { name: 'Starter', for: 'For teachers and new creators', items: ['Reels and Shorts editing', 'Basic post designs', 'Captions and hashtags'] },
  { name: 'Growth', for: 'For coaching institutes and small businesses', featured: true, items: ['Reels, Shorts and long videos', 'Thumbnails and graphics', 'Monthly content calendar', 'Scheduling and publishing'] },
  { name: 'Business', for: 'For institutions and companies', items: ['Full social media management', 'Content strategy', 'Brand design support', 'Volume of work as agreed'] },
]

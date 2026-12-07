// Add genuine, client-approved reviews. Fields:
// { name, role, company, text, rating (1-5), date, reviews, photo, placeholder }
// Entries with placeholder:true show a badge – replace them with REAL reviews
// and then remove the placeholder flag before launch.

// Apna real Google review link yahan daalein
export const GOOGLE_REVIEW_URL = 'https://g.page/r/YOUR_GOOGLE_PLACE_ID/review'

export const TESTIMONIALS = [
  {
    name: 'Rahul Deshmukh',
    role: 'Purchase Manager',
    company: 'Deshmukh Rotomoulders, Pune',
    text: 'PE powder ki quality consistent rehti hai aur delivery hamesha time par aati hai. Rotomolding me hume koi problem nahi aayi.',
    rating: 5,
    date: '2 weeks ago',
    reviews: 14,
    photo: '',
    placeholder: true,
  },
  {
    name: 'Sneha Patil',
    role: 'Production Head',
    company: 'Patil Coatings, Nashik',
    text: 'Coating grade LDPE powder ka finish bahut smooth aata hai. Technical team ne grade select karne me achhi help ki.',
    rating: 5,
    date: '1 month ago',
    reviews: 6,
    photo: '',
    placeholder: true,
  },
  {
    name: 'Amit Kulkarni',
    role: 'Director',
    company: 'Kulkarni Plastics, Pimpri',
    text: 'Pichhle 3 saal se Kowley se maal le rahe hain. Rates fair hain aur support team hamesha available rehti hai.',
    rating: 5,
    date: '2 months ago',
    reviews: 31,
    photo: '',
    placeholder: true,
  },
  {
    name: 'Vikram Shah',
    role: 'Owner',
    company: 'Shah Industries, Mumbai',
    text: 'Colour powders ki range achhi hai aur batch to batch shade same rehta hai. Packing bhi proper hoti hai.',
    rating: 4,
    date: '3 months ago',
    reviews: 9,
    photo: '',
    placeholder: true,
  },
  {
    name: 'Priya Joshi',
    role: 'Quality Manager',
    company: 'Joshi Polymers, Talegaon',
    text: 'Samples jaldi mil gaye aur testing me result bahut achha raha. Customer-oriented approach sach me dikhti hai.',
    rating: 5,
    date: '4 months ago',
    reviews: 3,
    photo: '',
    placeholder: true,
  },
]
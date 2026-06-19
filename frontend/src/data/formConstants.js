// All option lists, constants and validation logic — preserved exactly from the
// original Wizard.jsx. Business logic, field names and payload shape are unchanged.

export const INDIAN_CITIES = [
  'Visakhapatnam', 'Vijayawada', 'Guntur', 'Nellore', 'Kurnool', 'Tirupati',
  'Rajahmundry', 'Kadapa', 'Anantapur', 'Vizianagaram', 'Eluru', 'Ongole',
  'Nandyal', 'Machilipatnam', 'Adoni', 'Tenali', 'Chittoor', 'Hindupur',
  'Bhimavaram', 'Madanapalle', 'Guntakal', 'Dharmavaram', 'Narasaraopet',
  'Tadipatri', 'Tadepalligudem', 'Chilakaluripet', 'Proddatur', 'Srikakulam',
  'Kavali', 'Palasa', 'Bobbili', 'Sullurpeta', 'Srisailam',
  'Hyderabad', 'Warangal', 'Nizamabad', 'Karimnagar', 'Khammam', 'Ramagundam',
  'Mahbubnagar', 'Nalgonda', 'Adilabad', 'Suryapet', 'Miryalaguda', 'Siddipet',
  'Mancherial', 'Jagtial', 'Bhongir', 'Vikarabad', 'Bodhan', 'Sangareddy',
  'Tandur', 'Banswada', 'Koratla', 'Kamareddy', 'Zaheerabad',
  'Bangalore', 'Mysore', 'Hubli', 'Mangalore', 'Belgaum', 'Davanagere',
  'Bellary', 'Shimoga', 'Tumkur', 'Bijapur', 'Gulbarga', 'Raichur',
  'Bidar', 'Hospet', 'Gadag', 'Udupi', 'Chitradurga', 'Kolar',
  'Mandya', 'Hassan', 'Bagalkot', 'Dharwad', 'Haveri', 'Chamarajanagar',
  'Chikkamagaluru', 'Kodagu', 'Yadgir', 'Vijayanagara', 'Chikkaballapur',
  'Chennai', 'Coimbatore', 'Madurai', 'Tiruchirappalli', 'Salem', 'Tirunelveli',
  'Tirupur', 'Vellore', 'Thoothukudi', 'Erode', 'Thanjavur', 'Dindigul',
  'Ranipet', 'Sivakasi', 'Karur', 'Hosur', 'Nagercoil', 'Kanchipuram',
  'Krishnagiri', 'Namakkal', 'Cuddalore', 'Kumbakonam', 'Nagapattinam',
  'Pudukkottai', 'Villupuram', 'Ramanathapuram', 'Tiruvannamalai',
  'Virudhunagar', 'Dharmapuri', 'Mayiladuthurai', 'Ariyalur', 'Perambalur',
  'Thiruvananthapuram', 'Kochi', 'Kozhikode', 'Thrissur', 'Kollam', 'Palakkad',
  'Alappuzha', 'Malappuram', 'Kannur', 'Kottayam', 'Kasaragod', 'Pathanamthitta',
  'Idukki', 'Wayanad', 'Ernakulam', 'Thalassery', 'Ponnani', 'Attingal',
  'Mumbai', 'Pune', 'Nagpur', 'Nashik', 'Thane', 'Aurangabad',
  'Navi Mumbai', 'Solapur', 'Pimpri-Chinchwad', 'Amravati', 'Kolhapur', 'Sangli',
  'Satara', 'Latur', 'Dhule', 'Ahmednagar', 'Chandrapur', 'Jalgaon',
  'Akola', 'Nanded', 'Malegaon', 'Jalna', 'Osmanabad', 'Parbhani',
  'Bhusawal', 'Ratnagiri', 'Sindhudurg', 'Raigad', 'Buldhana', 'Washim',
  'Yavatmal', 'Wardha', 'Gondia', 'Gadchiroli', 'Bhandara',
  'Ahmedabad', 'Surat', 'Vadodara', 'Rajkot', 'Bhavnagar', 'Jamnagar',
  'Junagadh', 'Gandhinagar', 'Anand', 'Navsari', 'Morbi', 'Nadiad',
  'Surendranagar', 'Bharuch', 'Mehsana', 'Patan', 'Valsad', 'Porbandar',
  'Amreli', 'Dahod', 'Kheda', 'Botad', 'Aravalli', 'Gir Somnath',
  'Dwarka', 'Sabarkantha', 'Banaskantha',
  'Jaipur', 'Jodhpur', 'Udaipur', 'Kota', 'Ajmer', 'Bikaner',
  'Alwar', 'Bharatpur', 'Sikar', 'Pali', 'Sri Ganganagar', 'Tonk',
  'Chittorgarh', 'Barmer', 'Jhunjhunu', 'Nagaur', 'Jhalawar', 'Dungarpur',
  'Banswara', 'Sawai Madhopur', 'Beawar', 'Hanumangarh', 'Jaisalmer',
  'Bhopal', 'Indore', 'Jabalpur', 'Gwalior', 'Ujjain', 'Sagar',
  'Dewas', 'Satna', 'Ratlam', 'Rewa', 'Singrauli', 'Katni',
  'Chhindwara', 'Bhind', 'Guna', 'Shivpuri', 'Vidisha', 'Damoh',
  'Mandsaur', 'Khargone', 'Neemuch', 'Chhatarpur', 'Tikamgarh',
  'Shahdol', 'Anuppur', 'Mandla', 'Dindori', 'Balaghat',
  'Lucknow', 'Kanpur', 'Agra', 'Varanasi', 'Meerut', 'Allahabad',
  'Bareilly', 'Aligarh', 'Moradabad', 'Gorakhpur', 'Noida', 'Ghaziabad',
  'Saharanpur', 'Faizabad', 'Jhansi', 'Mathura', 'Firozabad', 'Muzaffarnagar',
  'Shahjahanpur', 'Rampur', 'Hardoi', 'Hathras', 'Mainpuri', 'Etah',
  'Bulandshahr', 'Hapur', 'Sambhal', 'Amroha', 'Bijnor', 'Pilibhit',
  'Sitapur', 'Unnao', 'Rae Bareli', 'Banda', 'Fatehpur', 'Pratapgarh',
  'Azamgarh', 'Jaunpur', 'Basti', 'Gonda', 'Bahraich', 'Shravasti',
  'Balrampur', 'Lakhimpur Kheri', 'Mau', 'Deoria', 'Ballia', 'Ghazipur',
  'Patna', 'Gaya', 'Bhagalpur', 'Muzaffarpur', 'Purnia', 'Darbhanga',
  'Bihar Sharif', 'Arrah', 'Begusarai', 'Katihar', 'Munger', 'Chhapra',
  'Samastipur', 'Siwan', 'Madhubani', 'Sitamarhi', 'Motihari', 'Saharsa',
  'Supaul', 'Araria', 'Buxar', 'Jehanabad', 'Nawada', 'Aurangabad',
  'Kolkata', 'Asansol', 'Siliguri', 'Howrah', 'Durgapur', 'Darjeeling',
  'Kharagpur', 'Bardhaman', 'Haldia', 'Cooch Behar', 'Midnapore', 'Bankura',
  'Malda', 'Murshidabad', 'Jalpaiguri', 'Birbhum', 'Purulia', 'Nadia',
  'South 24 Parganas', 'North 24 Parganas', 'Raiganj', 'Balurghat',
  'Delhi', 'New Delhi', 'Dwarka', 'Rohini', 'Janakpuri', 'Lajpat Nagar',
  'Karol Bagh', 'Pitampura', 'Saket', 'Vasant Kunj',
  'Gurugram', 'Faridabad', 'Panipat', 'Ambala', 'Yamunanagar', 'Rohtak',
  'Hisar', 'Karnal', 'Sonipat', 'Panchkula', 'Bhiwani', 'Sirsa',
  'Jhajjar', 'Rewari', 'Fatehabad', 'Kaithal', 'Kurukshetra', 'Palwal',
  'Ludhiana', 'Amritsar', 'Jalandhar', 'Patiala', 'Bathinda', 'Mohali',
  'Pathankot', 'Hoshiarpur', 'Batala', 'Moga', 'Firozpur', 'Abohar',
  'Rajpura', 'Phagwara', 'Khanna', 'Rupnagar', 'Faridkot', 'Muktsar',
  'Chandigarh',
  'Shimla', 'Dharamshala', 'Solan', 'Mandi', 'Kullu', 'Hamirpur',
  'Una', 'Bilaspur', 'Chamba', 'Kangra', 'Sirmaur', 'Kinnaur',
  'Dehradun', 'Haridwar', 'Rishikesh', 'Nainital', 'Roorkee', 'Haldwani',
  'Kashipur', 'Rudrapur', 'Kotdwar', 'Pithoragarh', 'Champawat',
  'Ranchi', 'Jamshedpur', 'Dhanbad', 'Bokaro', 'Hazaribagh', 'Deoghar',
  'Giridih', 'Ramgarh', 'Phusro', 'Chatra', 'Dumka', 'Palamu',
  'Bhubaneswar', 'Cuttack', 'Rourkela', 'Brahmapur', 'Sambalpur', 'Puri',
  'Balasore', 'Bhadrak', 'Baripada', 'Jharsuguda', 'Keonjhar', 'Angul',
  'Dhenkanal', 'Bolangir', 'Koraput', 'Rayagada', 'Sundargarh',
  'Raipur', 'Bhilai', 'Durg', 'Bilaspur', 'Korba', 'Rajnandgaon',
  'Jagdalpur', 'Ambikapur', 'Raigarh', 'Mahasamund', 'Dhamtari',
  'Guwahati', 'Dibrugarh', 'Silchar', 'Jorhat', 'Tezpur', 'Nagaon',
  'Tinsukia', 'Bongaigaon', 'Karimganj', 'Hailakandi', 'Dhubri',
  'Imphal', 'Shillong', 'Aizawl', 'Itanagar', 'Kohima', 'Gangtok',
  'Agartala', 'Dispur', 'Dimapur', 'Churachandpur',
  'Panaji', 'Margao', 'Vasco da Gama', 'Mapusa', 'Ponda',
  'Srinagar', 'Jammu', 'Anantnag', 'Baramulla', 'Sopore', 'Leh', 'Kargil',
  'Pondicherry', 'Kavaratti', 'Port Blair', 'Daman', 'Silvassa',
]

export const OCCUPATIONS = [
  'Software Engineer / Developer', 'Business Analyst', 'Sales & Marketing Professional',
  'Teacher / Educator', 'Doctor / Healthcare Professional', 'Accountant / Finance Professional',
  'HR / Recruitment', 'Student', 'Automation Engineer / Developer', 'Government Employee',
  'Entrepreneur / Business Owner', 'Freelancer / Consultant', 'Other',
]

export const WORK_STYLES = [
  'Talking to people (calls / sales)', 'Writing / content',
  'Building systems / tech', 'Managing / organizing',
]

export const PROBLEMS = [
  'Lack of money / income', 'No skills / direction', 'Poor marketing / sales',
  'Health / fitness issues', 'Time management', 'Business growth stuck',
  'Lack of confidence', 'Other',
]

export const EXPERIENCE_LEVELS = [
  'No experience', 'Tried but failed', 'Small wins', 'Consistent results', 'Advanced / expert',
]

export const WORK_RESTRICTIONS = [
  'Can work anytime', 'Only part-time', 'Only weekends', 'Strict limited hours',
]

export const PRICE_ZONES = [
  'Low-ticket (₹499–₹2K)', 'Mid-ticket (₹2K–₹20K)', 'High-ticket (₹20K+)',
]

export const STEPS = ['Profile', 'Business', 'Finance', 'Context', 'Review']

export const STRENGTHS = ['Communication', 'Technical / Coding', 'Leadership', 'Creativity', 'Sales & Persuasion', 'Research & Analysis', 'Design', 'Teaching / Coaching', 'Organisation', 'Networking', 'Writing', 'Operations']
export const INDUSTRIES = ['Technology / SaaS', 'E-commerce / Retail', 'Education / EdTech', 'Health & Wellness', 'Finance / Fintech', 'Content Creation', 'Real Estate', 'Food & Beverage', 'Consulting / Coaching', 'Manufacturing', 'Agriculture', 'Travel & Tourism', 'Media & Entertainment', 'Logistics']
export const BIZ_MODELS = ['Freelance / Services', 'Product-based', 'Subscription / SaaS', 'Marketplace / Platform', 'Agency', 'Content Monetisation', 'Affiliate / Reselling', 'Physical Store', 'D2C Brand']
export const CAPITALS = ['Zero budget', 'Under ₹50,000', '₹50K – ₹2L', '₹2L – ₹10L', '₹10L – ₹50L', '₹50L+', 'Open to investors']
export const INCOMES = ['₹20K – 50K', '₹50K – 1L', '₹1L – 5L', '₹5L – 20L', '₹20L+']
export const TIMELINES = ['Within 1 month', '1–3 months', '3–6 months', '6–12 months', '1–2 years']
export const RISK_MAP = { 1: 'Very Conservative', 2: 'Conservative', 3: 'Balanced', 4: 'Aggressive', 5: 'Very Aggressive' }
export const CHALLENGES = ['No technical skills', 'Limited network', 'No marketing experience', 'Strong competition', 'Regulatory hurdles', 'Time constraints', 'Family responsibilities', 'Finding customers', 'Capital shortage', 'Lack of confidence']
export const FOCUSES = ['Fast cash flow first', 'Long-term scalable', 'Bootstrapped / lean', 'Investor-ready', 'Solo operator', 'Build a team', 'Digital-first', 'Local market focus']
export const EDUCATIONS = ["High School", "Diploma / Certificate", "Bachelor's Degree", "Master's Degree", "PhD / Doctorate", "Self-taught / No degree"]

export const OUTPUT_LANGUAGES = ["English", "Hinglish (Roman Hindi)"];

export const PAGE_TITLES = ['Personal Profile', 'Business Interests', 'Money & Timeline', 'Ground Reality', 'Review & Generate']
export const PAGE_DESCS = [
  'Your background shapes every recommendation we make.',
  "Select everything that genuinely excites you — don't filter.",
  'Honest numbers lead to realistic, achievable plans.',
  'Real constraints produce real strategies.',
  'Confirm your inputs and choose a strategy direction.',
]

export function defaultForm() {
  return {
    name: '', age: '', gender: '', occupation: '', education: '', strengths: [], weekly_hours: 10,
    industries: [], business_model: [], business_idea: '',
    capital: '', income_target: '', timeline: '', risk_level: 3,
    location: '', assets: '', challenges: [], extra_context: '', strategy_focus: '', preference: '',
    problem: '', experience: '', restriction: '', price_zone: '', language: 'English',
  }
}

// Fields owned by each wizard step — used for "Reset Current Step"
export const STEP_FIELDS = {
  1: ['name', 'age', 'gender', 'occupation', 'education', 'strengths', 'preference', 'weekly_hours'],
  2: ['industries', 'problem', 'business_model', 'experience', 'business_idea'],
  3: ['capital', 'income_target', 'price_zone', 'timeline', 'risk_level'],
  4: ['location', 'challenges', 'restriction', 'assets', 'extra_context'],
  5: ['language', 'strategy_focus'],
}

export function resetStepFields(form, step) {
  const defaults = defaultForm()
  const fields = STEP_FIELDS[step] || []
  const next = { ...form }
  fields.forEach(f => { next[f] = defaults[f] })
  return next
}

export function getMissing(step, f, locOk) {
  const m = []
  if (step === 1) {
    if (!f.name.trim()) m.push('Full name')
    if (!f.age) m.push('Age')
    if (!f.occupation || f.occupation === 'Other') {
      if (!f.occupation || f.occupation === 'Other') m.push('Occupation (select or describe)')
    }
    if (!f.education) m.push('Education level')
    if (!f.strengths.length) m.push('At least one strength')
    if (!f.preference) m.push('Work style preference')
  }
  if (step === 2) {
    if (!f.industries.length) m.push('At least one industry')
    if (!f.business_model.length) m.push('At least one business model')
    if (!f.business_idea.trim()) m.push('Business idea description')
    if (!f.problem) m.push('Main problem')
  }
  if (step === 3) {
    if (!f.capital) m.push('Startup capital')
    if (!f.income_target) m.push('Income target')
    if (!f.timeline) m.push('Timeline')
  }
  if (step === 4) {
    if (!locOk) m.push('City (must confirm from dropdown or enter manually)')
    if (!f.challenges.length) m.push('At least one challenge')
    if (!f.assets.trim()) m.push('Existing assets')
    if (!f.restriction) m.push('Work restriction')
  }
  if (step === 5) {
    if (!f.strategy_focus) m.push('Strategy direction')
  }
  return m
}

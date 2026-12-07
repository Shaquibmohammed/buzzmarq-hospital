export const hospital = {
  name: 'Buzzmarq Hospital', short: 'BUZZMARQ',
  tagline: 'Multi-Specialty Care',
  emergency: '+91 6207283117', reception: '+91 6207283117', whatsapp: '919876543210',
  opdSummary: 'OPD Mon–Sat, 9 AM – 8 PM', location: 'Hospital Road, Gopalganj ',
  address: '2nd Floor, CareNest Tower, Hospital Road, Gopalganj , Bihar 800001',
  landmark: 'Opposite City Centre Mall, near Boring Road crossing',
  hours: [['Monday – Saturday (Morning OPD)', '9:00 AM – 1:00 PM'], ['Monday – Saturday (Evening OPD)', '5:00 PM – 8:00 PM'], ['Sunday', 'Emergency only'], ['Emergency & Pharmacy', 'Open 24 × 7']],
  mapSrc: 'https://www.google.com/maps?q=Boring+Road+Patna&output=embed',
}
export const navLinks = [['Home', '#home'], ['Doctors', '#doctors'], ['Specialties', '#specialties'], ['Facilities', '#facilities'], ['Patient Reviews', '#reviews'], ['Contact', '#contact']]
export const trustBadges = ['NABH standard hygiene', '15+ years combined experience', 'Same-day appointments', 'Cashless insurance support']
export const doctors = [
  { id: 'sharma', name: 'Dr. Raghib Hasan', last: 'Hasan', role: 'Chief Physician & Gasterology', quals: 'MBBS, MD (General Medicine)', reg: 'BMC/12345', exp: 22, tags: ['Diabetes', 'Thyroid', 'Hypertension', 'Fever & Infections'], days: 'Mon – Sat', timings: '9 AM – 1 PM & 5 PM – 7 PM', photo: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=600&q=80' },
  { id: 'verma', name: 'Dr. Neha Perween', last: 'Perween', role: 'Kids specialist', quals: 'MBBS, MS (Orthopaedics)', reg: 'BMC/23456', exp: 18, tags: ['Joint Replacement', 'Fractures', 'Sports Injury', 'Spine Pain'], days: 'Mon, Wed, Fri, Sat', timings: '10 AM – 1 PM & 5 PM – 8 PM', photo: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=600&q=80' },
  { id: 'singh', name: 'Dr. Meera Singh', last: 'Singh', role: 'Consultant Gynecologist ', quals: 'MBBS, MS (Obs & Gynae)', reg: 'BMC/34567', exp: 16, tags: ['Antenatal Care', 'Normal & C-Section Delivery', 'PCOS', 'Infertility'], days: 'Mon – Sat', timings: '9 AM – 1 PM & 4 PM – 7 PM', photo: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=600&q=80' },
]
export const specialties = [
  { title: 'General Medicine & Diabetes', icon: 'Stethoscope', cat: 'Medical', desc: 'Long-term care for chronic conditions and everyday illness.', procedures: ['Diabetes management', 'Thyroid evaluation', 'BP monitoring', 'Fever & infection care'] },
  { title: 'Orthopedics & Trauma', icon: 'Bone', cat: 'Surgical', desc: 'Joint, bone and spine care from diagnosis to rehab.', procedures: ['Knee & hip replacement', 'Fracture fixation', 'Arthroscopy', 'Physiotherapy plans'] },
  { title: "Women's Health & Maternity", icon: 'Baby', cat: 'Women', desc: 'Pregnancy, delivery and gynecological care in one team.', procedures: ['Antenatal check-ups', 'Normal & C-section delivery', 'PCOS treatment', 'Family planning'] },
  { title: 'Minor OT & Daycare', icon: 'Scissors', cat: 'Surgical', desc: 'Go home the same day after minor procedures.', procedures: ['Wound suturing', 'Abscess drainage', 'Cyst removal', 'Dressing & plaster'] },
  { title: 'Pathology & Diagnostics', icon: 'FlaskConical', cat: 'Diagnostics', desc: 'Automated lab with reports on your phone.', procedures: ['Full blood profile', 'HbA1c & thyroid', 'Digital X-Ray', 'Ultrasound'] },
  { title: 'Pharmacy', icon: 'Pill', cat: 'Diagnostics', desc: 'In-house pharmacy open round the clock.', procedures: ['Prescription fulfilment', 'Home delivery nearby', 'Insulin & cold-chain', 'Surgical supplies'] },
]
export const categories = ['All', 'Medical', 'Surgical', 'Women', 'Diagnostics']
export const facilities = [
  ['Digital X-Ray & Ultrasound', 'In-house imaging, reports within hours.', 'ScanLine'],
  ['24/7 Pathology Lab', 'Automated analyzers, reports by WhatsApp.', 'FlaskConical'],
  ['AC Private & Semi-Private Wards', 'Clean, quiet rooms with attendant space.', 'BedDouble'],
  ['Modular Minor OT', 'Sterile theatre for daycare procedures.', 'Syringe'],
  ['24/7 Pharmacy', 'Medicines available at any hour.', 'Pill'],
  ['Ambulance Support', 'Call for pickup within the city limits.', 'Ambulance'],
]
export const insurers = ['Star Health', 'HDFC ERGO', 'ICICI Lombard', 'Niva Bupa', 'Care Health', 'Medi Assist', 'Paramount TPA']
export const testimonials = [
  { name: 'Sunita Devi', tag: 'Dr. Singh · Maternity', text: 'Dr. Singh stayed with us through the entire delivery. No rushing, no confusion about the bill.' },
  { name: 'Ramesh Kumar', tag: 'Dr. Verma · Orthopedics', text: 'I was walking with support the day after my knee surgery. The physio plan was clear and realistic.' },
  { name: 'Afsana Parveen', tag: 'Dr. Sharma · Diabetes', text: 'My sugar levels are finally steady. The doctor explains every report instead of just handing a prescription.' },
  { name: 'Vikash Anand', tag: 'Daycare Procedure', text: 'Minor surgery in the morning, home by evening. Cashless approval took under an hour.' },
]
export const faqs = [
  ['Do I need an appointment, or can I walk in?', 'Walk-ins are welcome during OPD hours. Booking ahead gets you a fixed slot and shorter waiting.'],
  ['How do emergency admissions work?', 'Call the 24/7 helpline or come straight to the emergency desk. We stabilise first; paperwork follows.'],
  ['How do I receive lab reports?', 'Reports are sent to your WhatsApp and phone number, and printed copies stay available at reception.'],
  ['Which payment and insurance modes do you accept?', 'Cash, UPI, cards and cashless claims with major TPAs. Ayushman Bharat and CGHS beneficiaries can ask reception for eligibility.'],
]

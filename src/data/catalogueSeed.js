export const RESOURCE_TYPES = [
  'Previous Year Question Papers (PYQs)',
  'Short Notes',
  'Handwritten Notes',
  'Unit-wise Notes',
  'Important Questions',
  'Assignments',
  'Practical Files',
  'Lab Manuals',
  'Syllabus',
  'Model Question Papers',
];

export const DEGREE_TYPES = ['Undergraduate', 'Integrated', 'Diploma'];

export const INITIAL_CATEGORIES = [
  {
    id: 'cat-eng',
    code: 'A',
    name: 'Engineering & Technology',
    description:
      'B.Tech, B.E., BCA, B.Arch, B.Plan, B.Des, B.Sc. IT, and vocational technology programmes.',
    active: true,
  },
  {
    id: 'cat-sci',
    code: 'B',
    name: 'Science',
    description:
      'B.Sc., B.Sc. Honours, BS, B.Stat., and B.Math. across pure and applied sciences.',
    active: true,
  },
  {
    id: 'cat-com',
    code: 'C',
    name: 'Commerce & Management',
    description:
      'B.Com., B.Com. Honours, BBA, BBM, BMS, BAF, BFM, and BBI programmes.',
    active: true,
  },
  {
    id: 'cat-arts',
    code: 'D',
    name: 'Arts & Humanities',
    description:
      'BA, BA Honours, BFA, BPA, BJMC, BMM, BSW, and library science programmes.',
    active: true,
  },
  {
    id: 'cat-med',
    code: 'E',
    name: 'Medical & Healthcare',
    description:
      'MBBS, BDS, AYUSH, Pharmacy, Nursing, Physiotherapy, and allied health sciences.',
    active: true,
  },
  {
    id: 'cat-agri',
    code: 'F',
    name: 'Agriculture & Veterinary Sciences',
    description:
      'Agriculture, Horticulture, Forestry, Veterinary Science, Fisheries, and Dairy Technology.',
    active: true,
  },
  {
    id: 'cat-law',
    code: 'G',
    name: 'Law',
    description:
      'Three-year LL.B. and five-year integrated BA, BBA, B.Com, and B.Sc. LL.B. degrees.',
    active: true,
  },
  {
    id: 'cat-edu',
    code: 'H',
    name: 'Education & Teaching',
    description:
      'B.Ed., B.El.Ed., integrated teacher education (ITEP), B.P.Ed., and D.El.Ed.',
    active: true,
  },
  {
    id: 'cat-design',
    code: 'I',
    name: 'Design, Fashion & Creative Arts',
    description:
      'Product, UI/UX, Communication, Interior, Fashion, Animation, and Fine Arts.',
    active: true,
  },
  {
    id: 'cat-hosp',
    code: 'J',
    name: 'Hotel Management, Tourism & Hospitality',
    description:
      'BHM, BHMCT, Hospitality, Culinary Arts, Tourism, and Aviation hospitality.',
    active: true,
  },
  {
    id: 'cat-av',
    code: 'K',
    name: 'Aviation, Defence & Maritime',
    description:
      'Aviation, Aircraft Maintenance, Nautical Science, Marine Engineering, and Defence Studies.',
    active: true,
  },
  {
    id: 'cat-sports',
    code: 'L',
    name: 'Sports & Physical Education',
    description:
      'B.P.Ed., Sports Science, Sports Management, Yoga, and Exercise Science.',
    active: true,
  },
  {
    id: 'cat-other',
    code: 'M',
    name: 'Other Professional & Specialised Courses',
    description:
      'Forensic Science, Criminology, Psychology, Actuarial Science, Genetics, and Public Health.',
    active: true,
  },
];

// Canonical course records (no duplicates across categories; categoryIds supports multi-category association)
export const INITIAL_COURSES = [
  // A. Engineering & Technology
  { id: 'crs-btech', abbreviation: 'B.Tech', fullName: 'Bachelor of Technology', degreeType: 'Undergraduate', categoryIds: ['cat-eng'], active: true, verified: true },
  { id: 'crs-be', abbreviation: 'B.E.', fullName: 'Bachelor of Engineering', degreeType: 'Undergraduate', categoryIds: ['cat-eng'], active: true, verified: true },
  { id: 'crs-bca', abbreviation: 'BCA', fullName: 'Bachelor of Computer Applications', degreeType: 'Undergraduate', categoryIds: ['cat-eng'], active: true, verified: true },
  { id: 'crs-barch', abbreviation: 'B.Arch', fullName: 'Bachelor of Architecture', degreeType: 'Undergraduate', categoryIds: ['cat-eng'], active: true, verified: true },
  { id: 'crs-bplan', abbreviation: 'B.Plan', fullName: 'Bachelor of Planning', degreeType: 'Undergraduate', categoryIds: ['cat-eng'], active: true, verified: true },
  { id: 'crs-bdes', abbreviation: 'B.Des.', fullName: 'Bachelor of Design', degreeType: 'Undergraduate', categoryIds: ['cat-eng', 'cat-design'], active: true, verified: true },
  { id: 'crs-bsc-it', abbreviation: 'B.Sc. IT', fullName: 'Bachelor of Science in Information Technology', degreeType: 'Undergraduate', categoryIds: ['cat-eng', 'cat-sci'], active: true, verified: true },
  { id: 'crs-bvoc', abbreviation: 'B.Voc', fullName: 'Bachelor of Vocation', degreeType: 'Undergraduate', categoryIds: ['cat-eng'], active: true, verified: true },

  // B. Science
  { id: 'crs-bsc', abbreviation: 'B.Sc.', fullName: 'Bachelor of Science', degreeType: 'Undergraduate', categoryIds: ['cat-sci'], active: true, verified: true },
  { id: 'crs-bsc-hons', abbreviation: 'B.Sc. Honours', fullName: 'Bachelor of Science (Honours)', degreeType: 'Undergraduate', categoryIds: ['cat-sci'], active: true, verified: true },
  { id: 'crs-bs', abbreviation: 'BS', fullName: 'Bachelor of Science (4-Year Research)', degreeType: 'Undergraduate', categoryIds: ['cat-sci'], active: true, verified: true },
  { id: 'crs-bstat', abbreviation: 'B.Stat.', fullName: 'Bachelor of Statistics', degreeType: 'Undergraduate', categoryIds: ['cat-sci'], active: true, verified: true },
  { id: 'crs-bmath', abbreviation: 'B.Math.', fullName: 'Bachelor of Mathematics', degreeType: 'Undergraduate', categoryIds: ['cat-sci'], active: true, verified: true },

  // C. Commerce & Management
  { id: 'crs-bcom', abbreviation: 'B.Com.', fullName: 'Bachelor of Commerce', degreeType: 'Undergraduate', categoryIds: ['cat-com'], active: true, verified: true },
  { id: 'crs-bcom-hons', abbreviation: 'B.Com. Honours', fullName: 'Bachelor of Commerce (Honours)', degreeType: 'Undergraduate', categoryIds: ['cat-com'], active: true, verified: true },
  { id: 'crs-bba', abbreviation: 'BBA', fullName: 'Bachelor of Business Administration', degreeType: 'Undergraduate', categoryIds: ['cat-com'], active: true, verified: true },
  { id: 'crs-bbm', abbreviation: 'BBM', fullName: 'Bachelor of Business Management', degreeType: 'Undergraduate', categoryIds: ['cat-com'], active: true, verified: true },
  { id: 'crs-bms', abbreviation: 'BMS', fullName: 'Bachelor of Management Studies', degreeType: 'Undergraduate', categoryIds: ['cat-com'], active: true, verified: true },
  { id: 'crs-baf', abbreviation: 'BAF', fullName: 'Bachelor of Accounting and Finance', degreeType: 'Undergraduate', categoryIds: ['cat-com'], active: true, verified: true },
  { id: 'crs-bfm', abbreviation: 'BFM', fullName: 'Bachelor of Financial Markets', degreeType: 'Undergraduate', categoryIds: ['cat-com'], active: true, verified: true },
  { id: 'crs-bbi', abbreviation: 'BBI', fullName: 'Bachelor of Banking and Insurance', degreeType: 'Undergraduate', categoryIds: ['cat-com'], active: true, verified: true },

  // D. Arts & Humanities
  { id: 'crs-ba', abbreviation: 'BA', fullName: 'Bachelor of Arts', degreeType: 'Undergraduate', categoryIds: ['cat-arts'], active: true, verified: true },
  { id: 'crs-ba-hons', abbreviation: 'BA Honours', fullName: 'Bachelor of Arts (Honours)', degreeType: 'Undergraduate', categoryIds: ['cat-arts'], active: true, verified: true },
  { id: 'crs-bfa', abbreviation: 'BFA', fullName: 'Bachelor of Fine Arts', degreeType: 'Undergraduate', categoryIds: ['cat-arts', 'cat-design'], active: true, verified: true },
  { id: 'crs-bpa', abbreviation: 'BPA', fullName: 'Bachelor of Performing Arts', degreeType: 'Undergraduate', categoryIds: ['cat-arts'], active: true, verified: true },
  { id: 'crs-bjmc', abbreviation: 'BJMC', fullName: 'Bachelor of Journalism and Mass Communication', degreeType: 'Undergraduate', categoryIds: ['cat-arts', 'cat-other'], active: true, verified: true },
  { id: 'crs-bmm', abbreviation: 'BMM', fullName: 'Bachelor of Mass Media', degreeType: 'Undergraduate', categoryIds: ['cat-arts', 'cat-other'], active: true, verified: true },
  { id: 'crs-bsw', abbreviation: 'BSW', fullName: 'Bachelor of Social Work', degreeType: 'Undergraduate', categoryIds: ['cat-arts'], active: true, verified: true },
  { id: 'crs-blibisc', abbreviation: 'B.Lib.I.Sc.', fullName: 'Bachelor of Library and Information Science', degreeType: 'Undergraduate', categoryIds: ['cat-arts', 'cat-other'], active: true, verified: true },

  // E. Medical & Healthcare
  { id: 'crs-mbbs', abbreviation: 'MBBS', fullName: 'Bachelor of Medicine and Bachelor of Surgery', degreeType: 'Undergraduate', categoryIds: ['cat-med'], active: true, verified: true },
  { id: 'crs-bds', abbreviation: 'BDS', fullName: 'Bachelor of Dental Surgery', degreeType: 'Undergraduate', categoryIds: ['cat-med'], active: true, verified: true },
  { id: 'crs-bams', abbreviation: 'BAMS', fullName: 'Bachelor of Ayurvedic Medicine and Surgery', degreeType: 'Undergraduate', categoryIds: ['cat-med'], active: true, verified: true },
  { id: 'crs-bhms', abbreviation: 'BHMS', fullName: 'Bachelor of Homeopathic Medicine and Surgery', degreeType: 'Undergraduate', categoryIds: ['cat-med'], active: true, verified: true },
  { id: 'crs-bums', abbreviation: 'BUMS', fullName: 'Bachelor of Unani Medicine and Surgery', degreeType: 'Undergraduate', categoryIds: ['cat-med'], active: true, verified: true },
  { id: 'crs-bsms', abbreviation: 'BSMS', fullName: 'Bachelor of Siddha Medicine and Surgery', degreeType: 'Undergraduate', categoryIds: ['cat-med'], active: true, verified: true },
  { id: 'crs-bnys', abbreviation: 'BNYS', fullName: 'Bachelor of Naturopathy and Yogic Sciences', degreeType: 'Undergraduate', categoryIds: ['cat-med'], active: true, verified: true },
  { id: 'crs-bpharm', abbreviation: 'B.Pharm', fullName: 'Bachelor of Pharmacy', degreeType: 'Undergraduate', categoryIds: ['cat-med'], active: true, verified: true },
  { id: 'crs-pharmd', abbreviation: 'Pharm.D', fullName: 'Doctor of Pharmacy', degreeType: 'Undergraduate', categoryIds: ['cat-med'], active: true, verified: true },
  { id: 'crs-bsc-nursing', abbreviation: 'B.Sc. Nursing', fullName: 'Bachelor of Science in Nursing', degreeType: 'Undergraduate', categoryIds: ['cat-med'], active: true, verified: true },
  { id: 'crs-gnm', abbreviation: 'GNM', fullName: 'General Nursing and Midwifery', degreeType: 'Diploma', categoryIds: ['cat-med'], active: true, verified: true },
  { id: 'crs-bpt', abbreviation: 'BPT', fullName: 'Bachelor of Physiotherapy', degreeType: 'Undergraduate', categoryIds: ['cat-med'], active: true, verified: true },
  { id: 'crs-bot', abbreviation: 'BOT', fullName: 'Bachelor of Occupational Therapy', degreeType: 'Undergraduate', categoryIds: ['cat-med'], active: true, verified: true },
  { id: 'crs-baslp', abbreviation: 'BASLP', fullName: 'Bachelor of Audiology and Speech-Language Pathology', degreeType: 'Undergraduate', categoryIds: ['cat-med'], active: true, verified: true },
  { id: 'crs-bmlt', abbreviation: 'BMLT', fullName: 'Bachelor of Medical Laboratory Technology', degreeType: 'Undergraduate', categoryIds: ['cat-med'], active: true, verified: true },
  { id: 'crs-boptom', abbreviation: 'B.Optom', fullName: 'Bachelor of Optometry', degreeType: 'Undergraduate', categoryIds: ['cat-med'], active: true, verified: true },
  { id: 'crs-bsc-radiology', abbreviation: 'B.Sc. Radiology', fullName: 'Bachelor of Science in Radiology & Imaging', degreeType: 'Undergraduate', categoryIds: ['cat-med'], active: true, verified: true },
  { id: 'crs-bsc-ott', abbreviation: 'B.Sc. OTT', fullName: 'B.Sc. Operation Theatre Technology', degreeType: 'Undergraduate', categoryIds: ['cat-med'], active: true, verified: true },
  { id: 'crs-bsc-dialysis', abbreviation: 'B.Sc. Dialysis', fullName: 'B.Sc. Dialysis Technology', degreeType: 'Undergraduate', categoryIds: ['cat-med'], active: true, verified: true },
  { id: 'crs-bsc-anaesthesia', abbreviation: 'B.Sc. Anaesthesia', fullName: 'B.Sc. Anaesthesia Technology', degreeType: 'Undergraduate', categoryIds: ['cat-med'], active: true, verified: true },
  { id: 'crs-bsc-mit', abbreviation: 'B.Sc. MIT', fullName: 'B.Sc. Medical Imaging Technology', degreeType: 'Undergraduate', categoryIds: ['cat-med'], active: true, verified: true },

  // F. Agriculture & Veterinary Sciences
  { id: 'crs-bsc-agri', abbreviation: 'B.Sc. Agriculture', fullName: 'Bachelor of Science in Agriculture', degreeType: 'Undergraduate', categoryIds: ['cat-agri'], active: true, verified: true },
  { id: 'crs-bsc-hort', abbreviation: 'B.Sc. Horticulture', fullName: 'Bachelor of Science in Horticulture', degreeType: 'Undergraduate', categoryIds: ['cat-agri'], active: true, verified: true },
  { id: 'crs-bsc-forestry', abbreviation: 'B.Sc. Forestry', fullName: 'Bachelor of Science in Forestry', degreeType: 'Undergraduate', categoryIds: ['cat-agri'], active: true, verified: true },
  { id: 'crs-bvsc', abbreviation: 'B.V.Sc. & A.H.', fullName: 'Bachelor of Veterinary Science and Animal Husbandry', degreeType: 'Undergraduate', categoryIds: ['cat-agri'], active: true, verified: true },
  { id: 'crs-bfsc', abbreviation: 'B.F.Sc.', fullName: 'Bachelor of Fisheries Science', degreeType: 'Undergraduate', categoryIds: ['cat-agri'], active: true, verified: true },
  { id: 'crs-btech-agri', abbreviation: 'B.Tech. Agricultural Engg.', fullName: 'Bachelor of Technology in Agricultural Engineering', degreeType: 'Undergraduate', categoryIds: ['cat-agri', 'cat-eng'], active: true, verified: true },
  { id: 'crs-bsc-dairy', abbreviation: 'B.Sc. Dairy Technology', fullName: 'Bachelor of Science in Dairy Technology', degreeType: 'Undergraduate', categoryIds: ['cat-agri'], active: true, verified: true },
  { id: 'crs-bsc-food', abbreviation: 'B.Sc. Food Technology', fullName: 'Bachelor of Science in Food Technology', degreeType: 'Undergraduate', categoryIds: ['cat-agri'], active: true, verified: true },
  { id: 'crs-bsc-seri', abbreviation: 'B.Sc. Sericulture', fullName: 'Bachelor of Science in Sericulture', degreeType: 'Undergraduate', categoryIds: ['cat-agri'], active: true, verified: true },
  { id: 'crs-bsc-agribiz', abbreviation: 'B.Sc. Agribusiness', fullName: 'Bachelor of Science in Agribusiness Management', degreeType: 'Undergraduate', categoryIds: ['cat-agri'], active: true, verified: true },

  // G. Law
  { id: 'crs-llb', abbreviation: 'LL.B.', fullName: 'Bachelor of Laws', degreeType: 'Undergraduate', categoryIds: ['cat-law'], active: true, verified: true },
  { id: 'crs-ba-llb', abbreviation: 'BA LL.B.', fullName: 'Bachelor of Arts & Bachelor of Laws', degreeType: 'Integrated', categoryIds: ['cat-law'], active: true, verified: true },
  { id: 'crs-bba-llb', abbreviation: 'BBA LL.B.', fullName: 'Bachelor of Business Administration & Bachelor of Laws', degreeType: 'Integrated', categoryIds: ['cat-law'], active: true, verified: true },
  { id: 'crs-bcom-llb', abbreviation: 'B.Com LL.B.', fullName: 'Bachelor of Commerce & Bachelor of Laws', degreeType: 'Integrated', categoryIds: ['cat-law'], active: true, verified: true },
  { id: 'crs-bsc-llb', abbreviation: 'B.Sc. LL.B.', fullName: 'Bachelor of Science & Bachelor of Laws', degreeType: 'Integrated', categoryIds: ['cat-law'], active: true, verified: true },

  // H. Education & Teaching
  { id: 'crs-bed', abbreviation: 'B.Ed.', fullName: 'Bachelor of Education', degreeType: 'Undergraduate', categoryIds: ['cat-edu'], active: true, verified: true },
  { id: 'crs-beled', abbreviation: 'B.El.Ed.', fullName: 'Bachelor of Elementary Education', degreeType: 'Undergraduate', categoryIds: ['cat-edu'], active: true, verified: true },
  { id: 'crs-ba-bed', abbreviation: 'BA B.Ed.', fullName: 'Integrated Bachelor of Arts & Education', degreeType: 'Integrated', categoryIds: ['cat-edu'], active: true, verified: true },
  { id: 'crs-bsc-bed', abbreviation: 'B.Sc. B.Ed.', fullName: 'Integrated Bachelor of Science & Education', degreeType: 'Integrated', categoryIds: ['cat-edu'], active: true, verified: true },
  { id: 'crs-bcom-bed', abbreviation: 'B.Com. B.Ed.', fullName: 'Integrated Bachelor of Commerce & Education', degreeType: 'Integrated', categoryIds: ['cat-edu'], active: true, verified: true },
  { id: 'crs-itep', abbreviation: 'ITEP', fullName: 'Integrated Teacher Education Programme', degreeType: 'Integrated', categoryIds: ['cat-edu'], active: true, verified: true },
  { id: 'crs-bped', abbreviation: 'B.P.Ed.', fullName: 'Bachelor of Physical Education', degreeType: 'Undergraduate', categoryIds: ['cat-edu', 'cat-sports'], active: true, verified: true },
  { id: 'crs-deled', abbreviation: 'D.El.Ed.', fullName: 'Diploma in Elementary Education', degreeType: 'Diploma', categoryIds: ['cat-edu'], active: true, verified: true },

  // I. Design, Fashion & Creative Arts
  { id: 'crs-bsc-fashion', abbreviation: 'B.Sc. Fashion Design', fullName: 'Bachelor of Science in Fashion Design', degreeType: 'Undergraduate', categoryIds: ['cat-design'], active: true, verified: true },
  { id: 'crs-bsc-fashion-tech', abbreviation: 'B.Sc. Fashion Tech', fullName: 'B.Sc. Fashion Technology', degreeType: 'Undergraduate', categoryIds: ['cat-design'], active: true, verified: true },
  { id: 'crs-bdes-uiux', abbreviation: 'B.Des. UI/UX Design', fullName: 'Bachelor of Design in UI/UX Design', degreeType: 'Undergraduate', categoryIds: ['cat-design'], active: true, verified: true },
  { id: 'crs-bdes-product', abbreviation: 'B.Des. Product Design', fullName: 'Bachelor of Design in Product Design', degreeType: 'Undergraduate', categoryIds: ['cat-design'], active: true, verified: true },
  { id: 'crs-bdes-comm', abbreviation: 'B.Des. Communication', fullName: 'Bachelor of Design in Communication Design', degreeType: 'Undergraduate', categoryIds: ['cat-design'], active: true, verified: true },
  { id: 'crs-bdes-interior', abbreviation: 'B.Des. Interior Design', fullName: 'Bachelor of Design in Interior Design', degreeType: 'Undergraduate', categoryIds: ['cat-design'], active: true, verified: true },
  { id: 'crs-bdes-anim', abbreviation: 'B.Des. Animation', fullName: 'Bachelor of Design in Animation', degreeType: 'Undergraduate', categoryIds: ['cat-design'], active: true, verified: true },
  { id: 'crs-bdes-ind', abbreviation: 'B.Des. Industrial', fullName: 'Bachelor of Design in Industrial Design', degreeType: 'Undergraduate', categoryIds: ['cat-design'], active: true, verified: true },
  { id: 'crs-bdes-textile', abbreviation: 'B.Des. Textile Design', fullName: 'Bachelor of Design in Textile Design', degreeType: 'Undergraduate', categoryIds: ['cat-design'], active: true, verified: true },
  { id: 'crs-bdes-graphic', abbreviation: 'B.Des. Graphic Design', fullName: 'Bachelor of Design in Graphic Design', degreeType: 'Undergraduate', categoryIds: ['cat-design'], active: true, verified: true },
  { id: 'crs-ba-anim', abbreviation: 'BA Animation', fullName: 'Bachelor of Arts in Animation', degreeType: 'Undergraduate', categoryIds: ['cat-design'], active: true, verified: true },
  { id: 'crs-bsc-multi', abbreviation: 'B.Sc. Multimedia', fullName: 'Bachelor of Science in Multimedia', degreeType: 'Undergraduate', categoryIds: ['cat-design'], active: true, verified: true },

  // J. Hotel Management, Tourism & Hospitality
  { id: 'crs-bhm', abbreviation: 'BHM', fullName: 'Bachelor of Hotel Management', degreeType: 'Undergraduate', categoryIds: ['cat-hosp'], active: true, verified: true },
  { id: 'crs-bhmct', abbreviation: 'BHMCT', fullName: 'Bachelor of Hotel Management and Catering Technology', degreeType: 'Undergraduate', categoryIds: ['cat-hosp'], active: true, verified: true },
  { id: 'crs-bsc-hosp', abbreviation: 'B.Sc. Hospitality', fullName: 'Bachelor of Science in Hospitality Studies', degreeType: 'Undergraduate', categoryIds: ['cat-hosp'], active: true, verified: true },
  { id: 'crs-bsc-hm', abbreviation: 'B.Sc. Hotel Management', fullName: 'Bachelor of Science in Hotel Management', degreeType: 'Undergraduate', categoryIds: ['cat-hosp'], active: true, verified: true },
  { id: 'crs-bba-tourism', abbreviation: 'BBA Tourism', fullName: 'BBA in Tourism & Travel Management', degreeType: 'Undergraduate', categoryIds: ['cat-hosp'], active: true, verified: true },
  { id: 'crs-bttm', abbreviation: 'BTTM', fullName: 'Bachelor of Tourism and Travel Management', degreeType: 'Undergraduate', categoryIds: ['cat-hosp'], active: true, verified: true },
  { id: 'crs-bsc-culinary', abbreviation: 'B.Sc. Culinary Arts', fullName: 'Bachelor of Science in Culinary Arts', degreeType: 'Undergraduate', categoryIds: ['cat-hosp'], active: true, verified: true },
  { id: 'crs-bsc-aviation', abbreviation: 'B.Sc. Aviation', fullName: 'Bachelor of Science in Aviation', degreeType: 'Undergraduate', categoryIds: ['cat-hosp', 'cat-av'], active: true, verified: true },
  { id: 'crs-bba-aviation', abbreviation: 'BBA Aviation', fullName: 'BBA in Aviation & Hospitality', degreeType: 'Undergraduate', categoryIds: ['cat-hosp', 'cat-av'], active: true, verified: true },

  // K. Aviation, Defence & Maritime
  { id: 'crs-bsc-aircraft', abbreviation: 'B.Sc. Aircraft Maint.', fullName: 'B.Sc. Aircraft Maintenance Science', degreeType: 'Undergraduate', categoryIds: ['cat-av'], active: true, verified: true },
  { id: 'crs-bsc-nautical', abbreviation: 'B.Sc. Nautical Science', fullName: 'Bachelor of Science in Nautical Science', degreeType: 'Undergraduate', categoryIds: ['cat-av'], active: true, verified: true },
  { id: 'crs-btech-marine', abbreviation: 'B.Tech. Marine Engg.', fullName: 'Bachelor of Technology in Marine Engineering', degreeType: 'Undergraduate', categoryIds: ['cat-av', 'cat-eng'], active: true, verified: true },
  { id: 'crs-bsc-maritime', abbreviation: 'B.Sc. Maritime Science', fullName: 'Bachelor of Science in Maritime Science', degreeType: 'Undergraduate', categoryIds: ['cat-av'], active: true, verified: true },
  { id: 'crs-ba-defence', abbreviation: 'BA Defence Studies', fullName: 'BA in Defence and Strategic Studies', degreeType: 'Undergraduate', categoryIds: ['cat-av'], active: true, verified: true },

  // L. Sports & Physical Education
  { id: 'crs-bsc-sports-sci', abbreviation: 'B.Sc. Sports Science', fullName: 'Bachelor of Science in Sports Science', degreeType: 'Undergraduate', categoryIds: ['cat-sports'], active: true, verified: true },
  { id: 'crs-bsc-sports-mgmt', abbreviation: 'B.Sc. Sports Mgmt', fullName: 'Bachelor of Science in Sports Management', degreeType: 'Undergraduate', categoryIds: ['cat-sports'], active: true, verified: true },
  { id: 'crs-ba-pe', abbreviation: 'BA Physical Education', fullName: 'Bachelor of Arts in Physical Education', degreeType: 'Undergraduate', categoryIds: ['cat-sports'], active: true, verified: true },
  { id: 'crs-bsc-yoga', abbreviation: 'B.Sc. Yoga', fullName: 'Bachelor of Science in Yoga & Naturopathy', degreeType: 'Undergraduate', categoryIds: ['cat-sports'], active: true, verified: true },
  { id: 'crs-bsc-exercise', abbreviation: 'B.Sc. Exercise Science', fullName: 'Bachelor of Science in Exercise Science', degreeType: 'Undergraduate', categoryIds: ['cat-sports'], active: true, verified: true },
  { id: 'crs-bsm', abbreviation: 'BSM', fullName: 'Bachelor of Sports Management', degreeType: 'Undergraduate', categoryIds: ['cat-sports'], active: true, verified: true },

  // M. Other Professional & Specialised Courses
  { id: 'crs-bsc-forensic', abbreviation: 'B.Sc. Forensic Science', fullName: 'Bachelor of Science in Forensic Science', degreeType: 'Undergraduate', categoryIds: ['cat-other'], active: true, verified: true },
  { id: 'crs-bsc-criminology', abbreviation: 'B.Sc. Criminology', fullName: 'Bachelor of Science in Criminology', degreeType: 'Undergraduate', categoryIds: ['cat-other'], active: true, verified: true },
  { id: 'crs-bsc-psych', abbreviation: 'B.Sc. Psychology', fullName: 'Bachelor of Science in Psychology', degreeType: 'Undergraduate', categoryIds: ['cat-other'], active: true, verified: true },
  { id: 'crs-bsc-home', abbreviation: 'B.Sc. Home Science', fullName: 'Bachelor of Science in Home Science', degreeType: 'Undergraduate', categoryIds: ['cat-other'], active: true, verified: true },
  { id: 'crs-bsc-actuarial', abbreviation: 'B.Sc. Actuarial Science', fullName: 'Bachelor of Science in Actuarial Science', degreeType: 'Undergraduate', categoryIds: ['cat-other'], active: true, verified: true },
  { id: 'crs-bsc-geology', abbreviation: 'B.Sc. Geology', fullName: 'Bachelor of Science in Geology', degreeType: 'Undergraduate', categoryIds: ['cat-other'], active: true, verified: true },
  { id: 'crs-bsc-nutrition', abbreviation: 'B.Sc. Nutrition', fullName: 'B.Sc. Nutrition and Dietetics', degreeType: 'Undergraduate', categoryIds: ['cat-other'], active: true, verified: true },
  { id: 'crs-bsc-pubhealth', abbreviation: 'B.Sc. Public Health', fullName: 'Bachelor of Science in Public Health', degreeType: 'Undergraduate', categoryIds: ['cat-other'], active: true, verified: true },
  { id: 'crs-bsc-env', abbreviation: 'B.Sc. Env. Science', fullName: 'B.Sc. Environmental Science', degreeType: 'Undergraduate', categoryIds: ['cat-other'], active: true, verified: true },
  { id: 'crs-bsc-genetics', abbreviation: 'B.Sc. Genetics', fullName: 'Bachelor of Science in Genetics', degreeType: 'Undergraduate', categoryIds: ['cat-other'], active: true, verified: true },
  { id: 'crs-bsc-anthro', abbreviation: 'B.Sc. Anthropology', fullName: 'Bachelor of Science in Anthropology', degreeType: 'Undergraduate', categoryIds: ['cat-other'], active: true, verified: true },
];

const BTECH_BE_BRANCHES = [
  'Computer Science Engineering',
  'Information Technology',
  'Artificial Intelligence and Machine Learning',
  'Artificial Intelligence and Data Science',
  'Data Science',
  'Cyber Security',
  'Computer Science and Business Systems',
  'Electronics and Communication Engineering',
  'Electrical Engineering',
  'Mechanical Engineering',
  'Civil Engineering',
  'Chemical Engineering',
  'Biotechnology Engineering',
  'Biomedical Engineering',
  'Aerospace Engineering',
  'Aeronautical Engineering',
  'Automobile Engineering',
  'Robotics and Automation',
  'Mechatronics Engineering',
  'Mining Engineering',
  'Agricultural Engineering',
  'Food Technology',
  'Environmental Engineering',
  'Instrumentation and Control Engineering',
  'Petroleum Engineering',
  'Metallurgical Engineering',
  'Production Engineering',
  'Industrial Engineering',
  'Textile Engineering',
  'Marine Engineering',
];

const SCIENCE_SPECIALISATIONS = [
  'Physics',
  'Chemistry',
  'Mathematics',
  'Biology',
  'Biotechnology',
  'Microbiology',
  'Computer Science',
  'Information Technology',
  'Statistics',
  'Data Science',
  'Environmental Science',
  'Zoology',
  'Botany',
  'Geology',
  'Biochemistry',
  'Forensic Science',
  'Agriculture',
  'Food Science',
  'Electronics',
];

const ARTS_SPECIALISATIONS = [
  'English',
  'Hindi',
  'Sanskrit',
  'History',
  'Political Science',
  'Geography',
  'Sociology',
  'Psychology',
  'Economics',
  'Philosophy',
  'Public Administration',
  'Anthropology',
  'Journalism',
  'International Relations',
  'Fine Arts',
  'Music',
  'Theatre',
  'Social Work',
];

export const INITIAL_SPECIALISATIONS = [
  ...BTECH_BE_BRANCHES.map((name, idx) => ({
    id: `spec-eng-${idx + 1}`,
    name,
    courseIds: ['crs-btech', 'crs-be'],
    active: true,
  })),
  ...SCIENCE_SPECIALISATIONS.map((name, idx) => ({
    id: `spec-sci-${idx + 1}`,
    name,
    courseIds: ['crs-bsc', 'crs-bsc-hons', 'crs-bs'],
    active: true,
  })),
  ...ARTS_SPECIALISATIONS.map((name, idx) => ({
    id: `spec-arts-${idx + 1}`,
    name,
    courseIds: ['crs-ba', 'crs-ba-hons'],
    active: true,
  })),
];

export const INITIAL_UNIVERSITIES = [
  { id: 'uni-rgpv', shortName: 'RGPV', fullName: 'Rajiv Gandhi Proudyogiki Vishwavidyalaya', location: 'Bhopal, MP', active: true },
  { id: 'uni-davv', shortName: 'DAVV', fullName: 'Devi Ahilya Vishwavidyalaya', location: 'Indore, MP', active: true },
  { id: 'uni-bu', shortName: 'Barkatullah University', fullName: 'Barkatullah University', location: 'Bhopal, MP', active: true },
  { id: 'uni-vikram', shortName: 'Vikram University', fullName: 'Vikram University', location: 'Ujjain, MP', active: true },
  { id: 'uni-jiwaji', shortName: 'Jiwaji University', fullName: 'Jiwaji University', location: 'Gwalior, MP', active: true },
  { id: 'uni-mcu', shortName: 'MCU', fullName: 'Makhanlal Chaturvedi National University', location: 'Bhopal, MP', active: true },
  { id: 'uni-du', shortName: 'University of Delhi', fullName: 'University of Delhi', location: 'New Delhi', active: true },
  { id: 'uni-mu', shortName: 'University of Mumbai', fullName: 'University of Mumbai', location: 'Mumbai, MH', active: true },
  { id: 'uni-cu', shortName: 'University of Calcutta', fullName: 'University of Calcutta', location: 'Kolkata, WB', active: true },
  { id: 'uni-madras', shortName: 'University of Madras', fullName: 'University of Madras', location: 'Chennai, TN', active: true },
  { id: 'uni-anna', shortName: 'Anna University', fullName: 'Anna University', location: 'Chennai, TN', active: true },
  { id: 'uni-aktu', shortName: 'AKTU', fullName: 'Dr. A.P.J. Abdul Kalam Technical University', location: 'Lucknow, UP', active: true },
  { id: 'uni-vtu', shortName: 'VTU', fullName: 'Visvesvaraya Technological University', location: 'Belagavi, KA', active: true },
  { id: 'uni-sppu', shortName: 'SPPU', fullName: 'Savitribai Phule Pune University', location: 'Pune, MH', active: true },
  { id: 'uni-ipu', shortName: 'IP University', fullName: 'Guru Gobind Singh Indraprastha University', location: 'New Delhi', active: true },
];

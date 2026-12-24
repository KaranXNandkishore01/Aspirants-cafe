/**
 * Complete Indian Graduation (UG) Course Catalogue Seed Data
 *
 * Canonical course records prevent duplicates across categories by using
 * `categoryIds` associations. No university-specific syllabi or subject codes
 * are invented—administrators manage schemes, semesters, and subjects per university.
 */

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

export const INITIAL_CATEGORIES = [
  {
    id: 'cat-eng-tech',
    name: 'Engineering & Technology',
    code: 'ENG',
    description: 'Undergraduate engineering, computer applications, architecture, planning, and technical degrees.',
    active: true,
  },
  {
    id: 'cat-science',
    name: 'Science',
    code: 'SCI',
    description: 'Core and honours undergraduate science, statistics, mathematics, and research degrees.',
    active: true,
  },
  {
    id: 'cat-commerce-mgmt',
    name: 'Commerce & Management',
    code: 'COM',
    description: 'Commerce, accounting, finance, and business administration programmes.',
    active: true,
  },
  {
    id: 'cat-arts-humanities',
    name: 'Arts & Humanities',
    code: 'ART',
    description: 'Liberal arts, social sciences, languages, media, and humanities degrees.',
    active: true,
  },
  {
    id: 'cat-medical-health',
    name: 'Medical & Healthcare',
    code: 'MED',
    description: 'Medicine, AYUSH, pharmacy, nursing, allied health, and paramedical programmes.',
    active: true,
  },
  {
    id: 'cat-agri-vet',
    name: 'Agriculture & Veterinary Sciences',
    code: 'AGR',
    description: 'Agricultural sciences, horticulture, forestry, veterinary, dairy, and fisheries degrees.',
    active: true,
  },
  {
    id: 'cat-law',
    name: 'Law',
    code: 'LAW',
    description: 'Undergraduate and integrated five-year legal studies programmes.',
    active: true,
  },
  {
    id: 'cat-education',
    name: 'Education & Teaching',
    code: 'EDU',
    description: 'Teacher education, integrated B.Ed., physical education, and elementary education diplomas.',
    active: true,
  },
  {
    id: 'cat-design-fashion',
    name: 'Design, Fashion & Creative Arts',
    code: 'DES',
    description: 'Product, communication, UI/UX, fashion, animation, and fine arts programmes.',
    active: true,
  },
  {
    id: 'cat-hospitality-tourism',
    name: 'Hotel Management, Tourism & Hospitality',
    code: 'HOS',
    description: 'Hospitality administration, culinary arts, travel, and tourism management degrees.',
    active: true,
  },
  {
    id: 'cat-aviation-defence',
    name: 'Aviation, Defence & Maritime',
    code: 'AVN',
    description: 'Aviation operations, aircraft maintenance, nautical science, marine, and defence studies.',
    active: true,
  },
  {
    id: 'cat-sports-pe',
    name: 'Sports & Physical Education',
    code: 'SPT',
    description: 'Sports science, physical education, exercise science, yoga, and sports management.',
    active: true,
  },
  {
    id: 'cat-other-prof',
    name: 'Other Professional & Specialised Courses',
    code: 'PRO',
    description: 'Specialised interdisciplinary degrees in library science, forensics, psychology, and actuarial science.',
    active: true,
  },
];

export const INITIAL_COURSES = [
  // A. Engineering & Technology
  { id: 'crs-btech', abbreviation: 'B.Tech', fullName: 'Bachelor of Technology', degreeType: 'Undergraduate', categoryIds: ['cat-eng-tech'], active: true },
  { id: 'crs-be', abbreviation: 'B.E.', fullName: 'Bachelor of Engineering', degreeType: 'Undergraduate', categoryIds: ['cat-eng-tech'], active: true },
  { id: 'crs-bca', abbreviation: 'BCA', fullName: 'Bachelor of Computer Applications', degreeType: 'Undergraduate', categoryIds: ['cat-eng-tech'], active: true },
  { id: 'crs-barch', abbreviation: 'B.Arch', fullName: 'Bachelor of Architecture', degreeType: 'Undergraduate', categoryIds: ['cat-eng-tech'], active: true },
  { id: 'crs-bplan', abbreviation: 'B.Plan', fullName: 'Bachelor of Planning', degreeType: 'Undergraduate', categoryIds: ['cat-eng-tech'], active: true },
  { id: 'crs-bdes', abbreviation: 'B.Des', fullName: 'Bachelor of Design', degreeType: 'Undergraduate', categoryIds: ['cat-eng-tech', 'cat-design-fashion'], active: true },
  { id: 'crs-bsc-it', abbreviation: 'B.Sc. IT', fullName: 'Bachelor of Science in Information Technology', degreeType: 'Undergraduate', categoryIds: ['cat-eng-tech', 'cat-science'], active: true },
  { id: 'crs-bvoc', abbreviation: 'B.Voc', fullName: 'Bachelor of Vocation', degreeType: 'Undergraduate', categoryIds: ['cat-eng-tech'], active: true },

  // B. Science
  { id: 'crs-bsc', abbreviation: 'B.Sc.', fullName: 'Bachelor of Science', degreeType: 'Undergraduate', categoryIds: ['cat-science'], active: true },
  { id: 'crs-bsc-hons', abbreviation: 'B.Sc. Honours', fullName: 'Bachelor of Science (Honours)', degreeType: 'Undergraduate', categoryIds: ['cat-science'], active: true },
  { id: 'crs-bs', abbreviation: 'BS', fullName: 'Bachelor of Science (4-Year Research)', degreeType: 'Undergraduate', categoryIds: ['cat-science'], active: true },
  { id: 'crs-bstat', abbreviation: 'B.Stat.', fullName: 'Bachelor of Statistics', degreeType: 'Undergraduate', categoryIds: ['cat-science'], active: true },
  { id: 'crs-bmath', abbreviation: 'B.Math.', fullName: 'Bachelor of Mathematics', degreeType: 'Undergraduate', categoryIds: ['cat-science'], active: true },

  // C. Commerce & Management
  { id: 'crs-bcom', abbreviation: 'B.Com.', fullName: 'Bachelor of Commerce', degreeType: 'Undergraduate', categoryIds: ['cat-commerce-mgmt'], active: true },
  { id: 'crs-bcom-hons', abbreviation: 'B.Com. Honours', fullName: 'Bachelor of Commerce (Honours)', degreeType: 'Undergraduate', categoryIds: ['cat-commerce-mgmt'], active: true },
  { id: 'crs-bba', abbreviation: 'BBA', fullName: 'Bachelor of Business Administration', degreeType: 'Undergraduate', categoryIds: ['cat-commerce-mgmt'], active: true },
  { id: 'crs-bbm', abbreviation: 'BBM', fullName: 'Bachelor of Business Management', degreeType: 'Undergraduate', categoryIds: ['cat-commerce-mgmt'], active: true },
  { id: 'crs-bms', abbreviation: 'BMS', fullName: 'Bachelor of Management Studies', degreeType: 'Undergraduate', categoryIds: ['cat-commerce-mgmt'], active: true },
  { id: 'crs-baf', abbreviation: 'BAF', fullName: 'Bachelor of Accounting and Finance', degreeType: 'Undergraduate', categoryIds: ['cat-commerce-mgmt'], active: true },
  { id: 'crs-bfm', abbreviation: 'BFM', fullName: 'Bachelor of Financial Markets', degreeType: 'Undergraduate', categoryIds: ['cat-commerce-mgmt'], active: true },
  { id: 'crs-bbi', abbreviation: 'BBI', fullName: 'Bachelor of Banking and Insurance', degreeType: 'Undergraduate', categoryIds: ['cat-commerce-mgmt'], active: true },

  // D. Arts & Humanities
  { id: 'crs-ba', abbreviation: 'BA', fullName: 'Bachelor of Arts', degreeType: 'Undergraduate', categoryIds: ['cat-arts-humanities'], active: true },
  { id: 'crs-ba-hons', abbreviation: 'BA Honours', fullName: 'Bachelor of Arts (Honours)', degreeType: 'Undergraduate', categoryIds: ['cat-arts-humanities'], active: true },
  { id: 'crs-bfa', abbreviation: 'BFA', fullName: 'Bachelor of Fine Arts', degreeType: 'Undergraduate', categoryIds: ['cat-arts-humanities', 'cat-design-fashion'], active: true },
  { id: 'crs-bpa', abbreviation: 'BPA', fullName: 'Bachelor of Performing Arts', degreeType: 'Undergraduate', categoryIds: ['cat-arts-humanities'], active: true },
  { id: 'crs-bjmc', abbreviation: 'BJMC', fullName: 'Bachelor of Journalism and Mass Communication', degreeType: 'Undergraduate', categoryIds: ['cat-arts-humanities', 'cat-other-prof'], active: true },
  { id: 'crs-bmm', abbreviation: 'BMM', fullName: 'Bachelor of Mass Media', degreeType: 'Undergraduate', categoryIds: ['cat-arts-humanities', 'cat-other-prof'], active: true },
  { id: 'crs-bsw', abbreviation: 'BSW', fullName: 'Bachelor of Social Work', degreeType: 'Undergraduate', categoryIds: ['cat-arts-humanities'], active: true },
  { id: 'crs-blibisc', abbreviation: 'B.Lib.I.Sc.', fullName: 'Bachelor of Library and Information Science', degreeType: 'Undergraduate', categoryIds: ['cat-arts-humanities', 'cat-other-prof'], active: true },

  // E. Medical & Healthcare
  { id: 'crs-mbbs', abbreviation: 'MBBS', fullName: 'Bachelor of Medicine and Bachelor of Surgery', degreeType: 'Undergraduate', categoryIds: ['cat-medical-health'], active: true },
  { id: 'crs-bds', abbreviation: 'BDS', fullName: 'Bachelor of Dental Surgery', degreeType: 'Undergraduate', categoryIds: ['cat-medical-health'], active: true },
  { id: 'crs-bams', abbreviation: 'BAMS', fullName: 'Bachelor of Ayurvedic Medicine and Surgery', degreeType: 'Undergraduate', categoryIds: ['cat-medical-health'], active: true },
  { id: 'crs-bhms', abbreviation: 'BHMS', fullName: 'Bachelor of Homeopathic Medicine and Surgery', degreeType: 'Undergraduate', categoryIds: ['cat-medical-health'], active: true },
  { id: 'crs-bums', abbreviation: 'BUMS', fullName: 'Bachelor of Unani Medicine and Surgery', degreeType: 'Undergraduate', categoryIds: ['cat-medical-health'], active: true },
  { id: 'crs-bsms', abbreviation: 'BSMS', fullName: 'Bachelor of Siddha Medicine and Surgery', degreeType: 'Undergraduate', categoryIds: ['cat-medical-health'], active: true },
  { id: 'crs-bnys', abbreviation: 'BNYS', fullName: 'Bachelor of Naturopathy and Yogic Sciences', degreeType: 'Undergraduate', categoryIds: ['cat-medical-health'], active: true },
  { id: 'crs-bpharm', abbreviation: 'B.Pharm', fullName: 'Bachelor of Pharmacy', degreeType: 'Undergraduate', categoryIds: ['cat-medical-health'], active: true },
  { id: 'crs-pharmd', abbreviation: 'Pharm.D', fullName: 'Doctor of Pharmacy', degreeType: 'Integrated', categoryIds: ['cat-medical-health'], active: true },
  { id: 'crs-bsc-nursing', abbreviation: 'B.Sc. Nursing', fullName: 'Bachelor of Science in Nursing', degreeType: 'Undergraduate', categoryIds: ['cat-medical-health'], active: true },
  { id: 'crs-gnm', abbreviation: 'GNM', fullName: 'General Nursing and Midwifery', degreeType: 'Diploma', categoryIds: ['cat-medical-health'], active: true },
  { id: 'crs-bpt', abbreviation: 'BPT', fullName: 'Bachelor of Physiotherapy', degreeType: 'Undergraduate', categoryIds: ['cat-medical-health'], active: true },
  { id: 'crs-bot', abbreviation: 'BOT', fullName: 'Bachelor of Occupational Therapy', degreeType: 'Undergraduate', categoryIds: ['cat-medical-health'], active: true },
  { id: 'crs-baslp', abbreviation: 'BASLP', fullName: 'Bachelor in Audiology and Speech-Language Pathology', degreeType: 'Undergraduate', categoryIds: ['cat-medical-health'], active: true },
  { id: 'crs-bmlt', abbreviation: 'BMLT', fullName: 'Bachelor of Medical Laboratory Technology', degreeType: 'Undergraduate', categoryIds: ['cat-medical-health'], active: true },
  { id: 'crs-boptom', abbreviation: 'B.Optom', fullName: 'Bachelor of Optometry', degreeType: 'Undergraduate', categoryIds: ['cat-medical-health'], active: true },
  { id: 'crs-bsc-radiology', abbreviation: 'B.Sc. Radiology', fullName: 'Bachelor of Science in Radiology & Imaging', degreeType: 'Undergraduate', categoryIds: ['cat-medical-health'], active: true },
  { id: 'crs-bsc-ot', abbreviation: 'B.Sc. OTT', fullName: 'B.Sc. Operation Theatre Technology', degreeType: 'Undergraduate', categoryIds: ['cat-medical-health'], active: true },
  { id: 'crs-bsc-dialysis', abbreviation: 'B.Sc. Dialysis', fullName: 'B.Sc. Dialysis Technology', degreeType: 'Undergraduate', categoryIds: ['cat-medical-health'], active: true },
  { id: 'crs-bsc-anaesthesia', abbreviation: 'B.Sc. Anaesthesia', fullName: 'B.Sc. Anaesthesia Technology', degreeType: 'Undergraduate', categoryIds: ['cat-medical-health'], active: true },
  { id: 'crs-bsc-mit', abbreviation: 'B.Sc. MIT', fullName: 'B.Sc. Medical Imaging Technology', degreeType: 'Undergraduate', categoryIds: ['cat-medical-health'], active: true },

  // F. Agriculture & Veterinary Sciences
  { id: 'crs-bsc-agri', abbreviation: 'B.Sc. Agriculture', fullName: 'Bachelor of Science in Agriculture', degreeType: 'Undergraduate', categoryIds: ['cat-agri-vet'], active: true },
  { id: 'crs-bsc-hort', abbreviation: 'B.Sc. Horticulture', fullName: 'Bachelor of Science in Horticulture', degreeType: 'Undergraduate', categoryIds: ['cat-agri-vet'], active: true },
  { id: 'crs-bsc-forestry', abbreviation: 'B.Sc. Forestry', fullName: 'Bachelor of Science in Forestry', degreeType: 'Undergraduate', categoryIds: ['cat-agri-vet'], active: true },
  { id: 'crs-bvsc', abbreviation: 'B.V.Sc. & A.H.', fullName: 'Bachelor of Veterinary Science and Animal Husbandry', degreeType: 'Undergraduate', categoryIds: ['cat-agri-vet'], active: true },
  { id: 'crs-bfsc', abbreviation: 'B.F.Sc.', fullName: 'Bachelor of Fisheries Science', degreeType: 'Undergraduate', categoryIds: ['cat-agri-vet'], active: true },
  { id: 'crs-btech-agri', abbreviation: 'B.Tech. Agri. Engg.', fullName: 'B.Tech. Agricultural Engineering', degreeType: 'Undergraduate', categoryIds: ['cat-agri-vet', 'cat-eng-tech'], active: true },
  { id: 'crs-bsc-dairy', abbreviation: 'B.Sc. Dairy Tech.', fullName: 'B.Sc. Dairy Technology', degreeType: 'Undergraduate', categoryIds: ['cat-agri-vet'], active: true },
  { id: 'crs-bsc-food', abbreviation: 'B.Sc. Food Tech.', fullName: 'B.Sc. Food Technology', degreeType: 'Undergraduate', categoryIds: ['cat-agri-vet', 'cat-science'], active: true },
  { id: 'crs-bsc-sericulture', abbreviation: 'B.Sc. Sericulture', fullName: 'B.Sc. Sericulture', degreeType: 'Undergraduate', categoryIds: ['cat-agri-vet'], active: true },
  { id: 'crs-bsc-agribusiness', abbreviation: 'B.Sc. Agribusiness', fullName: 'B.Sc. Agribusiness Management', degreeType: 'Undergraduate', categoryIds: ['cat-agri-vet'], active: true },

  // G. Law
  { id: 'crs-llb', abbreviation: 'LL.B.', fullName: 'Bachelor of Laws', degreeType: 'Undergraduate', categoryIds: ['cat-law'], active: true },
  { id: 'crs-ba-llb', abbreviation: 'BA LL.B.', fullName: 'Bachelor of Arts and Bachelor of Laws', degreeType: 'Integrated', categoryIds: ['cat-law'], active: true },
  { id: 'crs-bba-llb', abbreviation: 'BBA LL.B.', fullName: 'Bachelor of Business Administration and Bachelor of Laws', degreeType: 'Integrated', categoryIds: ['cat-law'], active: true },
  { id: 'crs-bcom-llb', abbreviation: 'B.Com LL.B.', fullName: 'Bachelor of Commerce and Bachelor of Laws', degreeType: 'Integrated', categoryIds: ['cat-law'], active: true },
  { id: 'crs-bsc-llb', abbreviation: 'B.Sc. LL.B.', fullName: 'Bachelor of Science and Bachelor of Laws', degreeType: 'Integrated', categoryIds: ['cat-law'], active: true },

  // H. Education & Teaching
  { id: 'crs-bed', abbreviation: 'B.Ed.', fullName: 'Bachelor of Education', degreeType: 'Undergraduate', categoryIds: ['cat-education'], active: true },
  { id: 'crs-beled', abbreviation: 'B.El.Ed.', fullName: 'Bachelor of Elementary Education', degreeType: 'Undergraduate', categoryIds: ['cat-education'], active: true },
  { id: 'crs-ba-bed', abbreviation: 'BA B.Ed.', fullName: 'Integrated BA B.Ed.', degreeType: 'Integrated', categoryIds: ['cat-education'], active: true },
  { id: 'crs-bsc-bed', abbreviation: 'B.Sc. B.Ed.', fullName: 'Integrated B.Sc. B.Ed.', degreeType: 'Integrated', categoryIds: ['cat-education'], active: true },
  { id: 'crs-bcom-bed', abbreviation: 'B.Com. B.Ed.', fullName: 'Integrated B.Com. B.Ed.', degreeType: 'Integrated', categoryIds: ['cat-education'], active: true },
  { id: 'crs-itep', abbreviation: 'ITEP', fullName: 'Integrated Teacher Education Programme', degreeType: 'Integrated', categoryIds: ['cat-education'], active: true },
  { id: 'crs-bped', abbreviation: 'B.P.Ed.', fullName: 'Bachelor of Physical Education', degreeType: 'Undergraduate', categoryIds: ['cat-education', 'cat-sports-pe'], active: true },
  { id: 'crs-deled', abbreviation: 'D.El.Ed.', fullName: 'Diploma in Elementary Education', degreeType: 'Diploma', categoryIds: ['cat-education'], active: true },

  // I. Design, Fashion & Creative Arts
  { id: 'crs-bsc-fashion-design', abbreviation: 'B.Sc. Fashion Design', fullName: 'B.Sc. Fashion Design', degreeType: 'Undergraduate', categoryIds: ['cat-design-fashion'], active: true },
  { id: 'crs-bsc-fashion-tech', abbreviation: 'B.Sc. Fashion Tech.', fullName: 'B.Sc. Fashion Technology', degreeType: 'Undergraduate', categoryIds: ['cat-design-fashion'], active: true },
  { id: 'crs-ba-animation', abbreviation: 'BA Animation', fullName: 'Bachelor of Arts in Animation', degreeType: 'Undergraduate', categoryIds: ['cat-design-fashion'], active: true },
  { id: 'crs-bsc-multimedia', abbreviation: 'B.Sc. Multimedia', fullName: 'B.Sc. Multimedia & Animation', degreeType: 'Undergraduate', categoryIds: ['cat-design-fashion'], active: true },

  // J. Hotel Management, Tourism & Hospitality
  { id: 'crs-bhm', abbreviation: 'BHM', fullName: 'Bachelor of Hotel Management', degreeType: 'Undergraduate', categoryIds: ['cat-hospitality-tourism'], active: true },
  { id: 'crs-bhmct', abbreviation: 'BHMCT', fullName: 'Bachelor of Hotel Management and Catering Technology', degreeType: 'Undergraduate', categoryIds: ['cat-hospitality-tourism'], active: true },
  { id: 'crs-bsc-hospitality', abbreviation: 'B.Sc. Hospitality', fullName: 'B.Sc. Hospitality & Hotel Administration', degreeType: 'Undergraduate', categoryIds: ['cat-hospitality-tourism'], active: true },
  { id: 'crs-bsc-hotel', abbreviation: 'B.Sc. Hotel Mgmt.', fullName: 'B.Sc. Hotel Management', degreeType: 'Undergraduate', categoryIds: ['cat-hospitality-tourism'], active: true },
  { id: 'crs-bba-tourism', abbreviation: 'BBA Tourism', fullName: 'BBA in Tourism & Travel Management', degreeType: 'Undergraduate', categoryIds: ['cat-hospitality-tourism'], active: true },
  { id: 'crs-bttm', abbreviation: 'BTTM', fullName: 'Bachelor of Travel and Tourism Management', degreeType: 'Undergraduate', categoryIds: ['cat-hospitality-tourism'], active: true },
  { id: 'crs-bsc-culinary', abbreviation: 'B.Sc. Culinary Arts', fullName: 'B.Sc. in Culinary Arts', degreeType: 'Undergraduate', categoryIds: ['cat-hospitality-tourism'], active: true },
  { id: 'crs-bsc-aviation', abbreviation: 'B.Sc. Aviation', fullName: 'Bachelor of Science in Aviation', degreeType: 'Undergraduate', categoryIds: ['cat-hospitality-tourism', 'cat-aviation-defence'], active: true },
  { id: 'crs-bba-aviation', abbreviation: 'BBA Aviation', fullName: 'BBA in Aviation Management', degreeType: 'Undergraduate', categoryIds: ['cat-hospitality-tourism', 'cat-aviation-defence'], active: true },

  // K. Aviation, Defence & Maritime
  { id: 'crs-bsc-aircraft-maint', abbreviation: 'B.Sc. Aircraft Maint.', fullName: 'B.Sc. Aircraft Maintenance Science', degreeType: 'Undergraduate', categoryIds: ['cat-aviation-defence'], active: true },
  { id: 'crs-bsc-nautical', abbreviation: 'B.Sc. Nautical Science', fullName: 'B.Sc. Nautical Science', degreeType: 'Undergraduate', categoryIds: ['cat-aviation-defence'], active: true },
  { id: 'crs-btech-marine', abbreviation: 'B.Tech. Marine Engg.', fullName: 'B.Tech. Marine Engineering', degreeType: 'Undergraduate', categoryIds: ['cat-aviation-defence', 'cat-eng-tech'], active: true },
  { id: 'crs-bsc-maritime', abbreviation: 'B.Sc. Maritime Science', fullName: 'B.Sc. Maritime Science', degreeType: 'Undergraduate', categoryIds: ['cat-aviation-defence'], active: true },
  { id: 'crs-ba-defence', abbreviation: 'BA Defence Studies', fullName: 'BA Defence and Strategic Studies', degreeType: 'Undergraduate', categoryIds: ['cat-aviation-defence'], active: true },

  // L. Sports & Physical Education
  { id: 'crs-bsc-sports-sci', abbreviation: 'B.Sc. Sports Science', fullName: 'B.Sc. Sports Science', degreeType: 'Undergraduate', categoryIds: ['cat-sports-pe'], active: true },
  { id: 'crs-bsc-sports-mgmt', abbreviation: 'B.Sc. Sports Mgmt.', fullName: 'B.Sc. Sports Management', degreeType: 'Undergraduate', categoryIds: ['cat-sports-pe'], active: true },
  { id: 'crs-ba-pe', abbreviation: 'BA Physical Ed.', fullName: 'BA Physical Education', degreeType: 'Undergraduate', categoryIds: ['cat-sports-pe'], active: true },
  { id: 'crs-bsc-yoga', abbreviation: 'B.Sc. Yoga', fullName: 'B.Sc. Yoga & Naturopathy', degreeType: 'Undergraduate', categoryIds: ['cat-sports-pe'], active: true },
  { id: 'crs-bsc-exercise', abbreviation: 'B.Sc. Exercise Sci.', fullName: 'B.Sc. Exercise Science', degreeType: 'Undergraduate', categoryIds: ['cat-sports-pe'], active: true },
  { id: 'crs-bsm', abbreviation: 'BSM', fullName: 'Bachelor of Sports Management', degreeType: 'Undergraduate', categoryIds: ['cat-sports-pe'], active: true },

  // M. Other Professional & Specialised Courses
  { id: 'crs-bsc-forensic', abbreviation: 'B.Sc. Forensic Sci.', fullName: 'B.Sc. Forensic Science', degreeType: 'Undergraduate', categoryIds: ['cat-other-prof', 'cat-science'], active: true },
  { id: 'crs-bsc-criminology', abbreviation: 'B.Sc. Criminology', fullName: 'B.Sc. Criminology', degreeType: 'Undergraduate', categoryIds: ['cat-other-prof'], active: true },
  { id: 'crs-bsc-psychology', abbreviation: 'B.Sc. Psychology', fullName: 'B.Sc. Psychology', degreeType: 'Undergraduate', categoryIds: ['cat-other-prof'], active: true },
  { id: 'crs-bsc-home-sci', abbreviation: 'B.Sc. Home Science', fullName: 'B.Sc. Home Science', degreeType: 'Undergraduate', categoryIds: ['cat-other-prof'], active: true },
  { id: 'crs-bsc-actuarial', abbreviation: 'B.Sc. Actuarial Sci.', fullName: 'B.Sc. Actuarial Science', degreeType: 'Undergraduate', categoryIds: ['cat-other-prof'], active: true },
  { id: 'crs-bsc-geology', abbreviation: 'B.Sc. Geology', fullName: 'B.Sc. Geology', degreeType: 'Undergraduate', categoryIds: ['cat-other-prof', 'cat-science'], active: true },
  { id: 'crs-bsc-nutrition', abbreviation: 'B.Sc. Nutrition', fullName: 'B.Sc. Nutrition and Dietetics', degreeType: 'Undergraduate', categoryIds: ['cat-other-prof'], active: true },
  { id: 'crs-bsc-public-health', abbreviation: 'B.Sc. Public Health', fullName: 'B.Sc. Public Health', degreeType: 'Undergraduate', categoryIds: ['cat-other-prof'], active: true },
  { id: 'crs-bsc-env-sci', abbreviation: 'B.Sc. Env. Science', fullName: 'B.Sc. Environmental Science', degreeType: 'Undergraduate', categoryIds: ['cat-other-prof', 'cat-science'], active: true },
  { id: 'crs-bsc-genetics', abbreviation: 'B.Sc. Genetics', fullName: 'B.Sc. Genetics', degreeType: 'Undergraduate', categoryIds: ['cat-other-prof'], active: true },
  { id: 'crs-bsc-anthropology', abbreviation: 'B.Sc. Anthropology', fullName: 'B.Sc. Anthropology', degreeType: 'Undergraduate', categoryIds: ['cat-other-prof'], active: true },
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

const BDES_SPECIALISATIONS = [
  'UI/UX Design',
  'Product Design',
  'Communication Design',
  'Interior Design',
  'Animation',
  'Industrial Design',
  'Textile Design',
  'Graphic Design',
];

export const INITIAL_SPECIALISATIONS = [
  ...BTECH_BE_BRANCHES.map((name, i) => ({
    id: `spec-eng-${i + 1}`,
    name,
    courseIds: ['crs-btech', 'crs-be'],
    active: true,
  })),
  ...SCIENCE_SPECIALISATIONS.map((name, i) => ({
    id: `spec-sci-${i + 1}`,
    name,
    courseIds: ['crs-bsc', 'crs-bsc-hons', 'crs-bs'],
    active: true,
  })),
  ...ARTS_SPECIALISATIONS.map((name, i) => ({
    id: `spec-art-${i + 1}`,
    name,
    courseIds: ['crs-ba', 'crs-ba-hons'],
    active: true,
  })),
  ...BDES_SPECIALISATIONS.map((name, i) => ({
    id: `spec-des-${i + 1}`,
    name,
    courseIds: ['crs-bdes'],
    active: true,
  })),
];

export const INITIAL_UNIVERSITIES = [
  { id: 'uni-rgpv', abbreviation: 'RGPV', name: 'Rajiv Gandhi Proudyogiki Vishwavidyalaya', location: 'Bhopal, MP', active: true },
  { id: 'uni-davv', abbreviation: 'DAVV', name: 'Devi Ahilya Vishwavidyalaya', location: 'Indore, MP', active: true },
  { id: 'uni-bu', abbreviation: 'BU Bhopal', name: 'Barkatullah University', location: 'Bhopal, MP', active: true },
  { id: 'uni-vikram', abbreviation: 'Vikram Univ.', name: 'Vikram University', location: 'Ujjain, MP', active: true },
  { id: 'uni-jiwaji', abbreviation: 'Jiwaji Univ.', name: 'Jiwaji University', location: 'Gwalior, MP', active: true },
  { id: 'uni-mcu', abbreviation: 'MCU', name: 'Makhanlal Chaturvedi National University', location: 'Bhopal, MP', active: true },
  { id: 'uni-du', abbreviation: 'DU', name: 'University of Delhi', location: 'New Delhi', active: true },
  { id: 'uni-mu', abbreviation: 'MU', name: 'University of Mumbai', location: 'Mumbai, MH', active: true },
  { id: 'uni-cu', abbreviation: 'CU', name: 'University of Calcutta', location: 'Kolkata, WB', active: true },
  { id: 'uni-unom', abbreviation: 'UNOM', name: 'University of Madras', location: 'Chennai, TN', active: true },
  { id: 'uni-anna', abbreviation: 'Anna Univ.', name: 'Anna University', location: 'Chennai, TN', active: true },
  { id: 'uni-aktu', abbreviation: 'AKTU', name: 'Dr. A.P.J. Abdul Kalam Technical University', location: 'Lucknow, UP', active: true },
  { id: 'uni-vtu', abbreviation: 'VTU', name: 'Visvesvaraya Technological University', location: 'Belagavi, KA', active: true },
  { id: 'uni-sppu', abbreviation: 'SPPU', name: 'Savitribai Phule Pune University', location: 'Pune, MH', active: true },
  { id: 'uni-ipu', abbreviation: 'IPU', name: 'Guru Gobind Singh Indraprastha University', location: 'New Delhi', active: true },
];

export const INITIAL_SCHEMES = [];
export const INITIAL_SEMESTERS = [];
export const INITIAL_SUBJECTS = [];

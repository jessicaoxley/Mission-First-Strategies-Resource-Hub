import { Category, Resource, Audience } from './types';

export const INITIAL_RESOURCES: Resource[] = [
  {
    id: 'usajobs',
    name: 'USAJobs',
    description: 'The official job site of the United States Federal Government. It provides access to federal employment opportunities with special hiring authorities for veterans and military spouses.',
    url: 'https://www.usajobs.gov/',
    category: Category.EMPLOYMENT,
    audience: Audience.BOTH,
    featured: true,
    tags: ['federal jobs', 'government', 'career', 'hiring']
  },
  {
    id: 'hoh-resume-engine',
    name: 'Hiring Our Heroes Resume Engine',
    description: 'A powerful tool designed specifically for veterans and military spouses to build a high-quality resume that translates military experience into civilian business language for top employers.',
    url: 'https://www.resumeengine.org/',
    category: Category.EMPLOYMENT,
    audience: Audience.BOTH,
    featured: true,
    tags: ['resume', 'translation', 'career-prep', 'hiring']
  },
  {
    id: 'vets-in-tech',
    name: 'VetsinTech',
    description: 'Supports veterans with tech-specific training, networking, and employment opportunities. They offer coding bootcamps, cybersecurity courses, and mentorship from tech industry leaders.',
    url: 'https://vetsintech.co/',
    category: Category.EDUCATION,
    audience: Audience.BOTH,
    featured: true,
    tags: ['tech', 'coding', 'cybersecurity', 'training']
  },
  {
    id: 'folds-of-honor',
    name: 'Folds of Honor Scholarship',
    description: 'Provides educational scholarships to the spouses and children of military members who have fallen or been disabled while serving in the United States Armed Forces.',
    url: 'https://foldsofhonor.org/scholarships/',
    category: Category.MILITARY_KIDS,
    audience: Audience.BOTH,
    featured: true,
    tags: ['scholarships', 'education', 'family support', 'spouses']
  },
  {
    id: 'fisher-house-scholarships',
    name: 'Fisher House Foundation Scholarships',
    description: 'Administers several scholarship programs for military children and spouses, including the Scholarships for Military Children and Heroes’ Legacy Scholarships.',
    url: 'https://fisherhouse.org/programs/scholarship-programs/',
    category: Category.MILITARY_KIDS,
    audience: Audience.BOTH,
    tags: ['scholarships', 'education', 'grants']
  },
  {
    id: 'msan-network',
    name: 'Military Spouse Advisory Network (MSAN)',
    description: 'A global network providing peer-to-peer mentorship, education, and resources to empower and support military spouses through every stage of military life.',
    url: 'https://www.militaryspouseadvocacynetwork.org/',
    category: Category.SPOUSE_SUPPORT,
    audience: Audience.SPOUSE,
    featured: true,
    tags: ['mentorship', 'community', 'spouse support']
  },
  {
    id: 'pat-tillman-foundation',
    name: 'Pat Tillman Foundation',
    description: 'Invests in military veterans and their spouses through academic scholarships, building a community of leaders committed to service and impact.',
    url: 'https://pattillmanfoundation.org/tillman-scholars/',
    category: Category.EDUCATION,
    audience: Audience.BOTH,
    featured: true,
    tags: ['scholarships', 'leadership', 'academic']
  },
  {
    id: 'nmfa-scholarships',
    name: 'National Military Family Association (NMFA)',
    description: 'Provides scholarships for military spouses to help with tuition, professional certification, or even starting a small business, along with general family support.',
    url: 'https://www.militaryfamily.org/programs/spouses/',
    category: Category.SPOUSE_SUPPORT,
    audience: Audience.SPOUSE,
    featured: true,
    tags: ['scholarships', 'business grants', 'advocacy']
  },
  {
    id: 'dog-tag-fellowship',
    name: 'Dog Tag Inc. Fellowship',
    description: 'A five-month business and entrepreneurship program that provides veterans, military spouses, and caregivers with the tools to transition or start a business.',
    url: 'https://www.dogtaginc.org/',
    category: Category.ENTREPRENEURSHIP,
    audience: Audience.BOTH,
    tags: ['fellowship', 'entrepreneurship', 'business school']
  },
  {
    id: 'final-salute-inc',
    name: 'Final Salute Inc.',
    description: 'Dedicated to providing safe and suitable housing to homeless women veterans and their children. They offer transitional housing, financial assistance for rent/utilities, and professional career support.',
    url: 'https://www.finalsaluteinc.org/',
    category: Category.BENEFITS,
    audience: Audience.VETERAN,
    featured: true,
    tags: ['housing', 'women veterans', 'homelessness', 'financial aid']
  },
  {
    id: 'hilton-honors-military',
    name: 'Hilton Honors Military Program',
    description: 'Provides Hilton Honors points to eligible veterans, transitioning service members, and military spouses to cover hotel stays for job searches, interviews, and professional training in partnership with NASWA.',
    url: 'https://www.naswa.org/partnerships/hilton-honors',
    category: Category.EMPLOYMENT,
    audience: Audience.BOTH,
    featured: true,
    tags: ['travel', 'job search', 'interviews', 'hotels', 'free']
  },
  {
    id: 'partners-in-promise',
    name: 'Partners in Promise',
    description: 'A non-profit dedicated to protecting the educational rights of military children with special needs (EFMP) through advocacy, education, and research.',
    url: 'https://thepromiseact.org/?gad_source=1&gad_campaignid=22402108247&gbraid=0AAAAA_LdbRI-lWttjgkihEtCrQHv-uWC2&gclid=CjwKCAiAmp3LBhAkEiwAJM2JUCqXUXNMWvyWRcBcKsuTYcpFjc5VKmbRVY02U0Rd8yK_gq_FOF2fDxoCz0QQAvD_BwE',
    category: Category.MILITARY_KIDS,
    audience: Audience.VETERAN,
    featured: true,
    tags: ['special education', 'efmp', 'advocacy', 'military kids']
  },
  {
    id: '1',
    name: 'Military Spouse Employment Partnership (MSEP)',
    description: 'Connecting military spouses with hundreds of partner employers who have committed to recruit, hire, promote, and retain military spouses.',
    url: 'https://msepjobs.militaryonesource.mil/',
    category: Category.EMPLOYMENT,
    audience: Audience.SPOUSE,
    featured: true,
    tags: ['jobs', 'spouse', 'career']
  },
  {
    id: 'va-health',
    name: 'VA Health Care',
    description: 'The official portal for managing your VA health care, including scheduling appointments, refilling prescriptions, and checking records.',
    url: 'https://www.va.gov/health-care/',
    category: Category.HEALTH,
    audience: Audience.VETERAN,
    featured: true,
    tags: ['healthcare', 'medical', 'doctors']
  },
  {
    id: 'va-education',
    name: 'VA Education & GI Bill',
    description: 'Explore education benefits, apply for the GI Bill, and use the GI Bill Comparison Tool to find the right school for veterans and spouses.',
    url: 'https://www.va.gov/education/',
    category: Category.EDUCATION,
    audience: Audience.BOTH,
    featured: true,
    tags: ['college', 'gi bill', 'tuition']
  },
  {
    id: 'va-disability',
    name: 'VA Disability Compensation',
    description: 'Apply for and manage disability compensation for service-connected conditions. Check claim status and upload evidence.',
    url: 'https://www.va.gov/disability/',
    category: Category.BENEFITS,
    audience: Audience.VETERAN,
    featured: true,
    tags: ['claims', 'compensation', 'benefits']
  },
  {
    id: 'linkedin-premium',
    name: 'LinkedIn Premium (Free for 1 Year)',
    description: 'Service members and military spouses are eligible for one year of free LinkedIn Premium, including access to LinkedIn Learning and advanced networking tools.',
    url: 'https://socialimpact.linkedin.com/programs/veterans',
    category: Category.EMPLOYMENT,
    audience: Audience.BOTH,
    featured: true,
    tags: ['networking', 'upskilling', 'social media']
  },
  {
    id: 'skillsyncer-free',
    name: 'SkillSyncer (Free for 1 Year)',
    description: 'Optimize your resume for Applicant Tracking Systems (ATS). Service members, veterans, and spouses get a free 12-month premium subscription to match resumes with job descriptions.',
    url: 'https://skillsyncer.com/pricing#military-student-free-trial',
    category: Category.EMPLOYMENT,
    audience: Audience.BOTH,
    featured: true,
    tags: ['resume', 'ats', 'job search', 'optimization']
  },
  {
    id: 'career-onestop',
    name: 'CareerOneStop',
    description: 'Sponsored by the U.S. Department of Labor, this is your source for career exploration, training, and jobs. Includes specialized resources for veterans transitioning to civilian careers.',
    url: 'https://www.careeronestop.org/default.aspx',
    category: Category.EMPLOYMENT,
    audience: Audience.BOTH,
    tags: ['career exploration', 'training', 'job search', 'government']
  },
  {
    id: 'onet-online',
    name: 'O*NET OnLine',
    description: 'The nation\'s primary source of occupational information. Use it to find detailed descriptions of the world of work for job seekers and career research.',
    url: 'https://www.onetonline.org/',
    category: Category.EMPLOYMENT,
    audience: Audience.BOTH,
    tags: ['occupations', 'career research', 'skills', 'data']
  },
  {
    id: 'mcec-org',
    name: 'Military Child Education Coalition (MCEC)',
    description: 'Dedicated to supporting all military-connected children by educating, informing, and advocating for their unique needs in the education system.',
    url: 'https://www.militarychild.org/',
    category: Category.MILITARY_KIDS,
    audience: Audience.VETERAN,
    featured: true,
    tags: ['school', 'children', 'advocacy', 'education']
  },
  {
    id: 'tutor-com-mil',
    name: 'Tutor.com (Free for Military Families)',
    description: 'Provides 24/7 on-demand, 1-to-1 tutoring and homework help in over 100 subjects for military-connected students at no cost.',
    url: 'https://military.tutor.com/',
    category: Category.MILITARY_KIDS,
    audience: Audience.VETERAN,
    featured: true,
    tags: ['tutoring', 'homework', 'grades', 'stem']
  },
  {
    id: 'our-mil-kids',
    name: 'Our Military Kids',
    description: 'Provides grants for extracurricular activities like sports, arts, and tutoring for children of deployed National Guard and Reserve members, as well as children of wounded veterans.',
    url: 'https://www.ourmilitarykids.org/',
    category: Category.MILITARY_KIDS,
    audience: Audience.VETERAN,
    tags: ['grants', 'extracurricular', 'sports', 'hobbies']
  },
  {
    id: 'vettix',
    name: 'Vettix (Veteran Tickets Foundation)',
    description: 'Provides free tickets to sporting events, concerts, performing arts, educational and family activities to service members and veterans.',
    url: 'https://www.vettix.org/',
    category: Category.DEALS,
    audience: Audience.VETERAN,
    featured: true,
    tags: ['tickets', 'entertainment', 'family', 'events']
  },
  {
    id: 'govx',
    name: 'GovX',
    description: 'The largest online shopping site exclusively for veterans, first responders and healthcare workers with major discounts on top brands.',
    url: 'https://www.govx.com/',
    category: Category.DEALS,
    audience: Audience.VETERAN,
    tags: ['discounts', 'shopping', 'gear', 'travel']
  },
  {
    id: 'margaritaville-hero',
    name: 'Heroes Sail Free - Margaritaville at Sea',
    description: 'Active and veteran military members can sail for free on a 3-day, 2-night cruise to the Bahamas through the Heroes Sail Free program.',
    url: 'https://margaritavilleatsea.com/offers/heroessailfree/',
    category: Category.DEALS,
    audience: Audience.VETERAN,
    tags: ['travel', 'vacation', 'cruise', 'free']
  },
  {
    id: 'portraits-for-patriots',
    name: 'Portraits for Patriots',
    description: 'Provides free professional headshots to veterans and military spouses to help them build a strong professional brand for their LinkedIn profiles and resumes.',
    url: 'https://portraitsforpatriots.org/',
    category: Category.EMPLOYMENT,
    audience: Audience.BOTH,
    tags: ['headshots', 'branding', 'professionalism']
  },
  {
    id: 'vets2industry',
    name: 'Vets2Industry',
    description: 'A massive resource hub and networking platform that connects veterans and spouses with corporate mentors and job opportunities.',
    url: 'https://vets2industry.org/',
    category: Category.EMPLOYMENT,
    audience: Audience.BOTH,
    tags: ['networking', 'corporate', 'mentorship']
  },
  {
    id: 'fifty-strong',
    name: '50 Strong',
    description: 'Connects military talent directly with industry partners through employer-led sessions and university partnerships to facilitate smooth career transitions.',
    url: 'https://www.fifty-strong.us/',
    category: Category.EMPLOYMENT,
    audience: Audience.BOTH,
    tags: ['industry', 'skillbridge', 'networking']
  },
  {
    id: 'uso-transitions',
    name: 'USO Transitions',
    description: 'Provides personalized support for transitioning service members and military spouses through career coaching, education, financial wellness, and networking.',
    url: 'https://www.uso.org/programs/uso-transition-program',
    category: Category.TRANSITION,
    audience: Audience.BOTH,
    featured: true,
    tags: ['transition', 'coaching', 'networking']
  },
  {
    id: 'wsp-edu',
    name: 'Warrior-Scholar Project (WSP)',
    description: 'Offers free intensive academic boot camps at top-tier universities to help veterans and transitioning service members succeed in higher education.',
    url: 'https://www.warrior-scholar.org/',
    category: Category.EDUCATION,
    audience: Audience.VETERAN,
    featured: true,
    tags: ['academic', 'college', 'bootcamp']
  },
  {
    id: 'dole-foundation',
    name: 'Elizabeth Dole Foundation (Hidden Heroes)',
    description: 'Supporting and empowering military caregivers—the spouses, parents, and loved ones who care for our nation’s wounded, ill, and injured veterans.',
    url: 'https://hiddenheroes.org/',
    category: Category.SPOUSE_SUPPORT,
    audience: Audience.SPOUSE,
    featured: true,
    tags: ['caregivers', 'support', 'hidden heroes']
  },
  {
    id: 'acp-mentorship',
    name: 'American Corporate Partners (ACP)',
    description: 'Provides free corporate mentorships and professional development to veterans and active duty military spouses to help them reach their career goals.',
    url: 'https://www.acp-usa.org/',
    category: Category.EMPLOYMENT,
    audience: Audience.BOTH,
    featured: true,
    tags: ['mentorship', 'networking', 'corporate']
  },
  {
    id: 'hoh-events',
    name: 'Hiring Our Heroes: Hiring Events',
    description: 'In-person and virtual career fairs connecting veterans and military spouses with employers looking to hire military talent immediately.',
    url: 'https://www.hiringourheroes.org/career-services/hiring-events/',
    category: Category.EMPLOYMENT,
    audience: Audience.BOTH,
    featured: true,
    tags: ['career fairs', 'networking', 'hiring']
  },
  {
    id: 'hoh-job-board',
    name: 'Hiring Our Heroes: Job Board',
    description: 'A curated job board featuring positions from military-ready employers committed to recruiting veterans and military spouses.',
    url: 'https://jobs.hiringourheroes.org/?_gl=1*1usyxxb*_gcl_aw*R0NMLjE3NjI5NzQ1MzMuQ2p3S0NBaUFfZERJQmhCNkVpd0F2emMxY0RBX3FDN3QtcHNuUDViY096bWpMX3BGMnZzM1B6LVNXaEpxWWQySVF0eGlhR1JqMThmUEFCb0NJdW9RQXZEX0J3RQ..*_gcl_au*MTQ4OTc0Mzg5OS4xNzYyOTc0NTIw*_ga*MTk0MTM2ODg3Mi4xNzYyOTc0NTIx*_ga_H72NE4YHYY*czE3Njg0MDg4MTAkbzIkZzAkdDE3Njg0MDg4MTIkajU4JGwwJGgw',
    category: Category.EMPLOYMENT,
    audience: Audience.BOTH,
    tags: ['job search', 'employment', 'vacancies']
  },
  {
    id: 'hoh-ibm-skills',
    name: 'Hiring Our Heroes: IBM SkillsBuild',
    description: 'Free digital learning platform offering courses in tech and professional skills, designed for veterans, military spouses, and military-connected youth.',
    url: 'https://www.hiringourheroes.org/?gad_source=1&gad_campaignid=15222278130&gbraid=0AAAAACJbcYAbal_YQyBWZ0LKi84WKzhwH&gclid=CjwKCAiAmp3LBhAkEiwAJM2JUO5P_UjShtr7yZFNzJ0wkXqVWhv1lSXZeU-jld3BrEUOkaGmkCSOiRoCkHEQAvD_BwE',
    category: Category.EDUCATION,
    audience: Audience.ALL_FAMILY,
    tags: ['it training', 'upskilling', 'ibm']
  },
  {
    id: 'hoh-fellowships',
    name: 'Hiring Our Heroes: Corporate Fellowship',
    description: 'A best-in-class program that provides transitioning service members and veterans with professional training and hands-on experience in the private sector.',
    url: 'https://www.hiringourheroes.org/career-services/fellowships/',
    category: Category.EMPLOYMENT,
    audience: Audience.VETERAN,
    featured: true,
    tags: ['fellowship', 'corporate', 'internship']
  },
  {
    id: 'hoh-amplify',
    name: 'Hiring Our Heroes: Amplify',
    description: 'A two-day career intensive for military spouses focused on professional development, networking, and high-impact career planning.',
    url: 'https://www.hiringourheroes.org/career-services/education-networking/amplify/',
    category: Category.EMPLOYMENT,
    audience: Audience.SPOUSE,
    tags: ['career-intensive', 'spouses', 'professional development']
  },
  {
    id: 'ivmf-o2o',
    name: 'IVMF: Onward to Opportunity (O2O)',
    description: 'A free career training program that provides professional certification and job placement support to transitioning service members, veterans, and spouses.',
    url: 'https://ivmf.syracuse.edu/programs-and-services/career-training/',
    category: Category.EMPLOYMENT,
    audience: Audience.BOTH,
    featured: true,
    tags: ['certification', 'it', 'project management']
  },
  {
    id: 'ivmf-entrepreneurship',
    name: 'IVMF: Entrepreneurship Training',
    description: 'Includes programs like EBV and Boots to Business, offering world-class business ownership training for veterans and military spouses.',
    url: 'https://ivmf.syracuse.edu/programs-and-services/entrepreneurship/',
    category: Category.ENTREPRENEURSHIP,
    audience: Audience.BOTH,
    featured: true,
    tags: ['business', 'startup', 'founders']
  },
  {
    id: 'rosie-network',
    name: 'The Rosie Network',
    description: 'Empowering military spouses and veterans through entrepreneurship training, mentorship, and the Rosie’s List business directory.',
    url: 'https://therosienetwork.org/',
    category: Category.ENTREPRENEURSHIP,
    audience: Audience.BOTH,
    tags: ['spouse-owned', 'mentorship', 'directory']
  },
  {
    id: 'warrior-rising',
    name: 'Warrior Rising',
    description: 'Provides veterans and their partners with the resources, partnership, and funding opportunities needed to become "vetrepreneurs."',
    url: 'https://www.warriorrising.org/',
    category: Category.ENTREPRENEURSHIP,
    audience: Audience.BOTH,
    tags: ['grants', 'coaching', 'vetrepreneur']
  },
  {
    id: 'sba-vboc',
    name: 'SBA: Veteran Business Outreach Centers (VBOC)',
    description: 'Regional centers providing entrepreneurship training, counseling, and resource partner referrals to veterans and military spouses.',
    url: 'https://www.sba.gov/local-assistance/resource-partners/veterans-business-outreach-centers-vboc',
    category: Category.ENTREPRENEURSHIP,
    audience: Audience.BOTH,
    tags: ['government', 'business-plan', 'funding']
  },
  {
    id: 'va-housing',
    name: 'VA Housing & Home Loans',
    description: 'Resources for the VA-backed home loan program, housing grants for disabled veterans, and homeless veteran support services.',
    url: 'https://www.va.gov/housing-assistance/',
    category: Category.BENEFITS,
    audience: Audience.VETERAN,
    tags: ['mortgage', 'housing', 'loans']
  },
  {
    id: 'va-insurance',
    name: 'VA Life Insurance',
    description: 'Manage SGLI, VGLI, and other VA-administered life insurance programs for veterans and military personnel.',
    url: 'https://www.va.gov/life-insurance/',
    category: Category.BENEFITS,
    audience: Audience.VETERAN,
    tags: ['insurance', 'security', 'financial']
  },
  {
    id: 'va-records',
    name: 'VA Records (DD214)',
    description: 'Request your military discharge papers (DD214), personnel files, and medical records needed for veteran benefit applications.',
    url: 'https://www.va.gov/records/',
    category: Category.TRANSITION,
    audience: Audience.VETERAN,
    tags: ['paperwork', 'records', 'dd214']
  },
  {
    id: '3',
    name: 'Hire Heroes USA',
    description: 'Empowers U.S. military members, veterans and military spouses to succeed in the civilian workforce through personalized career coaching.',
    url: 'https://www.hireheroesusa.org/',
    category: Category.EMPLOYMENT,
    audience: Audience.BOTH,
    tags: ['coaching', 'resume', 'jobs']
  },
  {
    id: '10',
    name: 'Act Now Education',
    description: 'Provides free educational resources, certifications, and career opportunities to veterans and military spouses, helping you level up your skills.',
    url: 'https://actnoweducation.org/',
    category: Category.EDUCATION,
    audience: Audience.BOTH,
    tags: ['certifications', 'learning', 'free']
  },
  {
    id: '16',
    name: 'Travis Manion Foundation',
    description: 'Empowers veterans and spouses of fallen heroes to develop character in future generations through service-oriented community programs.',
    url: 'https://www.travismanion.org/',
    category: Category.TRANSITION,
    audience: Audience.BOTH,
    tags: ['character', 'service', 'community']
  },
  {
    id: '17',
    name: 'Telemynd',
    description: 'Connects veterans, military spouses, and military-connected children with licensed mental health providers for personalized, convenient online therapy.',
    url: 'https://www.telemynd.com/',
    category: Category.HEALTH,
    audience: Audience.ALL_FAMILY,
    tags: ['telehealth', 'therapy', 'wellness', 'family']
  },
  {
    id: '18',
    name: 'Steven A. Cohen Military Family Clinics',
    description: 'Provides high-quality, personalized mental healthcare to veterans and military spouses, regardless of discharge status or capability to pay.',
    url: 'https://www.cohenveteransnetwork.org/',
    category: Category.HEALTH,
    audience: Audience.BOTH,
    featured: true,
    tags: ['mental health', 'clinical', 'support']
  },
  {
    id: '4',
    name: 'Military OneSource',
    description: 'A 24/7 gateway to trusted information, resources and confidential help for both veterans and military spouses navigating military life.',
    url: 'https://www.militaryonesource.mil/',
    category: Category.SPOUSE_SUPPORT,
    audience: Audience.BOTH,
    tags: ['support', 'spouse', 'counseling']
  },
  {
    id: '11',
    name: 'MilMentor',
    description: 'The premier mentorship platform built specifically by and for veterans and spouses to foster professional and personal growth.',
    url: 'https://www.milmentor.com/',
    category: Category.TRANSITION,
    audience: Audience.BOTH,
    tags: ['mentorship', 'networking', 'growth']
  },
  {
    id: '12',
    name: 'Candorful',
    description: 'Provides free, high-quality job interview preparation and practice for veterans and military spouses transitioning to civilian careers.',
    url: 'https://candorful.org/',
    category: Category.EMPLOYMENT,
    audience: Audience.BOTH,
    tags: ['interviews', 'coaching', 'prep']
  },
  {
    id: '13',
    name: 'VetJobs',
    description: 'One of the leading job boards specifically for veterans and transitioning service members with thousands of verified job listings.',
    url: 'https://vetjobs.org/',
    category: Category.EMPLOYMENT,
    audience: Audience.VETERAN,
    tags: ['job board', 'hiring', 'veterans']
  },
  {
    id: '14',
    name: 'Military Spouse Jobs',
    description: 'A specialized job placement service and career board designed specifically to address the unique employment needs of military spouses.',
    url: 'https://militaryspousejobs.org/',
    category: Category.EMPLOYMENT,
    audience: Audience.SPOUSE,
    tags: ['spouses', 'remote work', 'career']
  },
  {
    id: '15',
    name: 'Cloud Veterans',
    description: 'Focuses on training and placing veterans into high-demand cloud computing and technology careers.',
    url: 'https://www.cloudveterans.org/',
    category: Category.EDUCATION,
    audience: Audience.VETERAN,
    tags: ['tech', 'cloud', 'it']
  },
  {
    id: '5',
    name: 'Student Veterans of America (SVA)',
    description: 'A premier organization that provides military veterans with the resources, support, and advocacy needed to succeed in higher education.',
    url: 'https://studentveterans.org/',
    category: Category.EDUCATION,
    audience: Audience.VETERAN,
    tags: ['college', 'students', 'degree']
  },
  {
    id: '6',
    name: 'The Mission Continues',
    description: 'Empowers veterans who are facing the challenge of adjusting to life at home to find new missions in their communities.',
    url: 'https://www.missioncontinues.org/',
    category: Category.TRANSITION,
    audience: Audience.VETERAN,
    tags: ['community', 'volunteering', 'purpose']
  },
  {
    id: '7',
    name: 'Veterans Crisis Line',
    description: 'Connect with the Veterans Crisis Line to reach caring, qualified responders with the Department of Veterans Affairs.',
    url: 'https://www.veteranscrisisline.net/',
    category: Category.HEALTH,
    audience: Audience.VETERAN,
    tags: ['emergency', 'mental health', '24/7']
  },
  {
    id: '8',
    name: 'Blue Star Families',
    description: 'Strengthening the military community by connecting veterans, spouses, and children with their neighbors, resources, and local support.',
    url: 'https://bluestarfam.org/',
    category: Category.SPOUSE_SUPPORT,
    audience: Audience.ALL_FAMILY,
    tags: ['community', 'spouse', 'kids', 'local']
  }
];
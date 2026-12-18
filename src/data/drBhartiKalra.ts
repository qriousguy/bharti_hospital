export interface SocietyRole {
  period: string;
  role: string;
  organisation: string;
  detail: string;
}

export interface Publication {
  year: string;
  title: string;
  authors: string;
  journal: string;
  citation: string;
  pmid: string;
  doi?: string;
}

export const societyRoles: SocietyRole[] = [
  {
    period: 'Ongoing',
    role: 'Resource Faculty & Guideline Contributor',
    organisation: 'Indian Menopause Society (IMS)',
    detail:
      'Contributor to IMS clinical practice guidelines and monographs on postmenopausal osteoporosis and midlife care, and editorial contributor for the Journal of Mid-life Health.',
  },
  {
    period: 'Ongoing',
    role: 'Expert Panel Member & Task Force Contributor',
    organisation: 'Federation of Obstetric and Gynaecological Societies of India (FOGSI)',
    detail:
      'Contributor to national clinical practice points and consensus statements addressing polycystic ovary syndrome, obesity in Indian women, and hyperglycaemia in pregnancy.',
  },
  {
    period: 'Past Office',
    role: 'Past President',
    organisation: 'Karnal Obstetric & Gynaecological Society (KOGS)',
    detail:
      'Led regional academic meetings, postgraduate teaching sessions, and maternal health outreach programmes in Karnal district.',
  },
  {
    period: 'Ongoing',
    role: 'Clinician Educator',
    organisation: 'Medtalks',
    detail:
      'Regular speaker for continuing medical education webinars covering gestational diabetes, pre-conception counselling, PCOS, and perimenopausal health.',
  },
];

export const selectedPublications: Publication[] = [
  {
    year: '2024',
    title:
      'The International Evidence-based Guidelines for the Assessment and Management of Polycystic Ovary Syndrome: An Exemplar of Person-centred Care',
    authors: 'Kalra B, Kapoor N, Dhingra A, Kalra S',
    journal: 'touchREVIEWS in Endocrinology',
    citation: '20(2):2–4',
    pmid: '39526055',
    doi: '10.17925/EE.2024.20.2.1',
  },
  {
    year: '2022',
    title: "A Practitioner's Toolkit for Polycystic Ovary Syndrome Counselling",
    authors: 'Lathia T, Joshi A, Behl A, Dhingra A, Kalra B, et al.',
    journal: 'Indian Journal of Endocrinology and Metabolism',
    citation: '26(1):17–25',
    pmid: '35662757',
    doi: '10.4103/ijem.ijem_411_21',
  },
  {
    year: '2021',
    title: 'Early Gestational Diabetes Mellitus: Diagnostic Strategies and Clinical Implications',
    authors: 'Bhattacharya S, Nagendra L, Krishnamurthy A, Lakhani OJ, Kapoor N, Kalra B, Kalra S',
    journal: 'Medical Sciences',
    citation: '9(4):59',
    pmid: '34698239',
    doi: '10.3390/medsci9040059',
  },
  {
    year: '2020',
    title: 'Menopause: A Matter of Good Health',
    authors: 'Kalra B, Kalra S',
    journal: 'Journal of the Pakistan Medical Association',
    citation: '70(5):783–784',
    pmid: '32400726',
  },
  {
    year: '2020',
    title: 'Pre-conception management',
    authors: 'Kalra B, Punyani H, Malhotra N, Kalra S',
    journal: 'Journal of the Pakistan Medical Association',
    citation: '70(4):762–763',
    pmid: '32296232',
  },
  {
    year: '2018',
    title: 'Prevalence of Hypothyroidism in Term Pregnancies in North India',
    authors: 'Kalra B, Choudhary M, Thakral M, Kalra S',
    journal: 'Indian Journal of Endocrinology and Metabolism',
    citation: '22(1):13–15',
    pmid: '29535930',
    doi: '10.4103/ijem.IJEM_189_17',
  },
  {
    year: '2017',
    title: 'Prevalence of Pharmacologically-treated Diabetes in Term Pregnancies in Haryana, India',
    authors: 'Kalra B, Kalra S, Choudhary M, Thakral M',
    journal: 'Indian Journal of Endocrinology and Metabolism',
    citation: '21(6):843–846',
    pmid: '29285460',
    doi: '10.4103/ijem.IJEM_205_17',
  },
  {
    year: '2016',
    title: 'The inositols and polycystic ovary syndrome',
    authors: 'Kalra B, Kalra S, Sharma JB',
    journal: 'Indian Journal of Endocrinology and Metabolism',
    citation: '20(5):720–724',
    pmid: '27730087',
    doi: '10.4103/2230-8210.189231',
  },
  {
    year: '2015',
    title: 'Pre-conception management of diabetes',
    authors: 'Kalra B, Gupta Y, Kalra S',
    journal: 'Journal of the Pakistan Medical Association',
    citation: '65(11):1242–1243',
    pmid: '26564304',
  },
  {
    year: '2015',
    title: 'Use of oral anti-diabetic agents in pregnancy: a pragmatic approach',
    authors: 'Kalra B, Gupta Y, Singla R, Kalra S',
    journal: 'North American Journal of Medical Sciences',
    citation: '7(1):6–12',
    pmid: '25709972',
    doi: '10.4103/1947-2714.150081',
  },
  {
    year: '2014',
    title: 'Glycemic management after antenatal corticosteroid therapy',
    authors: 'Kalra S, Kalra B, Gupta Y',
    journal: 'North American Journal of Medical Sciences',
    citation: '6(2):71–76',
    pmid: '24696828',
    doi: '10.4103/1947-2714.127744',
  },
  {
    year: '2013',
    title: 'Pragmatic use of metformin in pregnancy based on biopsychosocial model of health',
    authors: 'Kalra B, Gupta Y',
    journal: 'Indian Journal of Endocrinology and Metabolism',
    citation: '17(Suppl 1):S209–S211',
    pmid: '24381904',
    doi: '10.4103/2230-8210.122654',
  },
];

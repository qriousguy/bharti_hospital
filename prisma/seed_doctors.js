const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  const sanjayBio = await prisma.doctorBio.upsert({
    where: { slug: 'dr-sanjay-kalra' },
    update: {},
    create: {
      slug: 'dr-sanjay-kalra',
      name: 'Dr. Sanjay Kalra',
      title: 'Head, Department of Endocrinology',
      degrees: 'DM Endocrinology (AIIMS New Delhi) • MD Medicine (MDU) • FRCP (Edinburgh)',
      tagline: 'Global Pioneer in Endocrinology & Diabetes',
      photo: '/dr_sanjay_kalra.jpg',
      summary: 'Head of Endocrinology at Bharti Hospital, Karnal. Renowned clinician, international researcher with over 1,000 PubMed-indexed publications, and former President of the Endocrine Society of India and SAFES.',
      experienceYears: '25+ Yrs',
      publicationsCount: '1,000+',
      citationsCount: '15,000+',
      booksCount: '15+',
      qualifications: 'DM (Endocrinology) — All India Institute of Medical Sciences (AIIMS), New Delhi\nMD (General Medicine) — Maharshi Dayanand University (MDU), Rohtak\nMBBS — Maharshi Dayanand University (MDU), Rohtak\nDiploma in Rural Management — IGNOU',
      positions: 'Head, Department of Endocrinology — Bharti Hospital, Karnal, Haryana\nOfficer & Executive Member — International Society of Endocrinology (ISE)\nPast President — South Asian Federation of Endocrine Societies (SAFES)\nPast President & Executive Member — Endocrine Society of India (ESI)\nPast President — Indian Professional Association for Transgender Health (IPATH)\nAdjunct & Visiting Professor — AIIMS Rishikesh & University of South Wales (UK)\nEditor-in-Chief & Section Editor — IJEM & IJCP',
      concepts: 'GlucoCoper — World\'s first validated psychological tool to measure coping mechanisms in patients with diabetes.\nGlucokathexis & Lipokathexis — Pioneering physiological frameworks explaining cellular energy retention.\nGlucocrinology & Ipocrinology — Integrated medical sub-specialties linking glucose metabolism with broader endocrine functions.\nGlycaemic Hygiene & Ergonomic Endocrinology — Holistic patient-centric approaches focusing on daily routine and sleep.',
      awards: 'DAWN Award for Excellence in Diabetes Care & Patient Education\nAV Gandhi Award for Excellence in Endocrinology\nFellow of the Royal College of Physicians (FRCP), Edinburgh\nFellow of the Royal College of Physicians (FRCP), Glasgow\nOrator Award at Endocrine Society of India National Conference\nLifetime Contribution Honor by SAFES',
    },
  });

  const bhartiBio = await prisma.doctorBio.upsert({
    where: { slug: 'dr-bharti-kalra' },
    update: {},
    create: {
      slug: 'dr-bharti-kalra',
      name: 'Dr. Bharti Kalra',
      title: 'Head, Department of Obstetrics & Gynaecology',
      degrees: 'MD / DNB (Gynaecology & Obstetrics) • Maternal-Fetal Specialist',
      tagline: 'Pioneer in Gestational Diabetes & Women\'s Health',
      photo: '/dr_bharti_kalra.jpg',
      summary: 'Head of Obstetrics & Gynaecology at Bharti Hospital, Karnal. Renowned specialist in Gestational Diabetes Mellitus (GDM), high-risk maternal care, PCOS, and women\'s endocrine health with over 150+ published research contributions.',
      experienceYears: '25+ Yrs',
      publicationsCount: '150+',
      citationsCount: '5,000+',
      booksCount: '8+',
      qualifications: 'MD / DNB (Obstetrics & Gynaecology) — Maharshi Dayanand University (MDU), Rohtak\nSpecial Fellowship in Clinical Endocrinology — Focus on Gestational Diabetes & PCOS\nMBBS — Maharshi Dayanand University (MDU), Rohtak',
      positions: 'Head, Department of Obstetrics & Gynaecology — Bharti Hospital, Karnal, Haryana\nPast President — Karnal Obstetric & Gynaecological Society (KOGS)\nPioneer & Lead Consultant — Gestational Diabetes Mellitus (GDM) Clinic\nExecutive Member & Research Contributor — SAFES Maternal Care Group\nSenior Contributor & Reviewer — Indian Journal of Endocrinology & Metabolism & IJCP',
      concepts: 'Gestational Diabetes Mellitus (GDM) — National leader in pragmatic GDM screening, lifestyle therapy, metformin safety in pregnancy, and pre-conceptional glycaemic optimization.\nAdolescent Gynaecology & PCOS — Specialized holistic management of polycystic ovary syndrome, menstrual irregularities, and hormonal imbalance.\nHigh-Risk Pregnancy & Maternal Care — Comprehensive management of pregnancy-induced hypertension (PIH), maternal anemia, and post-partum care.\nPre-Conceptional Endocrine Counseling — Evidence-based pre-pregnancy evaluation ensuring optimal maternal endocrine status before conception.',
      awards: 'Past President Honor by Karnal Obstetric & Gynaecological Society (KOGS)\nExcellence in Maternal-Fetal Medicine Award\nPioneer Award in Gestational Diabetes Management',
    },
  });

  console.log('Seeded doctor bios:', sanjayBio.name, bhartiBio.name);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

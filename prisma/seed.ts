import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import crypto from "crypto";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding Prisma MySQL database with GUID IDs...");

  // Seed Admin User
  const salt = await bcrypt.genSalt(10);
  const passwordHash = await bcrypt.hash("Admin@12345", salt);

  await prisma.user.upsert({
    where: { email: "admin@bhartihospital.com" },
    update: { passwordHash },
    create: {
      id: crypto.randomUUID(),
      email: "admin@bhartihospital.com",
      name: "Bharti Hospital Admin",
      passwordHash,
    },
  });

  // Seed Specialties & Tags
  const defaultSpecialties = [
    { name: "Endocrinology", type: "specialty", color: "sky" },
    { name: "Gynaecology & Obstetrics", type: "specialty", color: "rose" },
    { name: "Metabolic Medicine", type: "specialty", color: "emerald" },
    { name: "Diabetes Care", type: "specialty", color: "amber" },
  ];

  const defaultTags = [
    { name: "Gestational Diabetes", type: "tag", color: "indigo" },
    { name: "PCOS", type: "tag", color: "purple" },
    { name: "Hormone Health", type: "tag", color: "teal" },
    { name: "Insulin Resistance", type: "tag", color: "cyan" },
    { name: "Thyroid", type: "tag", color: "blue" },
    { name: "Adolescent Health", type: "tag", color: "pink" },
    { name: "CME & Research", type: "tag", color: "orange" },
    { name: "Lifestyle", type: "tag", color: "emerald" },
  ];

  for (const item of [...defaultSpecialties, ...defaultTags]) {
    const existing = await prisma.tagItem.findFirst({
      where: { name: item.name, type: item.type },
    });
    if (!existing) {
      await prisma.tagItem.create({
        data: {
          id: crypto.randomUUID(),
          ...item,
        },
      });
    }
  }

  // Seed Blogs
  const defaultBlogs = [
    {
      title: "Understanding Insulin Resistance — A Complete Guide",
      slug: "understanding-insulin-resistance-complete-guide",
      excerpt: "Insulin resistance is more common than we think. This detailed guide explains what it means, risk factors, and evidence-based treatments.",
      content: `<h2>Understanding Insulin Resistance</h2><p>Insulin resistance occurs when cells in your muscles, fat, and liver don't respond well to insulin and can't easily take up glucose from your blood. As a result, your pancreas makes more insulin to help glucose enter your cells.</p><h3>Key Causes and Risk Factors</h3><ul><li>Overweight or obesity</li><li>Physical inactivity</li><li>High-refined-carbohydrate diets</li><li>Genetic predisposition &amp; family history</li></ul><h3>Clinical Management &amp; Modern Care</h3><p>Through lifestyle modification, targeted physical exercise, and medical supervision under leading endocrinologists like <strong>Dr. Sanjay Kalra</strong>, insulin resistance can be effectively reversed or managed.</p>`,
      coverImage: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=800",
      author: "Dr. Sanjay Kalra",
      specialty: "Endocrinology",
      tags: "Insulin Resistance, Hormone Health, Lifestyle",
      published: true,
      date: "August 10, 2025",
    },
    {
      title: "Gestational Diabetes — Risks, Myths & Latest Treatments",
      slug: "gestational-diabetes-risks-myths-latest-treatments",
      excerpt: "Pregnancy brings hormonal changes that can affect blood sugar levels. Learn how to protect maternal and fetal health.",
      content: `<h2>Gestational Diabetes &amp; Maternal Care</h2><p>Gestational diabetes is diagnosed during pregnancy and requires immediate care to ensure optimal outcomes for both mother and child.</p><h3>Symptoms and Early Screening</h3><p>Most women experience no noticeable symptoms, making routine blood glucose screening between 24 and 28 weeks of pregnancy essential.</p><h3>Comprehensive Care Protocol</h3><p><strong>Dr. Bharti Kalra</strong> provides holistic maternal care integrating nutritional planning, continuous glucose monitoring, and clinical support.</p>`,
      coverImage: "https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&q=80&w=800",
      author: "Dr. Bharti Kalra",
      specialty: "Gynaecology & Obstetrics",
      tags: "Gestational Diabetes, Hormone Health",
      published: true,
      date: "August 8, 2025",
    },
    {
      title: "How Lifestyle Impacts Hormone Health",
      slug: "how-lifestyle-impacts-hormone-health",
      excerpt: "Sleep, stress, diet, and activity — each plays a powerful role in regulating essential body hormones.",
      content: `<h2>Impact of Lifestyle on Endocrine Balance</h2><p>Hormones serve as chemical messengers that control almost all bodily processes. Sleep deprivation, chronic stress, and ultra-processed diets disrupt endocrine balance.</p><h3>Strategies for Hormonal Balance</h3><ol><li>Prioritize 7-8 hours of quality restorative sleep.</li><li>Adopt a nutrient-dense Mediterranean-style diet.</li><li>Incorporate regular resistance and aerobic training.</li><li>Practice mindfulness and stress reduction techniques.</li></ol>`,
      coverImage: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&q=80&w=800",
      author: "Dr. Sanjay Kalra",
      specialty: "Endocrinology",
      tags: "Hormone Health, Lifestyle",
      published: true,
      date: "August 5, 2025",
    },
    {
      title: "Understanding Hormonal Imbalance in Women: Causes, Symptoms & Modern Care",
      slug: "understanding-hormonal-imbalance-women",
      excerpt: "From thyroid irregularities to reproductive health, explore modern evidence-based treatments for women's health.",
      content: `<h2>Women's Hormonal Health</h2><p>Hormonal fluctuations affect mood, energy, reproductive wellness, and metabolism. Modern gynaecology focuses on precise diagnostic markers and tailored patient therapy.</p>`,
      coverImage: "https://images.unsplash.com/photo-1527613426441-4da17471b66d?auto=format&fit=crop&q=80&w=800",
      author: "Dr. Bharti Kalra",
      specialty: "Gynaecology & Obstetrics",
      tags: "Hormone Health, Thyroid",
      published: true,
      date: "August 7, 2025",
    },
    {
      title: "PCOS Beyond Weight: A Hormonal & Metabolic Perspective",
      slug: "pcos-beyond-weight-hormonal-metabolic-perspective",
      excerpt: "PCOS is far more than a weight issue—it is a complex metabolic and endocrine syndrome requiring multi-faceted medical care.",
      content: `<h2>Polycystic Ovary Syndrome (PCOS) Care</h2><p>Polycystic Ovary Syndrome (PCOS) impacts up to 10% of women. Addressing metabolic markers alongside reproductive care yields the highest treatment success.</p>`,
      coverImage: "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=800",
      author: "Dr. Bharti Kalra",
      specialty: "Gynaecology & Obstetrics",
      tags: "PCOS, Insulin Resistance",
      published: true,
      date: "August 7, 2025",
    },
    {
      title: "Advances in Metabolic Medicine: The Future of Diabetes Care",
      slug: "advances-in-metabolic-medicine-future-diabetes-care",
      excerpt: "Explore breakthrough treatments, novel drug classes, and technological advancements in diabetes care.",
      content: `<h2>The Future of Diabetes Therapeutics</h2><p>Metabolic medicine is evolving rapidly with continuous glucose sensors, GLP-1 receptor agonists, and personalized dietary interventions.</p>`,
      coverImage: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=800",
      author: "Dr. Sanjay Kalra",
      specialty: "Metabolic Medicine",
      tags: "Diabetes Care, CME & Research",
      published: true,
      date: "August 7, 2025",
    },
  ];

  for (const b of defaultBlogs) {
    const existing = await prisma.blog.findUnique({ where: { slug: b.slug } });
    if (!existing) {
      await prisma.blog.create({
        data: {
          id: crypto.randomUUID(),
          ...b,
        },
      });
    }
  }

  // Seed Video Posts
  const defaultVideos = [
    {
      title: "Recent Advances in Hormones",
      videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      thumbnail: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=600",
      duration: "24 mins",
      speaker: "Dr. Sanjay Kalra",
      specialty: "Endocrinology",
      tags: "Hormone Health, CME & Research",
      date: "March 2024",
    },
    {
      title: "Managing PCOS effectively in Modern Clinical Practice",
      videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      thumbnail: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=600",
      duration: "32 mins",
      speaker: "Dr. Bharti Kalra",
      specialty: "Gynaecology & Obstetrics",
      tags: "PCOS, Women's Health",
      date: "May 2024",
    },
    {
      title: "Lifestyle 2.0 — Metabolic Health & Clinical Strategies",
      videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      thumbnail: "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&q=80&w=600",
      duration: "18 mins",
      speaker: "Dr. Sanjay Kalra",
      specialty: "Endocrinology",
      tags: "Lifestyle, Metabolic Medicine",
      date: "January 2024",
    },
    {
      title: "Diabetes Care Guidelines & Evidence-Based Treatments",
      videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      thumbnail: "https://images.unsplash.com/photo-1631815588090-d4bfec5b1cdb?auto=format&fit=crop&q=80&w=600",
      duration: "28 mins",
      speaker: "Dr. Sanjay Kalra",
      specialty: "Diabetes Care",
      tags: "Diabetes Care, Gestational Diabetes",
      date: "June 2023",
    },
  ];

  for (const v of defaultVideos) {
    const existing = await prisma.video.findFirst({ where: { title: v.title } });
    if (!existing) {
      await prisma.video.create({
        data: {
          id: crypto.randomUUID(),
          ...v,
        },
      });
    }
  }

  // Seed Research Papers
  const defaultResearch = [
    {
      title: "Gestational Diabetes and Long -Term Maternal Risk",
      journal: "Journal of Cities",
      year: "2021",
      link: "#",
      summary: "A comprehensive cohort study investigating post-partum metabolic tracking and long-term cardiovascular and endocrine risk factors in women diagnosed with gestational diabetes.",
      specialty: "Gynaecology & Obstetrics",
      tags: "Gestational Diabetes, CME & Research",
      authors: "Dr. Bharti Kalra, Dr. Sanjay Kalra",
    },
    {
      title: "Subclinical Hypothyroidism in Adolescents",
      journal: "Journal of Start",
      year: "2021",
      link: "#",
      summary: "Clinical presentation, thyroid antibody markers, and long-term therapeutic outcomes in adolescent patients presenting with subclinical hypothyroidism.",
      specialty: "Endocrinology",
      tags: "Thyroid, Adolescent Health",
      authors: "Dr. Sanjay Kalra",
    },
    {
      title: "Gestational Diabetes and Long -Term Maternal Risk",
      journal: "Journal of Chemia. Is.co",
      year: "2021",
      link: "#",
      summary: "Comparative analysis of dietary interventions and insulin sensitizers in high-risk pregnancies.",
      specialty: "Diabetes Care",
      tags: "Gestational Diabetes, Insulin Resistance",
      authors: "Dr. Bharti Kalra",
    },
  ];

  for (const r of defaultResearch) {
    const existing = await prisma.researchPaper.findFirst({ where: { title: r.title, journal: r.journal } });
    if (!existing) {
      await prisma.researchPaper.create({
        data: {
          id: crypto.randomUUID(),
          ...r,
        },
      });
    }
  }

  console.log("Prisma MySQL Database Seeded Successfully with GUID IDs!");
}

main()
  .catch((e) => {
    console.error("Seeding error:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

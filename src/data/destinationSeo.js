// Per-destination SEO metadata and FAQs. FAQs are rendered visibly on the destination page
// and emitted as FAQPage structured data, so keep both in sync by editing only this file.

export const destinationNames = {
  australia: 'Australia',
  canada: 'Canada',
  uk: 'United Kingdom',
  usa: 'United States',
  'new-zealand': 'New Zealand',
  malta: 'Malta',
  'south-korea': 'South Korea',
  malaysia: 'Malaysia',
}

export const destinationSeo = {
  'south-korea': {
    title: 'Study in South Korea 2026 | Universities, GKS Scholarship, Cost & D-2 Visa',
    description:
      'Study in South Korea from Bangladesh: compare SKY & national universities, tuition from KRW 4M/year, GKS full scholarships, D-2 student visa requirements, intakes and part-time work rules.',
    keywords:
      'study in South Korea, study in Korea from Bangladesh, South Korea student visa, D-2 visa requirements, GKS scholarship, Global Korea Scholarship, Korean university tuition fees, cheapest universities in South Korea, study in Korea without IELTS, Korean language program D-4, KAIST, Seoul National University admission',
    faqs: [
      {
        question: 'How much does it cost to study in South Korea?',
        answer:
          'Undergraduate tuition at national universities is roughly KRW 4–6 million per year, while top private universities such as Yonsei, Korea University and SKKU charge around KRW 9–14 million. Living costs average KRW 9–14 million per year, with Seoul at the higher end.',
      },
      {
        question: 'Can I study in South Korea without IELTS?',
        answer:
          'Yes. Many universities accept TOPIK (Korean proficiency) for Korean-taught programs, and some accept an English medium of instruction letter or their own English test for English-taught programs. IELTS 5.5–6.5 or TOEFL iBT 71–80 is commonly requested for English-taught degrees.',
      },
      {
        question: 'What is the GKS scholarship?',
        answer:
          'The Global Korea Scholarship (GKS) is a Korean government scholarship that covers full tuition, airfare, a monthly living allowance, settlement allowance, medical insurance and one year of Korean language training for undergraduate and graduate students.',
      },
      {
        question: 'Can international students work in South Korea?',
        answer:
          'D-2 students can work part-time after one semester with permission from immigration, typically up to 20–25 hours per week during semesters depending on TOPIK level and academic performance, and without hour limits during official vacations.',
      },
      {
        question: 'Can I stay in South Korea after graduation?',
        answer:
          'Graduates can apply for a D-10 job-seeker visa to look for work, then switch to an E-7 professional employment visa once hired. Korean degree holders also gain points toward the F-2 residence visa.',
      },
    ],
  },
  malaysia: {
    title: 'Study in Malaysia 2026 | Universities, Low Tuition, Student Pass & UK/Australia Pathways',
    description:
      'Study in Malaysia from Bangladesh with tuition from MYR 15,000/year. Compare public universities, Monash & Nottingham branch campuses, EMGS student pass process, intakes, scholarships and 2+1 transfer to Australia or UK.',
    keywords:
      'study in Malaysia, study in Malaysia from Bangladesh, Malaysia student visa, EMGS student pass, cheapest universities in Malaysia, Malaysia university tuition fees, Monash University Malaysia, Taylors University, APU Malaysia, Universiti Malaya admission, 2+1 transfer program Malaysia Australia, study in Malaysia without IELTS',
    faqs: [
      {
        question: 'How much does it cost to study in Malaysia?',
        answer:
          'Public universities charge international undergraduates roughly MYR 15,000–40,000 per year, private universities MYR 22,000–55,000, and foreign branch campuses such as Monash and Nottingham around MYR 45,000–60,000. Living costs are about MYR 18,000–30,000 per year.',
      },
      {
        question: 'How do I get a Malaysia student visa?',
        answer:
          'Your university applies for your Student Pass through Education Malaysia Global Services (EMGS). Once approved you receive an e-Visa Approval Letter (eVAL), enter Malaysia, complete post-arrival medical screening, and the Student Pass sticker is endorsed in your passport.',
      },
      {
        question: 'Can I study in Malaysia without IELTS?',
        answer:
          'Many private universities offer their own English placement test or a foundation English pathway. Degree programs commonly ask for IELTS 5.5–6.0, TOEFL, PTE or MUET, but conditional offers with an English pathway are widely available.',
      },
      {
        question: 'Can international students work in Malaysia?',
        answer:
          'Students on a Student Pass may work part-time up to 20 hours per week, but only during official semester breaks or holidays longer than seven days, and only in approved sectors. Work during active semesters is not permitted.',
      },
      {
        question: 'Can I transfer from Malaysia to Australia or the UK?',
        answer:
          'Yes. Many Malaysian universities run 2+1 or 2+2 credit transfer programs where you complete part of your degree in Malaysia at lower cost and finish in Australia or the UK, earning the same foreign degree.',
      },
    ],
  },
}

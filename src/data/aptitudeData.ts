export interface AptitudeTopic {
  id: string;
  name: string;
  topics: { id: string; name: string; weightage?: string }[];
}

export const aptitudeData: AptitudeTopic[] = [
  {
    id: 'quant-apt',
    name: 'Quantitative Aptitude (Maths)',
    topics: [
      { id: 'qa-1', name: 'Percentage', weightage: '2 Qs' },
      { id: 'qa-2', name: 'Profit & Loss', weightage: '2 Qs' },
      { id: 'qa-3', name: 'Ratio & Proportion', weightage: '2 Qs' },
      { id: 'qa-4', name: 'Simple & Compound Interest', weightage: '1-2 Qs' },
      { id: 'qa-5', name: 'Average', weightage: '1-2 Qs' },
      { id: 'qa-6', name: 'Time & Work', weightage: '1-2 Qs' },
      { id: 'qa-7', name: 'Time, Speed & Distance', weightage: '2 Qs' },
      { id: 'qa-8', name: 'Number System', weightage: '1-2 Qs' },
      { id: 'qa-9', name: 'Algebra', weightage: '2-3 Qs' },
      { id: 'qa-10', name: 'Geometry', weightage: '3-4 Qs' },
      { id: 'qa-11', name: 'Mensuration (2D & 3D)', weightage: '2-3 Qs' },
      { id: 'qa-12', name: 'Trigonometry', weightage: '2 Qs' },
      { id: 'qa-13', name: 'Data Interpretation', weightage: '2 Qs' },
      { id: 'qa-14', name: 'Computation of Whole Numbers' },
      { id: 'qa-15', name: 'Decimals and Fractions' }
    ]
  },
  {
    id: 'reasoning',
    name: 'General Intelligence & Reasoning',
    topics: [
      { id: 're-1', name: 'Analogy', weightage: '2-3 Qs' },
      { id: 're-2', name: 'Classification', weightage: '2 Qs' },
      { id: 're-3', name: 'Series (Number/Figural)', weightage: '2-3 Qs' },
      { id: 're-4', name: 'Coding-Decoding', weightage: '2-3 Qs' },
      { id: 're-5', name: 'Blood Relations', weightage: '1-2 Qs' },
      { id: 're-6', name: 'Direction Sense', weightage: '1 Q' },
      { id: 're-7', name: 'Order & Ranking', weightage: '1 Q' },
      { id: 're-8', name: 'Venn Diagrams', weightage: '1 Q' },
      { id: 're-9', name: 'Syllogism', weightage: '1 Q' },
      { id: 're-10', name: 'Matrix', weightage: '1 Q' },
      { id: 're-11', name: 'Paper Folding / Cutting', weightage: '1-2 Qs' },
      { id: 're-12', name: 'Embedded Figures', weightage: '1 Q' },
      { id: 're-13', name: 'Missing Number', weightage: '1-2 Qs' },
      { id: 're-14', name: 'Statement-Conclusion', weightage: '1 Q' }
    ]
  },
  {
    id: 'english',
    name: 'English Comprehension',
    topics: [
      { id: 'en-1', name: 'Reading Comprehension', weightage: '4-5 Qs' },
      { id: 'en-2', name: 'Error Spotting', weightage: '2 Qs' },
      { id: 'en-3', name: 'Fill in the Blanks', weightage: '2 Qs' },
      { id: 'en-4', name: 'Cloze Test', weightage: '4-5 Qs' },
      { id: 'en-5', name: 'Synonyms & Antonyms', weightage: '2 Qs' },
      { id: 'en-6', name: 'One Word Substitution', weightage: '2 Qs' },
      { id: 'en-7', name: 'Idioms & Phrases', weightage: '1-2 Qs' },
      { id: 'en-8', name: 'Sentence Improvement', weightage: '2 Qs' },
      { id: 'en-9', name: 'Active/Passive Voice', weightage: '1 Q' },
      { id: 'en-10', name: 'Direct & Indirect Speech', weightage: '1 Q' },
      { id: 'en-11', name: 'Spelling', weightage: '1-2 Qs' }
    ]
  },
  {
    id: 'gen-aware',
    name: 'General Awareness',
    topics: [
      { id: 'ga-1', name: 'Current Affairs', weightage: '5-7 Qs' },
      { id: 'ga-2', name: 'History', weightage: '3-4 Qs' },
      { id: 'ga-3', name: 'Geography', weightage: '2-3 Qs' },
      { id: 'ga-4', name: 'Polity', weightage: '3-4 Qs' },
      { id: 'ga-5', name: 'Economics', weightage: '2-3 Qs' },
      { id: 'ga-6', name: 'General Science', weightage: '4-5 Qs' },
      { id: 'ga-7', name: 'Static GK', weightage: '2-3 Qs' }
    ]
  },
  {
    id: 'computer',
    name: 'Computer Knowledge',
    topics: [
      { id: 'ck-1', name: 'Basics of Computer & Hardware', weightage: '4-5 Qs' },
      { id: 'ck-2', name: 'MS Word / Excel / PowerPoint', weightage: '5-6 Qs' },
      { id: 'ck-3', name: 'Internet & Networking', weightage: '4-5 Qs' },
      { id: 'ck-4', name: 'Email, Cyber Security', weightage: '2-3 Qs' },
      { id: 'ck-5', name: 'Software & Operating Systems', weightage: '2-3 Qs' }
    ]
  },
  {
    id: 'stats',
    name: 'Statistics',
    topics: [
      { id: 'st-1', name: 'Probability Theory', weightage: '12-15 Qs' },
      { id: 'st-2', name: 'Random Variables & Distributions', weightage: '15-18 Qs' },
      { id: 'st-3', name: 'Correlation & Regression', weightage: '12-15 Qs' },
      { id: 'st-4', name: 'Statistical Inference', weightage: '15-18 Qs' },
      { id: 'st-5', name: 'Sampling Techniques', weightage: '8-10 Qs' },
      { id: 'st-6', name: 'Index Numbers & Time Series', weightage: '10-12 Qs' },
      { id: 'st-7', name: 'Data Collection & Presentation', weightage: '8-10 Qs' }
    ]
  }
];

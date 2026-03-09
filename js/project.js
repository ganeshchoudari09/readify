/* ═══════════════════════════════════════════════════════════
   Digital Library — Vanilla JS (Full App Logic)
   ═══════════════════════════════════════════════════════════ */

// ─── DATA ────────────────────────────────────────────────

// CO3: Objects (properties and methods)
const SCHOOL_SUBJECTS = ['Mathematics','Science','English','Hindi','Social Science','Physics','Chemistry','Biology','History','Geography','Civics','Economics','Computer Science','Environmental Science','Sanskrit','General Knowledge','Moral Science','Physical Education'];
const SCHOOL_PUBLISHERS = ['NCERT','CBSE','ICSE','S. Chand','R.D. Sharma Publications','Oswaal Books','Arihant Publications','Lakhmir Singh Publications','Together with','Full Marks','Pradeep Publications','Frank Brothers'];
const SCHOOL_AUTHORS = {
  Mathematics:['R.D. Sharma','R.S. Aggarwal','M.L. Aggarwal','S.L. Loney','Hall & Knight','H.C. Verma'],
  Science:['Lakhmir Singh','Manjit Kaur','S.K. Gupta','D.C. Pandey','H.C. Verma'],
  English:['Wren & Martin','Raymond Murphy','Michael Swan','R.K. Bansal'],
  Hindi:['Vasudha Kamra','Prem Chand','Dharamvir Bharati','Mahadevi Varma'],
  default:['NCERT Author Team','CBSE Expert Panel','Oswaal Editorial','Arihant Experts'],
};
const DEGREE_PROGRAMS = {
  'B.Tech / B.E.':{subjects:['Data Structures','Algorithms','Operating Systems','Computer Networks','Database Management','Software Engineering','Theory of Computation','Compiler Design','Microprocessors','Signals & Systems'],authors:['Cormen','Sedgewick','Tanenbaum','Silberschatz','Stallings','Ullman','Knuth']},
  'B.Sc':{subjects:['Calculus','Linear Algebra','Real Analysis','Organic Chemistry','Inorganic Chemistry','Physical Chemistry','Classical Mechanics','Quantum Mechanics','Zoology','Botany'],authors:['S.L. Arora','Narendra Awasthi','J.D. Lee','Atkins','Halliday','R.P. Feynman','Griffiths']},
  'B.Com':{subjects:['Financial Accounting','Cost Accounting','Business Law','Corporate Law','Auditing','Taxation','Financial Management','Business Economics'],authors:['S.P. Jain','K.L. Narang','R.L. Gupta','Maheshwari','T.S. Grewal']},
  'B.A.':{subjects:['Political Science','History','Sociology','Psychology','Economics','Philosophy','Public Administration'],authors:['Rajni Kothari','Romila Thapar','André Beteille','M. Laxmikanth']},
  'MBA':{subjects:['Marketing Management','Financial Management','Human Resource Management','Operations Management','Business Strategy','Organizational Behavior'],authors:['Philip Kotler','Stephen Robbins','Harold Koontz','Gary Dessler','Fred David']},
  'MBBS / BDS':{subjects:['Anatomy','Physiology','Biochemistry','Pathology','Pharmacology','Microbiology','Surgery','Internal Medicine'],authors:["Gray's Anatomy",'Guyton & Hall',"Harper's Biochemistry",'Robbins','Katzung','Bailey & Love']},
  'LLB / LLM':{subjects:['Constitutional Law','Criminal Law','Contract Law','Family Law','Property Law','Administrative Law','Corporate Law'],authors:['M.P. Tandon','V.N. Shukla','K.D. Gaur','Avatar Singh']},
  'B.Pharm / D.Pharm':{subjects:['Pharmaceutics','Pharmacognosy','Pharmaceutical Chemistry','Hospital Pharmacy','Drug Design','Clinical Pharmacy'],authors:['Lachman','C.K. Kokate','G.R. Chatwal','Ansel']},
  'BCA / MCA':{subjects:['Programming in C','Java Programming','Web Development','Cloud Computing','Cyber Security','Mobile App Development'],authors:['E. Balagurusamy','Yashavant Kanetkar','Robert Lafore','Herbert Schildt']},
  'B.Arch':{subjects:['Architectural Design','Building Construction','History of Architecture','Urban Planning','Landscape Architecture','Interior Design'],authors:['Francis D.K. Ching','Neufert','B.C. Punmia','S.P. Arora']},
};
const COMPETITIVE_EXAMS = {
  'JEE (Main & Advanced)':{subjects:['Physics Vol.1','Physics Vol.2','Chemistry (Organic)','Chemistry (Inorganic)','Chemistry (Physical)','Mathematics Vol.1','Mathematics Vol.2','Previous Year Papers','Mock Tests'],authors:['D.C. Pandey','H.C. Verma','N. Avasthi','O.P. Tandon','S.L. Loney','Hall & Knight','P. Bahadur']},
  'NEET / AIIMS':{subjects:['Biology NEET','Physics for NEET','Chemistry for NEET','NCERT Fingertips Biology','NEET Previous Papers','Objective Biology'],authors:['MTG Editorial','DC Pandey','Arihant Experts',"Trueman's",'S. Dinesh']},
  'UPSC Civil Services':{subjects:['Indian Polity','Indian History','Indian Economy','Geography of India','Environment & Ecology','Current Affairs','Ethics & Integrity','Essay Writing'],authors:['M. Laxmikanth','Bipin Chandra','Ramesh Singh','G.C. Leong','Shankar IAS']},
  'SSC CGL / CHSL':{subjects:['Quantitative Aptitude','Reasoning Ability','English Language','General Awareness','Computer Knowledge','SSC Previous Papers'],authors:['R.S. Aggarwal','Rakesh Yadav','Kiran Publication','Arihant Experts']},
  'CAT / MBA Entrance':{subjects:['Quantitative Aptitude','Verbal Ability','Logical Reasoning','Data Interpretation','Reading Comprehension','CAT Previous Papers'],authors:['Arun Sharma','Meenakshi Upadhyay','Nishit Sinha','TIME Faculty']},
  'GATE':{subjects:['General Aptitude','Engineering Mathematics','Computer Science GATE','Electrical Engineering GATE','Mechanical Engineering GATE','GATE Previous Papers'],authors:['Made Easy Team','ACE Academy','Arihant GATE','R.K. Kanodia']},
  'Banking (IBPS / SBI)':{subjects:['Quantitative Aptitude Banking','Reasoning','English Language','General Awareness','Banking Awareness','IBPS PO Previous Papers'],authors:['R.S. Aggarwal','Arihant Banking','Kiran Bank PO','Disha Experts']},
  'NDA / CDS':{subjects:['Mathematics NDA','General Ability','English NDA','General Knowledge','Current Affairs Defence','NDA Previous Papers'],authors:['R.S. Aggarwal','Arihant Defence','Upkar Publications','Disha NDA']},
  'CLAT / Law Entrance':{subjects:['Legal Reasoning','Logical Reasoning CLAT','English CLAT','Current Affairs & GK','Quantitative Techniques','CLAT Previous Papers'],authors:['A.P. Bhardwaj','Pearson CLAT','Universal Law Publishing','Arihant CLAT']},
};
const SELF_HELP_BOOKS = {
  'Motivation':{titles:['The Power of Positive Thinking','Atomic Habits','Think and Grow Rich','The 7 Habits of Highly Effective People','Mindset: The New Psychology','Grit: The Power of Passion'],authors:['Norman Vincent Peale','James Clear','Napoleon Hill','Stephen Covey','Carol Dweck','Angela Duckworth']},
  'Productivity':{titles:['Deep Work','Getting Things Done','The 4-Hour Workweek','Essentialism','Make Time','Digital Minimalism'],authors:['Cal Newport','David Allen','Tim Ferriss','Greg McKeown','Jake Knapp','Cal Newport']},
  'Leadership':{titles:['Leaders Eat Last','Start with Why','The Lean Startup','Good to Great','Dare to Lead','The Hard Thing About Hard Things'],authors:['Simon Sinek','Simon Sinek','Eric Ries','Jim Collins','Brené Brown','Ben Horowitz']},
  'Personal Finance':{titles:['Rich Dad Poor Dad','The Psychology of Money','The Intelligent Investor','Think Like a Monk','The Richest Man in Babylon','Money: Master the Game'],authors:['Robert Kiyosaki','Morgan Housel','Benjamin Graham','Jay Shetty','George S. Clason','Tony Robbins']},
  'Mindfulness':{titles:['The Power of Now','Meditations','Sapiens',"Man's Search for Meaning",'The Subtle Art of Not Giving a F*ck','Ikigai'],authors:['Eckhart Tolle','Marcus Aurelius','Yuval Noah Harari','Viktor Frankl','Mark Manson','Héctor García']},
};
const PROGRAMMING_BOOKS = {
  'Web Development':{titles:['JavaScript: The Good Parts','Eloquent JavaScript',"You Don't Know JS",'CSS Secrets','Learning React','Full-Stack Web Development'],authors:['Douglas Crockford','Marijn Haverbeke','Kyle Simpson','Lea Verou','Alex Banks','Frank Zammetti']},
  'Python':{titles:['Automate the Boring Stuff','Python Crash Course','Fluent Python','Learning Python','Python Cookbook','Think Python'],authors:['Al Sweigart','Eric Matthes','Luciano Ramalho','Mark Lutz','David Beazley','Allen B. Downey']},
  'Data Science & AI':{titles:['Hands-On Machine Learning','Deep Learning with Python','Data Science from Scratch','Pattern Recognition','AI: A Modern Approach','The Hundred-Page ML Book'],authors:['Aurélien Géron','François Chollet','Joel Grus','Christopher Bishop','Stuart Russell','Andriy Burkov']},
  'DevOps & Cloud':{titles:['The Phoenix Project','Kubernetes in Action','Docker Deep Dive','Terraform Up & Running','Site Reliability Engineering','AWS in Action'],authors:['Gene Kim','Marko Luksa','Nigel Poulton','Yevgeniy Brikman','Betsy Beyer','Andreas Wittig']},
  'System Design':{titles:['Designing Data-Intensive Applications','Clean Architecture','System Design Interview','Building Microservices','Domain-Driven Design','Refactoring'],authors:['Martin Kleppmann','Robert C. Martin','Alex Xu','Sam Newman','Eric Evans','Martin Fowler']},
  'Mobile Development':{titles:['React Native in Action','Flutter in Action','iOS Programming','Android Development','SwiftUI Essentials','Kotlin in Action'],authors:['Nader Dabit','Eric Windmill','Christian Keur','Bill Phillips','Chris Eidhof','Dmitry Jemerov']},
};
const LITERATURE_BOOKS = {
  'Indian Literature':{titles:['Gitanjali','The Guide','Malgudi Days','Train to Pakistan','The God of Small Things',"Midnight's Children",'A Suitable Boy','The White Tiger','Devdas','Godan','Chandrakanta'],authors:['Rabindranath Tagore','R.K. Narayan','R.K. Narayan','Khushwant Singh','Arundhati Roy','Salman Rushdie','Vikram Seth','Aravind Adiga','Sarat Chandra','Premchand','Devaki Nandan Khatri']},
  'World Classics':{titles:['Pride and Prejudice','1984','To Kill a Mockingbird','The Great Gatsby','One Hundred Years of Solitude','Crime and Punishment','War and Peace','Don Quixote','Anna Karenina','Les Misérables','The Brothers Karamazov'],authors:['Jane Austen','George Orwell','Harper Lee','F. Scott Fitzgerald','Gabriel García Márquez','Fyodor Dostoevsky','Leo Tolstoy','Miguel de Cervantes','Leo Tolstoy','Victor Hugo','Fyodor Dostoevsky']},
  'Poetry':{titles:['Leaves of Grass','The Waste Land','Collected Poems of Frost','Ariel','Songs of Innocence','The Prophet','Gitanjali Poems','Paradise Lost','The Raven & Other Poems'],authors:['Walt Whitman','T.S. Eliot','Robert Frost','Sylvia Plath','William Blake','Kahlil Gibran','Rabindranath Tagore','John Milton','Edgar Allan Poe']},
  'Drama & Plays':{titles:['Hamlet','Death of a Salesman','Waiting for Godot',"A Doll's House",'The Importance of Being Earnest','Antigone','Macbeth','A Streetcar Named Desire'],authors:['William Shakespeare','Arthur Miller','Samuel Beckett','Henrik Ibsen','Oscar Wilde','Sophocles','William Shakespeare','Tennessee Williams']},
  'Science Fiction':{titles:['Dune','Foundation','Neuromancer','The Left Hand of Darkness','Brave New World',"The Hitchhiker's Guide to the Galaxy",'2001: A Space Odyssey','Fahrenheit 451','The Time Machine'],authors:['Frank Herbert','Isaac Asimov','William Gibson','Ursula K. Le Guin','Aldous Huxley','Douglas Adams','Arthur C. Clarke','Ray Bradbury','H.G. Wells']},
  'Mystery & Thriller':{titles:['The Murder of Roger Ackroyd','Gone Girl','The Da Vinci Code','Sherlock Holmes Collection','The Girl with the Dragon Tattoo','In the Woods','And Then There Were None','The Hound of the Baskervilles'],authors:['Agatha Christie','Gillian Flynn','Dan Brown','Arthur Conan Doyle','Stieg Larsson','Tana French','Agatha Christie','Arthur Conan Doyle']},
};
const CLASSIC_NOVELS = {
  'Victorian Novels':{titles:['Jane Eyre','Wuthering Heights','Great Expectations','Oliver Twist','A Tale of Two Cities','Middlemarch',"Tess of the d'Urbervilles",'The Picture of Dorian Gray','Dracula','Frankenstein'],authors:['Charlotte Brontë','Emily Brontë','Charles Dickens','Charles Dickens','Charles Dickens','George Eliot','Thomas Hardy','Oscar Wilde','Bram Stoker','Mary Shelley']},
  'Russian Classics':{titles:['War and Peace','Anna Karenina','Crime and Punishment','The Brothers Karamazov','Dead Souls','Eugene Onegin','Fathers and Sons','The Master and Margarita','Doctor Zhivago'],authors:['Leo Tolstoy','Leo Tolstoy','Fyodor Dostoevsky','Fyodor Dostoevsky','Nikolai Gogol','Alexander Pushkin','Ivan Turgenev','Mikhail Bulgakov','Boris Pasternak']},
  'French Classics':{titles:['Les Misérables','The Count of Monte Cristo','The Three Musketeers','Madame Bovary','The Phantom of the Opera','Twenty Thousand Leagues Under the Seas','Around the World in 80 Days','The Hunchback of Notre-Dame','Germinal'],authors:['Victor Hugo','Alexandre Dumas','Alexandre Dumas','Gustave Flaubert','Gaston Leroux','Jules Verne','Jules Verne','Victor Hugo','Émile Zola']},
  'American Classics':{titles:['Moby-Dick','The Adventures of Tom Sawyer','Adventures of Huckleberry Finn','The Scarlet Letter','Little Women','The Call of the Wild','Of Mice and Men','The Old Man and the Sea','Walden','The Catcher in the Rye'],authors:['Herman Melville','Mark Twain','Mark Twain','Nathaniel Hawthorne','Louisa May Alcott','Jack London','John Steinbeck','Ernest Hemingway','Henry David Thoreau','J.D. Salinger']},
  'Ancient & Medieval':{titles:['The Iliad','The Odyssey','The Aeneid','Beowulf','The Divine Comedy','The Canterbury Tales','The Decameron','One Thousand and One Nights','Mahabharata','Ramayana'],authors:['Homer','Homer','Virgil','Anonymous','Dante Alighieri','Geoffrey Chaucer','Giovanni Boccaccio','Various Authors','Vyasa','Valmiki']},
  'Gothic & Horror':{titles:['Frankenstein','Dracula','The Strange Case of Dr Jekyll and Mr Hyde','The Turn of the Screw','The Castle of Otranto','Carmilla','The Monk','The Fall of the House of Usher'],authors:['Mary Shelley','Bram Stoker','Robert Louis Stevenson','Henry James','Horace Walpole','Sheridan Le Fanu','Matthew Gregory Lewis','Edgar Allan Poe']},
};
const FANCY_NOVELS = {
  'Magical Realism':{titles:['One Hundred Years of Solitude','The House of the Spirits','Beloved','Like Water for Chocolate','Kafka on the Shore','The Wind-Up Bird Chronicle','Pedro Páramo','The Alchemist'],authors:['Gabriel García Márquez','Isabel Allende','Toni Morrison','Laura Esquivel','Haruki Murakami','Haruki Murakami','Juan Rulfo','Paulo Coelho']},
  'Philosophical Fiction':{titles:['The Stranger','Siddhartha','The Trial','Nausea','Thus Spoke Zarathustra','The Unbearable Lightness of Being',"Sophie's World",'Steppenwolf','The Plague'],authors:['Albert Camus','Hermann Hesse','Franz Kafka','Jean-Paul Sartre','Friedrich Nietzsche','Milan Kundera','Jostein Gaarder','Hermann Hesse','Albert Camus']},
  'Dystopian Fiction':{titles:['1984','Brave New World','Fahrenheit 451',"The Handmaid's Tale",'We','A Clockwork Orange','The Road','Never Let Me Go','Animal Farm'],authors:['George Orwell','Aldous Huxley','Ray Bradbury','Margaret Atwood','Yevgeny Zamyatin','Anthony Burgess','Cormac McCarthy','Kazuo Ishiguro','George Orwell']},
  'Romance Classics':{titles:['Pride and Prejudice','Jane Eyre','Wuthering Heights','Rebecca','Gone with the Wind','Doctor Zhivago','The Age of Innocence','North and South','Persuasion'],authors:['Jane Austen','Charlotte Brontë','Emily Brontë','Daphne du Maurier','Margaret Mitchell','Boris Pasternak','Edith Wharton','Elizabeth Gaskell','Jane Austen']},
  'Adventure Classics':{titles:['Treasure Island','Robinson Crusoe','The Adventures of Tom Sawyer','Journey to the Center of the Earth',"King Solomon's Mines",'The Jungle Book','Swiss Family Robinson',"Gulliver's Travels",'The Last of the Mohicans'],authors:['Robert Louis Stevenson','Daniel Defoe','Mark Twain','Jules Verne','H. Rider Haggard','Rudyard Kipling','Johann David Wyss','Jonathan Swift','James Fenimore Cooper']},
  'Epic Fantasy':{titles:['The Lord of the Rings','The Hobbit','A Game of Thrones','The Name of the Wind','The Chronicles of Narnia','The Earthsea Cycle','Elric of Melniboné','The Wheel of Time'],authors:['J.R.R. Tolkien','J.R.R. Tolkien','George R.R. Martin','Patrick Rothfuss','C.S. Lewis','Ursula K. Le Guin','Michael Moorcock','Robert Jordan']},
};
const GOVT_PUBLICATIONS = {
  'Budget & Economic Survey':{titles:['Economic Survey 2024','Union Budget Analysis','Five Year Plan Docs','NITI Aayog Reports','RBI Annual Report','Census Data Analysis'],authors:['Ministry of Finance','NITI Aayog','RBI Research Dept','Planning Commission','CSO India']},
  'Constitution & Law':{titles:['Constitution of India','Bare Acts Collection','Supreme Court Judgments','Parliamentary Debates','Law Commission Reports','RTI Act Handbook'],authors:['Govt. of India','Legislative Dept','Supreme Court of India','Lok Sabha Secretariat','Law Commission']},
  'Science & Research':{titles:['ISRO Annual Report','DRDO Research Papers','CSIR Publications','ICAR Research Bulletin','DST Science Report','ICMR Health Journal'],authors:['ISRO','DRDO','CSIR','ICAR','Dept of Science & Tech','ICMR']},
  'Education Reports':{titles:['NEP 2020 Document','AISHE Report','UGC Annual Report','NCERT Curriculum Framework','Education Statistics','Skill India Report'],authors:['Ministry of Education','UGC','NCERT','AICTE','Skill Development Ministry']},
};

const COVER_COLORS = [
  ['#1a1a2e','#16213e'],['#0f3460','#533483'],['#2d132c','#ee4540'],['#1b262c','#0f4c75'],
  ['#2c003e','#8a2be2'],['#1a3a4a','#16aecd'],['#0d1b2a','#3e8914'],['#1f2041','#4b3f72'],
  ['#200122','#6f0000'],['#0b132b','#1c2541'],['#1e3a5f','#4a90d9'],['#1a2a1a','#2e7d32'],
];

const SUBJECT_THEMES = {
  'Mathematics':{bg:['#0a1628','#1a3a6e'],accent:'#f59e0b',pattern:'math'},
  'Physics':{bg:['#0d0d2b','#1e3a8a'],accent:'#60a5fa',pattern:'dots'},
  'Chemistry':{bg:['#0f1f0f','#14532d'],accent:'#4ade80',pattern:'hex'},
  'Biology':{bg:['#0a1f0a','#166534'],accent:'#86efac',pattern:'leaf'},
  'Science':{bg:['#0c1a2e','#1e3a5f'],accent:'#38bdf8',pattern:'dots'},
  'English':{bg:['#1a0a00','#78350f'],accent:'#fbbf24',pattern:'lines'},
  'Hindi':{bg:['#1a0000','#7f1d1d'],accent:'#fca5a5',pattern:'lines'},
  'History':{bg:['#1c1200','#451a03'],accent:'#d97706',pattern:'arch'},
  'Computer Science':{bg:['#000d1a','#0f172a'],accent:'#38bdf8',pattern:'grid'},
  'Data Structures':{bg:['#00101a','#0c2340'],accent:'#7dd3fc',pattern:'grid'},
  'Algorithms':{bg:['#0a001a','#2e1065'],accent:'#c084fc',pattern:'grid'},
};
const CAT_THEMES = {
  'School Books':{bg:['#001428','#083264'],accent:'#93c5fd',pattern:'lines'},
  'Degree Books':{bg:['#0a0028','#1e1060'],accent:'#a78bfa',pattern:'dots'},
  'Competitive Exams':{bg:['#1a0800','#4a1000'],accent:'#fb923c',pattern:'lines'},
  'Self-Help & Motivation':{bg:['#1a1000','#78500f'],accent:'#fbbf24',pattern:'lines'},
  'Programming & Tech':{bg:['#000a14','#0a2540'],accent:'#22d3ee',pattern:'grid'},
  'Literature & Fiction':{bg:['#140014','#4a1050'],accent:'#f0abfc',pattern:'arch'},
  'Govt. Publications':{bg:['#0a1400','#1a3a00'],accent:'#a3e635',pattern:'arch'},
  'Classic Novels':{bg:['#1a0f00','#3d2000'],accent:'#d4a574',pattern:'arch'},
  'Fancy Novels':{bg:['#0f001a','#2d0050'],accent:'#c084fc',pattern:'dots'},
};

const CATEGORIES = [
  {cat:'School Books',icon:'🏫'},{cat:'Degree Books',icon:'🎓'},{cat:'Competitive Exams',icon:'🏆'},
  {cat:'Self-Help & Motivation',icon:'💡'},{cat:'Programming & Tech',icon:'💻'},
  {cat:'Literature & Fiction',icon:'📜'},{cat:'Classic Novels',icon:'📕'},
  {cat:'Fancy Novels',icon:'✨'},{cat:'Govt. Publications',icon:'🏛️'},
];

function getSubcategories(cat) {
  if (cat === 'School Books') return Array.from({length:12},(_,i)=>`Class ${i+1}`);
  const map = {'Degree Books':DEGREE_PROGRAMS,'Competitive Exams':COMPETITIVE_EXAMS,'Self-Help & Motivation':SELF_HELP_BOOKS,'Programming & Tech':PROGRAMMING_BOOKS,'Literature & Fiction':LITERATURE_BOOKS,'Classic Novels':CLASSIC_NOVELS,'Fancy Novels':FANCY_NOVELS,'Govt. Publications':GOVT_PUBLICATIONS};
  return map[cat] ? Object.keys(map[cat]) : [];
}

// ─── DATA STRUCTURES AND ALGORITHMS ─────────────────────────────────

// Arrays / List concepts: Using arrays for storing books, favorites, etc.

// Stack class for navigation history
class Stack {
  constructor() {
    this.items = [];
  }
  push(item) {
    this.items.push(item);
  }
  pop() {
    return this.items.pop();
  }
  peek() {
    return this.items[this.items.length - 1];
  }
  isEmpty() {
    return this.items.length === 0;
  }
  size() {
    return this.items.length;
  }
}

// Queue class for reading queue
class Queue {
  constructor() {
    this.items = [];
  }
  enqueue(item) {
    this.items.push(item);
  }
  dequeue() {
    return this.items.shift();
  }
  front() {
    return this.items[0];
  }
  isEmpty() {
    return this.items.length === 0;
  }
  size() {
    return this.items.length;
  }
}

// Searching techniques
function linearSearch(arr, key, prop) {
  for (let i = 0; i < arr.length; i++) {
    if (prop ? arr[i][prop] === key : arr[i] === key) {
      return i;
    }
  }
  return -1;
}

function binarySearch(arr, key, prop) {
  let low = 0;
  let high = arr.length - 1;
  while (low <= high) {
    let mid = Math.floor((low + high) / 2);
    if (arr[mid][prop] === key) {
      return mid;
    } else if (arr[mid][prop] < key) {
      low = mid + 1;
    } else {
      high = mid - 1;
    }
  }
  return -1;
}

// Sorting algorithms
function bubbleSort(arr, prop) {
  let n = arr.length;
  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      if (arr[j][prop] > arr[j + 1][prop]) {
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
      }
    }
  }
  return arr;
}

function quickSort(arr, prop) {
  if (arr.length <= 1) {
    return arr;
  }
  let pivot = arr[Math.floor(arr.length / 2)];
  let left = arr.filter(item => item[prop] < pivot[prop]);
  let middle = arr.filter(item => item[prop] === pivot[prop]);
  let right = arr.filter(item => item[prop] > pivot[prop]);
  return [...quickSort(left, prop), ...middle, ...quickSort(right, prop)];
}

// Seeded RNG
// CO3: Functions (parameters, return)
function seededRand(seed) {
  let s = seed >>> 0;
  return () => { s = (Math.imul(1664525, s) + 1013904223) >>> 0; return s / 0xffffffff; };
}

// ─── BOOK GENERATION ─────────────────────────────────
// CO3: Functions (parameters, return), Loops (for, for...of, while), Conditional statements (if, else if, else, ternary), Array methods (map, reduce, filter)
function generateBooks() {
  const books = [];
  let gi = 0;
  // School Books
  for (let cls = 1; cls <= 12; cls++) {
    const rng = seededRand(cls * 12345);
    for (let i = 0; i < 50; i++) {
      const subj = SCHOOL_SUBJECTS[i % SCHOOL_SUBJECTS.length];
      const authArr = SCHOOL_AUTHORS[subj] || SCHOOL_AUTHORS.default;
      books.push({id:`cls${cls}-${i}`,title:`${subj} for Class ${cls}`,author:authArr[Math.floor(rng()*authArr.length)],genre:subj,category:'School Books',subcat:`Class ${cls}`,year:2000+Math.floor(rng()*24),color:COVER_COLORS[gi++%COVER_COLORS.length],pages:120+Math.floor(rng()*380)});
    }
  }
  // Degree Books
  let di=0;
  for (const [prog,data] of Object.entries(DEGREE_PROGRAMS)) {
    const rng = seededRand((di+1)*54321);
    for (let i=0;i<60;i++) {
      const subj=data.subjects[i%data.subjects.length]; const ed=1+Math.floor(rng()*12);
      books.push({id:`deg-${di}-${i}`,title:`${subj}${ed>1?` (${ed}th Ed.)`:''}`,author:data.authors[Math.floor(rng()*data.authors.length)],genre:subj,category:'Degree Books',subcat:prog,year:1990+Math.floor(rng()*34),color:COVER_COLORS[gi++%COVER_COLORS.length],pages:200+Math.floor(rng()*600)});
    }
    di++;
  }
  // Competitive Exams
  let ei=0;
  for (const [exam,data] of Object.entries(COMPETITIVE_EXAMS)) {
    const rng = seededRand((ei+1)*77777);
    for (let i=0;i<50;i++) {
      const subj=data.subjects[i%data.subjects.length]; const ed=1+Math.floor(rng()*10);
      books.push({id:`exam-${ei}-${i}`,title:`${subj} — ${exam}${ed>1?` Ed.${ed}`:''}`,author:data.authors[Math.floor(rng()*data.authors.length)],genre:subj,category:'Competitive Exams',subcat:exam,year:2005+Math.floor(rng()*19),color:COVER_COLORS[gi++%COVER_COLORS.length],pages:150+Math.floor(rng()*550)});
    }
    ei++;
  }
  // Self-Help
  let si=0;
  for (const [sub,data] of Object.entries(SELF_HELP_BOOKS)) {
    const rng = seededRand((si+1)*33333);
    for (let i=0;i<30;i++) {
      const t=data.titles[i%data.titles.length];
      books.push({id:`sh-${si}-${i}`,title:`${t}${i>=data.titles.length?` Vol.${Math.floor(i/data.titles.length)+1}`:''}`,author:data.authors[i%data.authors.length],genre:sub,category:'Self-Help & Motivation',subcat:sub,year:2010+Math.floor(rng()*14),color:COVER_COLORS[gi++%COVER_COLORS.length],pages:180+Math.floor(rng()*200)});
    }
    si++;
  }
  // Programming
  let pi=0;
  for (const [sub,data] of Object.entries(PROGRAMMING_BOOKS)) {
    const rng = seededRand((pi+1)*44444);
    for (let i=0;i<30;i++) {
      const t=data.titles[i%data.titles.length];
      books.push({id:`prog-${pi}-${i}`,title:`${t}${i>=data.titles.length?` (${Math.floor(i/data.titles.length)+1}e)`:''}`,author:data.authors[i%data.authors.length],genre:sub,category:'Programming & Tech',subcat:sub,year:2012+Math.floor(rng()*12),color:COVER_COLORS[gi++%COVER_COLORS.length],pages:250+Math.floor(rng()*500)});
    }
    pi++;
  }
  // Literature
  let li=0;
  for (const [sub,data] of Object.entries(LITERATURE_BOOKS)) {
    const rng = seededRand((li+1)*55555);
    for (let i=0;i<25;i++) {
      books.push({id:`lit-${li}-${i}`,title:data.titles[i%data.titles.length],author:data.authors[i%data.authors.length],genre:sub,category:'Literature & Fiction',subcat:sub,year:1850+Math.floor(rng()*174),color:COVER_COLORS[gi++%COVER_COLORS.length],pages:150+Math.floor(rng()*600)});
    }
    li++;
  }
  // Govt
  let gvi=0;
  for (const [sub,data] of Object.entries(GOVT_PUBLICATIONS)) {
    const rng = seededRand((gvi+1)*66666);
    for (let i=0;i<20;i++) {
      const t=data.titles[i%data.titles.length];
      books.push({id:`gov-${gvi}-${i}`,title:`${t}${i>=data.titles.length?` (${2020+(i%5)})`:''}`,author:data.authors[i%data.authors.length],genre:sub,category:'Govt. Publications',subcat:sub,year:2015+Math.floor(rng()*9),color:COVER_COLORS[gi++%COVER_COLORS.length],pages:80+Math.floor(rng()*300)});
    }
    gvi++;
  }
  // Classic Novels
  let ci=0;
  for (const [sub,data] of Object.entries(CLASSIC_NOVELS)) {
    const rng = seededRand((ci+1)*88888);
    for (let i=0;i<25;i++) {
      books.push({id:`classic-${ci}-${i}`,title:data.titles[i%data.titles.length],author:data.authors[i%data.authors.length],genre:sub,category:'Classic Novels',subcat:sub,year:1719+Math.floor(rng()*200),color:COVER_COLORS[gi++%COVER_COLORS.length],pages:200+Math.floor(rng()*800)});
    }
    ci++;
  }
  // Fancy Novels
  let fi=0;
  for (const [sub,data] of Object.entries(FANCY_NOVELS)) {
    const rng = seededRand((fi+1)*99999);
    for (let i=0;i<25;i++) {
      books.push({id:`fancy-${fi}-${i}`,title:data.titles[i%data.titles.length],author:data.authors[i%data.authors.length],genre:sub,category:'Fancy Novels',subcat:sub,year:1900+Math.floor(rng()*124),color:COVER_COLORS[gi++%COVER_COLORS.length],pages:180+Math.floor(rng()*600)});
    }
    fi++;
  }
  return books;
}

// ─── SVG COVER ─────────────────────────────────
// CO3: Functions (parameters, return), Arrow functions
function getTheme(book) {
  return SUBJECT_THEMES[book.genre] || SUBJECT_THEMES[book.subcat] || CAT_THEMES[book.category] || {bg:['#0f172a','#1e293b'],accent:'#94a3b8',pattern:'lines'};
}
function buildPatternSVG(p, a) {
  const patterns = {
    math:`<text x="10" y="28" fill="${a}" opacity=".07" font-size="40" font-family="serif">∫</text><text x="85" y="50" fill="${a}" opacity=".07" font-size="28" font-family="serif">Σ</text>`,
    hex:`<polygon points="70,8 85,17 85,35 70,44 55,35 55,17" fill="none" stroke="${a}" stroke-width="1" opacity=".12"/>`,
    dots:`<circle cx="20" cy="20" r="2" fill="${a}" opacity=".15"/><circle cx="50" cy="15" r="1.5" fill="${a}" opacity=".12"/><circle cx="100" cy="30" r="2" fill="${a}" opacity=".12"/>`,
    grid:`<line x1="0" y1="30" x2="130" y2="30" stroke="${a}" stroke-width=".5" opacity=".1"/><line x1="0" y1="60" x2="130" y2="60" stroke="${a}" stroke-width=".5" opacity=".1"/><line x1="30" y1="0" x2="30" y2="200" stroke="${a}" stroke-width=".5" opacity=".1"/>`,
    arch:`<path d="M10 80 Q65 20 120 80" fill="none" stroke="${a}" stroke-width="1" opacity=".12"/>`,
    leaf:`<path d="M65 10 Q90 40 65 70 Q40 40 65 10Z" fill="${a}" opacity=".08"/>`,
    lines:`<line x1="0" y1="25" x2="130" y2="25" stroke="${a}" stroke-width=".8" opacity=".12"/><line x1="0" y1="55" x2="130" y2="55" stroke="${a}" stroke-width=".5" opacity=".08"/>`,
  };
  return patterns[p] || patterns.lines;
}
function buildCoverSVG(book) {
  const theme = getTheme(book);
  const [c1,c2] = theme.bg;
  const acc = theme.accent;
  const id = 'g' + book.id.replace(/[^a-z0-9]/gi,'_');
  const pat = buildPatternSVG(theme.pattern, acc);
  const words = book.title.split(' ');
  const lines = []; let cur = '';
  for (const w of words) {
    if ((cur+' '+w).trim().length > 18 && cur) { lines.push(cur); cur = w; } else { cur = cur ? cur+' '+w : w; }
  }
  if (cur) lines.push(cur);
  const tl = lines.slice(0,5);
  const lH = 14, totalH = tl.length * lH, startY = (195-totalH)/2+10;
  const titleEls = tl.map((ln,i)=>`<text x="65" y="${startY+i*lH}" text-anchor="middle" font-size="10" fill="white" font-family="Georgia,serif" font-weight="700" letter-spacing="0.3" opacity=".92">${escapeHtml(ln)}</text>`).join('');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 130 195" width="130" height="195"><defs><linearGradient id="${id}" x1="0" y1="0" x2="0.3" y2="1"><stop offset="0%" stop-color="${c1}"/><stop offset="100%" stop-color="${c2}"/></linearGradient></defs><rect width="130" height="195" rx="4" fill="url(#${id})"/>${pat}<rect x="0" y="0" width="130" height="5" rx="4" fill="${acc}" opacity=".85"/><rect x="0" y="190" width="130" height="5" rx="4" fill="${acc}" opacity=".65"/><rect x="0" y="0" width="3.5" height="195" fill="${acc}" opacity=".5"/><rect x="12" y="${startY-20}" width="106" height="${totalH+16}" rx="6" fill="black" opacity=".25"/>${titleEls}<line x1="40" y1="${startY+totalH+2}" x2="90" y2="${startY+totalH+2}" stroke="${acc}" stroke-width="1.5" opacity=".6"/></svg>`;
  return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
}
function escapeHtml(s) { return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }

// ─── CHAPTER GENERATION ─────────────────────────────────
const CHAPTER_INTROS = {
  'School Books':['In this chapter, we will study the fundamental concepts and principles that form the foundation of this topic.','This chapter introduces new ideas that build upon what you have already learned.','By the end of this chapter, you should be able to solve problems related to the key concepts discussed.'],
  'Degree Books':['This chapter presents a rigorous treatment of the subject matter, combining theoretical foundations with practical applications.','The concepts introduced in this chapter are widely applied in industry and research.','This advanced chapter assumes familiarity with prerequisite material.'],
  'Competitive Exams':['This chapter covers high-yield topics frequently tested in the examination.','Questions from this chapter appear regularly in past papers.','This is a scoring chapter if concepts are clear.'],
  'Classic Novels':['The scene opens with a sense of quiet grandeur.','In this chapter, the protagonist confronts a moral dilemma.','The narrative shifts perspective, offering a glimpse into the inner life of a secondary character.'],
  'Fancy Novels':['Reality bends at the edges.','The language in this chapter is lyrical, almost musical.','Here the author experiments with form itself.'],
  'Literature & Fiction':['This chapter explores the tensions between tradition and modernity.','The author weaves together multiple narrative threads.','Conflict reaches its peak in this chapter.'],
};
const CHAPTER_BODIES = [
  'Key terms and definitions are provided at the beginning of each section to help you understand the concepts that follow.',
  'Worked examples illustrate the application of each concept. Study them closely before attempting the exercises on your own.',
  'Important formulae and theorems are boxed for easy reference. Make sure to memorize and understand the derivation of each.',
  'Practice problems at the end of each section are graded from easy to difficult. Attempt all of them to build confidence.',
  'Previous examination questions related to this topic are integrated throughout the chapter.',
  'Summary notes at the end of the chapter provide a concise review of all concepts covered.',
  'Mind maps and diagrams help visualize complex relationships between concepts.',
  'Common mistakes students make on examinations are highlighted in the "Avoid This" boxes.',
  'Historical context is provided for key discoveries and theories.',
  'Cross-references to related topics in other chapters are marked with arrows.',
  'Numerical problems in this section require careful attention to units and significant figures.',
  'The concept map at the beginning of this section shows how the current topic connects to previously studied material.',
  'Application boxes throughout the chapter show how theoretical concepts are used in real-world scenarios.',
  'Quick revision checklists help you self-assess your understanding.',
];
const CHAPTER_TITLES = ['Introduction & Overview','Fundamental Concepts','Core Principles','Applications & Practice','Advanced Topics','Problem Solving Techniques','Revision & Key Points','Mock Test & Solutions','Important Theorems & Proofs','Quick Reference Guide','Exam Strategies & Tips','Previous Year Analysis','Case Studies & Examples','Summary & Self-Assessment'];

function generateChapters(book) {
  const count = 8 + Math.floor(Math.random() * 5);
  const intros = CHAPTER_INTROS[book.category] || CHAPTER_INTROS['School Books'];
  const chs = [];
  for (let i = 0; i < count; i++) {
    const paraCount = 5 + Math.floor(Math.random() * 6);
    const paras = [intros[i % intros.length]];
    for (let j = 0; j < paraCount; j++) paras.push(CHAPTER_BODIES[(i*3+j)%CHAPTER_BODIES.length]);
    chs.push({title:`Chapter ${i+1}: ${CHAPTER_TITLES[i%CHAPTER_TITLES.length]}`, content:paras});
  }
  return chs;
}

// ═══════════════════════════════════════════════════════════
// APP STATE
// ═══════════════════════════════════════════════════════════
// CO3: Objects (properties and methods)
const registeredUsers = new Map();
registeredUsers.set('demo', {email:'demo@library.com', password:'Demo@123'});

const state = {
  isLoggedIn: false,
  username: 'Guest',
  profilePhoto: null,
  books: [],
  favorites: [],
  readingHistory: [],
  selectedCategory: null,
  selectedSubcategory: null,
  searchQuery: '',
  sortMode: 'all',
  showFavoritesOnly: false,
  currentPage: 1,
  readerBook: null,
  readerChapters: [],
  currentChapter: 0,
  currentPageInChapter: 0,
  sidebarOpen: true,
  navigationHistory: new Stack(), // DSA: Stack for navigation history
  readingQueue: new Queue(), // DSA: Queue for reading queue
};

const BOOKS_PER_PAGE = 24;
const PARAS_PER_PAGE = 3;

// ═══════════════════════════════════════════════════════════
// DOM HELPERS
// ═══════════════════════════════════════════════════════════
// CO3: Arrow functions, Functions (parameters, return)
const $ = (s) => document.querySelector(s);
const $$ = (s) => document.querySelectorAll(s);

function show(el) { if (typeof el === 'string') el = $(el); el?.classList.remove('hidden'); }
function hide(el) { if (typeof el === 'string') el = $(el); el?.classList.add('hidden'); }
function toggle(el, cond) { cond ? show(el) : hide(el); }

// ═══════════════════════════════════════════════════════════
// AUTH
// ═══════════════════════════════════════════════════════════
// CO5: JavaScript form validation
function validatePassword(pw) {
  if (pw.length < 6) return 'At least 6 characters';
  if (!/[A-Z]/.test(pw)) return 'Include an uppercase letter';
  if (!/[0-9]/.test(pw)) return 'Include a number';
  if (!/[^A-Za-z0-9]/.test(pw)) return 'Include a special character';
  return null;
}
function validateEmail(e) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e); }

function showFieldError(id, msg) {
  const el = $(id);
  if (msg) { el.textContent = '⚠ ' + msg; show(el); } else { el.textContent = ''; hide(el); }
}

function initAuth() {
  // Tab switching
  $$('.auth-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      const t = tab.dataset.tab;
      $$('.auth-tab').forEach(b => b.classList.remove('active'));
      tab.classList.add('active');
      $$('.auth-form').forEach(f => f.classList.remove('active'));
      $(`#${t}-form`).classList.add('active');
      show('#auth-tabs');
    });
  });

  // Toggle password visibility
  $$('.toggle-pass').forEach(btn => {
    btn.addEventListener('click', () => {
      const input = $(`#${btn.dataset.target}`);
      input.type = input.type === 'password' ? 'text' : 'password';
      btn.textContent = input.type === 'password' ? '👁' : '🙈';
    });
  });

  // Login
  $('#login-btn').addEventListener('click', handleLogin);
  $('#login-username').addEventListener('keydown', e => e.key === 'Enter' && handleLogin());
  $('#login-password').addEventListener('keydown', e => e.key === 'Enter' && handleLogin());

  // Signup
  $('#signup-btn').addEventListener('click', handleSignup);
  $('#signup-password').addEventListener('input', updateStrength);

  // Forgot password
  $('#show-forgot').addEventListener('click', () => {
    $$('.auth-form').forEach(f => f.classList.remove('active'));
    $('#forgot-form').classList.add('active');
    hide('#auth-tabs');
  });
  $('#back-to-login').addEventListener('click', () => {
    $$('.auth-form').forEach(f => f.classList.remove('active'));
    $('#login-form').classList.add('active');
    show('#auth-tabs');
  });
  $('#forgot-btn').addEventListener('click', handleForgot);

  // Logout
  $('#logout-btn').addEventListener('click', () => {
    state.isLoggedIn = false;
    state.username = 'Guest';
    state.profilePhoto = null;
    state.favorites = [];
    state.readingHistory = [];
    show('#login-page');
    hide('#app-page');
  });
}

function handleLogin() {
  const u = $('#login-username').value.trim();
  const p = $('#login-password').value;
  let hasErr = false;
  showFieldError('#login-username-error', null);
  showFieldError('#login-password-error', null);
  hide('#login-general-error');
  if (!u) { showFieldError('#login-username-error','Username is required'); hasErr=true; }
  else if (u.length<3) { showFieldError('#login-username-error','Min 3 characters'); hasErr=true; }
  if (!p) { showFieldError('#login-password-error','Password is required'); hasErr=true; }
  if (hasErr) return;
  const user = registeredUsers.get(u.toLowerCase());
  if (!user || user.password !== p) {
    $('#login-general-error').textContent = '⚠ Invalid username or password';
    show('#login-general-error');
    return;
  }
  state.username = u;
  state.isLoggedIn = true;
  hide('#login-page');
  show('#app-page');
  renderApp();
}

function handleSignup() {
  const u=$('#signup-username').value.trim(), e=$('#signup-email').value.trim(), p=$('#signup-password').value, c=$('#signup-confirm').value;
  let hasErr=false;
  ['#signup-username-error','#signup-email-error','#signup-password-error','#signup-confirm-error'].forEach(s=>showFieldError(s,null));
  if (!u) { showFieldError('#signup-username-error','Required'); hasErr=true; }
  else if (u.length<3) { showFieldError('#signup-username-error','Min 3 chars'); hasErr=true; }
  else if (!/^[a-zA-Z0-9_]+$/.test(u)) { showFieldError('#signup-username-error','Only letters, numbers, _'); hasErr=true; }
  else if (registeredUsers.has(u.toLowerCase())) { showFieldError('#signup-username-error','Already taken'); hasErr=true; }
  if (!e) { showFieldError('#signup-email-error','Required'); hasErr=true; }
  else if (!validateEmail(e)) { showFieldError('#signup-email-error','Invalid email'); hasErr=true; }
  const pwErr = validatePassword(p);
  if (!p) { showFieldError('#signup-password-error','Required'); hasErr=true; }
  else if (pwErr) { showFieldError('#signup-password-error',pwErr); hasErr=true; }
  if (!c) { showFieldError('#signup-confirm-error','Required'); hasErr=true; }
  else if (c!==p) { showFieldError('#signup-confirm-error',"Passwords don't match"); hasErr=true; }
  if (hasErr) return;
  registeredUsers.set(u.toLowerCase(), {email:e, password:p});
  show('#signup-success');
  setTimeout(()=>{
    hide('#signup-success');
    $$('.auth-tab').forEach(b=>b.classList.remove('active'));
    $$('.auth-tab')[0].classList.add('active');
    $$('.auth-form').forEach(f=>f.classList.remove('active'));
    $('#login-form').classList.add('active');
    $('#login-username').value = u;
    $('#login-password').value = '';
  },1500);
}

function handleForgot() {
  const u=$('#forgot-username').value.trim(), p=$('#forgot-newpass').value, c=$('#forgot-confirm').value;
  let hasErr=false;
  ['#forgot-username-error','#forgot-password-error','#forgot-confirm-error'].forEach(s=>showFieldError(s,null));
  if (!u) { showFieldError('#forgot-username-error','Required'); hasErr=true; }
  else if (!registeredUsers.has(u.toLowerCase())) { showFieldError('#forgot-username-error','Not found'); hasErr=true; }
  const pwErr = validatePassword(p);
  if (!p) { showFieldError('#forgot-password-error','Required'); hasErr=true; }
  else if (pwErr) { showFieldError('#forgot-password-error',pwErr); hasErr=true; }
  if (!c) { showFieldError('#forgot-confirm-error','Required'); hasErr=true; }
  else if (c!==p) { showFieldError('#forgot-confirm-error',"Don't match"); hasErr=true; }
  if (hasErr) return;
  const user = registeredUsers.get(u.toLowerCase());
  registeredUsers.set(u.toLowerCase(), {...user, password:p});
  show('#forgot-success');
  setTimeout(()=>{
    hide('#forgot-success');
    $$('.auth-form').forEach(f=>f.classList.remove('active'));
    $('#login-form').classList.add('active');
    show('#auth-tabs');
    $('#login-username').value=u;
  },1500);
}

function updateStrength() {
  const p = $('#signup-password').value;
  const el = $('#signup-strength');
  if (!p) { hide(el); return; }
  show(el);
  const checks = [p.length>=6, /[A-Z]/.test(p), /[0-9]/.test(p), /[^A-Za-z0-9]/.test(p)];
  el.querySelectorAll('.strength-bar').forEach((bar,i) => {
    bar.classList.toggle('active', checks[i]);
  });
}

// ═══════════════════════════════════════════════════════════
// MAIN APP
// ═══════════════════════════════════════════════════════════

function getFilteredBooks() {
  let result = [...state.books]; // DSA: Arrays / List concepts - copying array
  if (state.showFavoritesOnly) result = result.filter(b => linearSearch(state.favorites, b.id, null) !== -1); // DSA: Searching techniques - linear search for favorites
  if (state.selectedCategory) result = result.filter(b => b.category === state.selectedCategory);
  if (state.selectedSubcategory) result = result.filter(b => b.subcat === state.selectedSubcategory);
  if (state.searchQuery) {
    const q = state.searchQuery.toLowerCase();
    result = result.filter(b => b.title.toLowerCase().includes(q) || b.author.toLowerCase().includes(q) || b.subcat.toLowerCase().includes(q));
  }
  if (state.sortMode === 'new') result = quickSort(result, 'year').reverse(); // DSA: Sorting algorithms - quick sort for new books
  if (state.sortMode === 'popular') result = bubbleSort(result, 'pages').reverse(); // DSA: Sorting algorithms - bubble sort for popular (by pages)
  return result;
}

function renderApp() {
  renderCategories();
  renderBooks();
  updateHeader();
  updateProfile();
}

function renderCategories() {
  const list = $('#category-list');
  list.innerHTML = '';
  CATEGORIES.forEach(({cat, icon}) => {
    const li = document.createElement('li');
    const btn = document.createElement('button');
    btn.className = `cat-btn${state.selectedCategory === cat ? ' active' : ''}`;
    btn.textContent = `${icon} ${cat}`;
    btn.addEventListener('click', () => {
      state.selectedCategory = state.selectedCategory === cat ? null : cat;
      state.selectedSubcategory = null;
      state.currentPage = 1;
      renderApp();
    });
    li.appendChild(btn);
    list.appendChild(li);
  });

  const subSection = $('#subcategory-section');
  if (state.selectedCategory) {
    const subs = getSubcategories(state.selectedCategory);
    if (subs.length) {
      show(subSection);
      const subList = $('#subcategory-list');
      subList.innerHTML = '';
      subs.forEach(sub => {
        const li = document.createElement('li');
        const btn = document.createElement('button');
        btn.className = `subcat-btn${state.selectedSubcategory === sub ? ' active' : ''}`;
        btn.textContent = sub;
        btn.addEventListener('click', () => {
          state.selectedSubcategory = state.selectedSubcategory === sub ? null : sub;
          state.currentPage = 1;
          renderApp();
        });
        li.appendChild(btn);
        subList.appendChild(li);
      });
    } else hide(subSection);
  } else hide(subSection);
}

function renderBooks() {
  const filtered = getFilteredBooks();
  const totalPages = Math.ceil(filtered.length / BOOKS_PER_PAGE);
  const paginated = filtered.slice((state.currentPage-1)*BOOKS_PER_PAGE, state.currentPage*BOOKS_PER_PAGE);

  // Heading
  const catLabels = {'School Books':'🏫 School Books (Class 1–12)','Degree Books':'🎓 Degree & College Books','Competitive Exams':'🏆 Competitive Exam Books','Self-Help & Motivation':'💡 Self-Help & Motivation','Programming & Tech':'💻 Programming & Tech','Literature & Fiction':'📜 Literature & Fiction','Classic Novels':'📕 Classic & Old Novels','Fancy Novels':'✨ Fancy & Artistic Novels','Govt. Publications':'🏛️ Government Publications'};
  let heading = state.showFavoritesOnly ? '❤️ My Favorites' : state.selectedSubcategory ? `📖 ${state.selectedSubcategory}` : state.selectedCategory ? (catLabels[state.selectedCategory]||state.selectedCategory) : 'Welcome to the Library';
  $('#section-heading').textContent = heading;
  $('#book-count').textContent = `${filtered.length.toLocaleString()} books found`;

  // Back button
  toggle('#back-to-all', state.selectedCategory || state.selectedSubcategory);

  // Grid
  const grid = $('#book-grid');
  grid.innerHTML = '';
  if (paginated.length === 0) {
    hide(grid); show('#empty-state');
  } else {
    show(grid); hide('#empty-state');
    paginated.forEach(book => {
      const badgeMap = {'School Books':book.subcat,'Competitive Exams':'🏆 Exam','Degree Books':'🎓 Degree','Self-Help & Motivation':'💡 Self-Help','Programming & Tech':'💻 Tech','Literature & Fiction':'📜 Literature','Govt. Publications':'🏛️ Govt','Classic Novels':'📕 Classic','Fancy Novels':'✨ Fancy'};
      const badge = badgeMap[book.category] || book.subcat;
      const isFav = state.favorites.includes(book.id);
      const isRead = state.readingHistory.some(r => r.bookId === book.id);
      const coverSrc = buildCoverSVG(book);

      const card = document.createElement('div');
      card.className = 'book-card';
      card.innerHTML = `
        <div class="book-cover">
          <img src="${coverSrc}" alt="${escapeHtml(book.title)}" loading="lazy">
          <span class="book-badge">${escapeHtml(badge)}</span>
          ${isRead ? '<span class="read-badge">📖 Read</span>' : ''}
          <button class="fav-btn${isFav?' active':''}" data-id="${book.id}">${isFav?'❤':'🤍'}</button>
        </div>
        <div class="book-info">
          <h3 class="book-title">${escapeHtml(book.title)}</h3>
          <p class="book-author">${escapeHtml(book.author)}</p>
          <p class="book-subcat">${escapeHtml(book.subcat)}</p>
          <div class="book-meta"><span>${book.year}</span><span>${book.pages}p</span></div>
        </div>
      `;
      card.addEventListener('click', (e) => {
        if (e.target.closest('.fav-btn')) return;
        openReader(book);
      });
      card.querySelector('.fav-btn').addEventListener('click', (e) => {
        e.stopPropagation();
        toggleFavorite(book.id);
      });
      grid.appendChild(card);
    });
  }

  // Pagination
  if (totalPages > 1) {
    show('#pagination');
    $('#page-info').textContent = `Page ${state.currentPage} of ${totalPages.toLocaleString()}`;
    $('#prev-page').disabled = state.currentPage === 1;
    $('#next-page').disabled = state.currentPage === totalPages;
  } else hide('#pagination');
}

function toggleFavorite(bookId) {
  const idx = state.favorites.indexOf(bookId);
  if (idx >= 0) state.favorites.splice(idx, 1); else state.favorites.push(bookId);
  renderBooks();
  updateProfile();
}

function updateHeader() {
  const cnt = state.readingHistory.length;
  if (cnt > 0) { show('#reading-counter'); $('#reading-count').textContent = cnt; }
  else hide('#reading-counter');
}

// ═══════════════════════════════════════════════════════════
// READER
// ═══════════════════════════════════════════════════════════
function openReader(book) {
  state.readerBook = book;
  state.readerChapters = generateChapters(book);
  state.currentChapter = 0;
  state.currentPageInChapter = 0;
  // DSA: Stack - push to navigation history
  state.navigationHistory.push({type: 'reader', bookId: book.id, timestamp: Date.now()});
  // Track reading
  const existing = state.readingHistory.find(r => r.bookId === book.id);
  if (existing) existing.lastOpenedAt = Date.now();
  else state.readingHistory.push({bookId:book.id, lastChapter:0, lastOpenedAt:Date.now()});
  updateHeader();
  show('#reader-modal');
  renderReader();
}

function renderReader() {
  const book = state.readerBook;
  if (!book) return;
  const chapters = state.readerChapters;
  const ch = chapters[state.currentChapter];
  const totalPages = Math.ceil(ch.content.length / PARAS_PER_PAGE);
  const pageContent = ch.content.slice(state.currentPageInChapter * PARAS_PER_PAGE, (state.currentPageInChapter+1)*PARAS_PER_PAGE);
  const progress = Math.round(((state.currentChapter * totalPages + state.currentPageInChapter + 1) / (chapters.length * totalPages)) * 100);

  $('#reader-cover').src = buildCoverSVG(book);
  $('#reader-title').textContent = book.title;
  $('#reader-meta').textContent = `${book.author} · ${book.subcat} · ${book.pages} pages`;
  $('#reader-progress').style.width = progress + '%';
  $('#reader-percent').textContent = progress + '% complete';

  // Chapter list
  const ul = $('#chapter-list-ul');
  ul.innerHTML = '';
  chapters.forEach((c, i) => {
    const li = document.createElement('li');
    const btn = document.createElement('button');
    btn.className = `ch-btn${i===state.currentChapter?' active':''}${i<state.currentChapter?' read':''}`;
    btn.textContent = (i<state.currentChapter?'✓ ':'')+c.title;
    btn.addEventListener('click', () => { state.currentChapter=i; state.currentPageInChapter=0; renderReader(); });
    li.appendChild(btn);
    ul.appendChild(li);
  });

  // Content
  const content = $('#reader-content');
  content.innerHTML = `
    <h2><span style="color:var(--primary)">📖</span> ${escapeHtml(ch.title)}</h2>
    <div class="page-label"><span class="page-badge">Page ${state.currentPageInChapter+1} of ${totalPages}</span> · ${escapeHtml(book.genre)}</div>
    ${pageContent.map(p => `<p class="paragraph">${escapeHtml(p)}</p>`).join('')}
    <div class="page-dots">${Array.from({length:totalPages},(_,i)=>`<button class="page-dot${i===state.currentPageInChapter?' active':''}" data-page="${i}"></button>`).join('')}</div>
  `;
  content.scrollTop = 0;
  content.querySelectorAll('.page-dot').forEach(dot => {
    dot.addEventListener('click', () => { state.currentPageInChapter = parseInt(dot.dataset.page); renderReader(); });
  });

  // Footer
  const isFirst = state.currentChapter===0 && state.currentPageInChapter===0;
  const isLast = state.currentChapter===chapters.length-1 && state.currentPageInChapter===totalPages-1;
  $('#reader-prev').disabled = isFirst;
  $('#reader-next').disabled = isLast;
  $('#reader-page-info').textContent = `Ch. ${state.currentChapter+1}/${chapters.length} · Page ${state.currentPageInChapter+1}/${totalPages}`;
}

function initReader() {
  $('#reader-close').addEventListener('click', () => {
    if (state.readerBook) {
      const rec = state.readingHistory.find(r=>r.bookId===state.readerBook.id);
      if (rec) rec.lastChapter = state.currentChapter;
    }
    state.readerBook = null;
    hide('#reader-modal');
    renderBooks();
  });
  $('#reader-prev').addEventListener('click', () => {
    const ch = state.readerChapters[state.currentChapter];
    const totalPages = Math.ceil(ch.content.length / PARAS_PER_PAGE);
    if (state.currentPageInChapter > 0) state.currentPageInChapter--;
    else if (state.currentChapter > 0) {
      state.currentChapter--;
      const prevCh = state.readerChapters[state.currentChapter];
      state.currentPageInChapter = Math.ceil(prevCh.content.length / PARAS_PER_PAGE) - 1;
    }
    renderReader();
  });
  $('#reader-next').addEventListener('click', () => {
    const ch = state.readerChapters[state.currentChapter];
    const totalPages = Math.ceil(ch.content.length / PARAS_PER_PAGE);
    if (state.currentPageInChapter < totalPages - 1) state.currentPageInChapter++;
    else if (state.currentChapter < state.readerChapters.length - 1) {
      state.currentChapter++;
      state.currentPageInChapter = 0;
    }
    renderReader();
  });
  $('#reader-chapters-toggle').addEventListener('click', () => {
    $('#reader-chapter-list').classList.toggle('show');
  });
}

// ═══════════════════════════════════════════════════════════
// PROFILE
// ═══════════════════════════════════════════════════════════
// CO4: DOM content updates (innerHTML, textContent, style)
function updateProfile() {
  $('#profile-username').textContent = state.username;
  $('#stat-books').textContent = state.readingHistory.length;
  $('#stat-favs').textContent = state.favorites.length;
  const chaptersRead = state.readingHistory.reduce((s,r)=>s+r.lastChapter+1,0);
  $('#stat-chapters').textContent = chaptersRead;
  $('#stat-time').textContent = state.readingHistory.length > 0 ? `${Math.ceil(state.readingHistory.length*12)}m` : '0m';
  $('#goal-progress-text').textContent = `${state.readingHistory.length}/10 books`;
  $('#goal-bar-fill').style.width = `${Math.min(100, state.readingHistory.length/10*100)}%`;

  // Avatar
  const inner = $('#profile-avatar-inner');
  if (state.profilePhoto) {
    inner.innerHTML = `<img src="${state.profilePhoto}" alt="Profile">`;
    show('#remove-photo');
    $('#change-photo').textContent = '🖼 Change Photo';
  } else {
    inner.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" width="56" height="56" class="avatar-placeholder"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>';
    hide('#remove-photo');
    $('#change-photo').textContent = '🖼 Add Photo';
  }

  // Recently read
  const recent = [...state.readingHistory].sort((a,b)=>b.lastOpenedAt-a.lastOpenedAt).slice(0,5);
  if (recent.length) {
    show('#recently-read');
    const list = $('#recently-read-list');
    list.innerHTML = '';
    recent.forEach(r => {
      const book = state.books.find(b=>b.id===r.bookId);
      if (!book) return;
      const item = document.createElement('div');
      item.className = 'recently-read-item';
      item.innerHTML = `<span class="rr-icon" style="color:var(--primary)">📖</span><div style="min-width:0;flex:1"><p class="rr-title">${escapeHtml(book.title)}</p><p class="rr-meta">Ch. ${r.lastChapter+1} · ${escapeHtml(book.subcat)}</p></div>`;
      list.appendChild(item);
    });
  } else hide('#recently-read');
}

function initProfile() {
  $('#profile-btn').addEventListener('click', () => {
    show('#profile-overlay');
    show('#profile-panel');
    state.showFavoritesOnly = false;
    $('#favorites-btn').classList.remove('active');
    updateProfile();
  });
  $('#profile-close').addEventListener('click', () => { hide('#profile-overlay'); hide('#profile-panel'); });
  $('#profile-overlay').addEventListener('click', () => { hide('#profile-overlay'); hide('#profile-panel'); });

  $('#photo-btn').addEventListener('click', () => {
    const menu = $('#photo-menu');
    menu.classList.toggle('hidden');
  });
  $('#change-photo').addEventListener('click', () => { $('#photo-input').click(); hide('#photo-menu'); });
  $('#remove-photo').addEventListener('click', () => { state.profilePhoto = null; hide('#photo-menu'); updateProfile(); });
  $('#photo-input').addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (ev) => { state.profilePhoto = ev.target.result; updateProfile(); };
      reader.readAsDataURL(file);
    }
  });

  // Favorites toggle
  $('#favorites-btn').addEventListener('click', () => {
    state.showFavoritesOnly = !state.showFavoritesOnly;
    $('#favorites-btn').classList.toggle('active', state.showFavoritesOnly);
    hide('#profile-overlay'); hide('#profile-panel');
    state.currentPage = 1;
    renderBooks();
  });
}

// ═══════════════════════════════════════════════════════════
// INIT
// ═══════════════════════════════════════════════════════════
// CO3: Callback functions
function initApp() {
  // Search
  $('#search-input').addEventListener('input', (e) => {
    state.searchQuery = e.target.value;
    state.currentPage = 1;
    renderBooks();
  });

  // Sort tabs
  $$('.sort-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      $$('.sort-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      state.sortMode = tab.dataset.sort;
      state.currentPage = 1;
      renderBooks();
    });
  });

  // Pagination
  $('#prev-page').addEventListener('click', () => { if (state.currentPage > 1) { state.currentPage--; renderBooks(); } });
  $('#next-page').addEventListener('click', () => { state.currentPage++; renderBooks(); });

  // Back to all
  $('#back-to-all').addEventListener('click', () => {
    state.selectedCategory = null;
    state.selectedSubcategory = null;
    state.sortMode = 'all';
    state.currentPage = 1;
    $$('.sort-tab').forEach(t => t.classList.remove('active'));
    $$('.sort-tab')[0].classList.add('active');
    renderApp();
  });

  // Sidebar toggle
  $('#toggle-sidebar').addEventListener('click', () => {
    state.sidebarOpen = !state.sidebarOpen;
    const panel = $('#sidebar-panel');
    panel.classList.toggle('collapsed', !state.sidebarOpen);
  });
}

// Boot
// CO3: Callback functions
document.addEventListener('DOMContentLoaded', () => {
  state.books = generateBooks();
  initAuth();
  initReader();
  initProfile();
  initApp();
});

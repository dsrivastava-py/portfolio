/* ============================================================
   cases.js - Case-study content, one object per project.
   Rendered by casestudy.js into the modal. Open one with a hash
   link such as #case-debt. The simulation named in `sim` lives in
   js/sims/<sim>.js. Plain text only; casestudy.js escapes nothing
   because this is trusted, first-party copy.
   Fields: title, tag, meta, img (thumbnail used as the hero), forWhom,
   role, problem (a short story), person {name, role, line}, before,
   after, built [[title, text]], how, charts (see charts.js), decisions,
   next, stack, sim.
   Voice rule: first person, plain, warm, no metric bragging.
   ============================================================ */
window.CASES = {

  chanakya: {
    title: 'ChanakyaOS',
    tag: 'A career operating system for students',
    meta: 'Next.js, Supabase, Groq (Llama 3.3)',
    img: 'assets/thumbs/chanakya.webp',
    imgAlt: 'ChanakyaOS live app showing a readiness score and pathways.',
    repo: 'https://github.com/dsrivastava-py/ChanakyaOS',
    live: 'https://chanakya-os.vercel.app/',
    forWhom: 'Students and career switchers, India first, mobile first',
    role: 'Product, design and full-stack build',
    problem: [
      'Riya is in her second year of commerce. On Sunday night she has ten browser tabs open: three roadmaps that disagree, a certificate she bought on impulse and a resume that never gets a reply. She does not need more information. She needs somebody to say what to do this week. ChanakyaOS reads her background, her goal and her hours, gives her a readiness score and a plan she can start on Monday.'
    ],
    person: { name: 'Riya', role: 'Second-year commerce student', line: 'Wants a data job, has a laptop, 8 free hours a week and no idea what to do first.' },
    before: 'Ten tabs, three roadmaps, no next step.',
    after: 'One score, named gaps and a plan for this week.',
    built: [
      ['Readiness score', 'A number from 0 to 100 that shows where you stand and what is missing.'],
      ['Several pathways', 'Realistic routes for your background and budget, each through Foundation, Projects and Market Ready.'],
      ['Resume engine', 'A live PDF preview with suggestions aimed at applicant tracking systems.'],
      ['LinkedIn optimiser', 'Upload your export, get recruiter-style feedback and post ideas.'],
      ['Your Chanakya', 'An assistant that knows your profile and the pathway you picked.']
    ],
    how: [
      ['Read the person', 'Background, goal, hours per week and budget.'],
      ['Score and find gaps', 'A readiness number and a named list of what is missing.'],
      ['Build pathways', 'More than one route, because a Commerce student and a CS student should not get the same plan.'],
      ['Work the plan', 'Resume and LinkedIn tools, plus an assistant with context.']
    ],
    charts: [
      { type: 'hbar', title: 'Readiness by pillar', caption: 'A sample profile: where the score comes from.', illustrative: true,
        data: { max: 100, items: [{ l: 'Skills', v: 58 }, { l: 'Projects', v: 34 }, { l: 'Resume', v: 61 }, { l: 'LinkedIn', v: 42 }, { l: 'Interview', v: 27 }] } },
      { type: 'donut', title: 'Hours per pathway stage', caption: 'The data analyst route, in hours.', illustrative: true,
        data: { items: [{ l: 'Foundation', v: 60 }, { l: 'Projects', v: 90 }, { l: 'Market Ready', v: 70 }], centre: '220', centreSub: 'hours' } }
    ],
    decisions: [
      ['Free tiers first', 'The users are students. Supabase, Vercel, Groq and Gemini all have free tiers, so the product can be free to start with and I can keep it running without a budget.'],
      ['Many paths, not one answer', 'One roadmap does not fit everybody. Pathways let a person choose speed or depth.'],
      ['Guidance, not placement', 'This app does not promise jobs. It helps you prepare. That line keeps the copy honest.']
    ],
    next: [
      'Put it in front of real students and publish what they say.',
      'Add screenshots and a guided tour from the live app.',
      'Add pathways for more backgrounds, starting with school students choosing a stream.'
    ],
    stack: ['Next.js 16', 'Tailwind', 'Framer Motion', 'Zustand', 'Supabase', 'Groq (Llama 3.3)', 'pdf-lib', 'Recharts', 'Vitest'],
    sim: 'chanakya',
    simTitle: 'Try the idea: readiness check',
    simIntro: 'Pick where you are and where you want to go. The numbers are hand-written for this page, but the shape is how the product thinks.'
  },

  debt: {
    title: 'Debt Collection and Recovery Analytics',
    tag: 'Who should the collections team call first?',
    meta: 'Python, scikit-learn, Streamlit, SQL, Power BI',
    img: 'assets/thumbs/debt.webp',
    imgAlt: 'Recovery analytics dashboard with a bar chart of recovery rate by days past due.',
    repo: 'https://github.com/dsrivastava-py/Debt_Collection_-_Recovery_Analytics-',
    forWhom: 'Collection strategy managers and dialer operations teams',
    role: 'Analysis, model and Streamlit app',
    problem: [
      'Meera runs a small collections team at a lender. She has 80 calls she can afford this month and a spreadsheet of thousands of overdue accounts. Calling the biggest balances first feels sensible, but half of those people were never going to pay, and the ones who would have paid a week sooner get called late. This project ranks accounts by whose call is worth its cost, so her 80 calls go where they matter.'
    ],
    person: { name: 'Meera', role: 'Collections team lead', line: 'Has a fixed monthly budget, a long overdue list and a manager who asks about cost per rupee recovered.' },
    before: 'Biggest balance first, and a lot of calls that go nowhere.',
    after: 'A ranked calling list that fits the budget.',
    built: [
      ['A loan book to work on', 'About 10,000 synthetic loans over six months, bucketed by days past due.'],
      ['Roll rates', 'How many accounts slide into a worse bucket next month.'],
      ['Three business metrics', 'Recovery Rate, Cost Per Recovery and Contact Rate, defined before any model.'],
      ['A payment model', 'A Random Forest estimating each account\u2019s chance of paying, tested on later months than it trained on.'],
      ['A four-page app', 'Streamlit pages for overview, exploration, model and strategy, plus SQL views for the same metrics.']
    ],
    how: [
      ['Generate the book', 'A seeded generator makes loans, payments and delinquency.'],
      ['Bucket and measure', 'Days past due, roll rates, recovery rate, cost per recovery.'],
      ['Estimate who pays', 'A model trained on early months, tested on later ones.'],
      ['Spend a budget', 'Budget divided by cost per contact gives the number of calls. A rule decides whom to call.']
    ],
    charts: [
      { type: 'bar', title: 'Loan-months by days past due', caption: 'Monthly snapshots in the synthetic loan book from the repo.',
        data: { k: true, items: [{ l: 'Current', v: 32813, c: 2 }, { l: '1-30', v: 6808, c: 3 }, { l: '31-60', v: 6358, c: 3 }, { l: '61-90', v: 4246, c: 1 }, { l: '90+', v: 9775, c: 1 }] } },
      { type: 'bar', title: 'Share of assigned amount recovered', caption: 'Percent recovered, by bucket, on accounts sent to collection.',
        data: { unit: '%', max: 15, items: [{ l: '31-60', v: 12.5, c: 2 }, { l: '61-90', v: 6, c: 3 }, { l: '90+', v: 2, c: 1 }] } },
      { type: 'donut', title: 'How accounts were contacted', caption: 'Contact attempts by channel in the loan book.',
        data: { pct: true, centre: '27k', centreSub: 'contacts', items: [{ l: 'Call', v: 10891 }, { l: 'WhatsApp', v: 8185 }, { l: 'SMS', v: 5426 }, { l: 'Email', v: 1369 }, { l: 'IVR', v: 1316 }] } }
    ],
    decisions: [
      ['Cost per recovery, not accuracy', 'Collections managers think in rupees spent for rupees recovered. I defined that metric first and judged everything against it.'],
      ['Split by time, not at random', 'Training on January to April and testing on May and June copies how the model would be used.'],
      ['Only what is known at call time', 'Features come from what the team would know when it picks up the list, so the model can run on a real Monday.']
    ],
    next: [
      'Run the same pipeline on a real loan book.',
      'Predict next month using only what is known at the end of this month, and compare against a simple rule baseline.',
      'Wire the trained model into the strategy page of the app.'
    ],
    stack: ['Python', 'pandas', 'scikit-learn', 'Streamlit', 'Plotly', 'SQL', 'Power BI'],
    sim: 'debt',
    simTitle: 'Try the idea: the collections desk',
    simIntro: 'You have a budget and a cost per call. Choose who to call first and watch the expected recovery change.'
  },

  demand: {
    title: 'Demand Heatmap and Ad Assistant',
    tag: 'Put the ad money on a street, not a city',
    meta: 'Python, DBSCAN, Folium, Streamlit, LangChain',
    img: 'assets/thumbs/demand.webp',
    imgAlt: 'Map of Delhi with demand hotspots drawn as shaded zones.',
    repo: 'https://github.com/dsrivastava-py/Demand-Heatmap',
    forWhom: 'Small advertisers, delivery and ride operators',
    role: 'Clustering, map app and assistant',
    problem: [
      'Arjun runs a cloud kitchen in Delhi and buys ads for the whole city. He pays for views in places where nobody is asking for dinner. He knows demand is local and it moves during the day, but he has no tool that says which streets. This project turns his order locations into zones on a map and into plain targeting rules he can paste into an ad tool.'
    ],
    person: { name: 'Arjun', role: 'Cloud kitchen owner', line: 'Spends a small ad budget and wants it to land on the few streets that actually order.' },
    before: 'One ad budget spread across a whole city.',
    after: 'Named zones, each with a size and a plain targeting rule.',
    built: [
      ['Bring your points', 'Upload a CSV of locations, or run a live simulation in Delhi, Mumbai or Bangalore.'],
      ['Clustering in metres', 'DBSCAN with the radius set in metres, default 200 m, so a marketer can reason about it.'],
      ['Zones with numbers', 'Each zone gets a shape, a centre, a count and an average demand score on a Folium heat map.'],
      ['An ad assistant', 'Answers questions like "which zones suit a dinner special?" from the zone summaries.'],
      ['Export', 'GeoJSON and CSV so an ad tool can use the zones.']
    ],
    how: [
      ['Collect points', 'Orders, searches or rides with a location.'],
      ['Cluster by density', 'Dense groups become zones. Scattered points become noise.'],
      ['Describe each zone', 'Size, centre, count, score.'],
      ['Turn zones into rules', 'Plain-language ad targeting, and files for ad tools.']
    ],
    charts: [
      { type: 'bar', title: 'Demand scores in the sample data', caption: 'How the 100 sample points in the repo split by demand score.',
        data: { items: [{ l: '60 to 79', v: 15, c: 3 }, { l: '80 to 119', v: 52, c: 0 }, { l: '120 to 150', v: 33, c: 1 }] } },
      { type: 'line', title: 'Zones found as the radius grows', caption: 'Wider radius merges neighbouring zones into one.', illustrative: true,
        data: { x: ['100', '150', '200', '250', '300', '350', '400', '450', '500'], ticks: [0, 2, 4, 6, 8], xTitle: 'Radius (metres)', max: 12, series: [{ name: 'Zones', v: [11, 9, 7, 5, 4, 3, 3, 2, 2], area: true }] } }
    ],
    decisions: [
      ['DBSCAN, not a fixed number of zones', 'Nobody knows how many hot spots exist, and the number changes by hour. Density clustering does not ask for it.'],
      ['Metres, not abstract units', 'A marketer understands "200 metres". They do not understand "epsilon 0.003".'],
      ['Load the AI models lazily', 'The first load of the language models takes minutes. The map should not wait for them.']
    ],
    next: [
      'Cluster by hour of day, so zones move through the day the way demand does.',
      'Run it on a real set of orders from a food business.',
      'Close the loop: compare ad results inside and outside the zones.'
    ],
    stack: ['Python', 'scikit-learn (DBSCAN)', 'pandas', 'GeoPandas', 'Folium', 'Plotly', 'Streamlit', 'LangChain', 'sentence-transformers', 'FAISS'],
    sim: 'demand',
    simTitle: 'Try the idea: drop demand on a map',
    simIntro: 'Click the map to add orders, then change the radius and the minimum group size. The clustering is real DBSCAN, running in your browser.'
  },

  rag: {
    title: 'RAG Teaching Assistant',
    tag: 'Ask a question, get the video and the minute',
    meta: 'Python, Whisper, Ollama, bge-m3, llama3.2',
    img: 'assets/thumbs/rag.webp',
    imgAlt: 'Question and answer panel citing a video title and timestamp.',
    repo: 'https://github.com/dsrivastava-py/RagTeachingAssistant',
    forWhom: 'Anyone learning from a long video series',
    role: 'Pipeline, retrieval and prompt',
    problem: [
      'Kabir is learning web development from a free course with eighteen long videos. Tonight he only wants to know how to centre a div. He does not know which video covers it, or at what minute, so he scrubs through an hour of video and gives up. Now he types the question and gets a short answer in plain English, with the video name and the timestamp to jump to.'
    ],
    person: { name: 'Kabir', role: 'Self-taught learner', line: 'Follows a Hindi-language course, searches by feel and loses evenings to scrubbing.' },
    before: 'Scrubbing through hours of video for one minute.',
    after: 'A direct answer with the video and the timestamp.',
    built: [
      ['Video to text', 'A pipeline that turns videos into audio, then into English text with timestamps. The audio is in Hindi.'],
      ['Embeddings on disk', 'Every chunk of transcript is embedded and saved so search is instant.'],
      ['Nearest chunks', 'A search step that finds the three chunks closest to your question.'],
      ['A careful prompt', 'Asks a local model to answer like a person, name the video and the timestamp, and decline questions that are not about the course.']
    ],
    how: [
      ['Video to audio', 'ffmpeg.'],
      ['Audio to text', 'Whisper large-v3 translates Hindi to English with timestamps.'],
      ['Text to vectors', 'bge-m3 through Ollama.'],
      ['Search and answer', 'Cosine similarity picks three chunks, llama3.2 writes the reply.']
    ],
    charts: [
      { type: 'bar', title: 'Transcript chunks per video', caption: 'Searchable chunks from the first 18 videos of the course (real counts from the repo).',
        data: { items: [812, 1127, 286, 661, 745, 354, 45, 291, 287, 548, 187, 64, 303, 260, 289, 168, 338, 487].map((v, i) => ({ l: String(i + 1), v: v, c: i % 2 ? 3 : 0 })) } }
    ],
    decisions: [
      ['Everything runs on my machine', 'No API bill and no data leaving the laptop. The price is speed and a good GPU for Whisper.'],
      ['Translate into one language first', 'Searching in a single language keeps retrieval simple.'],
      ['Teach the model to say no', 'If the question is not about the course, the prompt tells it so. A confident made-up answer is worse than none.']
    ],
    next: [
      'A simple web page, because a learner needs a page and not a terminal.',
      'A set of test questions to measure answer quality over time.',
      'Support for more courses and a second language.'
    ],
    stack: ['Python', 'OpenAI Whisper', 'Ollama', 'bge-m3', 'llama3.2', 'pandas', 'scikit-learn', 'joblib', 'ffmpeg'],
    sim: 'rag',
    simTitle: 'Try the idea: ask the course',
    simIntro: 'Step through the five stages, then search thirteen real lines from the transcripts.'
  },

  face: {
    title: 'Face Detection and Attendance Counter',
    tag: 'Count each person once, and write it down',
    meta: 'Python, YOLOv8, FaceNet, OpenCV, Tkinter',
    img: 'assets/thumbs/face.webp',
    imgAlt: 'Camera view with face boxes, tracker IDs and an attendance count.',
    repo: 'https://github.com/dsrivastava-py/FaceDetectionAttendanceSystem',
    forWhom: 'Classrooms, events and small offices',
    role: 'Detection, tracking and recording',
    problem: [
      'Mr Sharma teaches a class of forty and spends the first ten minutes calling the roll. A simple face counter should fix that, but it counts the same student again every time she turns her head, so the total is nonsense. This project gives each face a lasting ID, so every person is counted once, recognised if known, and written to an attendance file while the video keeps running.'
    ],
    person: { name: 'Mr Sharma', role: 'School teacher', line: 'Has forty students, ten minutes of roll call a day and a camera on the wall.' },
    before: 'Ten minutes of roll call, or a counter that counts heads twice.',
    after: 'Each person counted once, with a CSV at the end.',
    built: [
      ['Face detector', 'YOLOv8n-face with a confidence floor and a minimum box size, to ignore noise.'],
      ['My own tracker', 'A centroid tracker that gives each face a lasting ID and predicts where it will be next frame.'],
      ['Careful matching', 'Detections are assigned to IDs so two people crossing do not swap numbers.'],
      ['Recognition', 'FaceNet against photos of known people, with a cache so someone who leaves and returns keeps their label.'],
      ['Background writer', 'A thread writes the attendance file so the video never stutters.']
    ],
    how: [
      ['Detect', 'Find faces in each frame.'],
      ['Track', 'Keep an ID for each face through gaps.'],
      ['Recognise', 'Known or unknown, by comparing embeddings.'],
      ['Record', 'Write the CSV and face crops on a separate thread.']
    ],
    charts: [
      { type: 'line', title: 'Running count over time', caption: 'Four people in view. A frame-by-frame counter keeps climbing, a tracker holds at four.', illustrative: true,
        data: { x: ['0', '5', '10', '15', '20', '25', '30', '35', '40', '45', '50', '55', '60'], ticks: [0, 4, 8, 12], xTitle: 'Seconds', max: 20,
          series: [{ name: 'Counting every appearance', v: [4, 5, 7, 8, 9, 11, 12, 14, 15, 16, 17, 18, 19], c: 1 }, { name: 'Tracking with IDs', v: [4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4], c: 2 }] } }
    ],
    decisions: [
      ['Simple tracker over DeepSORT', 'For clear, front-facing faces it is lighter and I can explain every line.'],
      ['Skip frames, predict between them', 'Less GPU work, using velocity to guess the position in between.'],
      ['Crop before drawing', 'Reference images stay clean because boxes are drawn after the crop.']
    ],
    next: [
      'Measure accuracy in crowds and in poor light.',
      'Add a consent and privacy flow, because any real use of face recognition should start there.',
      'Package it as a one-click desktop app.'
    ],
    stack: ['Python', 'YOLOv8', 'OpenCV', 'facenet-pytorch', 'SciPy', 'PyTorch', 'Tkinter', 'threading'],
    sim: 'face',
    simTitle: 'Try the idea: why counting frames overcounts',
    simIntro: 'Four people, a few brief disappearances. Compare a naive counter with a tracker, and change how forgiving the tracker is.'
  },

  sanjaya: {
    title: 'Project Sanjaya',
    tag: 'A diary that writes itself',
    meta: 'Python, local dashboard, Groq, browser extension',
    img: 'assets/thumbs/sanjaya.webp',
    imgAlt: 'Sanjaya dashboard showing the day so far.',
    repo: 'https://github.com/dsrivastava-py/project-sanjaya',
    forWhom: 'Students and professionals on Windows',
    role: 'Watcher, rules engine, dashboard and extension',
    problem: [
      'Aditi is preparing for placements and promised herself three hours a day. By evening she cannot say where the day went. Timers need her to remember to press start, and she never does. Sanjaya watches quietly in the background, files most of her day with simple rules, asks only when it is unsure, and writes a short journal at night so she sees the real day without managing a tracker.'
    ],
    person: { name: 'Aditi', role: 'Final-year student preparing for placements', line: 'Has a daily goal, forgets timers and wants to see her real day.' },
    before: 'A blank evening and a guess about the day.',
    after: 'A journal, goals and streaks, written for her.',
    built: [
      ['Background watcher', 'Notes the foreground window every few seconds and merges the noise into spans. It respects idle and lock.'],
      ['Rules first', 'Rules file spans instantly. Only unclear spans go to a language model, and at night it writes a journal.'],
      ['Browser extension', 'Reads the page title, so a tutorial counts as learning and not as "YouTube".'],
      ['Local dashboard', 'Goals and streaks, for example 3 hours of placements a day.']
    ],
    how: [
      ['Watch', 'Window and idle state, locally.'],
      ['Rules first', 'Obvious spans are filed with no AI.'],
      ['Ask only when unsure', 'Unclear spans are redacted, then classified.'],
      ['Learn from corrections', 'Fix a span once and it becomes a rule.']
    ],
    charts: [
      { type: 'donut', title: 'A day by category', caption: 'A sample day of 372 minutes, as the dashboard shows it.', illustrative: true,
        data: { centre: '6.2 h', centreSub: 'tracked', items: [{ l: 'Building', v: 103 }, { l: 'Learning', v: 97 }, { l: 'Placements prep', v: 88 }, { l: 'Admin', v: 62 }, { l: 'Break', v: 22 }] } },
      { type: 'bar', title: 'Placements goal this week', caption: 'Hours per day against a 3 hour goal.', illustrative: true,
        data: { unit: 'h', max: 4, items: [{ l: 'Mon', v: 2.5, c: 3 }, { l: 'Tue', v: 3.2, c: 0 }, { l: 'Wed', v: 3.6, c: 0 }, { l: 'Thu', v: 1.8, c: 3 }, { l: 'Fri', v: 3.1, c: 0 }, { l: 'Sat', v: 3.9, c: 0 }, { l: 'Sun', v: 2.2, c: 3 }] } }
    ],
    decisions: [
      ['Local first', 'The data is my whole day. Only redacted text summaries ever leave the machine.'],
      ['Rules before AI', 'The numbers work offline and cost nothing. AI handles the leftovers.'],
      ['Small footprint', 'It should never be the reason the laptop feels slow. The README states a target for CPU and memory.']
    ],
    next: [
      'A packaged installer, so setup takes one click.',
      'Measure and publish the CPU and memory footprint.',
      'A Mac and Linux watcher.'
    ],
    stack: ['Python', 'SQLite', 'Groq', 'Chrome and Edge extension', 'local web dashboard'],
    gallery: [['assets/sanjaya-review.png', 'Review screen where you correct spans'], ['assets/sanjaya-insights.png', 'Insights screen']],
    sim: 'sanjaya',
    simTitle: 'Try the idea: raw windows to a journal',
    simIntro: 'Correct one unclear span and see the rules take over the next one.'
  },

  railway: {
    title: 'Railway Management System',
    tag: 'A ticket booking program built on a real train timetable',
    meta: 'Python, MySQL, pandas, matplotlib',
    img: 'assets/thumbs/railway.webp',
    imgAlt: 'Railway booking screens: train search, fare and berth, ticket with PNR.',
    repo: 'https://github.com/dsrivastava-py/RailwayManagementSystem',
    forWhom: 'Passengers and admins of a pretend railway',
    role: 'Database design and the whole program',
    problem: [
      'Imran needs a ticket from Delhi to Lucknow on Friday. He wants to type two stations and a day, see which trains run, and get a price and a berth that make sense for his age. I wanted to see how much of that I could model honestly, so I used a real timetable with more than 77,000 rows and built the full journey: sign up, search, book, pay, cancel.'
    ],
    person: { name: 'Imran', role: 'Passenger booking for Friday', line: 'Knows his two stations and the day, and wants a clear price and berth.' },
    before: 'A real timetable too large to read by hand.',
    after: 'Search, price, berth and a PNR in a few steps.',
    built: [
      ['Accounts', 'Sign up and login, with a password strength checker.'],
      ['Search', 'Trains by stations and day of week, over a real timetable.'],
      ['Booking', 'A PNR number, a price based on distance, and a berth chosen by age and gender.'],
      ['Payments and admin', 'UPI or card payment screens, cancellation, and admin tools.'],
      ['Reports', 'Charts of bookings with matplotlib.']
    ],
    how: [
      ['Register and log in', 'Details stored in MySQL.'],
      ['Search', 'Stations plus day of week against the timetable.'],
      ['Book', 'PNR, price, berth.'],
      ['Report', 'pandas over SQL tables, charted.']
    ],
    charts: [
      { type: 'line', title: 'Ticket price by distance', caption: 'The fare rule in the code: Rs 1.5 per kilometre.',
        data: { x: ['0', '500', '1000', '1500', '2000', '2500'], ticks: [0, 1, 2, 3, 4, 5], xTitle: 'Distance (km)', max: 4000, series: [{ name: 'Fare in Rs', v: [250, 750, 1500, 2250, 3000, 3750], area: true }] } },
      { type: 'bar', title: 'Trains running by weekday', caption: 'Distinct trains per day in the timetable (5,059 trains in total).',
        data: { items: [{ l: 'Mon', v: 1825 }, { l: 'Tue', v: 1828 }, { l: 'Wed', v: 1815 }, { l: 'Thu', v: 1825 }, { l: 'Fri', v: 1846, c: 1 }, { l: 'Sat', v: 1830 }, { l: 'Sun', v: 1786 }].map(x => Object.assign({ c: 3 }, x)) } }
    ],
    decisions: [
      ['Helpers in their own file', 'Fare, berth and graphs live in a separate module, so the menu code stays readable.'],
      ['A real timetable', 'It made the program feel true and gave me messy data to deal with.']
    ],
    next: [
      'A web front end for search and booking.',
      'Seat availability per coach, so a booking can sell out.',
      'Turn the program into a small API with a clean separation from the screens.'
    ],
    stack: ['Python', 'MySQL', 'pymysql', 'pandas', 'matplotlib', 'numpy'],
    sim: 'railway',
    simTitle: 'Try the idea: fare and berth',
    simIntro: 'The real rules from the code. Change the distance, age and the form details and see the ticket.'
  },

  retail: {
    title: 'ETL and Sales Forecast for a Retail Business',
    tag: 'From a messy sales log to a six-month forecast',
    meta: 'Python, pandas, statsmodels, Power BI',
    img: 'assets/thumbs/retail.webp',
    imgAlt: 'Monthly sales line chart with a seasonal forecast.',
    repo: 'https://github.com/dsrivastava-py/RetailSalesForecast',
    forWhom: 'A retail owner or planner who works in Power BI',
    role: 'Cleaning, modelling and hand-off (personal project)',
    problem: [
      'Neha owns three shops and wants to know what the next few months look like before she orders stock. Her sales sit in a long log with dates, regions and product codes, and she lives in Power BI, not in notebooks. This project cleans the log, rolls it up to months, finds the yearly pattern and hands her a forecast file that opens straight in her dashboard.'
    ],
    person: { name: 'Neha', role: 'Retail shop owner', line: 'Orders stock monthly and reads her numbers in Power BI.' },
    before: 'A long sales log that nobody reads.',
    after: 'A six-month forecast file she can drop into Power BI.',
    built: [
      ['A cleaning step', 'Over about 20,000 rows of date, sales, region and product code.'],
      ['Monthly and seasonal views', 'Monthly totals and a seasonal view by region.'],
      ['A seasonal model', 'SARIMAX with a 12-month season, forecasting six months.'],
      ['Hand-off files', 'A forecast CSV and chart saved for Power BI.']
    ],
    how: [
      ['Clean', 'Fix dates, types and gaps.'],
      ['Aggregate', 'Month by month, by region.'],
      ['Forecast', 'Seasonal model, six months ahead.'],
      ['Hand over', 'CSV and image for the dashboard.']
    ],
    charts: [
      { type: 'line', title: 'Monthly sales, Jan 2022 to Dec 2023', caption: 'Total of the cleaned sales log in the repo.',
        data: { k: true, x: ['Jan 22', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan 23', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], ticks: [0, 6, 12, 18, 23], min: 120000, max: 200000,
          series: [{ name: 'Sales', v: [173693, 146727, 176057, 167637, 163845, 165282, 166823, 175424, 169032, 167768, 156325, 160215, 174848, 148587, 167730, 161984, 165243, 169854, 176604, 170208, 163669, 179176, 166550, 168769], area: true }] } },
      { type: 'hbar', title: 'Sales by region', caption: 'Total units sold over two years, in thousands.',
        data: { max: 1200, items: [{ l: 'North', v: 1014, c: 0 }, { l: 'South', v: 1002, c: 3 }, { l: 'East', v: 997, c: 2 }, { l: 'West', v: 990, c: 1 }], unit: 'k' } }
    ],
    decisions: [
      ['A 12-month season', 'Retail repeats yearly, so the model should know that.'],
      ['Output for the tool the reader uses', 'A CSV Power BI can read beats a clever notebook nobody opens.']
    ],
    next: [
      'Add a backtest, so every forecast ships with an error range.',
      'Run it on a real shop\u2019s sales.',
      'Forecast by region and by product, not only in total.'
    ],
    stack: ['Python', 'pandas', 'statsmodels', 'matplotlib', 'joblib', 'Power BI'],
    sim: 'retail',
    simTitle: 'Try the idea: how much history is enough?',
    simIntro: 'Give the model one, two or three years and see how far off it is on months it has not seen.'
  },

  credit: {
    title: 'Credit Default Scorecard',
    tag: 'A score a credit officer can explain',
    meta: 'Python, scikit-learn, logistic regression',
    img: 'assets/thumbs/credit.webp',
    imgAlt: 'Credit scorecard with risk bands and an ROC curve.',
    repo: 'https://github.com/dsrivastava-py/CreditDefault',
    forWhom: 'Credit risk teams that need a transparent score',
    role: 'Modelling and risk bands',
    problem: [
      'Farah is a credit officer. When a customer is turned down, she has to say why, and "the model said so" is not an answer. She needs a score she can read aloud: which inputs push it up, which push it down, and a simple Low, Medium or High label her team can act on. I built that on the public UCI credit-card dataset of 30,000 customers with a plain logistic regression.'
    ],
    person: { name: 'Farah', role: 'Credit officer', line: 'Has to explain every decision to a customer and to an auditor.' },
    before: 'A black-box score nobody can explain.',
    after: 'A readable model with three risk bands.',
    built: [
      ['The model', 'Scaled features, logistic regression, an ROC curve and a classification report.'],
      ['Risk bands', 'Predicted probability cut into Low (under 0.3), Medium (0.3 to 0.6) and High (over 0.6).']
    ],
    how: [
      ['Load', 'The public file.'],
      ['Fit', 'Scaled logistic regression.'],
      ['Band', 'Probabilities into three risk bands.']
    ],
    charts: [
      { type: 'donut', title: 'Customers by risk band', caption: 'Scorecard output for 6,000 customers in the repo.',
        data: { pct: true, centre: '6,000', centreSub: 'customers', items: [{ l: 'Low', v: 5464, c: 2 }, { l: 'Medium', v: 536, c: 3 }, { l: 'High', v: 0, c: 1 }] } }
    ],
    decisions: [
      ['Logistic regression', 'You can read its coefficients aloud in a meeting.'],
      ['Bands, not a raw number', 'An operations team can act on "High". It cannot act on 0.4137.']
    ],
    next: [
      'Add repayment history, the strongest signal in this data, so the High band fills up with real risk.',
      'Calibrate the probabilities and pick cut-offs against a business cost.',
      'Write a one-page model note a credit officer can hand to an auditor.'
    ],
    stack: ['Python', 'pandas', 'scikit-learn', 'seaborn', 'matplotlib'],
    sim: 'credit',
    simTitle: 'Try the idea: what the model can see',
    simIntro: 'Switch what the model can see and move the cut-offs. Watch what the High band does.'
  }
};

/* Order shown in the Work section. */
window.CASE_ORDER = ['chanakya', 'debt', 'demand', 'rag', 'face', 'sanjaya', 'railway', 'retail', 'credit'];

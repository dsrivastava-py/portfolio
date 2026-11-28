/* ============================================================
   cases.js - Case-study content, one object per project.
   Rendered by casestudy.js into the modal. Open one with a hash
   link such as #case-debt. The simulation named in `sim` lives in
   js/sims/<sim>.js. Plain text only; casestudy.js escapes nothing
   because this is trusted, first-party copy.
   Voice rule: first person, plain, one honest limit per project.
   ============================================================ */
window.CASES = {

  chanakya: {
    title: 'ChanakyaOS',
    tag: 'A career operating system for students',
    meta: 'Next.js, Supabase, Groq (Llama 3.3)',
    img: 'assets/diagram-chanakya.svg',
    imgAlt: 'Diagram of ChanakyaOS: background and goals go in, readiness score, pathways, resume and LinkedIn tools come out.',
    repo: 'https://github.com/dsrivastava-py/ChanakyaOS',
    live: 'https://chanakya-os.vercel.app/',
    problem: [
      'Opportunities are not the scarce thing. Preparation is. A student in second year opens YouTube, finds ten different roadmaps, buys a certificate on impulse, writes a resume that an applicant tracking system throws out, and still cannot say what to do next week.',
      'I came to data from a commerce degree, so I know what it feels like to look at a field and not know where to start.'
    ],
    who: 'School students choosing a stream, undergraduates, MBAs changing direction, fresh graduates, and people moving from non-tech into tech. India first, and mobile first, because that is the phone most of them have.',
    built: [
      'A readiness score from 0 to 100 that shows where you stand and what is missing.',
      'Several realistic pathways for your background and budget, instead of one roadmap for everybody. Each moves through Foundation, Projects and Market Ready.',
      'A resume engine with a live PDF preview and suggestions that target applicant tracking systems.',
      'A LinkedIn optimiser: upload your export, get recruiter-style feedback and post ideas.',
      'An assistant, "Your Chanakya", that knows your profile and the pathway you picked.'
    ],
    how: [
      ['Read the person', 'Background, goal, hours per week and budget.'],
      ['Score and find gaps', 'A readiness number and a named list of what is missing.'],
      ['Build pathways', 'More than one route, because a Commerce student and a CS student should not get the same plan.'],
      ['Work the plan', 'Resume and LinkedIn tools, plus an assistant with context.']
    ],
    decisions: [
      ['Free tiers first', 'The users are students. Supabase, Vercel, Groq and Gemini all have free tiers, so the product can be free to start with and I can keep it running without a budget.'],
      ['Many paths, not one answer', 'The first draft produced one roadmap. It was confident and wrong for most people. Pathways let a person choose speed or depth.'],
      ['Guidance, not placement', 'I wrote down early that this app does not promise jobs. It helps you prepare. That line keeps the copy honest.']
    ],
    redo: [
      'The README lists goals, such as how many students it should reach. Those are targets, not results. There is no real-user data in the repo, and I will not pretend there is.',
      'It needs real students testing it, and screenshots from the live app. I am still collecting both.'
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
    img: 'assets/diagram-debt.svg',
    imgAlt: 'Diagram: loan snapshots, days-past-due buckets, roll rates, scoring, a calling list and a cost per recovery dashboard.',
    repo: 'https://github.com/dsrivastava-py/Debt_Collection_-_Recovery_Analytics-',
    problem: [
      'A collections team has a fixed monthly budget and far more overdue accounts than calls it can afford. If every overdue account is treated the same, money goes on people who were never going to pay, and the people who would have paid a week sooner get called late.',
      'So the question is not "who will default?". It is "whose call is worth its cost this month?".'
    ],
    who: 'Collection strategy managers and dialer operations teams in a bank or lending company.',
    built: [
      'A synthetic loan book of about 10,000 loans over six months, bucketed by days past due: Current, 1 to 30, 31 to 60, 61 to 90, 90 plus.',
      'Roll rates, which show how many accounts slide into a worse bucket next month.',
      'Three business metrics defined first: Recovery Rate, Cost Per Recovery and Contact Rate.',
      'A Random Forest to estimate each account\u2019s chance of paying, tested on later months than it trained on.',
      'A four-page Streamlit app (overview, exploration, model, strategy) and SQL views for the same metrics.'
    ],
    how: [
      ['Generate the book', 'A seeded generator makes loans, payments and delinquency.'],
      ['Bucket and measure', 'Days past due, roll rates, recovery rate, cost per recovery.'],
      ['Estimate who pays', 'A model trained on early months, tested on later ones.'],
      ['Spend a budget', 'Budget divided by cost per contact gives the number of calls. A rule decides whom to call.']
    ],
    decisions: [
      ['Cost per recovery, not accuracy', 'Collections managers think in rupees spent for rupees recovered. I defined that metric first and judged everything against it.'],
      ['Split by time, not at random', 'Training on January to April and testing on May and June copies how the model would be used. A random split would let it peek at the future.'],
      ['Drop fields that only exist after the fact', 'I removed cumulative and assigned-amount fields before training.']
    ],
    redo: [
      'The data is synthetic, and my generator hard-codes the behaviour: an account with no days past due pays with probability 0.9, one past 90 days pays with 0.1. A model on that mostly learns my generator.',
      'My first results looked near perfect. I want to be plain about this: that is a warning sign, not a win. When I read the code again, the features still included this month\u2019s days past due and penalties, and those are produced by the same payment event I was trying to predict. Cross-validation could not catch it, because the leak sits in every fold. So I do not quote that score anywhere.',
      'What I would redo: predict next month using only what was known at the end of this month, and compare against a simple rule baseline before claiming anything.',
      'The strategy page in the Streamlit app also uses a random number as its chance-to-pay. It is a layout for the decision, not the trained model. The simulation below is labelled for the same reason.'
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
    img: 'assets/diagram-demand.svg',
    imgAlt: 'Diagram: location points, density clustering, zone shapes, a map and generated ad rules.',
    repo: 'https://github.com/dsrivastava-py/Demand-Heatmap',
    problem: [
      'A small food business or delivery operator buys ads for a whole city and pays for views in places where nobody is asking for anything. Demand is local and it moves during the day.'
    ],
    who: 'Small advertisers, delivery and ride operators, and anyone planning for a neighbourhood.',
    built: [
      'Upload a CSV of locations, or run a live simulation in Delhi, Mumbai or Bangalore.',
      'DBSCAN clustering with the radius set in metres, default 200 m, so a marketer can reason about it.',
      'Each zone gets a shape, a centre, a count and an average demand score, drawn on a Folium map with a heat layer.',
      'A small assistant that answers questions like "which zones suit a dinner special?" from the zone summaries.',
      'Export to GeoJSON and CSV so an ad tool can use the zones.'
    ],
    how: [
      ['Collect points', 'Orders, searches or rides with a location.'],
      ['Cluster by density', 'Dense groups become zones. Scattered points become noise.'],
      ['Describe each zone', 'Size, centre, count, score.'],
      ['Turn zones into rules', 'Plain-language ad targeting, and files for ad tools.']
    ],
    decisions: [
      ['DBSCAN, not a fixed number of zones', 'Nobody knows how many hot spots exist, and the number changes by hour. Density clustering does not ask for it.'],
      ['Metres, not abstract units', 'A marketer understands "200 metres". They do not understand "epsilon 0.003".'],
      ['Load the AI models lazily', 'The first load of the language models takes minutes. The map should not wait for them.']
    ],
    redo: [
      'The time-weight slider in the app does nothing. I built a scaled time feature, but the clustering reads only location. I should either wire time in or remove the slider.',
      'The live mode uses random points, so the zones you see there are accidents. Real structure shows up only with uploaded data.',
      'I no longer quote the click-through improvement I once wrote on my resume for this project. There was no experiment behind it.'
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
    img: 'assets/diagram-rag.svg',
    imgAlt: 'Diagram: video to audio, Whisper transcript, embeddings, similarity search and a local language model answer.',
    repo: 'https://github.com/dsrivastava-py/RagTeachingAssistant',
    problem: [
      'A long course video is hard to search. You know what you want to learn, and you do not know which of eighteen videos covers it or at what minute.',
      'I built and tried it on the first eighteen videos of the Sigma Web Development course from Code With Harry.'
    ],
    who: 'Anyone learning from a long video series. The same code works for any set of videos.',
    built: [
      'A pipeline that turns videos into audio, then into English text with timestamps. The audio is in Hindi.',
      'Embeddings for every chunk of transcript, saved to disk.',
      'A search step that finds the three chunks closest to your question.',
      'A prompt that asks a local model to answer like a person, name the video and the timestamp, and refuse questions that are not about the course.'
    ],
    how: [
      ['Video to audio', 'ffmpeg.'],
      ['Audio to text', 'Whisper large-v3 translates Hindi to English with timestamps.'],
      ['Text to vectors', 'bge-m3 through Ollama.'],
      ['Search and answer', 'Cosine similarity picks three chunks, llama3.2 writes the reply.']
    ],
    decisions: [
      ['Everything runs on my machine', 'No API bill and no data leaving the laptop. The price is speed and a good GPU for Whisper.'],
      ['Translate into one language first', 'Searching in a single language keeps retrieval simple.'],
      ['Teach the model to say no', 'If the question is not about the course, the prompt tells it so. A confident wrong answer is worse than none.']
    ],
    redo: [
      'There is no way to measure answer quality yet. I have only my own eyes.',
      'I suspect a bug in the embedding step: it seems to store the whole list of vectors on every chunk instead of that chunk\u2019s own. I would test retrieval properly before trusting it.',
      'It is a command line tool. A learner needs a page, not a terminal.'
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
    img: 'assets/diagram-face.svg',
    imgAlt: 'Diagram: video frames, face detection, tracker with IDs, face recognition and an attendance file.',
    repo: 'https://github.com/dsrivastava-py/FaceDetectionAttendanceSystem',
    problem: [
      'Calling the roll takes class time and is easy to fake. A simple face counter fixes the first problem and creates another one: it counts the same person again every time they turn their head.'
    ],
    who: 'Classrooms, events and small offices.',
    built: [
      'A face detector (YOLOv8n-face) with a confidence floor and a minimum box size, to ignore noise.',
      'My own centroid tracker that gives each face a lasting ID and predicts where it will be next frame.',
      'A matching step that assigns detections to IDs, so two people crossing do not swap numbers.',
      'FaceNet recognition against photos of known people, with a cache so someone who leaves and returns within a minute keeps their label.',
      'A background thread that writes the attendance file, so the video never stutters.'
    ],
    how: [
      ['Detect', 'Find faces in each frame.'],
      ['Track', 'Keep an ID for each face through gaps.'],
      ['Recognise', 'Known or unknown, by comparing embeddings.'],
      ['Record', 'Write the CSV and face crops on a separate thread.']
    ],
    decisions: [
      ['Simple tracker over DeepSORT', 'For clear, front-facing faces it is lighter and I can explain every line.'],
      ['Skip frames, predict between them', 'Less GPU work, using velocity to guess the position in between.'],
      ['Crop before drawing', 'Reference images stay clean because boxes are drawn after the crop.']
    ],
    redo: [
      'The README says PyQt5 and some defaults that the code does not use. The code uses Tkinter and different numbers. The code is the truth, and I should fix the README.',
      'I never measured accuracy, and I never tested crowds or bad light.',
      'It watches faces, so consent and privacy matter. The project does not handle that yet, and any real use should start there.'
    ],
    stack: ['Python', 'YOLOv8', 'OpenCV', 'facenet-pytorch', 'SciPy', 'PyTorch', 'Tkinter', 'threading'],
    sim: 'face',
    simTitle: 'Try the idea: why counting frames is wrong',
    simIntro: 'Four people, a few brief disappearances. Compare a naive counter with a tracker, and change how forgiving the tracker is.'
  },

  sanjaya: {
    title: 'Project Sanjaya',
    tag: 'A diary that writes itself',
    meta: 'Python, local dashboard, Groq, browser extension',
    img: 'assets/sanjaya-today.png',
    imgAlt: 'Screenshot of the Sanjaya dashboard showing the day so far.',
    repo: 'https://github.com/dsrivastava-py/project-sanjaya',
    problem: [
      'Time trackers want you to start a timer and tag a task. Most people forget. By evening nobody can say where the day went, and that matters when you are preparing for placements and have a daily goal.'
    ],
    who: 'Students and professionals on Windows who want to see their real day without managing a tracker.',
    built: [
      'A small background program that notes the foreground window every few seconds and merges the noise into spans. It respects idle and lock.',
      'Rules that file spans instantly. Only unclear spans go to a language model, and at night it writes a journal.',
      'A browser extension that reads the page title, so a tutorial counts as learning and not as "YouTube".',
      'A local dashboard with goals and streaks, for example 3 hours of placements a day.'
    ],
    how: [
      ['Watch', 'Window and idle state, locally.'],
      ['Rules first', 'Obvious spans are filed with no AI.'],
      ['Ask only when unsure', 'Unclear spans are redacted, then classified.'],
      ['Learn from corrections', 'Fix a span once and it becomes a rule.']
    ],
    decisions: [
      ['Local first', 'The data is my whole day. Only redacted text summaries ever leave the machine.'],
      ['Rules before AI', 'The numbers work offline and cost nothing. AI handles the leftovers.'],
      ['Small footprint', 'It should never be the reason the laptop feels slow. The README states a target for CPU and memory.']
    ],
    redo: [
      'Windows only, and it needs a Groq key.',
      'The CPU and memory figures in the README are targets. I have not measured them in a way I can show.',
      'The extension has to be installed by hand.'
    ],
    stack: ['Python', 'SQLite', 'Groq', 'Chrome and Edge extension', 'local web dashboard'],
    gallery: [['assets/sanjaya-review.png', 'Review screen where you correct spans'], ['assets/sanjaya-insights.png', 'Insights screen']],
    sim: 'sanjaya',
    simTitle: 'Try the idea: raw windows to a journal',
    simIntro: 'Correct one unclear span and see the rules take over the next one.'
  },

  railway: {
    title: 'Railway Management System',
    tag: 'Where I started: a ticket booking program in Class XII',
    meta: 'Python, MySQL, pandas, matplotlib',
    img: 'assets/diagram-railway.svg',
    imgAlt: 'Diagram: sign up, log in, search trains, book, pay, cancel, with a MySQL database behind it.',
    repo: 'https://github.com/dsrivastava-py/RailwayManagementSystem',
    problem: [
      'A school computer science project: model what a railway booking system does, from signing up to cancelling a ticket. I wanted it to behave like the real thing, so I used a real train schedule.'
    ],
    who: 'Passengers and admins in a pretend railway.',
    built: [
      'Sign up and login, with a password strength checker.',
      'Train search by stations and day of week, over a real timetable.',
      'Booking with a PNR number, a price based on distance, and a berth chosen by age and gender.',
      'UPI or card payment screens, cancellation, and admin tools.',
      'Charts of bookings with matplotlib.'
    ],
    how: [
      ['Register and log in', 'Details stored in MySQL.'],
      ['Search', 'Stations plus day of week against the timetable.'],
      ['Book', 'PNR, price, berth.'],
      ['Report', 'pandas over SQL tables, charted.']
    ],
    decisions: [
      ['Helpers in their own file', 'Fare, berth and graphs live in a separate module, so the menu code stays readable.'],
      ['A real timetable', 'It made the program feel true and gave me messy data to deal with.']
    ],
    redo: [
      'I built SQL queries by joining strings, which allows SQL injection. I would use parameters.',
      'Passwords were stored as plain text. I would hash them.',
      'The public repo includes sample data files. Those should be cleaned of anything personal.',
      'The berth function gives no berth for a gender other than the two it lists. That is a design bug, not just a code bug.'
    ],
    stack: ['Python', 'MySQL', 'pymysql', 'pandas', 'matplotlib', 'numpy'],
    sim: 'railway',
    simTitle: 'Try the idea: fare, berth and the query I would fix',
    simIntro: 'The real rules from the code, and a look at the mistake I would not repeat.'
  },

  retail: {
    title: 'ETL and Sales Forecast for a Retail Business',
    tag: 'From a messy sales log to a six-month forecast',
    meta: 'Python, pandas, statsmodels, Power BI',
    img: 'assets/diagram-retail.svg',
    imgAlt: 'Diagram: raw sales, cleaning, monthly totals, seasonal model, forecast file for Power BI.',
    repo: 'https://github.com/dsrivastava-py/RetailSalesForecast',
    problem: [
      'A retailer wants to know what the next few months look like and where seasons hit hardest by region. The sales sit in a long log, not in anything a decision-maker reads.'
    ],
    who: 'A retail owner or planner who works in Power BI. This is a personal project, not client work.',
    built: [
      'A cleaning step over about 20,000 rows of date, sales, region and product code.',
      'Monthly totals and a seasonal view by region.',
      'A seasonal model (SARIMAX with a 12-month season) forecasting six months.',
      'A forecast file and chart saved for Power BI.'
    ],
    how: [
      ['Clean', 'Fix dates, types and gaps.'],
      ['Aggregate', 'Month by month, by region.'],
      ['Forecast', 'Seasonal model, six months ahead.'],
      ['Hand over', 'CSV and image for the dashboard.']
    ],
    decisions: [
      ['A 12-month season', 'Retail repeats yearly, so the model should know that.'],
      ['Output for the tool the reader uses', 'A CSV Power BI can read beats a clever notebook nobody opens.']
    ],
    redo: [
      'The readme once claimed a percentage accuracy. The code never computes one: there is no held-out test and no error measure. I removed that claim from my story.',
      'The sales look synthetic, so treat this as a method demonstration.',
      'The first thing I would add is a backtest, so the forecast comes with an honest error.'
    ],
    stack: ['Python', 'pandas', 'statsmodels', 'matplotlib', 'joblib', 'Power BI'],
    sim: 'retail',
    simTitle: 'Try the idea: how much history is enough?',
    simIntro: 'Give the model one, two or three years and see how wrong it is on months it has not seen.'
  },

  credit: {
    title: 'Credit Default Scorecard',
    tag: 'What a model learns when I give it too little',
    meta: 'Python, scikit-learn, logistic regression',
    img: 'assets/diagram-credit.svg',
    imgAlt: 'Diagram: borrower data, scaling, logistic regression, probability bands.',
    repo: 'https://github.com/dsrivastava-py/CreditDefault',
    problem: [
      'Lenders need a score they can explain to a credit officer, not a black box. I took the public credit-card default data from UCI (30,000 customers) and tried a plain logistic regression.'
    ],
    who: 'Credit risk teams that need a transparent score.',
    built: [
      'Scaled features, logistic regression, an ROC curve and a classification report.',
      'Predicted probability cut into Low (under 0.3), Medium (0.3 to 0.6) and High (over 0.6) bands.'
    ],
    how: [
      ['Load', 'The public file.'],
      ['Fit', 'Scaled logistic regression.'],
      ['Band', 'Probabilities into three risk bands.']
    ],
    decisions: [
      ['Logistic regression', 'You can read its coefficients aloud in a meeting.'],
      ['Bands, not a raw number', 'An operations team can act on "High". It cannot act on 0.4137.']
    ],
    redo: [
      'I used only two features: credit limit and last month\u2019s bill. I left out repayment history, the strongest signal in this data.',
      'My saved scorecard has 5,464 people in Low, 536 in Medium and none in High. A band that nobody falls into says nothing.',
      'I learned that a model is only as good as the signal I hand it, and that my output files should have shown me that sooner.'
    ],
    stack: ['Python', 'pandas', 'scikit-learn', 'seaborn', 'matplotlib'],
    sim: 'credit',
    simTitle: 'Try the idea: two features against the whole story',
    simIntro: 'Switch what the model can see and move the cut-offs. Watch what the High band does.'
  }
};

/* Order shown in the Work section. */
window.CASE_ORDER = ['chanakya', 'debt', 'demand', 'rag', 'face', 'sanjaya', 'railway', 'retail', 'credit'];

// All site content in one place. Every fact here comes from Prajwal's resume, LinkedIn, repos or his own messages.
window.PS = {
  name: 'Prajwal Skanda S',
  role: 'AI Engineer',
  company: 'MS Clinical Research',
  city: 'Bengaluru',
  email: 'prajwalskandas.31@gmail.com',
  links: {
    linkedin: 'https://www.linkedin.com/in/prajwalskandas',
    github: 'https://github.com/prajwalskandas31-sudo',
    youtube: 'https://www.youtube.com/@TechWithPrajwalAI',
    notes: 'https://chipped-willow-4a2.notion.site/AI-Engineering-Course-Tech-with-Prajwal-4056f1ed006e819e88c5c3d15d1b2e0c',
    course: 'https://github.com/prajwalskandas31-sudo/ai-engineering-course'
  },
  stories: [
    {t:'Friday brief, Monday delivery.', d:'A client requirement landed on a Friday, with discussions set for the next week. I took ownership of understanding, building and testing it over the weekend, and delivered it by Monday afternoon.', s:'CGI, 2026'},
    {t:'"How does this make someone\'s work easier?"', d:'A visitor asked me that at CGI Elevate\'s Innovation Showcase. It changed every conversation after it: I started with the business problem, and the model came last.', s:'CGI Elevate, 2026'},
    {t:'The bug that looked like success.', d:'On a client site, the UI looked perfect while the API was never reached and the page quietly served fallback data. A working-looking interface isn\'t a working system.', s:'pradeepnadig.in'},
    {t:'Making the case for leadership.', d:'One backlog would have ruled me out of my college\'s Best Leadership Award. I argued to the Principal that leadership and marks are different contributions. The award was revived, and it has continued since.', s:'SVIT, 2024'}
  ],
  impact: [
    {v:'2 hrs → 5 min', l:'AI evaluation and refinement pipeline', c:'US finance client'},
    {v:'40 hrs → 10 hrs', l:'Multi-agent financial workflow', c:'US banking client'},
    {v:'12 hrs → 10 min', l:'ETL configuration from Excel inputs', c:'US finance client'},
    {v:'30–40%', l:'Higher QA productivity', c:'AI test generator, many clients'}
  ],
  flagship: {
    t:'Astra Voice', kick:'Scaler × Wispr Flow finalist', big:'5', bigl:'Indian languages, one recorded KYC call',
    video:'https://youtu.be/8fEvanm3GhU',
    problem:'Customers of small brokers on keypad phones sign their documents but can\'t finish app or video KYC.',
    built:'A voice agent that calls them in Kannada, Hindi, Tamil, Telugu or English, takes recorded consent, verifies identity with date of birth and an SMS code, reads back details, captures spoken corrections and leaves a tamper-evident, audit-ready record.',
    part:'Product owner for Team Astra. I built the first pipeline; Jayakumar Teerth built out the product, demo and deck; Reshma tested it.',
    stops:['Recorded consent','Date of birth + SMS code','Read-back and spoken corrections','Tamper-evident call record'],
    stack:['Sarvam AI','STT / TTS','Telephony','Docker']
  },
  projects: [
    {t:'Sahayak', k:'Tipstat Memory Hack 2026', one:'5-stage memory', d:'Long-term memory for a personal assistant. It reads a person\'s history one message at a time, keeps what matters with its source, updates facts when they change, forgets on request and acts through app tools. Instruction-like text is blocked and logged.', stack:['Python','Memory pipeline','Injection guard','Docker'], links:[['Code','https://github.com/prajwalskandas31-sudo/tipstat-hackathon']]},
    {t:'Voice agent with a 3D avatar', k:'Voice AI', one:'< 2 s replies', d:'A real-time voice agent with a live 3D digital human, retrieval and database tools, shown as a clinic that books appointments by voice. Cut manual workload by about 70%.', stack:['LiveKit','Llama 3.3 on Groq','Deepgram','Cartesia','Whisper','LangChain','RAG / FAISS'], links:[['Code','https://github.com/prajwalskandas31-sudo/Custom---Voice-Agents'],['Demo','https://www.linkedin.com/feed/update/urn:li:activity:7431684265400107009/']]},
    {t:'AI document comparison', k:'Enterprise · CGI', one:'−60% review effort', d:'An enterprise platform that compares documents through OCR, text, visual and semantic pipelines. I owned it end to end, from pipeline design to client demos and roadmap.', stack:['FastAPI','Next.js','Redis / RQ','Docker','LLMs'], links:[]},
    {t:'AI lead generation engine', k:'Automation', one:'1 click', d:'Give it an industry and it finds companies, analyses each with an LLM, and returns insights, a suggested AI solution, a personalised cold email and a success score, delivered to the UI, Telegram and Google Sheets.', stack:['FastAPI','Next.js','Gemini','Telegram','Sheets'], links:[['Demo','https://www.linkedin.com/feed/update/urn:li:activity:7448003044107030528/']]}
  ],
  more: [
    ['Enterprise AI agent','Structured reasoning, human approval before every action, full audit trail.','https://github.com/prajwalskandas31-sudo/enterprise-ai-agent'],
    ['Enterprise RAG + Snowflake Cortex','Routes document questions to local RAG and analytics questions to Cortex Analyst. Built for my SVIT workshop.','https://prajwalskandas31-sudo.github.io/enterprise-knowledge-intelligence-rag-poc/'],
    ['AI test generation (CGI)','Test cases and scripts for any framework, plus an MCP generator that turns plain English into Playwright scripts.',''],
    ['Offline-first task app','Flutter Android app with local SQLite, a FastAPI backend and an idempotent sync engine.','https://github.com/prajwalskandas31-sudo/Tasker'],
    ['Marathon Athlete Hub','Finds races near you by live scraping, then an AI coach builds a training plan.',''],
    ['pradeepnadig.in','Portfolio and e-commerce from scratch: Razorpay-verified bookings, WhatsApp and calendar automation, moved from Supabase to PostgreSQL.','https://pradeepnadig.in']
  ],
  client: [
    ['CRM platform','Leads, clients and follow-ups in one place for a growing business.'],
    ['Online exam platform','Computer-based MCQ tests in the style of GATE, AFCAT and NEET, for coaching institutes.'],
    ['Business suite','Invoicing and operations for a small firm, with government-portal e-invoices for bills above ₹50,000.']
  ],
  roles: [
    {when:'Dec 2026 – now', dur:'current', org:'MS Clinical Research', title:'AI Engineer, founding AI engineering team', pts:['Building the company\'s AI engineering branch from scratch, as one of its first two engineers.','Internal AI tools first, then AI products for the company\'s clients.']},
    {when:'Feb 2025 – Nov 2026', dur:'1 yr 10 mos', org:'CGI, Bengaluru', title:'Associate Software Engineer, Enterprise Generative AI and Automation', pts:['Owned an enterprise AI document comparison platform end to end.','Architected a multi-agent, LLM-to-LLM workflow for a US bank and an evaluation pipeline for a US finance client.','Built a framework-agnostic AI test generator and an MCP-based Playwright script generator.','Chose between GPT and Claude on Azure AI Foundry and AWS Bedrock by accuracy, latency and cost.','De facto product owner across three AI platforms; represented them at Leadership Connect 2025, CGI Elevate 2026 and Envision 2026.']},
    {when:'Oct 2024 – Jan 2025', dur:'4 mos', org:'Birrd.in', title:'Lead Robotics and Drones Instructor, R&D', pts:['Led R&D on IoT-integrated robots with C-based control logic; cut latency about 30%.','Automated drone flight tests and firmware regression testing; raised reliability about 40%.']},
    {when:'Dec 2023 – Sep 2024', dur:'10 mos', org:'L2M Rail (Lab To Market Innovations)', title:'GUI Trainee, then Full Stack Engineer Trainee, for Indian Railways', pts:['REST APIs in Python and Django, 25% faster; validation that cut data-entry errors 60%.','Automated maintenance, monitoring and reports: 70% faster reporting, half the deployment downtime.']},
    {when:'Graduated 2024', dur:'CGPA 7.98', org:'Sai Vidya Institute of Technology, VTU', title:'B.E. in Computer Science and Engineering', pts:['Best Leadership Award at graduation; KSCST finalist for an IoT smart street-light project.','First place in debate at VTU Fest 2023; student coordinator of Sanchalana.']}
  ],
  awards: [
    ['Gold Award, India','Aug 2026','presented by Director Jayalatha Ramachandran, for AI PoCs, solution design and client engagements'],
    ['Above and Beyond','May 2026','client demos alongside GenAI delivery'],
    ['Value Creation','Mar 2026','AI-for-SDLC demo to a banking client'],
    ['Bronze Award, India and APAC','Jan 2026','new GenAI capabilities for client projects'],
    ['Above and Beyond','Aug 2025','Leadership Connect demo'],
    ['Value Creation','Apr 2025','automation and AI PoCs']
  ],
  modules: [['Introduction to AI','-2_q49Xxyb0'],['Python for AI','SdVAD0FXuc0'],['Mathematics for AI','gZUAf8GmgVU'],['Data preprocessing','5-h73M0xLa4'],['ML fundamentals','naQZIG0OpoM'],['Supervised learning','8YGORPOnwok'],['Unsupervised learning','8O3KSImIT3I'],['Deep learning','8Kg_Vb9_B-o'],['Computer vision','Xvz0lXLAjP8'],['NLP','HyokrRFsnIA']],
  svit: [
    ['Snowflake Cortex AI workshop','workshop','From how LLMs work to a hands-on half on a POC I built that runs every database AI use case without a Snowflake subscription.'],
    ['Hackathon judge','Oct 2025','Internal judge for Smart India Hackathon and the SVIT internal hackathon.'],
    ['Weekend with Alumni','Mar 2026','What really happens between graduation and a stable career.'],
    ['AI Ignition','2026','How AI and prompt engineering work, for the 2026 first-year batch.'],
    ['Talk to the 2026 freshers','2026','On stage, as an alumnus: using college well and building a career from day one.']
  ],
  next: [
    ['Scaler finale','13 Dec 2026','confirmed','Team Astra presents Astra Voice at the Scaler × Wispr Flow finale.'],
    ['RAG, measured','TBA','planned','A focused RAG app scored with RAGAS.'],
    ['Small models','TBA','planned','Fine-tune a small language model, then train one from scratch.'],
    ['An analyst agent','TBA','planned','Tracks geopolitics, economy, defence and space, with guardrails and evals.']
  ],
  life: [['Singer','A vocalist first, long before any code.'],['Running','Training for the Times Marathon, Bengaluru, Dec 2026.'],['Martial arts','Starting MMA from scratch.'],['Ex-NCC cadet','Still drawn to service and discipline.']]
};
window.PS.esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

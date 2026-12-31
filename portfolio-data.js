const galleries = {
  "apexplanet-software": [
    "media/assets/experience/apexplanet-software/images/01.webp"
  ],
  "bharat-space-education-research-centre": [
    "media/assets/experience/bharat-space-education-research-centre/images/01.webp"
  ],
  "codec-technologies-india": [
    "media/assets/experience/codec-technologies-india/images/01.webp"
  ],
  "elevate-labs": [
    "media/assets/experience/elevate-labs/images/01.webp"
  ],
  "future-interns": [
    "media/assets/experience/future-interns/images/01.webp"
  ],
  "inamigos-foundation": [
    "media/assets/experience/inamigos-foundation/images/01.webp"
  ],
  "india-space-week": [
    "media/assets/experience/india-space-week/images/01.webp"
  ],
  "lohia-corp-limited": [
    "media/assets/experience/lohia-corp-limited/images/01.webp",
    "media/assets/experience/lohia-corp-limited/images/02.webp"
  ],
  "redynox": [
    "media/assets/experience/redynox/images/01.webp"
  ],
  "thaejus-aerodyne": [
    "media/assets/experience/thaejus-aerodyne/images/01.webp"
  ],
  "yhills": [
    "media/assets/experience/yhills/images/01.webp"
  ],
  "ai-sales-forecasting": [
    "media/assets/projects/ai-sales-forecasting/01.webp",
    "media/assets/projects/ai-sales-forecasting/02.webp"
  ],
  "ai-study-planner": [
    "media/assets/projects/ai-study-planner/01.webp",
    "media/assets/projects/ai-study-planner/02.webp",
    "media/assets/projects/ai-study-planner/03.webp",
    "media/assets/projects/ai-study-planner/04.webp",
    "media/assets/projects/ai-study-planner/05.webp",
    "media/assets/projects/ai-study-planner/06.webp"
  ],
  "automated-vehicle-arduino": [
    "media/assets/projects/automated-vehicle-arduino/01.webp",
    "media/assets/projects/automated-vehicle-arduino/02.webp",
    "media/assets/projects/automated-vehicle-arduino/03.webp",
    "media/assets/projects/automated-vehicle-arduino/04.webp"
  ],
  "autonomous-hackathon": [
    "media/assets/projects/autonomous-hackathon/01.webp",
    "media/assets/projects/autonomous-hackathon/02.webp",
    "media/assets/projects/autonomous-hackathon/03.webp"
  ],
  "breast-cancer-classification": [
    "media/assets/projects/breast-cancer-classification/01.webp",
    "media/assets/projects/breast-cancer-classification/02.webp",
    "media/assets/projects/breast-cancer-classification/03.webp",
    "media/assets/projects/breast-cancer-classification/04.webp"
  ],
  "chatbot": [
    "media/assets/projects/chatbot/01.webp"
  ],
  "churn-prediction": [
    "media/assets/projects/churn-prediction/01.webp",
    "media/assets/projects/churn-prediction/02.webp",
    "media/assets/projects/churn-prediction/03.webp",
    "media/assets/projects/churn-prediction/04.webp"
  ],
  "college-web-scraping": [
    "media/assets/projects/college-web-scraping/02.webp",
    "media/assets/projects/college-web-scraping/03.webp",
    "media/assets/projects/college-web-scraping/04.webp",
    "media/assets/projects/college-web-scraping/05.webp",
    "media/assets/projects/college-web-scraping/06.webp"
  ],
  "cybersecurity-lab-work": [
    "media/assets/projects/cybersecurity-lab-work/01.webp",
    "media/assets/projects/cybersecurity-lab-work/02.webp",
    "media/assets/projects/cybersecurity-lab-work/03.webp"
  ],
  "fake-news-detection": [
    "media/assets/projects/fake-news-detection/01.webp",
    "media/assets/projects/fake-news-detection/02.webp",
    "media/assets/projects/fake-news-detection/03.webp"
  ],
  "hero-predictive-maintenance": [
    "media/assets/projects/hero-predictive-maintenance/02.webp",
    "media/assets/projects/hero-predictive-maintenance/03.webp",
    "media/assets/projects/hero-predictive-maintenance/04.webp",
    "media/assets/projects/hero-predictive-maintenance/05.webp",
    "media/assets/projects/hero-predictive-maintenance/06.webp"
  ],
  "home-automation": [
    "media/assets/projects/home-automation/01.webp",
    "media/assets/projects/home-automation/02.webp"
  ],
  "smart-photo-frame": [
    "media/assets/projects/smart-photo-frame/01.webp",
    "media/assets/projects/smart-photo-frame/02.webp",
    "media/assets/projects/smart-photo-frame/03.webp"
  ],
  "stock-predictor": [
    "media/assets/projects/stock-predictor/02.webp",
    "media/assets/projects/stock-predictor/03.webp"
  ],
  "tail-sitting-vtol": [
    "media/assets/projects/tail-sitting-vtol/01.webp",
    "media/assets/projects/tail-sitting-vtol/02.webp",
    "media/assets/projects/tail-sitting-vtol/03.webp",
    "media/assets/projects/tail-sitting-vtol/04.webp",
    "media/assets/projects/tail-sitting-vtol/05.webp",
    "media/assets/projects/tail-sitting-vtol/06.webp",
    "media/assets/projects/tail-sitting-vtol/07.webp",
    "media/assets/projects/tail-sitting-vtol/08.webp"
  ]
};
        const PROJECTS = [
            {
                slug: 'breast-cancer-classification', domain: 'ai', category: 'AI / Healthcare ML', status: 'Completed',
                github: 'https://github.com/suyashshukla911/Breast_Cancer_Prediction',
                title: 'Breast Cancer Classification', desc: 'A supervised machine learning project classifying tumor samples as benign or malignant using a Support Vector Machine (SVM), developed during the Elevate Labs AI/ML internship.',
                tags: ['Python', 'SVM', 'Scikit-learn', 'Feature Engineering'],
                overview: 'A supervised machine learning project classifying tumor samples as benign or malignant using a Support Vector Machine (SVM), developed during the Elevate Labs AI/ML internship.',
                why: 'To explore supervised classification, model evaluation and SVM decision boundaries using a real-world diagnostic dataset.',
                architecture: 'Diagnostic feature data is cleaned, preprocessed and scaled before being passed to an SVM classifier. The trained model is evaluated on a held-out test set using multiple classification metrics.',
                tech: 'Python, Pandas, NumPy, Scikit-learn and Matplotlib.',
                challenges: 'Selecting suitable kernel and regularization parameters, while understanding why metrics such as precision, recall and F1-score can provide more insight than accuracy alone.',
                results: 'Built and evaluated a functional SVM classification pipeline, measuring its performance across standard classification metrics.',
                learnings: 'Learned how preprocessing, hyperparameter selection and evaluation metrics influence classification performance — particularly when working with datasets where different types of errors have different implications.',
                images: galleries['breast-cancer-classification']
            },
            {
                slug: 'churn-prediction', domain: 'ai', category: 'AI / Classification', status: 'Completed',
                github: 'https://github.com/suyashshukla911/Churn_Prediction_System',
                title: 'Churn Prediction', desc: 'A supervised machine learning project predicting customer churn from account information and behavioural patterns, with a focus on classification and class-imbalance-aware evaluation.',
                tags: ['Python', 'Classification', 'Scikit-learn'],
                overview: 'A supervised machine learning project predicting customer churn from account information and behavioural patterns, with a focus on classification and class-imbalance-aware evaluation.',
                why: 'To explore an applied machine learning problem where predictions can support customer-retention decisions and demonstrate how model evaluation changes when the target class is relatively rare.',
                architecture: 'Raw customer and usage data is cleaned and transformed into relevant features before being passed through a classification pipeline. The trained model is evaluated on unseen test data.',
                tech: 'Python, Pandas and Scikit-learn.',
                challenges: 'Handling class imbalance and selecting evaluation metrics that provide meaningful insight into the model\'s ability to identify customers who are likely to churn.',
                results: 'Built a functional baseline classification model and evaluated its performance using metrics beyond simple accuracy.',
                learnings: 'Learned how class distribution affects model evaluation and why precision, recall and F1-score can provide a more useful view of performance than accuracy alone.',
                images: galleries['churn-prediction']
            },
            {
                slug: 'tail-sitting-vtol',
                github: 'https://github.com/suyashshukla911/Vtol_Bserc',
                domain: 'ai',
                category: 'Aerospace · Simulation & Control',
                status: 'Completed',
                title: 'Tail-Sitting VTOL UAV Simulation',
                desc: 'I simulated a tail-sitting UAV in Python to study how a controller responds to wind and sensor inputs across mission phases.',
                tags: [
                    'Python',
                    'e-VTOL',
                    'UAV Systems',
                    'Flight Dynamics',
                    'Control Systems',
                    'Finite State Machines',
                    'Simulation',
                    'Aerospace'
                ],
                overview: 'I simulated a tail-sitting UAV in Python to study how a controller responds to wind and sensor inputs across mission phases.',
                why: 'To explore how an e-VTOL aircraft can maintain stable flight while transitioning between different flight regimes, using simulation to study control behaviour before physical implementation.',
                architecture: 'The system combines a vehicle dynamics model, closed-loop controller, sensor and wind disturbance models, mission manager and flight-data logging framework. The mission manager controls flight phases while the controller generates throttle and pitch commands from vehicle-state errors.',
                tech: 'Python, flight dynamics modelling, control systems, finite state machines, sensor modelling, wind disturbance modelling, CSV/XFL flight logging.',
                challenges: 'Modelling the interaction between altitude, velocity, pitch and thrust, while accounting for wind disturbances, sensor noise, actuator limits and changing mission states.',
                results: 'The repository includes two CSV flight logs for reviewing simulated behavior. These are simulation outputs, not flight tests.',
                learnings: 'Learned how flight dynamics, feedback control, mission-level logic and simulation data come together in an autonomous aerospace system, and how simulation can be used to test control behaviour before hardware implementation.',
                images: galleries['tail-sitting-vtol']
            },
            {
                slug: 'fake-news-detection', domain: 'ai', category: 'AI / NLP', status: 'Completed',
                github: 'https://github.com/suyashshukla911/Fake-News-Detection-ML',
                title: 'Fake News Detection', desc: 'A text classification system that identifies likely fake news articles using natural language processing and supervised machine learning, developed during my AI & Machine Learning internship at Elevate Labs.',
                tags: ['Python', 'NLP', 'TF-IDF', 'Logistic Regression', 'Scikit-learn'],
                overview: 'A text classification system that identifies likely fake news articles using natural language processing and supervised machine learning, developed during my AI & Machine Learning internship at Elevate Labs.',
                why: 'To apply NLP fundamentals to a real-world text classification problem and explore how effective a classical machine learning pipeline can be for detecting patterns in news content.',
                architecture: 'Article text is cleaned and preprocessed, transformed into TF-IDF features, and passed to a Logistic Regression classifier trained on labelled real and fake news data.',
                tech: 'Python, Pandas, NumPy, Scikit-learn, NLTK and TF-IDF vectorization.',
                challenges: 'Reducing noise from stopwords, punctuation and inconsistent text formatting while preserving features that contribute meaningful information to the classification task.',
                results: 'Evaluated the classifier on a held-out test split.',
                learnings: 'Learned how text preprocessing, TF-IDF feature engineering and classical classification algorithms can work together effectively for well-defined NLP tasks.',
                images: galleries['fake-news-detection']
            },
            {
                slug: 'hero-predictive-maintenance',
                github: 'https://github.com/suyashshukla911/Ola_Predictive_Maintenance',
                domain: 'ai',
                category: 'AI / Predictive Maintenance',
                status: 'Completed',
                title: 'Ola Predictive Maintenance',
                desc: 'I built a fleet dashboard prototype that connects vehicle telemetry to service decisions through FastAPI and SQLite.',
                tags: ['Python', 'Machine Learning', 'FastAPI', 'SQLite', 'AI Chatbot', 'Predictive Maintenance'],
                overview: 'I built a fleet dashboard prototype that connects vehicle telemetry to service decisions through FastAPI and SQLite.',
                why: 'To explore how AI can shift vehicle maintenance from a reactive process to a proactive approach by identifying potential failure patterns from telemetry data.',
                architecture: 'Vehicle telemetry such as engine temperature, battery voltage, vibration and speed is processed through a machine learning risk-prediction pipeline. FastAPI connects the prediction system with a fleet dashboard, database and chatbot interface.',
                tech: 'Python, Pandas, NumPy, Scikit-learn, FastAPI, SQLite, REST APIs, NLP and Matplotlib.',
                challenges: 'Processing changing telemetry data, generating meaningful risk levels, integrating APIs and connecting AI predictions with vehicle and service-management workflows.',
                results: 'The fleet API exposes vehicle status to a dashboard. A separate customer interface supports service bookings.',
                learnings: 'Learned how to integrate machine learning, real-time data, APIs, databases and NLP into a practical end-to-end AI application.',
                images: galleries['hero-predictive-maintenance']
            },
            {
                slug: 'stock-predictor', domain: 'ai', category: 'AI / Data', status: 'Completed',
                github: 'https://github.com/suyashshukla911/Stock_Predictor',
                title: 'Stock Predictor', desc: 'A Python-based stock analysis project that combines market data, machine learning features and news sentiment to explore prediction-oriented analysis.',
                tags: ['Python', 'Machine Learning', 'Market Data', 'Sentiment'],
                overview: 'A Python-based stock analysis project that combines market data, machine learning features and news sentiment to explore prediction-oriented analysis.',
                why: 'To combine data collection, feature engineering, machine learning and external sentiment signals into a practical analysis workflow.',
                architecture: 'Market data is collected and cleaned before being transformed into relevant features. News sentiment is incorporated as an additional signal, with the resulting data used for prediction-oriented analysis.',
                tech: 'Python, Pandas, Scikit-learn, web scraping and sentiment analysis.',
                challenges: 'Working with changing external data sources, handling noisy market data and identifying signals that could contribute meaningful predictive information.',
                results: 'Built a working analysis pipeline combining market data and sentiment signals for experimentation with stock prediction.',
                learnings: 'Learned how data quality, feature engineering and external signals can significantly influence machine learning workflows, often making data preparation as important as the model itself.',
                images: galleries['stock-predictor']
            },
            {
                slug: 'smart-photo-frame', domain: 'automation', category: 'IoT / Embedded', status: 'Completed',
                github: 'https://github.com/suyashshukla911/smart-photo-frame',
                title: 'Smart Digital Photo Frame', desc: 'A self-contained ESP32-based digital photo frame that combines local image storage, motion sensing, audio output and remote web-based control.',
                tags: ['ESP32', 'TFT Display', 'SD Card', 'PIR Sensor', 'MAX98357A'],
                overview: 'A self-contained ESP32-based digital photo frame that combines local image storage, motion sensing, audio output and remote web-based control.',
                why: 'To build a complete embedded IoT system that brings together a display, storage, sensing, audio and web control on a single microcontroller.',
                architecture: 'An ESP32 drives a TFT display, reads images from an SD card and uses a PIR sensor to detect user presence. A MAX98357A handles audio output, while a lightweight web dashboard provides remote control and configuration.',
                tech: 'ESP32, TFT display, SD card, PIR sensor, MAX98357A I2S amplifier, Embedded C/C++, HTML and JavaScript.',
                challenges: 'Managing display refresh, SD card access and sensor input within the ESP32\'s limited memory, processing power and power budget.',
                results: 'Built a functional prototype that displays stored images, responds to motion and supports audio playback and remote configuration through a web interface.',
                learnings: 'Learned how to integrate embedded hardware, sensors, storage, audio and web-based control into a single connected IoT system.',
                images: galleries['smart-photo-frame']
            },
            {
                slug: 'cybersecurity-lab-work', domain: 'cyber', category: 'Cybersecurity', status: 'Completed',
                github: null,
                title: 'Network Security &amp; Vulnerability Assessment', desc: 'During my Redynox internship, I analyzed network traffic in Wireshark and reviewed web security findings in WebGoat, an intentionally vulnerable training environment.',
                tags: ['Wireshark', 'OWASP ZAP', 'WebGoat', 'Network Security'],
                overview: 'During my Redynox internship, I analyzed network traffic in Wireshark and reviewed web security findings in WebGoat, an intentionally vulnerable training environment.',
                why: 'To apply cybersecurity concepts in practical environments and gain experience with tools used for network and application security testing.',
                architecture: 'Network traffic was captured and analyzed using Wireshark, while the intentionally vulnerable WebGoat application was assessed using OWASP ZAP to identify common web security issues.',
                tech: 'Wireshark, OWASP ZAP, WebGoat and Windows Defender Firewall.',
                challenges: 'Distinguishing meaningful findings from scanner output and understanding the underlying cause and impact of identified vulnerabilities.',
                results: 'Documented traffic observations and web security findings in a lab report.',
                learnings: 'Developed practical understanding of network traffic analysis, firewall configuration and common web application vulnerabilities, including how OWASP vulnerability classes appear in real applications.',
                images: galleries['cybersecurity-lab-work']
            },
            {
                slug: 'college-web-scraping', domain: 'software', category: 'Software / Web', status: 'Completed',
                github: 'https://github.com/suyashshukla911/college-web-scrapper',
                title: 'College Web Scraping Project', desc: 'A Python-based web scraping project that extracts structured information from a college website and transforms it into clean, reusable data.',
                tags: ['Python', 'BeautifulSoup', 'Web Scraping', 'Data Cleaning'],
                overview: 'A Python-based web scraping project that extracts structured information from a college website and transforms it into clean, reusable data.',
                why: 'To gain practical experience working with real-world web data rather than relying only on pre-existing datasets.',
                architecture: 'Web pages are retrieved using Requests and parsed with BeautifulSoup to extract relevant information. The collected data is cleaned, structured and checked for duplicate records.',
                tech: 'Python, Requests, BeautifulSoup and data processing.',
                challenges: 'Handling inconsistent or repeated page structures, identifying duplicate records and keeping the extraction process reliable across multiple pages.',
                results: 'Built a functional scraper that extracts, cleans and organizes information from a college website into a structured format.',
                learnings: 'Learned how to work with real-world web data, navigate HTML structures and build more reliable data-extraction pipelines.',
                images: galleries['college-web-scraping']
            },
            {
                slug: 'home-automation', domain: 'automation', category: 'IoT / Automation', status: 'Completed',
                github: 'https://www.tinkercad.com/things/5NIH8yo5R3j-home-automation-system',
                title: 'Home Automation Prototype', desc: 'A simulation-based home automation project exploring sensor-driven control, automation logic and automated switching of connected devices.',
                tags: ['Tinkercad', 'IoT', 'Sensors', 'Automation'],
                overview: 'A simulation-based home automation project exploring sensor-driven control, automation logic and automated switching of connected devices.',
                why: 'To understand how sensor inputs can be translated into control decisions within a simple automated environment.',
                architecture: 'Sensor readings are processed by a simulated controller and mapped to predefined conditions that trigger corresponding actions for connected loads.',
                tech: 'Tinkercad, embedded logic and sensor-based automation.',
                challenges: 'Designing reliable trigger conditions and maintaining predictable behaviour across different sensor inputs.',
                results: 'Built a functional simulated home automation system with documented circuit design and control logic.',
                learnings: 'Learned how sensor data, control logic and physical outputs work together to create reliable automated systems.',
                images: galleries['home-automation']
            },
            {
                slug: 'ai-sales-forecasting', domain: 'ai', category: 'AI / Data', status: 'Completed',
                github: 'https://github.com/suyashshukla911/AI-Sales-Forecasting-Dashboard',
                title: 'AI Sales Forecasting', desc: 'A machine learning project exploring regression and time-series approaches to forecasting future sales trends from historical data.',
                tags: ['Python', 'Pandas', 'Forecasting', 'ML'],
                overview: 'A machine learning project exploring regression and time-series approaches to forecasting future sales trends from historical data.',
                why: 'To apply data analytics and machine learning techniques to a forward-looking prediction problem rather than a traditional classification task.',
                architecture: 'Historical sales data is cleaned and transformed into relevant features before being used to model patterns and generate short-term sales forecasts.',
                tech: 'Python, Pandas, NumPy and Scikit-learn.',
                challenges: 'Handling seasonal patterns, limited historical data and the risk of overfitting when building models on relatively small datasets.',
                results: 'Developed and evaluated a forecasting workflow as part of ongoing data analytics work, with the project currently remaining at the experimental stage.',
                learnings: 'Learned the challenges involved in moving from a model developed in a notebook to a reliable forecasting system that can support real-world decision-making.',
                images: galleries['ai-sales-forecasting']
            },
            {
                slug: 'ai-study-planner', domain: 'software', category: 'Software / AI', status: 'Completed',
                github: 'https://github.com/suyashshukla911/Ai_Study_planner',
                title: 'AI Study Planner', desc: 'A study-planning tool that transforms learning goals, deadlines and available time into a structured and personalized study schedule.',
                tags: ['Python', 'Scheduling Logic', 'Software Design'],
                overview: 'A study-planning tool that transforms learning goals, deadlines and available time into a structured and personalized study schedule.',
                why: 'To combine software engineering with intelligent scheduling logic to solve a practical problem I could use myself.',
                architecture: 'User inputs such as subjects, deadlines and available study hours are processed by a rule-based scheduling engine that prioritizes tasks and allocates study blocks.',
                tech: 'Python, rule-based logic and heuristic scheduling.',
                challenges: 'Balancing flexibility with predictable scheduling while accounting for changing deadlines, priorities and available study time.',
                results: 'Built a functional study planner that generates structured schedules from a defined set of user inputs.',
                learnings: 'Learned how intelligent behaviour can be created through well-designed rules and heuristics, and where such approaches differ from machine learning models.',
                images: galleries['ai-study-planner']
            },
            {
                slug: 'chatbot', domain: 'software', category: 'Software / AI', status: 'Experimental',
                github: 'https://github.com/suyashshukla911/intern_chatbot_project',
                title: 'Conversational Chatbot', desc: 'A conversational AI prototype exploring intent recognition, response generation and basic context handling without relying on third-party LLM APIs.',
                tags: ['Python', 'NLP', 'Conversational Design'],
                overview: 'A conversational AI prototype exploring intent recognition, response generation and basic context handling without relying on third-party LLM APIs.',
                why: 'To understand the core building blocks of conversational systems before moving toward more advanced LLM-based applications.',
                architecture: 'User input is preprocessed and matched against predefined intents and patterns, with the corresponding response selected based on the detected intent.',
                tech: 'Python and basic NLP preprocessing.',
                challenges: 'Maintaining coherent interactions across multiple turns without a dedicated dialogue-state management system.',
                results: 'Built a functional chatbot prototype demonstrating intent matching, basic context handling and response generation.',
                learnings: 'Learned how intent recognition, context and dialogue state contribute to conversational systems, and why production-grade chatbots require more sophisticated state management.',
                images: galleries['chatbot']
            },
            {
                slug: 'automated-vehicle-arduino', domain: 'automation', category: 'IoT / Embedded', status: 'Completed',
                github: 'https://www.tinkercad.com/things/ltT0q0DeupH-automated-vehicle-using-arduino',
                title: 'Automated Vehicle Using Arduino',
                desc: 'A sensor-driven automated vehicle prototype built in Tinkercad using Arduino, exploring obstacle detection, sensor inputs and automated vehicle control.',
                tags: ['Arduino Uno', 'Ultrasonic Sensor', 'PIR Sensor', 'DC Motors', 'Motor Control', 'Tinkercad'],
                overview: 'A sensor-driven automated vehicle prototype built in Tinkercad using Arduino, exploring obstacle detection, sensor inputs and automated vehicle control.',
                why: 'To understand how sensors, microcontroller logic and motor control can work together to create an automated vehicle system.',
                architecture: 'The Arduino reads input from connected sensors, processes the detected conditions and generates control signals for the vehicle\'s motors. Sensor feedback allows the vehicle to respond automatically to its surroundings.',
                tech: 'Arduino Uno, ultrasonic sensor, PIR sensor, DC motors, motor control circuitry and Tinkercad.',
                challenges: 'Designing reliable sensor-triggered conditions and coordinating sensor inputs with motor control to achieve predictable vehicle behaviour.',
                results: 'Built and simulated a functional automated vehicle prototype capable of responding to sensor inputs through programmed control logic.',
                learnings: 'Learned how microcontrollers integrate sensor data with actuator control, and how basic decision-making logic can be used to create automated physical systems.',
                images: galleries['automated-vehicle-arduino']
            },
            {
                slug: 'autonomous-hackathon',
                github: 'https://github.com/suyashshukla911/Autonomous_Hackathon',
                domain: 'ai',
                category: 'AI / Agentic AI',
                status: 'Prototype',
                title: 'Document Classifier & Discrepancy Detector',
                desc: 'I built this Python prototype solo and placed in the top 40 of 700. It compares document summaries and flags discrepancies for review.',
                tags: ['Python', 'Agentic AI', 'OCR', 'NLP', 'Document Analysis', 'PDF Processing'],
                overview: 'I built this Python prototype solo and placed in the top 40 of 700. It compares document summaries and flags discrepancies for review.',
                why: 'To build an automated document-analysis workflow that transforms unstructured documents into structured insights while keeping discrepancies and final assessments explainable.',
                architecture: 'I used pdfplumber for PDF text and Tesseract for images. The program compares short summaries in pairs, checks for missing text and large differences in length, then explains its rule-based alignment score.',
                tech: 'Python, pytesseract, pdfplumber, Pillow and Regex-based NLP processing.',
                challenges: 'Handling both scanned and text-based documents, managing unreadable or empty inputs, comparing information across multiple documents and producing an explainable alignment assessment.',
                results: 'Top 40 of 700 as a solo entry. The sample run flags two comparisons with unreadable content.',
                learnings: 'Learned how to structure multi-stage agentic AI workflows, pass information between specialized processing stages and design systems that remain interpretable rather than relying entirely on black-box outputs.',
                images: galleries['autonomous-hackathon']
            }
        ];

        const DOMAIN_LABELS = { ai: 'AI & ML', cyber: 'Cybersecurity', software: 'Software', automation: 'IoT & Automation' };

        const certificatesByRole = {
    "apexplanet-software": [
        {
            "file": "assets/experience/apexplanet-software/evidences/Certificate_of_Internship.pdf",
            "label": "Internship certificate"
        }
    ],
    "bharat-space-education-research-centre": [
        {
            "file": "assets/experience/bharat-space-education-research-centre/evidences/Certificate.png",
            "label": "Internship participation certificate"
        }
    ],
    "codec-technologies-india": [
        {
            "file": "assets/experience/codec-technologies-india/evidences/Course Suyash Shukla.pdf",
            "label": "AI course certificate"
        },
        {
            "file": "assets/experience/codec-technologies-india/evidences/Internship Certificate.pdf",
            "label": "Internship certificate"
        }
    ],
    "elevate-labs": [
        {
            "file": "assets/experience/elevate-labs/evidences/completion_certificate.pdf",
            "label": "Internship certificate"
        }
    ],
    "future-interns": [
        {
            "file": "assets/experience/future-interns/evidences/SUYASH SHUKLA Internship Certificate.pdf",
            "label": "Internship certificate"
        }
    ],
    "inamigos-foundation": [
        {
            "file": "assets/experience/inamigos-foundation/evidences/Certificate_Completion.pdf",
            "label": "Internship certificate"
        }
    ],
    "india-space-week": [
        {
            "file": "assets/experience/india-space-week/evidences/Internship_Certficate.pdf",
            "label": "Internship certificate"
        }
    ],
    "lohia-corp-limited": [
        {
            "file": "assets/experience/lohia-corp-limited/evidences/certificate.pdf",
            "label": "Training certificate"
        }
    ],
    "redynox": [
        {
            "file": "assets/experience/redynox/evidences/RedynoxCertified.pdf",
            "label": "Internship certificate"
        }
    ],
    "yhills": [
        {
            "file": "assets/experience/yhills/evidences/Course_Cpmpletion.pdf",
            "label": "IoT course certificate"
        },
        {
            "file": "assets/experience/yhills/evidences/Internship_Completion.pdf",
            "label": "Internship certificate"
        },
        {
            "file": "assets/experience/yhills/evidences/Project_Completion.pdf",
            "label": "IoT project certificate"
        }
    ]
};

        const EXPERIENCE = [
            {
                company: 'Thaejus Aerodyne', role: 'Cybersecurity & Artificial Intelligence Intern', date: 'Aug 2026 – Present', loc: 'Bengaluru', current: true,
                slug: 'thaejus-aerodyne',
                detail: 'Ongoing internship focused on developing a secure and scalable Learning Management System, with hands-on work across the Moodle environment, Docker-based setup and website development.',
                bullets: [
                    'Set up and configured the Moodle LMS development environment using Docker.',
                    'Worked with Moodle source code and local development workflows.',
                    'Explored the structure and configuration of an LMS and its core components.',
                    'Worked on website and frontend development for the LMS project.',
                    'Used VS Code and Git/GitHub for development and version control.',
                    'Worked on organizing the LMS around courses, modules, practical labs and learner progression.',
                    'Exploring the integration of AI and cybersecurity considerations into the LMS.'
                ],
                sections: [
                    { title: 'What I Worked On', body: ['Set up and configured the Moodle LMS development environment using Docker.', 'Worked with Moodle source code and local development workflows.', 'Explored the structure and configuration of an LMS and its core components.', 'Worked on website and frontend development for the LMS project.', 'Used VS Code and Git/GitHub for development and version control.', 'Worked on organizing the LMS around courses, modules, practical labs and learner progression.', 'Exploring the integration of AI and cybersecurity considerations into the LMS.'] },
                    { title: 'Technology & Exposure', body: 'Moodle · Docker · Git · GitHub · VS Code · HTML · CSS · JavaScript · LMS Development · AI · Cybersecurity' },
                    { title: 'Key Learning', body: 'Building and refining the LMS foundation while gaining practical experience in software development, secure system design and AI-enabled learning features.' }
                ],
                images: galleries['thaejus-aerodyne'],

            },
            {
                company: 'Codec Technologies India',
                role: 'Project Intern',
                date: 'Jun 2026 – Sep 2026',
                loc: 'Bangalore Urban',
                slug: 'codec-technologies-india',

                detail: 'Completed a three-month Artificial Intelligence internship focused on practical AI/ML learning, project work and applying machine learning concepts to real-world problems.',

                bullets: [
                    'Worked on artificial intelligence and machine learning projects as part of the internship program.',
                    'Applied concepts including data preprocessing, supervised learning and model evaluation.',
                    'Worked with practical datasets to develop and evaluate machine learning solutions.',
                    'Explored Python-based AI/ML workflows from data preparation through model development.',
                    'Applied problem-solving and analytical skills to assigned technical projects.',
                    'Gained practical exposure to the process of taking an AI/ML concept from implementation to evaluation.'
                ],

                sections: [
                    {
                        title: 'What I Worked On',
                        body: [
                            'Worked on artificial intelligence and machine learning projects as part of the internship program.',
                            'Applied concepts including data preprocessing, supervised learning and model evaluation.',
                            'Worked with practical datasets to develop and evaluate machine learning solutions.',
                            'Explored Python-based AI/ML workflows from data preparation through model development.',
                            'Applied problem-solving and analytical skills to assigned technical projects.',
                            'Gained practical exposure to the process of taking an AI/ML concept from implementation to evaluation.'
                        ]
                    },
                    {
                        title: 'Technology & Exposure',
                        body: 'Python · Artificial Intelligence · Machine Learning · Data Processing · Model Evaluation'
                    },
                    {
                        title: 'Key Learning',
                        body: 'Strengthened my practical understanding of AI and machine learning by working through project-based tasks, developing technical problem-solving skills and learning how to evaluate machine learning solutions.'
                    }
                ],

                images: galleries['codec-technologies-india'],

            },
            {
                company: 'InAmigos Foundation (IAF)',
                role: 'Data Analyst',
                date: 'Jun 2026 – Jul 2026',
                loc: 'India',
                slug: 'inamigos-foundation',

                detail: 'Supported NGO-focused research and data analysis by collecting, structuring and comparing information on organizations, their programs, impact areas and funding models.',

                bullets: [
                    'Collected and organized structured information on NGOs and their activities.',
                    'Analyzed mission, programs, geographic focus, impact and funding sources across organizations.',
                    'Compared NGOs to identify common approaches, operational challenges and areas of focus.',
                    'Studied recurring challenges including funding, volunteer engagement, impact measurement and public awareness.',
                    'Categorized NGO participation across sectors such as education, child welfare, healthcare, women empowerment, animal welfare and skill development.',
                    'Converted research findings into structured tables and comparative insights.'
                ],

                sections: [
                    {
                        title: 'What I Worked On',
                        body: [
                            'Collected and organized structured information on NGOs and their activities.',
                            'Analyzed mission, programs, geographic focus, impact and funding sources across organizations.',
                            'Compared NGOs to identify common approaches, operational challenges and areas of focus.',
                            'Studied recurring challenges including funding, volunteer engagement, impact measurement and public awareness.',
                            'Categorized NGO participation across sectors such as education, child welfare, healthcare, women empowerment, animal welfare and skill development.',
                            'Converted research findings into structured tables and comparative insights.'
                        ]
                    },
                    {
                        title: 'Technology & Exposure',
                        body: 'Data Collection · Data Analysis · Research · Comparative Analysis · Structured Data'
                    },
                    {
                        title: 'Key Learning',
                        body: 'Developed practical experience in turning unstructured research information into organized datasets, comparisons and meaningful insights to support organizational initiatives.'
                    }
                ],

                images: galleries['inamigos-foundation'],

            },
            {
                company: 'ApexPlanet Software Pvt Ltd', role: 'Android App Development Intern', date: 'Mar 2026 – May 2026', loc: 'Bengaluru',
                slug: 'apexplanet-software',
                detail: 'Completed a 45-day Android app development internship focused on building application interfaces, integrating backend services and APIs, testing functionality, and preparing an application for deployment.',
                bullets: [
                    'Set up Android Studio, SDKs, development tools, Git and GitHub for the development workflow.',
                    'Designed and implemented Android UI/UX components, including layouts, navigation, buttons and input elements.',
                    'Worked with responsive layouts, styling and themes to translate interface designs into Android applications.',
                    'Explored backend services and REST APIs, including data fetching, sending requests and response handling.',
                    'Implemented API integration, data parsing, error handling and debugging.',
                    'Worked on advanced application features, testing, debugging and performance optimization.',
                    'Practiced unit/integration testing, manual testing, code refactoring and application stability improvements.',
                    'Worked through the final stages of documentation, deployment preparation and project presentation.'
                ],
                sections: [
                    { title: 'What I Worked On', body: ['Set up Android Studio, SDKs, development tools, Git and GitHub for the development workflow.', 'Designed and implemented Android UI/UX components, including layouts, navigation, buttons and input elements.', 'Worked with responsive layouts, styling and themes to translate interface designs into Android applications.', 'Explored backend services and REST APIs, including data fetching, sending requests and response handling.', 'Implemented API integration, data parsing, error handling and debugging.', 'Worked on advanced application features, testing, debugging and performance optimization.', 'Practiced unit/integration testing, manual testing, code refactoring and application stability improvements.', 'Worked through the final stages of documentation, deployment preparation and project presentation.'] },
                    { title: 'Technology & Exposure', body: 'Android Studio · Java/Kotlin · Gradle · Git · GitHub · UI/UX · REST APIs · Firebase · Android Development · Testing' },
                    { title: 'Key Learning', body: 'Gained practical experience across the Android development lifecycle — from environment setup and UI implementation to API integration, testing, optimization, documentation and deployment preparation.' }
                ],
                images: galleries['apexplanet-software'],

            },
            {
                company: 'India Space Lab', role: 'Project Intern', date: 'Feb 2026 – Mar 2026', loc: 'Bangalore Urban',
                slug: 'india-space-week',
                detail: 'Completed a Winter Internship Technical Training Program focused on aerospace systems, embedded avionics, satellite technologies, rocketry and GIS-based analysis.',
                bullets: [
                    'Worked on the design of a dual-redundant autonomous deployment system for a sub-orbital CanSat platform.',
                    'Explored dual microcontroller, redundant sensor and servo-based actuation architectures for fault-tolerant deployment.',
                    'Developed and documented deterministic deployment logic, including altitude detection, descent verification and safe-mode operation.',
                    'Worked with embedded system architecture, sensor validation, power budgeting and reliability analysis.',
                    'Explored OpenVSP through a Cessna 210 (NASA Variant) recreation project.',
                    'Completed an OpenRocket rocket design assignment and a GIS-based site suitability analysis for school construction.',
                    'Gained exposure to Advanced Drone Technology, CanSat & CubeSat systems, Remote Sensing & GIS, Rocketry and Disaster Management.'
                ],
                sections: [
                    { title: 'What I Worked On', body: ['Worked on the design of a dual-redundant autonomous deployment system for a sub-orbital CanSat platform.', 'Explored dual microcontroller, redundant sensor and servo-based actuation architectures for fault-tolerant deployment.', 'Developed and documented deterministic deployment logic, including altitude detection, descent verification and safe-mode operation.', 'Worked with embedded system architecture, sensor validation, power budgeting and reliability analysis.', 'Explored OpenVSP through a Cessna 210 (NASA Variant) recreation project.', 'Completed an OpenRocket rocket design assignment and a GIS-based site suitability analysis for school construction.', 'Gained exposure to Advanced Drone Technology, CanSat & CubeSat systems, Remote Sensing & GIS, Rocketry and Disaster Management.'] },
                    { title: 'Technology & Exposure', body: 'Embedded Systems · CanSat/CubeSat · Aerospace Systems · Sensors · Microcontrollers · Servo Actuation · OpenVSP · OpenRocket · GIS · System Reliability' },
                    { title: 'Key Learning', body: 'Dual-Redundant Autonomous Deployment System — designed a mission-oriented deployment architecture using redundant controllers, independent barometric sensing and servo actuation, with fault detection and deterministic deployment logic. The project report describes the system as a reliability-focused embedded avionics and mission-assurance system.' }
                ],
                images: galleries['india-space-week'],

            },
            {
                company: 'Elevate Labs', role: 'AI & Machine Learning Intern', date: 'Feb 2026 – Mar 2026', loc: 'Bangalore Urban',
                slug: 'elevate-labs',
                detail: 'Worked across supervised, unsupervised and NLP-based machine learning projects, taking models from data preprocessing and feature engineering through training, evaluation and visualization.',
                bullets: [
                    'Implemented and explored Linear Regression, Logistic Regression, Decision Trees, Random Forest, KNN, SVM and K-Means Clustering.',
                    'Built a Fake News Detection system using NLP, NLTK, TF-IDF and Logistic Regression.',
                    'Developed a Customer Segmentation project using K-Means clustering, feature scaling, the Elbow Method and Silhouette Score.',
                    'Built a Breast Cancer Classification model using SVM with Linear and RBF kernels, feature scaling, hyperparameter tuning and cross-validation.',
                    'Worked across data preprocessing, feature engineering, model training, evaluation and visualization.',
                    'Evaluated models using appropriate metrics including accuracy, precision, recall, F1-score, confusion matrices and Silhouette Score.',
                    'Documented projects and maintained GitHub repositories for the completed work.'
                ],
                sections: [
                    { title: 'What I Worked On', body: ['Implemented and explored Linear Regression, Logistic Regression, Decision Trees, Random Forest, KNN, SVM and K-Means Clustering.', 'Built a Fake News Detection system using NLP, NLTK, TF-IDF and Logistic Regression.', 'Developed a Customer Segmentation project using K-Means clustering, feature scaling, the Elbow Method and Silhouette Score.', 'Built a Breast Cancer Classification model using SVM with Linear and RBF kernels, feature scaling, hyperparameter tuning and cross-validation.', 'Worked across data preprocessing, feature engineering, model training, evaluation and visualization.', 'Evaluated models using appropriate metrics including accuracy, precision, recall, F1-score, confusion matrices and Silhouette Score.', 'Documented projects and maintained GitHub repositories for the completed work.'] },
                    { title: 'Technology & Exposure', body: 'Python · Pandas · NumPy · Scikit-learn · Matplotlib · NLTK · NLP · TF-IDF · Machine Learning · Data Preprocessing · Model Evaluation' },
                    { title: 'Key Learning', body: 'Built a stronger foundation in machine learning by working across different learning approaches, understanding model selection and evaluation, and applying algorithms to practical datasets.' }
                ],
                images: galleries['elevate-labs'],

            },
            {
                company: 'YHills', role: 'Internet of Things Intern', date: 'Jan 2026 – Mar 2026', loc: 'Bengaluru',
                slug: 'yhills',
                detail: 'Completed a two-month Industrial IoT traineeship focused on sensors, microcontrollers, data acquisition, automation and hardware-software integration through practical IoT projects.',
                bullets: [
                    'Built an Automated Vehicle using Arduino, integrating an ultrasonic sensor for obstacle detection, PIR sensor for motion detection and DC motors through an L293D motor driver.',
                    'Implemented automatic speed control based on obstacle distance, along with reverse movement and directional control.',
                    'Developed a Smart Home Automation System using two Arduino UNO boards communicating over I2C.',
                    'Integrated sensors and actuators for security monitoring, climate control, lighting automation and simulated solar tracking.',
                    'Worked with ultrasonic, PIR, temperature and light sensors, along with keypads, servo motors, LEDs and buzzers.',
                    'Implemented sensor-driven control logic, actuator control and microcontroller communication.',
                    'Tested and documented the systems through circuit design, programming and simulation.'
                ],
                sections: [
                    { title: 'What I Worked On', body: ['Built an Automated Vehicle using Arduino, integrating an ultrasonic sensor for obstacle detection, PIR sensor for motion detection and DC motors through an L293D motor driver.', 'Implemented automatic speed control based on obstacle distance, along with reverse movement and directional control.', 'Developed a Smart Home Automation System using two Arduino UNO boards communicating over I2C.', 'Integrated sensors and actuators for security monitoring, climate control, lighting automation and simulated solar tracking.', 'Worked with ultrasonic, PIR, temperature and light sensors, along with keypads, servo motors, LEDs and buzzers.', 'Implemented sensor-driven control logic, actuator control and microcontroller communication.', 'Tested and documented the systems through circuit design, programming and simulation.'] },
                    { title: 'Technology & Exposure', body: 'Arduino UNO · C/C++ · Sensors · Actuators · I2C · L293D · Ultrasonic Sensor · PIR Sensor · DC Motors · Servo Motors · Tinkercad · IoT Automation' },
                    { title: 'Key Learning', body: 'Developed practical understanding of how sensors, microcontrollers, communication protocols and actuators work together to create connected and automated systems.' }
                ],
                images: galleries['yhills'],

            },
            {
                company: 'Bharat Space Education Research Centre', role: 'Project Intern', date: 'Dec 2025 – Jan 2026', loc: 'Bengaluru',
                slug: 'bharat-space-education-research-centre',
                detail: 'Worked on an advanced drone technology project focused on developing a physics-based simulation and control framework for a tail-sitting e-VTOL UAV.',
                bullets: [
                    'Developed a Python-based e-VTOL simulation framework covering VTOL takeoff, hover, transition, cruise and landing phases.',
                    'Modelled vehicle dynamics, thrust, pitch behaviour and flight-state changes for the simulated aircraft.',
                    'Implemented a closed-loop flight-control system for altitude, velocity and pitch regulation.',
                    'Developed a Finite State Machine (FSM) for autonomous mission management across different flight modes.',
                    'Added wind disturbances, sensor noise, actuator limitations and time delays to make the simulation more representative of real operating conditions.',
                    'Built the XL5/XFL simulation logging framework to record vehicle states, control outputs, mission transitions and disturbance effects for validation and analysis.',
                    'Analysed simulation behaviour across the complete mission and validated stability, disturbance rejection and controlled landing behaviour.'
                ],
                sections: [
                    { title: 'What I Worked On', body: ['Developed a Python-based e-VTOL simulation framework covering VTOL takeoff, hover, transition, cruise and landing phases.', 'Modelled vehicle dynamics, thrust, pitch behaviour and flight-state changes for the simulated aircraft.', 'Implemented a closed-loop flight-control system for altitude, velocity and pitch regulation.', 'Developed a Finite State Machine (FSM) for autonomous mission management across different flight modes.', 'Added wind disturbances, sensor noise, actuator limitations and time delays to make the simulation more representative of real operating conditions.', 'Built the XL5/XFL simulation logging framework to record vehicle states, control outputs, mission transitions and disturbance effects for validation and analysis.', 'Analysed simulation behaviour across the complete mission and validated stability, disturbance rejection and controlled landing behaviour.'] },
                    { title: 'Technology & Exposure', body: 'Python · e-VTOL/UAV Systems · Flight Dynamics · PID/PD Control · Finite State Machines · Simulation · Sensor Modelling · Control Systems · Data Logging' },
                    { title: 'Key Learning', body: 'Developed practical understanding of aerospace control systems by connecting vehicle dynamics, feedback control, autonomous mission logic and simulation-based validation into a single engineering workflow.' }
                ],
                images: galleries['bharat-space-education-research-centre'],

            },
            {
                company: 'Future Interns', role: 'Machine Learning Intern', date: 'Nov 2025 – Dec 2025', loc: 'Bengaluru',
                slug: 'future-interns',
                detail: 'Completed a hands-on Machine Learning internship focused on predictive analytics, customer behavior modeling, conversational AI, and business intelligence.',
                bullets: [
                    'Built an AI-powered Sales Forecasting Dashboard using Python, Prophet, Pandas and Power BI for trend and seasonality analysis.',
                    'Developed a Customer Churn Prediction System using Logistic Regression, Random Forest and XGBoost, with feature engineering, SMOTE and model evaluation.',
                    'Created a Smart Customer Support Chatbot using Dialogflow, implementing intents, entities, fallback handling and webhook integration.',
                    'Built interactive Power BI dashboards to transform ML outputs into business-focused insights and visualizations.',
                    'Used GitHub for project documentation, version management and project hosting.'
                ],
                sections: [
                    { title: 'What I Worked On', body: ['Built an AI-powered Sales Forecasting Dashboard using Python, Prophet, Pandas and Power BI for trend and seasonality analysis.', 'Developed a Customer Churn Prediction System using Logistic Regression, Random Forest and XGBoost, with feature engineering, SMOTE and model evaluation.', 'Created a Smart Customer Support Chatbot using Dialogflow, implementing intents, entities, fallback handling and webhook integration.', 'Built interactive Power BI dashboards to transform ML outputs into business-focused insights and visualizations.', 'Used GitHub for project documentation, version management and project hosting.'] },
                    { title: 'Technology & Exposure', body: 'Python · Pandas · NumPy · Scikit-learn · Prophet · XGBoost · Matplotlib · Power BI · Dialogflow · Machine Learning · NLP · GitHub' },
                    { title: 'Key Learning', body: 'Strengthened practical experience across predictive analytics, conversational AI and business-focused machine learning workflows.' }
                ],
                images: galleries['future-interns'],

            },
            {
                company: 'Redynox', role: 'Cybersecurity Intern', date: 'Oct 2025 – Nov 2025', loc: 'Bengaluru',
                slug: 'redynox',
                detail: 'Completed a hands-on cybersecurity internship focused on network security, traffic analysis, secure network configuration and web application security testing.',
                bullets: [
                    'Configured a secure wireless network with WPA2/WPA3, device and router firewalls, guest network isolation, disabled WPS/remote management and firmware updates.',
                    'Captured and analyzed network traffic using Wireshark, examining DNS, HTTP, TLS/HTTPS, TCP and ARP protocols.',
                    'Set up OWASP WebGoat in Docker and used OWASP ZAP for automated scanning and manual security testing in an isolated lab environment.',
                    'Identified and analyzed SQL Injection, Cross-Site Scripting (XSS) and Cross-Site Request Forgery (CSRF) vulnerabilities in WebGoat, documenting their impact and remediation.',
                    'Troubleshot Docker, networking and port-conflict issues while building the security testing environment.'
                ],
                sections: [
                    { title: 'What I Worked On', body: ['Configured a secure wireless network with WPA2/WPA3, device and router firewalls, guest network isolation, disabled WPS/remote management and firmware updates.', 'Captured and analyzed network traffic using Wireshark, examining DNS, HTTP, TLS/HTTPS, TCP and ARP protocols.', 'Set up OWASP WebGoat in Docker and used OWASP ZAP for automated scanning and manual security testing in an isolated lab environment.', 'Identified and analyzed SQL Injection, Cross-Site Scripting (XSS) and Cross-Site Request Forgery (CSRF) vulnerabilities in WebGoat, documenting their impact and remediation.', 'Troubleshot Docker, networking and port-conflict issues while building the security testing environment.'] },
                    { title: 'Technology & Exposure', body: 'Wireshark · OWASP ZAP · WebGoat · Docker · Network Security · Web Application Security · Vulnerability Analysis · Firewalls · WPA2/WPA3 · SQL Injection · XSS · CSRF' },
                    { title: 'Key Learning', body: 'Developed practical understanding of network traffic analysis, firewall configuration and common web application vulnerabilities through isolated security testing.' }
                ],
                images: galleries['redynox'],

            },
            {
                company: 'Lohia Corp Limited',
                role: 'Intern',
                date: 'May 2025 – Jun 2025',
                loc: 'Bangalore Urban',
                slug: 'lohia-corp-limited',
                detail: 'Worked with the Electrical team on the commissioning of industrial machinery, gaining hands-on exposure to electrical control systems, automation, control panels, PLCs, VFDs, sensors and troubleshooting.',
                bullets: [
                    'Worked on Electrical BOM preparation, component analysis and technical documentation.',
                    'Read and interpreted electrical circuit diagrams, EPLAN drawings and floor wiring layouts.',
                    'Gained hands-on exposure to control-panel wiring, PLC systems, HMI and industrial sensors.',
                    'Configured and studied VFD parameters, motor speed control and drive fault handling.',
                    'Studied PLC programming logic, I/O mapping, timers, counters and sequence of operation.',
                    'Worked with machine process parameters, sensor feedback and real-time monitoring.',
                    'Assisted with electrical troubleshooting, fault identification, signal tracing and root-cause analysis.',
                    'Developed practical understanding of industrial automation and machine commissioning.'
                ],
                sections: [
                    { title: 'What I Worked On', body: ['Worked on Electrical BOM preparation, component analysis and technical documentation.', 'Read and interpreted electrical circuit diagrams, EPLAN drawings and floor wiring layouts.', 'Gained hands-on exposure to control-panel wiring, PLC systems, HMI and industrial sensors.', 'Configured and studied VFD parameters, motor speed control and drive fault handling.', 'Studied PLC programming logic, I/O mapping, timers, counters and sequence of operation.', 'Worked with machine process parameters, sensor feedback and real-time monitoring.', 'Assisted with electrical troubleshooting, fault identification, signal tracing and root-cause analysis.', 'Developed practical understanding of industrial automation and machine commissioning.'] },
                    { title: 'Technology & Exposure', body: 'EPLAN · PLC · HMI · Mitsubishi Drives · VFDs · Control Panels · Electrical BOM · Panel Wiring · Industrial Sensors · SAP · Industrial Automation · Troubleshooting' },
                    { title: 'Key Learning', body: 'Developed practical understanding of industrial automation and machine commissioning through hands-on electrical design, control-panel work, diagnostics and troubleshooting.' }
                ],
                images: galleries['lohia-corp-limited'],

            }
        ];

        const SKILLS = [
            {
                name: '01 — AI & Machine Learning', cls: 'ai', groups: [
                    { title: 'Core', tags: ['Python', 'Scikit-learn', 'Pandas', 'NumPy', 'NLTK', 'Matplotlib'] },
                    { title: 'Machine Learning', tags: ['Regression', 'Classification', 'SVM', 'Random Forest', 'KNN', 'K-Means'] },
                    { title: 'AI / GenAI', tags: ['LLM Fundamentals', 'Generative AI', 'AI Agents'] }
                ]
            },
            {
                name: '02 — Cybersecurity', cls: '', groups: [
                    { title: 'Security', tags: ['Network Security', 'Web Application Security', 'Vulnerability Assessment'] },
                    { title: 'Tools & Practice', tags: ['Ethical Hacking Fundamentals', 'Wireshark', 'OWASP ZAP', 'WebGoat'] }
                ]
            },
            {
                name: '03 — Software & Data', cls: '', groups: [
                    { title: 'Software', tags: ['Python', 'FastAPI', 'REST APIs', 'MongoDB', 'Git', 'GitHub'] },
                    { title: 'Data & Visualization', tags: ['Data Analytics', 'Data Processing', 'Pandas', 'NumPy', 'Matplotlib'] }
                ]
            },
            {
                name: '04 — Embedded & IoT', cls: '', groups: [
                    { title: 'Embedded', tags: ['ESP32', 'Arduino', 'Embedded C/C++'] },
                    { title: 'Hardware & IoT', tags: ['Sensors', 'SD Card', 'TFT', 'I2S Audio', 'MAX98357A', 'IoT Automation'] }
                ]
            },
            {
                name: '05 — Industrial Automation & Electronics', cls: '', groups: [
                    { title: 'Industrial Automation', tags: ['PLC', 'HMI', 'Mitsubishi Drives', 'VFDs', 'Control Panels', 'EPLAN', 'Electrical Wiring', 'Diagnostics', 'Troubleshooting', 'Machine Commissioning'] },
                    { title: 'Electronics & Robotics', tags: ['Circuit Fundamentals', 'Sensors & Actuators', 'Robotics', 'Embedded Systems'] }
                ]
            },
            {
                name: '06 — Cloud, Tools & Creative', cls: '', groups: [
                    { title: 'Cloud & Tools', tags: ['Docker', 'Moodle', 'Oracle Cloud Infrastructure', 'VS Code', 'Git/GitHub', 'Linux/Windows Development Environments'] },
                    { title: 'Creative', tags: ['Video Editing', 'Visual Content', 'Technical Presentation'] },
                    { title: 'Recognition', tags: ['National Award Winner — Video Editing'] }
                ]
            }
        ];

        /*
         * CREDENTIAL CONTENT
         * ------------------------------------------------------------
         * Replace only the values below when you add the final URLs/images.
         * Image paths are relative to this HTML file.
         *
         * Each credential supports:
         * - images: one or many certificate photos
         * - verification: direct verification/evidence URL
         * - learning: what the credential added to your skill set
         */
        const CERTS = [
            {
                issuer: 'Embry-Riddle Aeronautical University',
                title: 'ERAU Remote Pilot 101',
                images: ['media/assets/certifications/embry-riddle/certificate.webp'],
                pdf: 'media/assets/certifications/embry-riddle/remote-pilot-101.pdf',
                learning: 'I completed the Remote Pilot 101 training course on 30 December 2026.'
            },
            {
                issuer: 'Google',
                title: 'Google Analytics Certification',
                images: ['media/assets/certifications/google-data-analytics/01.webp'],
                verification: 'https://skillshop.credential.net/c010cb74-9aaa-4399-b0f1-ddb6bd44b176',
                learning: 'Built a stronger foundation in data preparation, analysis, visualization and evidence-based problem solving.'
            },
            {
                issuer: 'Forage',
                title: 'Forage Virtual Experience Programs',
                images: [
                    'media/assets/certifications/forage/01.webp',
                ],
                verification: 'https://www.theforage.com/completion-certificates/ay2tsYxaTif7Nt6z7/ntFrRvKxX5AmquXRr_ay2tsYxaTif7Nt6z7_6912e58731a3f3d8bc352337_1789737605953_completion_certificate.pdf',
                learning: 'Applied workplace-style tasks across technology projects, strengthening practical problem solving, documentation and professional delivery.'
            },
            {
                issuer: 'GUVI × HCL',
                title: 'GUVI HCL Workshops & Courses',
                images: [
                    'media/assets/certifications/guvi-hcl/01.webp'
                ],
                verification: 'https://www.guvi.in/verify-certificate?id=11064718v5iNH40PbK',
                learning: 'Expanded practical exposure through technical workshops, guided learning and industry-oriented sessions.'
            },
            {
                issuer: 'ISRO / IIRS',
                title: 'AI/ML for Geodata Analytics',
                images: ['media/assets/certifications/isro/01.webp'],
                verification: 'https://isrolms.iirs.gov.in/mod/customcert/verify_certificate.php?code=ovnfzLaDFy&qrcode=1',
                learning: 'Explored AI/ML concepts in the context of geodata analytics and gained exposure to an ISRO/IIRS online learning environment.'
            },
            {
                issuer: 'Bureau of Indian Standards',
                title: 'BIS Learning & Certification Record',
                images: [
                    'media/assets/certifications/bis/01.webp',
                    'media/assets/certifications/bis/02.webp',
                    'media/assets/certifications/bis/03.webp'

                ],
                verification: 'mailto:sppd@bis.gov.in?subject=Certificate%20Verification%20Request%20-%20Suyash%20Shukla&body=Dear%20BIS%20SCMD%20Team%2C%0A%0AI%20would%20like%20to%20verify%20the%20following%20certificate%3A%0A%0AName%3A%20Suyash%20Shukla%0AInstitution%3A%20St.%20Joseph%27s%20University%0ASession%3A%20Online%20Technical%20Session%20-%20Transformers%0ADate%3A%2026%20November%202025%0ACertificate%20No.%3A%20SCMD%2FTS%2FC%2F2025%2F126%2F025%0A%0AKindly%20confirm%20the%20authenticity%20of%20this%20certificate.%0A%0AThank%20you.',
                learning: 'Built awareness of standards, structured learning and the role of formal technical standards in professional practice.'
            }
        ];

        const PROUD_OF = [
            {
                issuer: 'IIT BHU · 5-Day Online Workshop',
                title: 'Online Workshop Participation',
                images: ['media/assets/achievements/iit-bhu-workshop/01.webp'],
                description: 'A five-day online workshop conducted with IIT BHU and the organizations you specify in the final credential details.',
                tags: ['Workshop', 'Participation', 'Recognition']
            },
            {
                issuer: 'EY × Microsoft',
                title: 'Intersection of AI and Environmental Sustainability',
                images: [
                    'media/assets/achievements/ey-microsoft-ai-environmental-sustainability/01.webp',
                    'media/assets/achievements/ey-microsoft-ai-environmental-sustainability/02.webp'
                ],
                description: 'Successfully completed the EY and Microsoft course on the intersection of artificial intelligence and environmental sustainability on November 09, 2025.',
                tags: ['AI', 'Sustainability', 'EY', 'Microsoft']
            }
        ];

        /*
         * Profile order is intentional:
         * Google → Microsoft → GitHub → Credly → Unstop → LinkedIn
         *
         * Put your logo files in assets/profiles/ using these names.
         */
        const PROFILES = [
            {
                name: 'Google Skills',
                desc: 'Skills & badges',
                logo: 'media/assets/profiles/google.webp',
                url: 'https://www.skills.google/public_profiles/82d1b859-2f57-4f64-910c-9aabb9e2c104'
            },
            {
                name: 'Microsoft Learn',
                desc: 'Learning achievements',
                logo: 'media/assets/profiles/microsoft.webp',
                url: 'https://learn.microsoft.com/en-us/users/suyash911/achievements?WT.mc_id=ilt_partner_webpage_wwl&ocid=3103897&redeem=ZZXK5J&source=docs'
            },
            {
                name: 'GitHub',
                desc: 'Code & repositories',
                logo: 'media/assets/profiles/github.webp',
                url: 'https://github.com/suyashshukla911'
            },
            {
                name: 'Credly',
                desc: 'Verified credentials',
                logo: 'media/assets/profiles/credly.webp',
                url: 'https://www.credly.com/users/suyash-shukla.bd916d29'
            },
            {
                name: 'Unstop',
                desc: 'Competitions & projects',
                logo: 'media/assets/profiles/unstop.webp',
                url: 'https://unstop.com/u/suyasshu6615'
            },
            {
                name: 'LinkedIn',
                desc: 'Professional network',
                logo: 'media/assets/profiles/linkedin.webp',
                url: 'https://www.linkedin.com/in/suyashshukla911/'
            },
            {
                name: 'Fiverr', desc: 'Freelance services', logo: 'royal/fiverr.svg',
                url: 'https://www.fiverr.com/suyashshukla911'
            },
            {
                name: 'Tinkercad', desc: 'Circuit designs', logo: 'royal/tinkercad.svg',
                url: 'https://www.tinkercad.com/users/2voN6wXQ2mr?type=circuits'
            }
        ];

const featuredSlugs = ["cybersecurity-lab-work", "autonomous-hackathon", "hero-predictive-maintenance", "tail-sitting-vtol"];

const imageSizes = {"media/images/profile.webp": [1280, 853],
"media/assets/profiles/credly.webp": [200, 200],
"media/assets/profiles/github.webp": [512, 512],
"media/assets/profiles/google.webp": [339, 316],
"media/assets/profiles/linkedin.webp": [352, 353],
"media/assets/profiles/microsoft.webp": [960, 960],
"media/assets/profiles/unstop.webp": [332, 198],
"media/assets/projects/ai-sales-forecasting/01.webp": [1600, 893],
"media/assets/projects/ai-sales-forecasting/02.webp": [1600, 893],
"media/assets/projects/ai-study-planner/01.webp": [1600, 893],
"media/assets/projects/ai-study-planner/02.webp": [1600, 893],
"media/assets/projects/ai-study-planner/03.webp": [1600, 893],
"media/assets/projects/ai-study-planner/04.webp": [1600, 893],
"media/assets/projects/ai-study-planner/05.webp": [1600, 893],
"media/assets/projects/ai-study-planner/06.webp": [1600, 893],
"media/assets/projects/automated-vehicle-arduino/01.webp": [1376, 768],
"media/assets/projects/automated-vehicle-arduino/02.webp": [1376, 768],
"media/assets/projects/automated-vehicle-arduino/03.webp": [1376, 768],
"media/assets/projects/automated-vehicle-arduino/04.webp": [1376, 768],
"media/assets/projects/autonomous-hackathon/01.webp": [1600, 893],
"media/assets/projects/autonomous-hackathon/02.webp": [1600, 893],
"media/assets/projects/autonomous-hackathon/03.webp": [1600, 893],
"media/assets/projects/breast-cancer-classification/01.webp": [1600, 893],
"media/assets/projects/breast-cancer-classification/02.webp": [1600, 893],
"media/assets/projects/breast-cancer-classification/03.webp": [1600, 893],
"media/assets/projects/breast-cancer-classification/04.webp": [1600, 893],
"media/assets/projects/chatbot/01.webp": [1600, 893],
"media/assets/projects/churn-prediction/01.webp": [1376, 768],
"media/assets/projects/churn-prediction/02.webp": [1600, 893],
"media/assets/projects/churn-prediction/03.webp": [1600, 948],
"media/assets/projects/churn-prediction/04.webp": [1600, 908],
"media/assets/projects/college-web-scraping/02.webp": [1600, 893],
"media/assets/projects/college-web-scraping/03.webp": [1600, 893],
"media/assets/projects/college-web-scraping/04.webp": [1600, 843],
"media/assets/projects/college-web-scraping/05.webp": [1600, 860],
"media/assets/projects/college-web-scraping/06.webp": [1600, 893],
"media/assets/projects/cybersecurity-lab-work/01.webp": [1600, 893],
"media/assets/projects/cybersecurity-lab-work/02.webp": [1600, 893],
"media/assets/projects/cybersecurity-lab-work/03.webp": [1600, 893],
"media/assets/projects/fake-news-detection/01.webp": [1600, 893],
"media/assets/projects/fake-news-detection/02.webp": [1600, 893],
"media/assets/projects/fake-news-detection/03.webp": [1600, 893],
"media/assets/projects/hero-predictive-maintenance/02.webp": [1600, 893],
"media/assets/projects/hero-predictive-maintenance/03.webp": [1600, 893],
"media/assets/projects/hero-predictive-maintenance/04.webp": [1600, 893],
"media/assets/projects/hero-predictive-maintenance/05.webp": [1600, 893],
"media/assets/projects/hero-predictive-maintenance/06.webp": [1600, 893],
"media/assets/projects/home-automation/01.webp": [1600, 1378],
"media/assets/projects/home-automation/02.webp": [1600, 893],
"media/assets/projects/smart-photo-frame/01.webp": [1600, 893],
"media/assets/projects/smart-photo-frame/02.webp": [1376, 768],
"media/assets/projects/smart-photo-frame/03.webp": [1600, 893],
"media/assets/projects/stock-predictor/02.webp": [1376, 768],
"media/assets/projects/stock-predictor/03.webp": [1600, 893],
"media/assets/projects/tail-sitting-vtol/01.webp": [1600, 893],
"media/assets/projects/tail-sitting-vtol/02.webp": [1600, 893],
"media/assets/projects/tail-sitting-vtol/03.webp": [1600, 893],
"media/assets/projects/tail-sitting-vtol/04.webp": [1600, 893],
"media/assets/projects/tail-sitting-vtol/05.webp": [1600, 893],
"media/assets/projects/tail-sitting-vtol/06.webp": [1600, 893],
"media/assets/projects/tail-sitting-vtol/07.webp": [1600, 873],
"media/assets/projects/tail-sitting-vtol/08.webp": [1600, 893],
"media/assets/experience/yhills/images/01.webp": [975, 683],
"media/assets/experience/thaejus-aerodyne/images/01.webp": [1600, 535],
"media/assets/experience/redynox/images/01.webp": [1046, 721],
"media/assets/experience/lohia-corp-limited/images/01.webp": [960, 1280],
"media/assets/experience/lohia-corp-limited/images/02.webp": [1280, 960],
"media/assets/experience/india-space-week/images/01.webp": [1115, 776],
"media/assets/experience/inamigos-foundation/images/01.webp": [1062, 763],
"media/assets/experience/future-interns/images/01.webp": [1103, 777],
"media/assets/experience/elevate-labs/images/01.webp": [780, 554],
"media/assets/experience/codec-technologies-india/images/01.webp": [944, 582],
"media/assets/experience/bharat-space-education-research-centre/images/01.webp": [1600, 1131],
"media/assets/experience/apexplanet-software/images/01.webp": [1089, 774],
"media/assets/certifications/bis/01.webp": [1104, 777],
"media/assets/certifications/bis/02.webp": [1105, 777],
"media/assets/certifications/bis/03.webp": [1103, 774],
"media/assets/certifications/forage/01.webp": [1098, 787],
"media/assets/certifications/google-data-analytics/01.webp": [725, 541],
"media/assets/certifications/guvi-hcl/01.webp": [1080, 720],
"media/assets/certifications/isro/01.webp": [1114, 786],
"media/assets/associations/cyber-hex/01.webp": [853, 629],
"media/assets/associations/cyber-hex/02.webp": [1600, 1200],
"media/assets/associations/cyber-hex/03.webp": [1600, 898],
"media/assets/associations/cyber-hex/04.webp": [1280, 960],
"media/assets/associations/cyber-hex/05.webp": [1600, 898],
"media/assets/associations/cyber-hex/06.webp": [1179, 788],
"media/assets/associations/ieee-ras/01.webp": [1600, 1200],
"media/assets/associations/ieee-ras/02.webp": [881, 530],
"media/assets/associations/ieee-ras/03.webp": [1200, 1600],
"media/assets/associations/jet-club/01.webp": [667, 468],
"media/assets/associations/jet-club/02.webp": [1600, 1304],
"media/assets/associations/jet-club/03.webp": [789, 563],
"media/assets/associations/jet-club/04.webp": [1600, 1200],
"media/assets/associations/jet-club/05.webp": [1280, 577],
"media/assets/associations/jet-club/06.webp": [1193, 827],
"media/assets/associations/jet-club/07.webp": [1515, 852],
"media/assets/associations/jet-club/09.webp": [1280, 960],
"media/assets/associations/jet-club/10.webp": [964, 585],
"media/assets/associations/jet-club/11.webp": [1071, 717],
"media/assets/associations/outreach/government-school/01.webp": [1600, 1067],
"media/assets/associations/outreach/government-school/02.webp": [1600, 1205],
"media/assets/associations/outreach/government-school/03.webp": [1600, 1205],
"media/assets/associations/outreach/government-school/04.webp": [1600, 1067],
"media/assets/associations/outreach/government-school/05.webp": [1600, 1067],
"media/assets/associations/outreach/rural-outreach/01.webp": [1600, 993],
"media/assets/associations/leadership/chanakya/01.webp": [1500, 842],
"media/assets/associations/leadership/chanakya/02.webp": [427, 571],
"media/assets/associations/leadership/chanakya/03.webp": [1500, 842],
"media/assets/associations/leadership/chanakya/04.webp": [1500, 842],
"media/assets/associations/leadership/chanakya/05.webp": [1500, 842],
"media/assets/associations/leadership/chanakya/06.webp": [716, 492],
"media/assets/associations/events/global-degrees/01.webp": [526, 332],
"media/assets/associations/events/global-degrees/02.webp": [594, 410],
"media/assets/associations/events/global-degrees/03.webp": [709, 574],
"media/assets/associations/events/iisc-open-day/01.webp": [963, 1280],
"media/assets/associations/events/iisc-open-day/02.webp": [963, 883],
"media/assets/associations/events/iisc-open-day/03.webp": [963, 1280],
"media/assets/associations/events/iisc-open-day/04.webp": [963, 1280],
"media/assets/associations/events/india-electronics-week/01.webp": [498, 498],
"media/assets/associations/events/india-electronics-week/02.webp": [720, 1280],
"media/assets/associations/events/india-electronics-week/03.webp": [720, 1280],
"media/assets/associations/events/india-electronics-week/04.webp": [720, 1280],
"media/assets/associations/events/india-electronics-week/05.webp": [720, 1280],
"media/assets/associations/events/leela-palace/01.webp": [1280, 960],
"media/assets/associations/events/leela-palace/02.webp": [1500, 2000],
"media/assets/associations/events/leela-palace/03.webp": [1280, 960],
"media/assets/associations/events/leela-palace/04.webp": [1600, 1600],
"media/assets/associations/events/leela-palace/05.webp": [960, 657],
"media/assets/associations/events/occupier-connect/01.webp": [582, 687],
"media/assets/associations/events/occupier-connect/02.webp": [960, 882],
"media/assets/associations/events/occupier-connect/04.webp": [1280, 960],
"media/assets/associations/events/occupier-connect/05.webp": [1280, 960],
"media/assets/associations/events/occupier-connect/06.webp": [1280, 960],
"media/assets/associations/events/open-day-elixir/01.webp": [1280, 720],
"media/assets/associations/events/open-day-elixir/02.webp": [1280, 720],
"media/assets/associations/events/open-day-elixir/03.webp": [1280, 720],
"media/assets/associations/events/open-day-elixir/04.webp": [1280, 720],
"media/assets/associations/events/open-day-elixir/05.webp": [1280, 720],
"media/assets/associations/events/shock-fest/01.webp": [1040, 585],
"media/assets/associations/events/shock-fest/02.webp": [1235, 697],
"media/assets/associations/events/shock-fest/03.webp": [1156, 867],
"media/assets/associations/campus-life/convocation/01.webp": [1600, 1066],
"media/assets/associations/campus-life/convocation/02.webp": [1600, 1066],
"media/assets/associations/campus-life/convocation/03.webp": [1280, 720],
"media/assets/associations/campus-life/convocation/04.webp": [1600, 979],
"media/assets/associations/campus-life/convocation/05.webp": [1600, 1303],
"media/assets/associations/campus-life/convocation/06.webp": [1600, 1234],
"media/assets/associations/campus-life/convocation/07.webp": [1600, 1227],
"media/assets/associations/campus-life/convocation/08.webp": [1280, 720],
"media/assets/associations/campus-life/kicad/01.webp": [1599, 899],
"media/assets/associations/campus-life/kicad/02.webp": [717, 546],
"media/assets/associations/campus-life/kicad/03.webp": [1280, 720],
"media/assets/associations/campus-life/msc-orientation/01.webp": [1566, 993],
"media/assets/associations/campus-life/msc-orientation/02.webp": [1200, 1600],
"media/assets/associations/campus-life/msc-orientation/03.webp": [1200, 1600],
"media/assets/achievements/ey-microsoft-ai-environmental-sustainability/01.webp": [1089, 760],
"media/assets/achievements/ey-microsoft-ai-environmental-sustainability/02.webp": [1079, 754],
"media/assets/achievements/iit-bhu-workshop/01.webp": [1105, 775]};

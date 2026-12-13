/**
 * Portfolio Data — Single Source of Truth
 * Edit this file to add new projects, skills, workflow notes, or certifications
 * without modifying index.html or rendering logic.
 */
window.PORTFOLIO_DATA = {
  profile: {
    name: 'Urvashi Sahu',
    handle: 'cosmicurvy',
    email: 'sahup9002@gmail.com',
    resumePath: 'assets/Urvashi_Sahu_Resume.pdf',
    links: {
      github: 'https://github.com/cosmicurvy',
      linkedin: 'https://linkedin.com/in/cosmicurvy',
      leetcode: 'https://leetcode.com/u/cosmic_urvy/',
      kaggle: 'https://www.kaggle.com/urvashisahu1720'
    }
  },

  projects: [
    /* ======================== PRIORITY FEATURED PROJECTS ======================== */
    {
      id: 'risklens',
      tier: 'featured',
      title: 'RiskLens',
      subtitle: 'Real-Time Fraud Detection & Risk Analytics Platform',
      categoryLabel: 'Machine Learning',
      categories: ['ml'],
      status: 'completed',
      image: 'images/risklens.jpeg',
      imageAlt: 'RiskLens real-time UPI fraud detection and risk analytics dashboard',
      summary:
        'A real-time UPI transaction monitoring platform that scores incoming events across multiple ML models to trigger automated ALLOW, REVIEW, or BLOCK decisions while tracking data drift.',
      highlights: [
        'Real-time transaction ingestion with FastAPI and Apache Kafka',
        'Multi-model risk scoring combining XGBoost classifiers and Isolation Forest',
        'Rule-and-model risk engine producing ALLOW, REVIEW, and BLOCK actions',
        'SQLite audit logging, Streamlit dashboard, and Evidently AI drift monitoring'
      ],
      stack: [
        'Python',
        'Kafka',
        'XGBoost',
        'Isolation Forest',
        'FastAPI',
        'SQLite',
        'Streamlit',
        'Docker',
        'Evidently AI'
      ],
      githubUrl: 'https://github.com/cosmicurvy/RiskLens',
      demoUrl: 'https://github.com/user-attachments/assets/f5b3342a-2739-4f28-96bd-9227caffb07b',
      demoLabel: 'Watch Demo',
      caseStudy: {
        problem:
          'Financial platforms must evaluate payment events in real time to flag fraudulent activity without creating excessive friction for legitimate users—and must detect when incoming data distributions shift over time.',
        architecture:
          'Incoming transactions are validated by a FastAPI service and published to an Apache Kafka topic. A consumer extracts features and runs three models—an XGBoost fraud classifier, a fraud scenario classifier, and an Isolation Forest anomaly detector—before a configurable risk engine assigns ALLOW, REVIEW, or BLOCK. Decisions are stored in SQLite, visualized in Streamlit, and monitored for drift via Evidently AI.',
        note:
          'Built on synthetic UPI transaction data with configurable decision thresholds intended for demonstration and portfolio evaluation rather than production banking use.'
      }
    },
    {
      id: 'vaani',
      tier: 'featured',
      title: 'Vaani',
      subtitle: 'Voice-Enabled Customer Support RAG System',
      categoryLabel: 'NLP & LLMs',
      categories: ['nlp'],
      status: 'completed',
      image: 'images/vaani.png',
      imageAlt: 'Vaani bilingual voice-enabled customer support RAG interface',
      summary:
        'A bilingual (English and Hinglish) voice-enabled customer support chatbot for an e-commerce store, combining hybrid RAG retrieval, conversational memory, and verified order tracking.',
      highlights: [
        'Hybrid retrieval combining Qdrant vector search, BM25, and reranking',
        'Stateful multi-turn conversational memory powered by LangGraph',
        'End-to-end voice support using Faster-Whisper (STT) and Gemini TTS',
        'Grounded English and Hinglish responses with source citations and evaluation'
      ],
      stack: [
        'Python',
        'FastAPI',
        'RAG',
        'Qdrant',
        'BM25',
        'LangGraph',
        'Faster-Whisper',
        'Gemini TTS',
        'Docker'
      ],
      githubUrl: 'https://github.com/cosmicurvy/vaani',
      demoUrl: '',
      demoLabel: '',
      caseStudy: {
        problem:
          'Customer support users often switch between English and Hinglish and need quick, accurate answers about return, refund, warranty, and order status without digging through long policy documents.',
        architecture:
          'User queries arrive via text or voice (transcribed with Faster-Whisper). A hybrid retrieval pipeline combines Qdrant semantic search and BM25 lexical matching with BGE reranking, while LangGraph manages conversation memory and multi-step order verification against SQLite. Responses are grounded in policy documents and synthesized back to speech with Gemini TTS.',
        note:
          'Evaluated across bilingual RAG test cases, multi-turn conversation scenarios, and voice latency benchmarks using DeepEval and Pytest; repository README documents both strengths and current latency/ASR areas to improve.'
      }
    },
    {
      id: 'demandiq',
      tier: 'featured',
      title: 'DemandIQ',
      subtitle: 'Demand Forecasting & Optimization',
      categoryLabel: 'Forecasting',
      categories: ['forecasting', 'ml'],
      status: 'planned',
      image: '',
      imageAlt: 'DemandIQ planned time-series demand forecasting visual',
      summary:
        'Planned end-to-end time-series demand forecasting and inventory optimization system designed to connect statistical demand forecasts with business cost decisions.',
      highlights: [
        'Currently in planning and early exploratory development',
        'Focused on multi-store time-series forecasting and seasonality analysis',
        'Designed to pair demand predictions with inventory optimization trade-offs',
        'Implementation, evaluation metrics, and repository link will be added upon completion'
      ],
      stack: [
        'Python',
        'Time Series',
        'Forecasting',
        'Optimization',
        'FastAPI',
        'Streamlit',
        'Docker'
      ],
      githubUrl: '',
      demoUrl: '',
      demoLabel: '',
      caseStudy: {
        problem:
          'Retail teams face asymmetric costs when forecasting demand: under-forecasting causes stockouts and lost revenue, while over-forecasting ties up capital and increases waste.',
        architecture:
          'Planned pipeline covering exploratory seasonality analysis, leak-free time-based validation, gradient-boosted demand forecasting, and cost-aware inventory decision modeling behind an interactive dashboard.',
        note:
          'Status: Planned / In Development. No model accuracy, optimization gains, or deployment results are claimed until implementation and validation are complete.'
      }
    },

    /* ======================== ADDITIONAL & FOUNDATIONAL PROJECTS ======================== */
    {
      id: 'amazon-reviews-nlp',
      tier: 'archive',
      title: 'Amazon Reviews: Topics & Sentiment',
      subtitle: 'Topic Modeling & Multi-Model Sentiment Analysis',
      categoryLabel: 'NLP & LLMs',
      categories: ['nlp', 'analytics'],
      status: 'completed',
      image: 'images/sentiment_preview.png',
      imageAlt: 'Amazon reviews topic modeling and sentiment analysis results',
      summary:
        'Extracts recurring customer themes via LDA topic modeling and compares sentiment classification across Word2Vec, LSTM, and DistilBERT models.',
      highlights: [
        'Unsupervised LDA topic discovery paired with WordCloud exploration',
        'Compared classical embeddings, LSTM, and DistilBERT for sentiment'
      ],
      stack: ['Python', 'NLP', 'LDA', 'Word2Vec', 'LSTM', 'DistilBERT'],
      githubUrl: 'https://github.com/cosmicurvy/amazon-reviews-nlp',
      demoUrl: 'https://github.com/cosmicurvy/amazon-reviews-nlp/tree/main/images',
      demoLabel: 'Screenshots',
      caseStudy: {
        problem:
          'Unstructured product reviews contain rich customer feedback that is difficult to summarize at scale without combining topic discovery and sentiment polarity.',
        architecture:
          'Text preprocessing feeds LDA topic modeling alongside comparative supervised sentiment pipelines using Word2Vec, LSTM, and DistilBERT.'
      }
    },
    {
      id: 'qa-rag-system',
      tier: 'archive',
      title: 'QA RAG System',
      subtitle: 'Research Paper Question-Answering Pipeline',
      categoryLabel: 'NLP & LLMs',
      categories: ['nlp'],
      status: 'completed',
      image: 'images/rag.png',
      imageAlt: 'QA RAG system answering a question about an NLP research paper',
      summary:
        'Question-answering pipeline for NLP research papers using recursive chunking, Hugging Face embeddings, ChromaDB retrieval, Ollama inference, and DeepEval testing.',
      highlights: [
        'Recursive text chunking and dense retrieval with ChromaDB',
        'Containerized with Docker and automated CI/CD via GitHub Actions'
      ],
      stack: ['Python', 'ChromaDB', 'Hugging Face', 'FastAPI', 'Ollama', 'DeepEval', 'Docker'],
      githubUrl: 'https://github.com/cosmicurvy/qa-rag-system',
      demoUrl: 'https://github.com/cosmicurvy/qa-rag-system/tree/main/screenshots',
      demoLabel: 'Screenshots',
      caseStudy: {
        problem:
          'Navigating dense academic NLP papers to extract specific methods and findings is time-consuming without grounded retrieval.',
        architecture:
          'Documents are split via recursive chunking, embedded with Hugging Face models into ChromaDB, queried via FastAPI with Ollama for local generation, and evaluated with DeepEval inside a Dockerized CI/CD workflow.'
      }
    },
    {
      id: 'customer-churn',
      tier: 'archive',
      title: 'Customer Churn Prediction',
      subtitle: 'Explainable Retention Modeling & Dashboard',
      categoryLabel: 'Machine Learning',
      categories: ['ml', 'analytics'],
      status: 'completed',
      image: 'images/customer_churn_preview.png',
      imageAlt: 'Customer churn prediction Streamlit application',
      summary:
        'End-to-end churn classification workflow covering EDA, feature engineering, class-imbalance handling, cross-validation, SHAP explainability, Tableau reporting, and Streamlit deployment.',
      highlights: [
        'Handled class imbalance with Imbalanced-learn and cross-validated models',
        'Integrated SHAP feature attribution and interactive Streamlit inference'
      ],
      stack: ['Python', 'Scikit-learn', 'SHAP', 'Imbalanced-learn', 'Streamlit', 'Tableau'],
      githubUrl: 'https://github.com/cosmicurvy/Customer-Churn-Prediction',
      demoUrl: 'https://customer-churn-prediction-pwappywh3appgedre6bwm6p.streamlit.app',
      demoLabel: 'Live Demo',
      caseStudy: {
        problem:
          'Identifying at-risk customers early requires both reliable classification on imbalanced data and interpretable drivers so teams know why a customer may churn.',
        architecture:
          'Combines preprocessing, resampling, cross-validated classification, and SHAP explanations served through a live Streamlit web app alongside a Tableau summary view.'
      }
    },
    {
      id: 'loan-approval',
      tier: 'archive',
      title: 'Two-Stage Loan Approval System',
      subtitle: 'Sequential Classification & Regression Pipeline',
      categoryLabel: 'Machine Learning',
      categories: ['ml'],
      status: 'completed',
      image: 'images/loan.png',
      imageAlt: 'Two-stage loan approval Streamlit application',
      summary:
        'A two-stage Random Forest pipeline where the first model predicts loan eligibility and the second estimates the approved loan amount, deployed in Streamlit.',
      highlights: [
        'Sequential two-model workflow separating approval and amount estimation',
        'Interactive live prediction interface deployed on Streamlit Cloud'
      ],
      stack: ['Python', 'Scikit-learn', 'Random Forest', 'Streamlit'],
      githubUrl: 'https://github.com/cosmicurvy/2-Stage-Loan-Approval-System',
      demoUrl: 'https://2-stage-loan-approval-system-f4b526kvccxtxzrw7swbb9.streamlit.app',
      demoLabel: 'Live Demo',
      caseStudy: {
        problem:
          'Loan underwriting involves two linked decisions: whether to approve an applicant and how much credit to extend if approved.',
        architecture:
          'Stage 1 classifies approval probability; approved cases pass into Stage 2 regression to estimate the loan amount, packaged into a live Streamlit app.'
      }
    },
    {
      id: 'spam-detection',
      tier: 'archive',
      title: 'Spam Detection Classifier',
      subtitle: 'Text Preprocessing & Flask Inference Service',
      categoryLabel: 'NLP & LLMs',
      categories: ['nlp', 'ml'],
      status: 'completed',
      image: 'images/spam_detection_preview.png',
      imageAlt: 'Spam detection classifier preview',
      summary:
        'Classifies SMS/text messages as spam or ham using NLTK preprocessing, exploratory word clouds, supervised ML classification, and a Flask web interface.',
      highlights: [
        'NLTK text cleaning, tokenization, and vectorization pipeline',
        'Served predictions through a lightweight Flask application'
      ],
      stack: ['Python', 'Scikit-learn', 'NLTK', 'WordCloud', 'Flask'],
      githubUrl: 'https://github.com/cosmicurvy/Spam-Detection',
      demoUrl: 'https://github.com/cosmicurvy/Spam-Detection/tree/main/images',
      demoLabel: 'Screenshots',
      caseStudy: {
        problem:
          'Filtering unwanted spam messages requires reliable text normalization and fast classification.',
        architecture:
          'NLTK preprocessing transforms raw text into feature vectors for classification, exposed via a simple Flask app.'
      }
    },
    {
      id: 'retail-intelligence',
      tier: 'archive',
      title: 'Retail Intelligence System',
      subtitle: 'Store Sales Prediction Model',
      categoryLabel: 'Forecasting',
      categories: ['ml', 'forecasting'],
      status: 'completed',
      image: 'images/retail.png',
      imageAlt: 'Retail intelligence sales prediction project preview',
      summary:
        'Machine learning workflow built to explore retail sales patterns and predict store-level sales performance.',
      highlights: [
        'Exploratory feature analysis across store sales attributes',
        'End-to-end supervised regression pipeline in Python'
      ],
      stack: ['Python', 'Pandas', 'Scikit-learn'],
      githubUrl: 'https://github.com/cosmicurvy/Retail-Intelligence-System',
      demoUrl: '',
      demoLabel: '',
      caseStudy: {
        problem:
          'Understanding store-level sales drivers helps retail planners anticipate revenue fluctuations.',
        architecture:
          'Data cleaning, feature preparation, and supervised regression modeling implemented in Python.'
      }
    }
    // {
    //   id: 'delhivery-analysis',
    //   tier: 'archive',
    //   title: 'Delivery Dataset Analysis',
    //   subtitle: 'EDA, Hypothesis Testing & Modeling',
    //   categoryLabel: 'Data Analytics',
    //   categories: ['analytics'],
    //   status: 'completed',
    //   image: 'images/delivery.png',
    //   imageAlt: 'Delivery logistics dataset exploratory analysis charts',
    //   summary:
    //     'Statistical exploration, hypothesis testing, and predictive modeling on logistics and delivery performance data.',
    //   highlights: [
    //     'Structured EDA on delivery times, routes, and operational bottlenecks',
    //     'Hypothesis testing with SciPy to validate statistical differences'
    //   ],
    //   stack: ['Python', 'Pandas', 'NumPy', 'SciPy', 'Statistics', 'EDA'],
    //   githubUrl: 'https://github.com/cosmicurvy/Delhivery-Dataset',
    //   demoUrl: '',
    //   demoLabel: '',
    //   caseStudy: {
    //     problem:
    //       'Logistics datasets contain noisy timestamps and route segments that must be cleaned and statistically tested before drawing operational conclusions.',
    //     architecture:
    //       'Performed data aggregation, outlier inspection, SciPy hypothesis testing, and baseline predictive modeling.'
    //   }
    // }
  ],

  skills: [
    {
      category: 'Programming and Data Analysis',
      subtitle: 'Foundational languages, querying, and statistical exploration',
      icon: 'data',
      items: [
        'Python',
        'SQL / MySQL',
        'Pandas',
        'NumPy',
        'SciPy',
        'Statistics',
        'Data Visualization'
      ]
    },
    {
      category: 'Machine Learning',
      subtitle: 'Tabular modeling, validation, tuning, and interpretability',
      icon: 'ml',
      items: [
        'Scikit-learn',
        'XGBoost',
        'Feature Engineering',
        'Model Evaluation',
        'Hyperparameter Tuning',
        'SHAP'
      ]
    },
    {
      category: 'Deep Learning and NLP',
      subtitle: 'Language models, hybrid retrieval, and conversational pipelines',
      icon: 'nlp',
      items: [
        'TensorFlow',
        'NLP',
        'Transformers',
        'RAG',
        'LangChain',
        'LangGraph'
      ]
    },
    {
      category: 'Tools and Deployment',
      subtitle: 'APIs, dashboards, containerization, CI/CD, and monitoring',
      icon: 'deploy',
      items: [
        'Git and GitHub',
        'FastAPI',
        'Streamlit',
        'Docker',
        'GitHub Actions',
        'CI/CD',
        'Evidently AI',
        'Tableau'
      ]
    }
  ],

  workflow: [
    {
      step: '01',
      shortTitle: 'Understand the Problem',
      title: 'Frame the objective and constraints',
      description:
        'Translate a real-world question into a clear ML, NLP, or analytics formulation—defining the target, decision thresholds, failure modes, and what a useful output looks like for end users.',
      outputs: ['Problem definition & success criteria', 'Baseline assumptions & constraints']
    },
    {
      step: '02',
      shortTitle: 'Collect & Explore Data',
      title: 'Audit structure, distributions, and signal',
      description:
        'Inspect schema integrity, missingness, class imbalance, temporal patterns, and potential data leakage before making modeling assumptions.',
      outputs: ['Exploratory analysis notebooks', 'Data quality & leakage checks']
    },
    {
      step: '03',
      shortTitle: 'Clean & Preprocess',
      title: 'Build reproducible transformation pipelines',
      description:
        'Handle missing values, outliers, text normalization, and train/validation splits cleanly so preprocessing behaves identically during training and inference.',
      outputs: ['Modular preprocessing scripts', 'Consistent train/inference schemas']
    },
    {
      step: '04',
      shortTitle: 'Stats & Feature Engineering',
      title: 'Test hypotheses and craft domain features',
      description:
        'Use statistical tests and domain intuition to create informative signals—such as behavioral aggregates, lag/seasonality features, or hybrid lexical-semantic retrieval cues.',
      outputs: ['Hypothesis test findings', 'Engineered feature pipelines']
    },
    {
      step: '05',
      shortTitle: 'Build & Evaluate Models',
      title: 'Benchmark baselines and validate rigorously',
      description:
        'Start with simple baselines, compare candidate architectures with appropriate validation splits, tune hyperparameters, and evaluate metrics aligned to the task (not just raw accuracy).',
      outputs: ['Cross-validated comparisons', 'Task-aligned evaluation reports']
    },
    {
      step: '06',
      shortTitle: 'Interpret Results',
      title: 'Inspect errors, explainability, and limits',
      description:
        'Use tools like SHAP, error slicing, and RAG faithfulness/relevancy checks to understand why a model predicts what it does and document honest limitations.',
      outputs: ['SHAP / error analysis insights', 'Documented trade-offs & limitations']
    },
    {
      step: '07',
      shortTitle: 'Deploy & Monitor',
      title: 'Ship usable interfaces and watch for drift',
      description:
        'Expose models through FastAPI or Streamlit, containerize with Docker, automate checks with GitHub Actions, and monitor data drift with Evidently AI.',
      outputs: ['Containerized APIs & dashboards', 'Drift & performance monitoring']
    }
  ],

  certifications: [
    {
      year: '2026',
      title: 'Data Science, Machine Learning, Deep Learning & NLP Bootcamp',
      issuer: 'Krish Naik — Udemy',
      credentialUrl: 'https://ude.my/UC-b637cb55-c223-4137-a72a-7076dac0193e'
    }
  ]
};

const PORTFOLIO_DATA = {
  hero: {
    title: "Anish Pathak",
    subtitle: "Initializing Portfolio v1.0.2...",
    tagline: "Third-year CS undergraduate aspiring AI Engineer",
    description: "Specializing in the design and deployment of high-performance, production-ready AI systems. Architecting low-latency deep learning models for edge environments.",
    systemInfo: {
      OS: "Windows 95 (Build 950)",
      Processor: "Intel Pentium Pro @ 200 MHz",
      RAM: "64.0 MB EDO RAM",
      SystemType: "32-bit AI Workstation"
    }
  },
  about: {
    title: "About Me",
    profilePic: `
      <div class="pixel-avatar-container">
        <svg class="pixel-avatar" viewBox="0 0 16 16" width="128" height="128">
          <!-- Background -->
          <rect width="16" height="16" fill="#008080" />
          <!-- Hair -->
          <path d="M3,2 H13 V5 H12 V6 H11 V5 H5 V6 H4 V5 H3 V2 Z" fill="#1b120c" />
          <!-- Skin -->
          <rect x="4" y="5" width="8" height="6" fill="#fde0c5" />
          <rect x="5" y="11" width="6" height="2" fill="#fde0c5" />
          <!-- Eyes -->
          <rect x="5" y="7" width="2" height="1" fill="#fff" />
          <rect x="6" y="7" width="1" height="1" fill="#0b5394" />
          <rect x="9" y="7" width="2" height="1" fill="#fff" />
          <rect x="9" y="7" width="1" height="1" fill="#0b5394" />
          <!-- Mouth -->
          <rect x="7" y="9" width="2" height="1" fill="#dd7e6b" />
          <!-- Shirt -->
          <path d="M2,13 H14 V16 H2 Z" fill="#20124d" />
          <path d="M7,13 H9 V15 H7 Z" fill="#fde0c5" />
        </svg>
      </div>
    `,
    bio: `
      <p>I am a third-year Computer Science undergraduate at Vishwakarma University specializing in the design and deployment of high-performance, production-ready AI systems.</p>
      <p>My core research and engineering focus is on architecting low-latency deep learning models for edge environments, utilizing PyTorch, quantization (INT8/GGUF), and LoRA fine-tuning.</p>
      <p>I actively work on building systems that bridge the gap between heavy cloud-based foundation models and resource-constrained edge hardware, aiming for completely local and private inference.</p>
      <p><strong>Opportunities Sought:</strong> Seeking internships and full-time opportunities in AI Engineering, focusing on scalable and robust machine learning solutions.</p>
    `
  },
  skills: {
    title: "Technical Skills",
    categories: [
      {
        name: "Languages",
        items: [
          { name: "Python (Primary)", level: 95 },
          { name: "C", level: 85 },
          { name: "MySQL", level: 80 }
        ]
      },
      {
        name: "Frameworks & Libraries",
        items: [
          { name: "PyTorch", level: 90 },
          { name: "TensorFlow", level: 80 },
          { name: "FastAPI / Streamlit", level: 88 },
          { name: "Hugging Face / Transformers", level: 85 },
          { name: "CNN / ViT / YOLO", level: 90 },
          { name: "Scikit-Learn", level: 85 }
        ]
      },
      {
        name: "Tools & Ops",
        items: [
          { name: "Git / GitHub", level: 90 },
          { name: "Weights & Biases (W&B)", level: 80 },
          { name: "Ollama / GGUF / Llama", level: 88 },
          { name: "NumPy / Pandas", level: 95 }
        ]
      },
      {
        name: "Platforms & Cloud",
        items: [
          { name: "Google Cloud (GCP)", level: 75 },
          { name: "Linux / Ubuntu", level: 85 }
        ]
      }
    ]
  },
  projects: [
    {
      title: "AETHER - Edge Mixture-of-Experts AI Agent",
      tech: "Ollama, GGUF models, Qwen2.5, Unsloth, LoRA, Python, AST",
      description: "Architected and deployed a hardware-aware, local-first Mixture-of-Experts (MoE) AI agent running entirely offline on an 8GB VRAM edge device.",
      link: "https://github.com/Anishp-cell/AETHER_v1.0",
      details: "Resolves low-latency multi-tool orchestration on resource-constrained hardware budgets using quantization (INT8/GGUF) and autonomous skill generation."
    },
    {
      title: "Citypulse - AI-Powered Road Safety Platform",
      tech: "FastAPI, YOLOv8, Google Gemini 2.0 Flash Lite, Python",
      description: "A real-time road safety platform that detects vehicle collisions and road potholes using computer vision pipelines.",
      link: "https://github.com/Anishp-cell/citypulse-yolo",
      details: "Focuses on reducing emergency dispatch delays via asynchronous video processing and fail-safe AI-powered medical guidance."
    },
    {
      title: "SkillBridge - Career Guidance Engine",
      tech: "Next.js 14, FastAPI, GCP Cloud Run, PyMuPDF, Gemini API",
      description: "A syllabus-driven career guidance engine that bridges the gap between university curricula and evolving industry expectations.",
      link: "https://github.com/Anishp-cell/SkillBridge-AI",
      details: "Automatically maps coursework syllabus to industrial skills and generates personalized career roadmaps using multi-interest signals."
    },
    {
      title: "Zero-Dependency Autoregressive Transformer in C",
      tech: "Pure C, Pointer Arithmetic, PyTorch (compilation bridge)",
      description: "A 565K-parameter generative Transformer implemented entirely in pure C without external deep learning frameworks.",
      link: "https://github.com/Anishp-cell/mini_transformer_C",
      details: "Achieves bare-metal CPU optimization and ultra-low generation initialization latency with a minimal memory footprint."
    },
    {
      title: "Emotion Recognition Hybrid CNN + ViT (Research)",
      tech: "MobileNetV3-Small, Vision Transformer, PyTorch, SWA, EMA",
      description: "A hybrid CNN-ViT architecture for facial emotion classification merging local inductive biases with global attention.",
      link: "https://github.com/Anishp-cell/emotion-recognition-cnn-vit",
      details: "Optimizes generalization and counters label noise for a compact model suitable for edge deployment. Currently under peer review."
    },
    {
      title: "ID Card Detection & Face Verification System",
      tech: "YOLOv11, MTCNN, ResNet-18 Siamese Network, CBAM, CUDA",
      description: "An end-to-end biometrically-assured identity verification system combining card localization and facial verification.",
      link: "https://github.com/Anishp-cell",
      details: "Resolves low-quality ID photos via attention-guided restoration to improve target facial verification consistency."
    },
    {
      title: "Mini Metro AI - Autonomous Subway Routing Agent",
      tech: "Python, OpenCV, NumPy, PyAutoGUI, Graph Algorithms",
      description: "An autonomous real-time control agent designed to play the minimalist subway-building simulator Mini Metro entirely through computer vision and simulated inputs.",
      link: "https://github.com/Anishp-cell/Mini_Metro_AI",
      details: "Automates game interactions without internal APIs; handles visual noise, occlusion, low OS-level input latency; and determines optimal routing across a non-planar graph."
    },
    {
      title: "PainSense - Multimodal Edge-AI Pain Assessment",
      tech: "Python, PyTorch, MediaPipe Face Mesh, FastAPI, SQLite, React",
      description: "A multimodal, edge-native digital health platform for continuous, objective pain assessment in non-verbal or critically ill ICU patients.",
      link: "https://github.com/Anishp-cell/PainSense",
      details: "Resolves reliance on subjective patient reporting by fusing facial micro-expression analysis and physiological vitals using a HIPAA-compliant privacy-first edge inference architecture."
    },
    {
      title: "NeuroFix - Neural Code Repair System",
      tech: "PyTorch, Custom Transformer Encoder-Decoder, BPE Tokenizer, AST",
      description: "An execution-verified neural code repair system using a custom Transformer to automatically detect and patch syntax, indentation, and type errors in Python.",
      link: "https://github.com/Anishp-cell/NeuroFix",
      details: "Addresses the high latency and non-deterministic patches of commercial LLMs by creating a localized, efficient, and execution-verified model that guarantees compilation success via unit-test-based verification."
    },
    {
      title: "Hostel Hub - Geospatial Recommendation System",
      tech: "FastAPI, PostgreSQL, PostGIS, React, TypeScript, Scikit-Learn",
      description: "A geospatial intelligence housing recommendation system that ranks regional housing options relative to neighborhood infrastructure.",
      link: "https://github.com/Anishp-cell/hostel-project",
      details: "Resolves the inefficiency of manual cross-referencing by coupling GIS operations with an interaction-driven machine learning ranking model to capture localized amenity density."
    },
    {
      title: "Dependency-Free Quantized Neural Network in C",
      tech: "Pure C, Python (quantization), int8_t/int32_t arithmetic",
      description: "A high-performance, dependency-free 3-layer Multilayer Perceptron (MLP) written in pure C for MNIST classification, using 8-bit integer quantization.",
      link: "https://github.com/Anishp-cell/NN_in_C",
      details: "Overcomes memory and FPU limitations on edge hardware by implementing a bare-metal, statically allocated, pure integer inference system with a 75% reduction in storage size."
    },
    {
      title: "Virtual Mouse - Camera-Based HCI System",
      tech: "Python, OpenCV, MediaPipe Hands, PyAutoGUI, EMA Filter",
      description: "An intelligent, camera-based Human-Computer Interaction (HCI) system translating hand gestures into precise mouse cursor movements.",
      link: "https://github.com/Anishp-cell/virtual-painter-",
      details: "Addresses ergonomic bottlenecks and accessibility barriers by implementing dynamic calibration, predictive jitter dampening, and a temporal confidence engine."
    },
    {
      title: "SIH PM Internship - AI Talent Matching Portal",
      tech: "React v19, FastAPI, SentenceTransformers, BeautifulSoup, HuggingFace",
      description: "An AI-powered Government Internship & Upskilling Portal matching student profiles with government agency roles and recommending targeted roadmaps.",
      link: "https://github.com/Anishp-cell/sih-backend",
      details: "Resolves high false negative rates from syntactic keyword matching by using dense vector embedding comparison."
    }
  ],
  hackathons: [
    "Winner: GDG Techspirit 2026",
    "Finalist: VIT Bhopal HealthHack 2026",
    "Participated: GenAI Chakra 4, QLoo LLM, TiDB AgentX 2025, SIH 2025 (national)"
  ],
  experience: [
    {
      role: "AI Lead & Coordinator",
      company: "University Tech Club",
      duration: "Sept 2024 - Present",
      bullets: [
        "Designs and delivers AI/ML hands-on workshops covering neural network optimization, NLP, and quantization basics.",
        "Mentors junior student researchers on designing robust pipelines and preparing research submissions.",
        "Coordinates group hackathon participations and community open-source coding sprints."
      ]
    },
    {
      role: "Student AI Researcher",
      company: "Vishwakarma University ML Lab",
      duration: "Nov 2024 - August 2025",
      bullets: [
        "Conducted research on facial emotion recognition under label noise using hybrid architectures.",
        "Designed a compact CNN-ViT model merging local features with global self-attention to reduce parameters for edge hardware.",
        "Co-authored two research papers focusing on computer vision and HCI accessibility frameworks."
      ]
    }
  ],
  education: [
    {
      degree: "B.Tech in Computer Science",
      institution: "Vishwakarma University",
      period: "Expected Graduation: June 2028",
      score: "CGPA: 8.95 (First Year)"
    },
    {
      degree: "Higher Secondary Certificate (HSC)",
      institution: "Vidhyadham Science College",
      period: "2022 – 2024",
      score: ""
    }
  ],
  certifications: [
    {
      name: "Hugging Face Transformers & NLP Specialization",
      issuer: "Hugging Face (Transformers, Spaces, Hub)",
      date: "August 2025",
      id: "HF-NLP-882319"
    },
    {
      name: "Google Cloud Associate Cloud Engineer (Preparation)",
      issuer: "Qwiklabs / Google Cloud",
      date: "December 2025",
      id: "GCP-ACE-98213"
    },
    {
      name: "Deep Learning Specialization",
      issuer: "DeepLearning.AI / Coursera",
      date: "May 2024",
      id: "DLAI-DL-77319"
    }
  ],
  achievements: [
    {
      title: "Leadership",
      detail: "AI Lead – University Tech Club | Designs and delivers AI/ML workshops; mentors junior researchers."
    },
    {
      title: "Research",
      detail: "Solo-authored paper on CNN-ViT emotion classifier is currently under review. Co-authored two research papers."
    },
    {
      title: "Patents",
      detail: "Preparing patent submission for the end-to-end PainSense (Multimodal Edge-AI Pain Assessment)."
    },
    {
      title: "Winner",
      detail: "GDG Techspirit 2026"
    }
  ],
  opensource: [
    {
      repo: "Anishp-cell/C-Transformer",
      role: "Author / Solo Contributor",
      description: "A 565K-parameter autoregressive Transformer written entirely in pure C without external deep learning frameworks. Focuses on bare-metal optimization.",
      link: "https://github.com/Anishp-cell/mini_transformer_C"
    },
    {
      repo: "Anishp-cell/AETHER",
      role: "Author / Lead Developer",
      description: "Hardware-aware, local-first Mixture-of-Experts (MoE) AI agent running offline on an 8GB VRAM edge device using quantized weights.",
      link: "https://github.com/Anishp-cell/AETHER_v1.0"
    }
  ],
  blog: [
    {
      id: "post1",
      title: "Emotion Recognition via Hybrid CNN + ViT",
      date: "Aug 2025",
      summary: "Under Review: Merging local inductive biases of MobileNet with global self-attention mechanisms of Vision Transformers for robust, edge-friendly face classification.",
      content: `
        <p>This research addresses the challenges of deployability and label noise in facial emotion recognition. By combining MobileNetV3-Small (for local feature extraction) with a compact Vision Transformer (ViT) for global contextual relationships, we achieve state-of-the-art results on compact resource footprint budgets.</p>
        <p>Key methodologies include:</p>
        <ul>
          <li><strong>Inductive Bias Integration:</strong> Leveraging convolution operations early in the network to capture edge and texture details quickly.</li>
          <li><strong>Global Multi-Head Attention:</strong> Using self-attention layers to map relationships between face areas (e.g., mouth shape relative to eyebrow furrow).</li>
          <li><strong>Noise Mitigation:</strong> Implementing SWA (Stochastic Weight Averaging) and EMA (Exponential Moving Average) to stabilize training labels.</li>
        </ul>
        <p>The resulting architecture has less than 2.8M parameters, making it fully suitable for edge-AI mobile platforms or embedded devices without sacrificing accuracy.</p>
      `
    },
    {
      id: "post2",
      title: "Real Time Hand Gesture Recognition for Healthcare",
      date: "Jan 2026",
      summary: "Submitted to Springer Nature: Building touchless human-computer interaction (HCI) control interfaces for sterile clinical settings using OpenCV and MediaPipe.",
      content: `
        <p>Sterility is critical in surgical operating rooms, making touchless interfaces highly desirable for medical imaging review and patient record monitoring.</p>
        <p>This paper presents a robust HCI pipeline:</p>
        <ol>
          <li><strong>Hand Landmark Extraction:</strong> MediaPipe Hands maps 21 3D coordinates on a standard camera stream.</li>
          <li><strong>Temporal Confidence Filter:</strong> An exponential moving average (EMA) filter dampens raw coord jitter to prevent accidental clicks.</li>
          <li><strong>Gesture State Machine:</strong> Translates specific spatial configurations (e.g. pinch, swipe, hold) into smooth cursor movements, keyboard clicks, and scroll actions.</li>
        </ol>
        <p>The system runs at 60 FPS on standard low-power edge CPUs, presenting an immediately accessible solution for sterile computer controls.</p>
      `
    },
    {
      id: "post3",
      title: "Deep Learning Emotion Detection for Music Recommendation",
      date: "Nov 2024",
      summary: "Published Work: An automated music playback recommendation engine that senses user expressions via webcam feeds to match song mood indices.",
      content: `
        <p>Music is deeply linked to mood. This project details the construction of a personalized music player that automatically adapts its queue to the user's emotional state.</p>
        <p>We train a CNN classifier to predict basic emotions (Happy, Sad, Angry, Neutral) in real time. The predicted emotion maps to a predefined valence-arousal vector. This vector query is matched against a localized SQL music library index using cosine similarity on track descriptors.</p>
        <p>User feedback testing showed a 84% user satisfaction rate in automatic queue adjustments compared to static playlists.</p>
      `,
      link: "https://github.com/Anishp-cell/Emotion_Based_Music_Player"
    }
  ],
  contact: {
    title: "Internet Connection Wizard",
    description: "Welcome to the Portfolio Connection Wizard. Please enter your contact information to establish a communications channel with Anish Pathak.",
    email: "anishpathak778@gmail.com",
    linkedin: "https://linkedin.com/in/anish-pathak",
    github: "https://github.com/Anishp-cell"
  }
};

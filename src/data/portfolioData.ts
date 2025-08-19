export interface PortfolioPage {
  id: string;
  title: string;
  type: 'cover' | 'about' | 'skills' | 'project' | 'experience' | 'contact';
  content: {
    heading?: string;
    subheading?: string;
    description?: string;
    image?: string;
    technologies?: string[];
    links?: {
      github?: string;
      live?: string;
      demo?: string;
    };
    details?: string[];
    contact?: {
      email?: string;
      phone?: string;
      location?: string;
      social?: {
        linkedin?: string;
        github?: string;
        twitter?: string;
        website?: string;
      };
    };
  };
}

export const portfolioData: PortfolioPage[] = [
  {
    id: "cover",
    title: "Portfolio",
    type: "cover",
    content: {
      heading: "Juan",
      subheading: "Full Stack Developer",
      description: "Portfolio 2025",
    }
  },
  {
    id: "about",
    title: "About Me",
    type: "about",
    content: {
      heading: "About Me",
      description: "I'm a passionate Full Stack Developer with expertise in modern web technologies. I love creating innovative solutions and bringing ideas to life through code. With a strong foundation in both frontend and backend development, I enjoy tackling complex challenges and continuously learning new technologies.",
      details: [
        "🎓 Computer Science Graduate",
        "💼 3+ Years of Experience",
        "🌟 Passionate Problem Solver",
        "🚀 Always Learning New Technologies"
      ]
    }
  },
  {
    id: "skills",
    title: "Skills & Technologies",
    type: "skills",
    content: {
      heading: "Skills & Technologies",
      technologies: [
        "JavaScript", "TypeScript", "React", "Node.js", 
        "Python", "Express.js", "MongoDB", "PostgreSQL",
        "HTML5", "CSS3", "Tailwind CSS", "Git",
        "Docker", "AWS", "REST APIs", "GraphQL"
      ]
    }
  },
  {
    id: "project1",
    title: "E-Commerce Platform",
    type: "project",
    content: {
      heading: "E-Commerce Platform",
      description: "A full-featured e-commerce platform built with React and Node.js. Features include user authentication, product catalog, shopping cart, payment integration, and admin dashboard.",
      technologies: ["React", "Node.js", "MongoDB", "Stripe", "JWT"],
      links: {
        github: "https://github.com/username/ecommerce-platform",
        live: "https://ecommerce-demo.com"
      },
      details: [
        "🛒 Complete shopping cart functionality",
        "💳 Secure payment processing",
        "👤 User authentication & profiles",
        "📊 Admin dashboard with analytics"
      ]
    }
  },
  {
    id: "project2",
    title: "Task Management App",
    type: "project",
    content: {
      heading: "Task Management App",
      description: "A collaborative task management application with real-time updates, team collaboration features, and project tracking capabilities.",
      technologies: ["React", "TypeScript", "Socket.io", "Express", "PostgreSQL"],
      links: {
        github: "https://github.com/username/task-manager",
        demo: "https://task-manager-demo.com"
      },
      details: [
        "⚡ Real-time collaboration",
        "📋 Drag & drop task boards",
        "👥 Team management",
        "📈 Progress tracking & reports"
      ]
    }
  },
  {
    id: "project3",
    title: "Weather Dashboard",
    type: "project",
    content: {
      heading: "Weather Dashboard",
      description: "A responsive weather dashboard that provides current weather conditions, forecasts, and weather maps using multiple APIs.",
      technologies: ["React", "TypeScript", "Weather API", "Chart.js", "Tailwind CSS"],
      links: {
        github: "https://github.com/username/weather-dashboard",
        live: "https://weather-dashboard-demo.com"
      },
      details: [
        "🌤️ Current weather & forecasts",
        "🗺️ Interactive weather maps",
        "📊 Weather data visualization",
        "📱 Fully responsive design"
      ]
    }
  },
  {
    id: "experience",
    title: "Experience",
    type: "experience",
    content: {
      heading: "Professional Experience",
      details: [
        "💼 Senior Full Stack Developer at TechCorp (2022-Present)",
        "🚀 Full Stack Developer at StartupXYZ (2021-2022)",
        "👨‍💻 Junior Developer at WebSolutions (2020-2021)",
        "🎓 Computer Science Degree (2016-2020)"
      ]
    }
  },
  {
    id: "contact",
    title: "Contact",
    type: "contact",
    content: {
      heading: "Let's Connect",
      description: "I'm always interested in new opportunities and collaborations. Feel free to reach out!",
      contact: {
        email: "juan@example.com",
        phone: "+1 (555) 123-4567",
        location: "Your City, Country",
        social: {
          linkedin: "https://linkedin.com/in/juan",
          github: "https://github.com/juan",
          twitter: "https://twitter.com/juan",
          website: "https://juan.dev"
        }
      }
    }
  },
  {
    id: "back-cover",
    title: "Back Cover",
    type: "cover",
    content: {
      heading: "Thank You",
      subheading: "Let's Build Something Amazing Together",
      description: "Contact me for opportunities and collaborations",
    }
  }
];

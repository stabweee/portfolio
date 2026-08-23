import { Link, useParams } from 'react-router-dom';
import { IoMdArrowRoundBack } from "react-icons/io";
import { FiExternalLink } from "react-icons/fi";
import USATTMarkovAnalysis from "./assets/Markov_Analysis_of_USA_Table_Tennis_Ratings.pdf"
import './App.css';

export const projectData = [
  {
    slug: 'usatt-markov-analysis',
    title: 'USATT Markov Analysis',
    tag: 'Stochastic Modeling',
    summary:
      'A Markov analysis of USA Table Tennis (USATT) ratings.',
    tools: ['Python', 'NumPy', 'Pandas', 'Matplotlib', 'Seaborn'],
    link: USATTMarkovAnalysis,
    thanks: 'Thanks to Dr. Michael Fu for his guidance through this project.',
  },
  {
    slug: 'usatt-rating-analysis',
    title: 'USATT Rating Analysis',
    tag: 'Data Science, Machine Learning',
    summary:
      'The collection and analysis of USA Table Tennis (USATT) player demographics and tournament history data.',
    tools: ['Python', 'NumPy', 'Pandas', 'Matplotlib', "Seaborn", "SciPy", "Scikit-learn", "BeautifulSoup", "Selenium"],
    link: "https://github.com/stabweee/usatt_analysis",
    thanks: 'Thanks to Gregory Mascialino for his guidance through this project.',
  },
  {
    slug: 'neural-network-from-scratch',
    title: 'Neural Network from Scratch',
    tag: 'Machine Learning',
    summary:
      'A hands-on implementation built to understand neural network structure, gradient descent, and backpropagation from the ground up.',
    tools: ['Python', 'NumPy', 'Matplotlib', "SciPy"],
    link: "https://www.kaggle.com/code/stabweee/neural-network-from-scratch",
  },
  {
    slug: 'stocks-classifier',
    title: 'Stocks Classifier',
    tag: 'Machine Learning',
    summary:
      'An experimental classifier exploring applications of binary classification models.',
    tools: ['Python', 'NumPy', 'Pandas', 'Matplotlib', "yfinance", "Scikit-learn"],
    link: "https://www.kaggle.com/code/stabweee/stock-price-classifier",
  },
];

export default function Projects() {
  return (
    <section className="projects-panel" aria-label="Projects list">
      <p className="projects-eyebrow">Projects</p>

      <ul className="projects-list">
        {projectData.map((project) => (
          <li key={project.slug} className="projects-item-wrap">
            <Link to={`/projects/${project.slug}`} className="projects-item">
              <span className="projects-item-index">0{projectData.indexOf(project) + 1}</span>
              <span className="projects-item-body">
                <strong>{project.title}</strong>
                <span>{project.summary}</span>
              </span>
              <span className="projects-item-tag">{project.tag}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function ProjectPage() {
  const { slug } = useParams();
  const project = projectData.find((item) => item.slug === slug);
  const hasThanks = Boolean(project?.thanks);

  if (!project) {
    return (
      <section className="projects-panel" aria-label="Project not found">
        <Link to="/projects" className="projects-eyebrow">
            <IoMdArrowRoundBack size={24} />
            Projects
        </Link>
        <h2 className="projects-title">Project not found</h2>
        <p className="projects-intro">
          The project you requested does not exist.
        </p>
      </section>
    );
  }

  return (
    <section
      className={`projects-panel projects-detail${hasThanks ? ' projects-detail--has-thanks' : ''}`}
      aria-label={project.title}
    >
    <Link to="/projects" className="projects-eyebrow">
        <IoMdArrowRoundBack size={24} />
        Projects
    </Link>
      <h2 className="projects-title">{project.title}</h2>
      <p className="projects-meta">Tag: {project.tag}</p>
      <p className="projects-intro">{project.summary}</p>

      <div className="projects-detail-grid">
        <article>
          <span>Tools</span>
          <p>{project.tools.join(', ')}</p>
        </article>
        <a href={project.link} target="_blank" rel="noreferrer">
          <article>
            <span>Link</span>
            <FiExternalLink size={24} />
          </article>
        </a>
      </div>

      {hasThanks && (
        <section className="projects-thanks" aria-label="Project acknowledgment">
          <p>{project.thanks}</p>
        </section>
      )}
    </section>
  );
}
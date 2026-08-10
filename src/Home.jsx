import './App.css';

const bioText =
  'Freshman at the Georgia Institute of Technology with strong success in college-level curriculum centered around STEM coursework. Searching for opportunities to deepen understanding and build upon my creative and critical thinking skills in the realm of data science, statistics, and machine learning.';

export default function Home() {
  return (
    <article className="home-panel" aria-label="Biography">
      <p className="home-eyebrow">Home</p>
      <h2 className="home-title">Bio</h2>
      <p className="home-bio">{bioText}</p>
    </article>
  );
}
import { Link } from 'react-router-dom';
import './App.css';

const achievements = [
  {
    title: 'World Youth Championships',
    results: ["2023 U15 Boys' Doubles Quarterfinalist"],
  },
  {
    title: 'Pan American Championships',
    results:
       [
      "2026 FISU University Games Doubles Champion",
      "2026 FISU University Games Teams Silver",
      "2023 U15 Boys' Doubles Champion",
      "2023 U15 Boys' Singles, Team Silver Medalist",
      "2021 U13 Boys’ Teams, Mixed Doubles Silver Medalist",
    ],
  },
  {
    title: 'World Table Tennis',
    results: ["2023 Charleston U15 Boys' Singles Silver Medalist"],
  },
  {
    title: 'USA National Championships',
    results: [
      "2024 U17 National Team Champion",
      "2023 U15 Boys' Singles, Doubles, Mixed Doubles Champion",
      "2021 U13 Boys' Singles Champion",
    ],
  },
  {
    title: 'USA National Team',
    results: [
      "2024 U19, U17 National Team Member",
      "2023 U17, U15 National Team Member",
      "2022 U17, U15 National Team Member",
      "2021 U13, U15, U17 National Team Member",
    ],
  },
];

export default function TableTennis() {
  return (
    <section className="table-tennis-panel" aria-label="Table tennis achievements">
      <p className="table-tennis-eyebrow">Table Tennis</p>

      <div className="table-tennis-list">
        {achievements.map((achievement) => (
          <article key={achievement.title} className="table-tennis-item">
            <div className="table-tennis-item-head">
              <span className="table-tennis-item-title">{achievement.title}</span>
              <span className="table-tennis-item-line" aria-hidden="true" />
            </div>
            <ul>
            {achievement.results.map((award) => {
                return <li className="table-tennis-item-result">{award}</li>;
            })}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
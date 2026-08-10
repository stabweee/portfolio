import { FaGithub, FaLinkedinIn, FaInstagram } from 'react-icons/fa6';
import { CiMail } from 'react-icons/ci';
import './App.css';

const contacts = [
  {
    label: 'Gmail',
    href: 'mailto:stanleyhsu2008@gmail.com',
    icon: CiMail,
    detail: 'stanleyhsu2008@gmail.com',
  },
  {
    label: 'GitHub',
    href: 'https://github.com/stabweee',
    icon: FaGithub,
    detail: 'stabweee',
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/stanley-hsu-2b881a314/',
    icon: FaLinkedinIn,
    detail: 'Stanley Hsu',
  },
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/stanley.hsu__/',
    icon: FaInstagram,
    detail: '@stanley.hsu__',
  },
];

export default function Contacts() {
  return (
    <section className="contacts-panel" aria-label="Contact links">
      <p className="contacts-eyebrow">Contacts</p>

      <div className="contacts-grid">
        {contacts.map((contact) => {
          const Icon = contact.icon;

          return (
            <a
              key={contact.label}
              className="contact-card"
              href={contact.href}
              target={contact.href.startsWith('mailto:') ? undefined : '_blank'}
              rel={contact.href.startsWith('mailto:') ? undefined : 'noreferrer'}
            >
              <span className="contact-card-icon" aria-hidden="true">
                <Icon size={28} strokeWidth={1.75} />
              </span>
              <span className="contact-card-copy">
                <strong>{contact.label}</strong>
                <span>{contact.detail}</span>
              </span>
            </a>
          );
        })}
      </div>
    </section>
  );
}
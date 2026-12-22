import type { Metadata } from 'next';
import { SITE_URL } from '@/lib/site';

export const metadata: Metadata = {
  title: "Profile",
  description: "Anand Mohan - Applied Scientist at Amazon AGI. 7+ years of applied research in Speech and Language AI, leading continual learning and model alignment for production systems.",
  openGraph: {
    title: "Profile - Anand Mohan",
    description: "Applied Scientist at Amazon AGI. 7+ years of applied research in Speech and Language AI, leading continual learning and model alignment for production systems.",
    url: `${SITE_URL}/profile`,
    siteName: "Anand Mohan",
    locale: "en_US",
    type: "profile",
  },
  twitter: {
    card: "summary",
    title: "Profile - Anand Mohan",
    description: "Applied Scientist at Amazon AGI. 7+ years of applied research in Speech and Language AI.",
  },
  alternates: {
    canonical: `${SITE_URL}/profile`
  }
};

const EXPERIENCE = [
  {
    when: '2024 –',
    title: 'Applied Scientist, AGI',
    place: 'Amazon, Cambridge, UK',
    text: 'Leading continual learning and hot-fixing for speech-to-speech LLMs. Driving model alignment, supervised fine-tuning and preference learning for Alexa+ systems.',
    current: true,
  },
  {
    when: '2019 – 2024',
    title: 'Applied Scientist, AGI',
    place: 'Amazon, Hyderabad, India',
    text: 'Built production ASR systems, developed federated learning frameworks and led multilingual speech recognition initiatives.',
  },
  {
    when: '2015 – 2016',
    title: 'Software Engineer, Site24x7',
    place: 'Zoho, Chennai, India',
    text: 'Full-stack development for a performance monitoring platform: AngularJS web clients and Java APIs.',
  },
];

const EDUCATION = [
  {
    when: '2017 – 2019',
    title: 'Masters in Artificial Intelligence',
    place: 'Indian Institute of Science, Bangalore, India',
    text: 'Specialised in speech recognition and language modelling, published research on attention-based models.',
  },
  {
    when: '2011 – 2015',
    title: 'Bachelors in Electronics and Communication',
    place: 'National Institute of Technology, Calicut, India',
    text: 'Foundation in signal processing and communication systems, elected student representative.',
  },
];

const PUBLICATIONS = [
  {
    year: '2025',
    title: 'AMuSE: Attentive Multilingual Speech Encoding for Zero-Prior ASR',
    venue: 'IEEE International Conference on Acoustics, Speech and Signal Processing (ICASSP)',
    href: 'https://scholar.google.com/citations?user=D1KIt3cAAAAJ&hl=en',
  },
  {
    year: '2021',
    title: 'Cross-silo Federated Training in the Cloud with Diversity Scaling and SSL',
    venue: 'IEEE International Conference on Acoustics, Speech and Signal Processing (ICASSP)',
    href: 'https://ieeexplore.ieee.org/document/9413428',
  },
  {
    year: '2020',
    title: 'Towards Relevance and Sequence Modeling in Language Recognition',
    venue: 'IEEE Transactions on Audio, Speech and Language Processing',
    href: 'https://ieeexplore.ieee.org/document/9052484',
  },
  {
    year: '2019',
    title: 'Attention based Hybrid I-vector BLSTM Model for Language Recognition',
    venue: 'Annual Conference of the International Speech Communication Association (INTERSPEECH)',
    href: 'https://www.isca-archive.org/interspeech_2019/padi19_interspeech.html',
  },
  {
    year: '2019',
    title: 'End-to-End Language Recognition Using Attention Based Hierarchical GRU Models',
    venue: 'IEEE International Conference on Acoustics, Speech and Signal Processing (ICASSP)',
    href: 'https://sigport.org/documents/end-end-language-recognition-using-attention-based-hierarchical-gated-recurrent-unit',
  },
  {
    year: '2019',
    title: 'The LEAP Speaker Recognition System for NIST SRE 2018 Challenge',
    venue: 'IEEE International Conference on Acoustics, Speech and Signal Processing (ICASSP)',
    href: 'https://scholar.google.com/citations?user=D1KIt3cAAAAJ&hl=en',
  },
];

function Dated({ when, title, place, text, current }: { when: string; title: string; place: string; text: string; current?: boolean }) {
  return (
    <li>
      <time>{when}</time>
      <div>
        <h3>
          {title}
          {current && <span className="badge badge--ok ml-2 align-middle">Current</span>}
        </h3>
        <p className="ex">{place}</p>
        <p className="mt-1 text-sm">{text}</p>
      </div>
    </li>
  );
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="profile-block">
      <h2 className="lbl mb-3">{title}</h2>
      {children}
    </section>
  );
}

export default function AboutPage() {
  return (
    <div className="blog min-h-screen">
      <header className="site-container page-head">
        <h1 className="page-head__title">Anand Mohan</h1>
        <p className="page-head__dek">
          Applied Scientist at Amazon AGI, in the United Kingdom. 7+ years of applied research in large-scale speech
          and language AI: continual learning and hot-fixing for speech-to-speech LLMs, fine-tuning, preference
          learning and model alignment for production systems.
        </p>
      </header>

      <div className="site-container profile-grid">
        <Block title="Experience">
          <ol className="idx">
            {EXPERIENCE.map((item) => (
              <Dated key={item.when} {...item} />
            ))}
          </ol>
        </Block>

        <Block title="Education">
          <ol className="idx">
            {EDUCATION.map((item) => (
              <Dated key={item.when} {...item} />
            ))}
          </ol>
        </Block>

        <Block title="Publications">
          <ol className="idx">
            {PUBLICATIONS.map((item) => (
              <li key={item.title}>
                <time>{item.year}</time>
                <div>
                  <h3>
                    <a href={item.href} target="_blank" rel="noopener noreferrer">
                      {item.title}
                    </a>
                  </h3>
                  <p className="ex">{item.venue}</p>
                </div>
              </li>
            ))}
          </ol>
        </Block>

        <Block title="Patents">
          <ol className="idx">
            <li>
              <time>2025</time>
              <div>
                <h3>
                  <a
                    href="https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/12488798"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Continuous Learning for Machine Learning Models
                  </a>
                </h3>
                <p className="ex">US Patent No. 12488798</p>
              </div>
            </li>
          </ol>
        </Block>

        <Block title="Skills">
          <dl className="profile-skills">
            <dt className="lbl">Specialisations</dt>
            <dd>
              Post-training (supervised fine-tuning, preference learning), parameter-efficient fine-tuning (LoRA),
              large language models, distributed training, model alignment, production ML systems, ASR, S2S, LID.
            </dd>
            <dt className="lbl">Frameworks</dt>
            <dd>PyTorch, PySpark, TensorFlow, Kaldi-ASR.</dd>
          </dl>
        </Block>

        <Block title="Highlights">
          <ul className="list-ruled">
            <li>6+ publications in top-tier conferences (ICASSP, INTERSPEECH).</li>
            <li>US patent on continuous learning for ML models (2025).</li>
            <li>Led 80+ technical interviews for ML science roles.</li>
            <li>Reviewer for ICASSP, SPCOM and the Amazon ML Conference (2020 to 2025).</li>
            <li>
              Primary contributor to the{' '}
              <a
                href="https://coswara.iisc.ac.in/?locale=en-US"
                target="_blank"
                rel="noopener noreferrer"
                className="underline"
              >
                Coswara
              </a>{' '}
              COVID-19 detection tool.
            </li>
          </ul>
        </Block>

        <Block title="Contact">
          <p className="mb-4 max-w-prose">Interested in discussing the latest advances in AI?</p>
          <div className="flex flex-wrap gap-3">
            <a href="mailto:moghan.anand@gmail.com" className="btn btn--primary">
              Get in touch
            </a>
            <a
              href="https://firebasestorage.googleapis.com/v0/b/anandmoghan-me.appspot.com/o/public%2Fdocs%2FAnand%20Mohan%20-%20Resume.pdf?alt=media"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--secondary"
            >
              View resume
            </a>
          </div>
        </Block>
      </div>
    </div>
  );
}

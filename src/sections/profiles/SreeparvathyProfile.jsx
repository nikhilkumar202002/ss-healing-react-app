import {
  ProfileButton,
  ProfileClosing,
  ProfileDisclosure,
  ProfileHero,
  ProfileRow,
} from '@/components/profile/ProfileLayout';

const DISCOVERY_CALL_URL =
  'https://wa.me/919000606792?text=Hi%20Sreeparvathy%2C%20I%20would%20like%20to%20book%20a%20discovery%20call.';
const CORPORATE_TRAINING_URL =
  'mailto:sreeparvathy.coach@gmail.com?subject=Corporate%20Training%20Enquiry%20-%20Sreeparvathy%20C%20M';

const EXPERTISE = [
  {
    title: 'Transformational & Mindset Coaching',
    text: 'Helping individuals recognise what holds them back, reconnect with their strengths and move towards greater clarity, confidence and personal freedom.',
  },
  {
    title: 'Emotional Intelligence & Professional Development',
    text: 'Developing self-awareness, emotional self-management, empathy and relationship management to strengthen personal effectiveness and professional relationships.',
  },
  {
    title: 'Corporate Training & Leadership Development',
    text: 'Experiential learning programmes for organisations focusing on emotional intelligence, communication, resilience, team effectiveness, conflict management and leadership development.',
  },
  {
    title: "Women's Leadership & Growth",
    text: 'Supporting women to navigate the complexities of leadership, overcome the invisible weight of expectations and self-doubt, and lead with confidence, clarity and authenticity. Helping women rise professionally without losing themselves in the process.',
  },
];

const APPROACH = [
  'Coaching and reflective inquiry',
  'Emotional intelligence frameworks',
  'Trauma-informed understanding',
  'Mindset and behavioural practices',
  'Holistic wellness techniques',
];

const DETAILS = [
  {
    title: 'Coaching Approach',
    items: [
      'Understanding the individual’s present situation, challenges and goals.',
      'Identifying emotional patterns, limiting beliefs and areas where the person feels stuck.',
      'Building self-awareness and recognising existing strengths and untapped potential.',
      'Developing practical strategies, personal agency and the confidence to take purposeful action.',
      'Supporting sustainable change so clients can move forward with greater independence, clarity and freedom.',
    ],
  },
  {
    title: 'Training & Leadership Expertise',
    items: [
      'Emotional intelligence: self-awareness, emotional self-management, empathy and relationship management.',
      'Leadership development and leadership presence.',
      "Women's leadership: navigating expectations, visibility, confidence and the often-unseen emotional load of leadership.",
      'Communication, interpersonal effectiveness and workplace relationships.',
      'Resilience, stress management and workplace well-being.',
      'Team effectiveness, collaboration and conflict management.',
    ],
  },
  {
    title: 'Holistic Toolkit',
    items: [
      'Trauma-informed coaching practices.',
      'Emotional Freedom Techniques (EFT).',
      'Reiki and energy-based wellness practices.',
      'Breathwork, meditation and relaxation practices.',
      'Mind-body awareness and other holistic well-being techniques.',
    ],
  },
  {
    title: 'Experience & Credentials',
    items: [
      '15+ years of experience in education, training and mentoring.',
      'Certified training and coaching credentials.',
      'Emotional Intelligence training and certification.',
      'Experience in trauma-informed coaching and emotional wellness.',
      'Training and practice across holistic wellness and healing modalities.',
    ],
  },
];

function Actions({ trainingLabel }) {
  return (
    <>
      <ProfileButton href={DISCOVERY_CALL_URL} external title="Book a discovery call on WhatsApp">
        Book a Discovery Call
      </ProfileButton>
      <ProfileButton href={CORPORATE_TRAINING_URL} variant="secondary" title="Email a corporate training enquiry">
        {trainingLabel}
      </ProfileButton>
    </>
  );
}

export default function SreeparvathyProfile() {
  return (
    <article className="pp" id="sreeparvathyProfile" aria-label="Sreeparvathy C M profile">
      <ProfileHero
        name="Sreeparvathy C M"
        roles={['Transformational Coach', 'Emotional Intelligence Coach', 'Corporate Trainer']}
        statement="Building Self-Awareness. Strengthening People. Transforming Potential."
        image="/assets/images/profile/sreeparvathi.jpg"
        imageAlt="Sreeparvathy C M, Transformational Coach, Emotional Intelligence Coach and Corporate Trainer"
        actions={<Actions trainingLabel="Corporate Training Enquiry" />}
      >
        <p>
          I work with individuals, professionals and organisations to unlock human potential through transformational coaching, emotional intelligence and experiential learning.
        </p>
        <p>
          My work focuses on helping people understand themselves, manage their emotions, recognise limiting patterns and develop the confidence and clarity to move forward.
        </p>
        <p>
          Drawing from coaching, emotional intelligence, trauma-informed practices and holistic wellness, I bring together diverse disciplines to create meaningful and sustainable transformation.
        </p>
      </ProfileHero>

      <div className="pp-body">
        <div className="container">
          <ProfileRow id="areas-of-expertise" title="Areas of Expertise">
            <div className="pp-blocks">
              {EXPERTISE.map((area) => (
                <div className="pp-block" key={area.title}>
                  <h3 className="pp-block-title">{area.title}</h3>
                  <p>{area.text}</p>
                </div>
              ))}
            </div>
          </ProfileRow>

          <ProfileRow id="my-approach" title="My Approach">
            <p className="pp-lead">Transformation begins with understanding what is happening within.</p>
            <p>My approach combines:</p>
            <ul className="pp-list">
              {APPROACH.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p>
              I help people identify their blocks, recognise their potential and develop the inner resources to create lasting change.
            </p>
          </ProfileRow>

          <ProfileRow id="more-details" title="In Detail">
            {DETAILS.map((section) => (
              <ProfileDisclosure key={section.title} title={section.title} items={section.items} />
            ))}
          </ProfileRow>
        </div>
      </div>

      <ProfileClosing
        title="Let's Work Together"
        text="Whether you are looking for personal transformation, leadership development or organisational training, let's explore how we can work together."
        actions={<Actions trainingLabel="Explore Corporate Training" />}
      />
    </article>
  );
}

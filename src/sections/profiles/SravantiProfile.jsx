import {
  ProfileButton,
  ProfileClosing,
  ProfileHero,
  ProfileRow,
} from '@/components/profile/ProfileLayout';

const PHONE_URL = 'tel:+919966010981';
const WHATSAPP_URL =
  'https://wa.me/919966010981?text=Hi%20Sravanti%2C%20I%20would%20like%20to%20book%20a%20one-on-one%20Clarity%20Call.';
const INSTAGRAM_URL = 'https://www.instagram.com/sravantiheals/';

const PILLARS = [
  {
    title: 'Energy Healing & Alignment',
    items: ['Usui Reiki and Karuna Reiki', 'Chakra-focused practices', 'Crystal Therapy', 'Angel Therapy and Energy practices'],
  },
  {
    title: 'Emotional Well-being & Inner Transformation',
    items: ['EFT (Emotional Freedom Techniques)', 'Inner Child Healing', 'Meditation and self-awareness', 'Guided reflective practices'],
  },
  {
    title: 'Therapeutic Yoga & Mindful Living',
    items: ['Therapeutic Yoga', 'Breath work', 'Mudra and Relaxation', 'Meditation and mindfulness'],
  },
];

const QUALIFICATIONS = [
  'Usui Reiki Grand Master',
  'Karuna Reiki Grand Master',
  'Certified EFT Practitioner',
  'Internationally Certified Yoga Teacher',
  'Certified Therapeutic Yoga Teacher',
  'Diploma in Yoga',
];

function Actions() {
  return (
    <>
      <ProfileButton href={PHONE_URL} title="Call +91 99660 10981">
        Book Clarity Call
      </ProfileButton>
      <ProfileButton href={WHATSAPP_URL} external variant="secondary" title="Chat with Sravanti on WhatsApp">
        Connect on WhatsApp
      </ProfileButton>
    </>
  );
}

export default function SravantiProfile() {
  return (
    <article className="pp" id="sravantiProfile" aria-label="Sravanti profile">
      <ProfileHero
        name="Sravanti"
        roles={['Energy Healing Practitioner', 'Holistic Transformation Coach', 'Certified Therapeutic Yoga Teacher']}
        statement="Integrating Energy, Emotional Well-being & Yoga for Holistic Growth"
        image="/assets/images/profile/sravanti.jpg"
        imageAlt="Sravanti, Energy Healing Practitioner, Holistic Transformation Coach and Certified Therapeutic Yoga Teacher"
        actions={<Actions />}
        footer={
          <ul className="pp-contact">
            <li>
              <a href={PHONE_URL}>
                <i className="bi bi-telephone" aria-hidden="true"></i>
                +91 99660 10981
              </a>
            </li>
            <li>
              <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
                <i className="bi bi-instagram" aria-hidden="true"></i>
                @sravantiheals
              </a>
            </li>
          </ul>
        }
      >
        <p>
          Sravanti is an energy healing practitioner and therapeutic yoga teacher passionate about helping individuals reconnect with themselves through energy practices, emotional awareness and mindful living.
        </p>
        <p>
          With a longstanding interest in meditation and years of personal practice, her journey evolved into formal training in Usui Reiki, Karuna Reiki, EFT, Crystal Therapy, Angel Therapy, Tarot reading, Meditation, Breath Work, Mudra and Therapeutic yoga.
        </p>
        <p>
          Her approach combines energy healing practices with yogic techniques and self-awareness tools, offering personalised sessions based on each individual&apos;s needs, comfort and goals.
        </p>
      </ProfileHero>

      <div className="pp-body">
        <div className="container">
          <ProfileRow id="healing-pillars" title="The Three Pillars of Her Work">
            <div className="pp-blocks pp-blocks--stack">
              {PILLARS.map((pillar) => (
                <div className="pp-block" key={pillar.title}>
                  <h3 className="pp-block-title">{pillar.title}</h3>
                  <ul className="pp-list pp-list--columns">
                    {pillar.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </ProfileRow>

          <ProfileRow id="qualifications" title="Qualifications & Training">
            <ul className="pp-credentials">
              {QUALIFICATIONS.map((q) => (
                <li key={q}>
                  <i className="bi bi-patch-check" aria-hidden="true"></i>
                  {q}
                </li>
              ))}
            </ul>
          </ProfileRow>

          <ProfileRow id="my-approach" title="Her Approach">
            <p>
              Every individual&apos;s journey is unique. Sravanti believes in listening first, understanding individual needs and then suggesting suitable practices. Her sessions are personalised, with an emphasis on self-awareness, inner balance and sustainable well-being.
            </p>
          </ProfileRow>
        </div>
      </div>

      <ProfileClosing
        title="Begin your journey towards greater awareness, balance and well-being."
        actions={<Actions />}
      >
        <button
          type="button"
          className="pp-text-link"
          data-bs-toggle="modal"
          data-bs-target="#enquiryModal"
          data-founder="sravanti"
        >
          Or send an enquiry
        </button>
      </ProfileClosing>
    </article>
  );
}

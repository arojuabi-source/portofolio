import FadeIn from './FadeIn';
import AnimatedText from './AnimatedText';
import ContactButton from './ContactButton';

const ABOUT_TEXT =
  "With more than five years of experience in design, i focus on branding, web design, and user experience, i truly enjoy working with businesses that aim to stand out and present their best image. Let's build something incredible together!";

const DECORATION_BASE =
  'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7';

const decorations = [
  {
    src: `${DECORATION_BASE}/moon_icon.11395d36.png`,
    alt: '3D moon',
    className:
      'left-[1%] top-[4%] w-[120px] sm:left-[2%] sm:w-[160px] md:left-[4%] md:w-[210px]',
    delay: 0.1,
    x: -80,
  },
  {
    src: `${DECORATION_BASE}/p59_1.4659672e.png`,
    alt: '3D object',
    className:
      'bottom-[8%] left-[3%] w-[100px] sm:left-[6%] sm:w-[140px] md:left-[10%] md:w-[180px]',
    delay: 0.25,
    x: -80,
  },
  {
    src: `${DECORATION_BASE}/lego_icon-1.703bb594.png`,
    alt: '3D lego brick',
    className:
      'right-[1%] top-[4%] w-[120px] sm:right-[2%] sm:w-[160px] md:right-[4%] md:w-[210px]',
    delay: 0.15,
    x: 80,
  },
  {
    src: `${DECORATION_BASE}/Group_134-1.2e04f3ce.png`,
    alt: '3D shapes group',
    className:
      'bottom-[8%] right-[3%] w-[130px] sm:right-[6%] sm:w-[170px] md:right-[10%] md:w-[220px]',
    delay: 0.3,
    x: 80,
  },
];

export default function AboutSection() {
  return (
    <section
      id="about"
      className="relative flex min-h-screen w-full flex-col items-center justify-center px-5 py-20 sm:px-8 md:px-10"
      style={{ backgroundColor: '#0C0C0C' }}
    >
      {decorations.map((decoration) => (
        <FadeIn
          key={decoration.src}
          delay={decoration.delay}
          x={decoration.x}
          y={0}
          duration={0.9}
          className={`pointer-events-none absolute ${decoration.className}`}
        >
          <img
            src={decoration.src}
            alt={decoration.alt}
            loading="lazy"
            decoding="async"
            draggable={false}
            className="h-auto w-full select-none"
          />
        </FadeIn>
      ))}

      <div className="relative z-10 flex flex-col items-center gap-10 sm:gap-14 md:gap-16">
        <FadeIn delay={0} y={40}>
          <h2
            className="hero-heading text-center font-black uppercase leading-none tracking-tight"
            style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
          >
            About me
          </h2>
        </FadeIn>

        <AnimatedText
          text={ABOUT_TEXT}
          className="max-w-[560px] text-center font-medium leading-relaxed"
          style={{ color: '#D7E2EA', fontSize: 'clamp(1rem, 2vw, 1.35rem)' }}
        />
      </div>

      <div className="relative z-10 mt-16 sm:mt-20 md:mt-24">
        <FadeIn delay={0.25} y={20}>
          <ContactButton />
        </FadeIn>
      </div>
    </section>
  );
}

import { useEffect, useRef } from 'react';

const IMAGES = [
  'https://motionsites.ai/assets/hero-space-voyage-preview-eECLH3Yc.gif',
  'https://motionsites.ai/assets/hero-codenest-preview-Cgppc2qV.gif',
  'https://motionsites.ai/assets/hero-vex-ventures-preview-BczMFIiw.gif',
  'https://motionsites.ai/assets/hero-stellar-ai-v2-preview-DjvxjG3C.gif',
  'https://motionsites.ai/assets/hero-asme-preview-B_nGDnTP.gif',
  'https://motionsites.ai/assets/hero-transform-data-preview-Cx5OU29N.gif',
  'https://motionsites.ai/assets/hero-vitara-preview-Cjz2QYyU.gif',
  'https://motionsites.ai/assets/hero-terra-preview-BFjrCr7T.gif',
  'https://motionsites.ai/assets/hero-skyelite-preview-DHaZIgUv.gif',
  'https://motionsites.ai/assets/hero-aethera-preview-DknSlcTa.gif',
  'https://motionsites.ai/assets/hero-designpro-preview-D8c5_een.gif',
  'https://motionsites.ai/assets/hero-stellar-ai-preview-D3HL6bw1.gif',
  'https://motionsites.ai/assets/hero-xportfolio-preview-D4A8maiC.gif',
  'https://motionsites.ai/assets/hero-orbit-web3-preview-BXt4OttD.gif',
  'https://motionsites.ai/assets/hero-nexora-preview-cx5HmUgo.gif',
  'https://motionsites.ai/assets/hero-evr-ventures-preview-DZxeVFEX.gif',
  'https://motionsites.ai/assets/hero-planet-orbit-preview-DWAP8Z1P.gif',
  'https://motionsites.ai/assets/hero-new-era-preview-CocuDUm9.gif',
  'https://motionsites.ai/assets/hero-wealth-preview-B70idl_u.gif',
  'https://motionsites.ai/assets/hero-luminex-preview-CxOP7ce6.gif',
  'https://motionsites.ai/assets/hero-celestia-preview-0yO3jXO8.gif',
];

const ROW_ONE = IMAGES.slice(0, 11);
const ROW_TWO = IMAGES.slice(11);

const TRIPLED_ROW_ONE = [...ROW_ONE, ...ROW_ONE, ...ROW_ONE];
const TRIPLED_ROW_TWO = [...ROW_TWO, ...ROW_TWO, ...ROW_TWO];

function Tile({ src, index }: { src: string; index: number }) {
  return (
    <img
      src={src}
      alt=""
      aria-hidden="true"
      width={420}
      height={270}
      loading="lazy"
      decoding="async"
      draggable={false}
      className="h-[270px] w-[420px] shrink-0 select-none rounded-2xl object-cover"
      style={{ backgroundColor: '#141414' }}
      data-index={index}
    />
  );
}

export default function MarqueeSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const rowOneRef = useRef<HTMLDivElement>(null);
  const rowTwoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const section = sectionRef.current;
      if (!section) return;

      const sectionTop = section.offsetTop;
      const offset = (window.scrollY - sectionTop + window.innerHeight) * 0.3;

      if (rowOneRef.current) {
        rowOneRef.current.style.transform = `translate3d(${offset - 200}px, 0, 0)`;
      }
      if (rowTwoRef.current) {
        rowTwoRef.current.style.transform = `translate3d(${-(offset - 200)}px, 0, 0)`;
      }
    };

    const handleScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full overflow-hidden pb-10 pt-24 sm:pt-32 md:pt-40"
      style={{ backgroundColor: '#0C0C0C' }}
      aria-hidden="true"
    >
      <div className="flex flex-col gap-3">
        <div
          ref={rowOneRef}
          className="flex w-max gap-3"
          style={{ willChange: 'transform' }}
        >
          {TRIPLED_ROW_ONE.map((src, index) => (
            <Tile key={`row-one-${src}-${index}`} src={src} index={index} />
          ))}
        </div>

        <div
          ref={rowTwoRef}
          className="flex w-max gap-3"
          style={{ willChange: 'transform', marginLeft: '-260px' }}
        >
          {TRIPLED_ROW_TWO.map((src, index) => (
            <Tile key={`row-two-${src}-${index}`} src={src} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

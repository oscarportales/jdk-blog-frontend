// components/Hero.tsx
import '../../styles/hero.css';

interface HeroProps {
  title: string;
  description: string;
  backgroundImage: string;
}

function Hero({ title, description, backgroundImage }: HeroProps) {
  return (
    <header
      className="hero relative flex items-center"
      style={{ backgroundImage: backgroundImage ? `url('${backgroundImage}')` : 'none' }}
    >
      {/* overlay */}
      <div className="absolute inset-0" style={{ background: 'rgba(255,255,255,0.1)' }} />

      <div className="relative z-10 px-8 md:px-[92px] max-w-[800px] lg:ml-[200px]">
        <h1 className="hero-title font-bold text-white uppercase mb-6">
          {title}
        </h1>
        <div
          className="hero-description"
          dangerouslySetInnerHTML={{ __html: description }}
        />
      </div>
    </header>
  );
}

export default Hero;
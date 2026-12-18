import logo1 from '@/assets/logos/logo-1.png';
import dilon from '@/assets/logos/dilon.png';
import arfa7 from '@/assets/logos/arfa7.png';
import cashlend from '@/assets/logos/cashlend.png';
import forkpoint from '@/assets/logos/forkpoint.png';
import myfoot from '@/assets/logos/myfoot.png';
import newwave from '@/assets/logos/newwave.png';

const TrustLogosSection = () => {
  const trustLogos = [
    { src: logo1, alt: 'Client logo' },
    { src: dilon, alt: 'WholeBeauty' },
    { src: arfa7, alt: 'Arfa7' },
    { src: cashlend, alt: 'Cashlend' },
    { src: forkpoint, alt: 'Forkpoint' },
    { src: myfoot, alt: 'MyFoot' },
    { src: newwave, alt: 'New Wave Digital' }
  ];


  return (
    <section id="partners" className="py-16" style={{ backgroundColor: '#fbf5f4' }}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <p className="text-sm text-muted-foreground mb-8 text-center">
            Trusted by B2B founders across EU & US
          </p>
          <div className="relative overflow-hidden">
            <div className="flex animate-scroll gap-x-12">
              {[...trustLogos, ...trustLogos].map((logo, index) => (
                <img 
                  key={index} 
                  src={logo.src} 
                  alt={logo.alt}
                  className="h-6 object-contain opacity-60 hover:opacity-100 transition-opacity duration-300 flex-shrink-0 grayscale brightness-0"
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustLogosSection;

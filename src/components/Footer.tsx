import { SocialIcon } from './SocialIcon';
import logo from '@/assets/loyalPaws.png';

export const Footer = () => {
  return (
    <footer className="bg-paw-brown text-paw-cream py-12">
      <div className="paw-container">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <img 
              src={logo} 
              alt="Loyal Paws Logo" 
              className="h-20 w-auto transition-transform group-hover:scale-110"
            />
          </div>

          {/* Social Icons */}
          <div className="flex items-center gap-4">
            <SocialIcon platform="instagram" href="https://www.instagram.com/loyalpaws22?igsh=a3h5a2ZzZ2V5Mmc2&utm_source=qr" />
            <SocialIcon platform="facebook" href="https://www.facebook.com/share/1ARJ1eZQcu/?mibextid=wwXIfr" />
            <SocialIcon platform="whatsapp" href="https://wa.me/923161271617" />
          </div>

          {/* Copyright */}
          <p className="flex items-center gap-1 text-paw-tan text-sm">
            @Copyright My Loyal Paws
          </p>
        </div>
      </div>
    </footer>
  );
};

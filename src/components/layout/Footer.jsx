import { Heart } from 'lucide-react';
import { APP_NAME, APP_VERSION } from '../../utils/constants';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white border-t border-gray-200 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <span>© {currentYear} {APP_NAME}</span>
            <span className="text-gray-300">|</span>
            <span>v{APP_VERSION}</span>
          </div>
          
          <div className="flex items-center gap-1 text-sm text-gray-500">
            <span>Made with</span>
            <Heart className="w-4 h-4 text-red-500 fill-current" />
            <span>for HR Teams</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

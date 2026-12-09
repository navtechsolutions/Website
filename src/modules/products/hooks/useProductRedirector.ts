import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export const useProductRedirector = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const handleAnchorClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement).closest('a');
      if (!target) return;

      const href = target.getAttribute('href');
      if (href && href.startsWith('#product-')) {
        e.preventDefault();
        
        const anchor = href.replace('#product-', '').toLowerCase();

        // Comprehensive Mapping Dictionary translating legacy hash anchors to standard dynamic product slugs
        const slugMap: Record<string, string> = {
          // Navbar dynamic items mapping
          'ts101basic-4g--ais140-': 'ts101basic-4g',
          'bharat101-plus-4g--ais140-': 'bharat101-plus-4g',
          'ux101---al--ais140-': 'ux101-al',
          'ux101---al----ais140-': 'ux101-al-plus-plus',
          'bharat101-with-irnss--ais140-': 'bharat101-with-irnss',
          'ts101-basic-ev': 'ts101-basic-ev',
          'at101-4g': 'at101-4g',
          'panic-button': 'panic-button',
          'temperature-sensor': 'temperature-sensor',
          'rfid-reader': 'rfid-reader',
          'door-sensor': 'door-sensor',
          'easywires': 'easywires',
          '2-way-communication': '2-way-communication',
          'voicebox': 'voicebox',
          'fleet-management-software': 'fleet-management-software',
          'navtech-fms': 'navtech-fms',
          'navtrack': 'navtech-fms',
          'lavo': 'navtech-fms',
          
          // Footer items mapping
          'fms': 'navtech-fms',
          'ais140': 'ts101basic-4g',
          'mdvr': 'mdvr-ai',
          'asset-tracker': 'at101-4g',
          'rfid': 'rfid-reader',
          'temp-sensor': 'temperature-sensor',
          'fuel-monitor': 'fuel-sensor',
          'fuel-sensor': 'fuel-sensor',
        };

        const targetSlug = slugMap[anchor] || anchor;
        navigate(`/products/${targetSlug}`);
      }
    };

    document.addEventListener('click', handleAnchorClick);

    return () => {
      document.removeEventListener('click', handleAnchorClick);
    };
  }, [navigate]);
};

export default useProductRedirector;

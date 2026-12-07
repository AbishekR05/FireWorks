import { useEffect } from 'react';
import { Outlet } from '../lib/router';
import { useLocation } from '../lib/routerHooks';
import { EnquiryShortlistDrawer } from './EnquiryShortlistDrawer';
import { Footer } from './Footer';
import { Header } from './Header';

export function Layout() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="flex min-h-screen max-w-full flex-col overflow-x-hidden bg-[#FAFAF9] text-[#0C0A09]">
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <EnquiryShortlistDrawer />
    </div>
  );
}

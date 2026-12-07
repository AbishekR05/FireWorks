import { AboutSection } from '../components/AboutSection';
import { Breadcrumbs } from '../components/Breadcrumbs';

export function AboutPage() {
  return (
    <div>
      <div className="mx-auto max-w-7xl px-4 pt-10 sm:px-8 sm:pt-14 lg:px-10">
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Maison' }]} />
      </div>
      <AboutSection />
    </div>
  );
}

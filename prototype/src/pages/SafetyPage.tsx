import { Breadcrumbs } from '../components/Breadcrumbs';
import { SafetyGuidanceSection } from '../components/SafetyGuidanceSection';

export function SafetyPage() {
  return (
    <div>
      <div className="mx-auto max-w-7xl px-4 pt-10 sm:px-8 sm:pt-14 lg:px-10">
        <Breadcrumbs
          items={[{ label: 'Home', to: '/' }, { label: 'Safety Guidance' }]}
        />
      </div>
      <SafetyGuidanceSection />
    </div>
  );
}

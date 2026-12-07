export type CategoryId =
  | 'all'
  | 'sparklers'
  | 'ground-chakkars'
  | 'flower-pots'
  | 'sky-shots'
  | 'sound-crackers';

export interface CategoryInfo {
  id: CategoryId;
  slug: string;
  label: string;
  description: string;
}

export type PlaceholderTone = 'stone' | 'zinc' | 'slate' | 'neutral' | 'warm';

export interface Product {
  id: string;
  slug: string;
  sku: string;
  name: string;
  category: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  shortDescription: string;
  description: string;
  packagingQuantity: string;
  unitDimensions: string;
  effectDuration: string;
  safetyClassification: string;
  safetyWarning?: string;
  imageAlt: string;
  featured?: boolean;
  galleryLabels: string[];
  placeholderVisual: {
    label: string;
    tone: PlaceholderTone;
  };
}

export interface SafetyGuideline {
  id: string;
  title: string;
  detail: string;
}

import { SegmentedControl } from 'glisse';
import type { ProjectCategory } from '@/types';
import { useLanguage } from '@/contexts/LanguageContext';

interface CategoryFilterProps {
  categories: ProjectCategory[];
  activeCategory: string;
  onCategoryChange: (category: string) => void;
}

/**
 * Category filter on a Liquid Glass segmented control. The thumb can be
 * tapped or dragged to pick a category.
 */
export function CategoryFilter({
  categories,
  activeCategory,
  onCategoryChange
}: CategoryFilterProps) {
  const { t } = useLanguage();

  const items = [
    { value: 'all', label: t('category.all') },
    ...categories.map(cat => ({ value: cat, label: t(`category.${cat}`) }))
  ];

  return (
    <div className="flex justify-center overflow-x-auto px-1 py-4 scrollbar-hide">
      <SegmentedControl
        aria-label="Filter by category"
        items={items}
        value={activeCategory}
        onValueChange={onCategoryChange}
      />
    </div>
  );
}

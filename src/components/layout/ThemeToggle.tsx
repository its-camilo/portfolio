import { Switch } from 'glisse';
import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';

/**
 * Light/dark mode switch (Liquid Glass). Checked means dark mode.
 */
export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  // Prevent hydration mismatch
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <Switch aria-label="Dark mode" disabled />;
  }

  return (
    <Switch
      aria-label="Dark mode"
      checked={resolvedTheme === 'dark'}
      onCheckedChange={(checked) => setTheme(checked ? 'dark' : 'light')}
    />
  );
}

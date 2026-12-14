import { useEffect, useState } from 'react';

/**
 * Tracks which page section is currently in view so the navigation can
 * underline the matching link.
 */
export default function useActiveSection(ids) {
  const [active, setActive] = useState(ids[0]);

  useEffect(() => {
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    const onScroll = () => {
      const line = window.scrollY + window.innerHeight * 0.35;
      let current = ids[0];

      sections.forEach((section) => {
        if (section.offsetTop <= line) current = section.id;
      });

      setActive(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [ids]);

  return active;
}

import LegacyPage from './components/LegacyPage';
import { legacyPages } from './lib/legacyPages';

export const metadata = { title: legacyPages.home.title };

export default function HomePage() {
  return <LegacyPage html={legacyPages.home.html} bodyClass={legacyPages.home.bodyClass} />;
}

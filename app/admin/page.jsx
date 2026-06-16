import LegacyPage from '../components/LegacyPage';
import { legacyPages } from '../lib/legacyPages';

export const metadata = { title: legacyPages.admin.title };

export default function AdminPage() {
  return <LegacyPage html={legacyPages.admin.html} bodyClass={legacyPages.admin.bodyClass} />;
}

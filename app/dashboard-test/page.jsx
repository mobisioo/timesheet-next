import LegacyPage from '../components/LegacyPage';
import { legacyPages } from '../lib/legacyPages';

export const metadata = { title: legacyPages.dashboardTest.title };

export default function DashboardTestPage() {
  return (
    <LegacyPage
      html={legacyPages.dashboardTest.html}
      bodyClass={legacyPages.dashboardTest.bodyClass}
      includeLegacyApp={false}
    />
  );
}

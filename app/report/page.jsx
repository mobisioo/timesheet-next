import LegacyPage from '../components/LegacyPage';
import { legacyPages } from '../lib/legacyPages';

export const metadata = { title: legacyPages.report.title };

export default function ReportPage() {
  return (
    <LegacyPage
      html={legacyPages.report.html}
      bodyClass={legacyPages.report.bodyClass}
      includeXlsx
    />
  );
}

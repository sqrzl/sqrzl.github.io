import { DocsLayout } from '../../components/docs-layout';
import { GuideList } from '../../components/guide-list';

export default function DocsIndexFeature() {
  return (
    <DocsLayout
      title="Sqrzl documentation"
      description="Run Sqrzl locally, connect a client, and check provider support."
    >
      <GuideList />
    </DocsLayout>
  );
}

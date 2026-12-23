import { useParams } from 'react-router-dom';

interface NotebookSectionPageProps {
  title: string;
}

export function NotebookSectionPage({ title }: NotebookSectionPageProps) {
  const { year } = useParams();

  return (
    <section>
      <h1>
        {title} — {year}
      </h1>
      <p className="mt-2 text-muted-foreground">{title} placeholder page.</p>
    </section>
  );
}

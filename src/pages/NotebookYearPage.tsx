import { useParams } from 'react-router-dom';

export function NotebookYearPage() {
  const { year } = useParams();

  return (
    <section>
      <h1>Notebook {year}</h1>
      <p className="mt-2 text-muted-foreground">Year overview placeholder page.</p>
    </section>
  );
}

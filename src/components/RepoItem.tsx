export interface RepoProps {
  id: number;
  name: string;
  html_url: string;
  description: string;
}

function RepoItem({ repo }: { repo: RepoProps }) {
  return (
    <div>
      <h5 className="card-title mb-3">
        <a href={repo.html_url} target="_blank" rel="noreferrer" className="text-decoration-none">
          {repo.name}
        </a>
      </h5>
      <p className="card-text">{repo.description || "Don't have a description"}</p>
    </div>
  );
}

export default RepoItem;

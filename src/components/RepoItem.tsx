import { Button } from "react-bootstrap";
import { useFavorites } from "../hooks/useFavorites";

export interface RepoProps {
  id: number;
  name: string;
  html_url: string;
  description: string;
  stargazers_count: number;
  language: string;
  updated_at: string;
  forks_count: number;
}

function RepoItem({ repo }: { repo: RepoProps }) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("tr-TR", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  return (
    <div>
      <div className="d-flex justify-content-between align-items-start mb-3">
        <h5 className="card-title mb-0">
          <a
            href={repo.html_url}
            target="_blank"
            rel="noreferrer"
            className="text-decoration-none"
          >
            {repo.name}
          </a>
        </h5>
        <Button
          variant="link"
          size="sm"
          className="p-1 text-warning"
          onClick={() => toggleFavorite(repo)}
          title={
            isFavorite(repo.id) ? "Remove from favorites" : "Add to favorites"
          }
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 16 16"
            fill={isFavorite(repo.id) ? "currentColor" : "none"}
            stroke="currentColor"
          >
            <path d="M8 .25a.75.75 0 0 1 .673.418l1.882 3.815 4.21.612a.75.75 0 0 1 .416 1.279l-3.046 2.97.719 4.192a.75.75 0 0 1-1.088.791L8 12.347l-3.766 1.98a.75.75 0 0 1-1.088-.79l.72-4.194L.818 6.374a.75.75 0 0 1 .416-1.28l4.21-.611L7.327.668A.75.75 0 0 1 8 .25Z" />
          </svg>
        </Button>
      </div>
      <p className="card-text mb-3">
        {repo.description || "Don't have a description"}
      </p>

      <div className="d-flex flex-wrap gap-3 text-muted small">
        {repo.language && (
          <span className="badge bg-secondary">{repo.language}</span>
        )}
        <span className="d-flex align-items-center gap-1">
          <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor">
            <path d="M8 .25a.75.75 0 0 1 .673.418l1.882 3.815 4.21.612a.75.75 0 0 1 .416 1.279l-3.046 2.97.719 4.192a.75.75 0 0 1-1.088.791L8 12.347l-3.766 1.98a.75.75 0 0 1-1.088-.79l.72-4.194L.818 6.374a.75.75 0 0 1 .416-1.28l4.21-.611L7.327.668A.75.75 0 0 1 8 .25Z" />
          </svg>
          {repo.stargazers_count}
        </span>
        <span className="d-flex align-items-center gap-1">
          <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor">
            <path d="M5 5.372v.878c0 .414.336.75.75.75h4.5A.75.75 0 0 0 11 6.25v-.878a2.25 2.25 0 1 1 1.5 0v.878a2.25 2.25 0 0 1-2.25 2.25h-4.5A2.25 2.25 0 0 1 3.5 6.25v-.878a2.25 2.25 0 1 1 1.5 0ZM5 3.25a.75.75 0 1 0-1.5 0 .75.75 0 0 0 1.5 0Zm6.5.75a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Z" />
            <path d="M2.5 3.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z" />
          </svg>
          {repo.forks_count}
        </span>
        <span className="d-flex align-items-center gap-1">
          <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor">
            <path d="M8 3.5a.5.5 0 0 0-1 0V9a.5.5 0 0 0 .252.434l3.5 2a.5.5 0 0 0 .496-.868L8 8.71V3.5Z" />
            <path d="M8 16A8 8 0 1 0 8 0a8 8 0 0 0 0 16Zm7-8A7 7 0 1 1 1 8a7 7 0 0 1 14 0Z" />
          </svg>
          {formatDate(repo.updated_at)}
        </span>
      </div>
    </div>
  );
}

export default RepoItem;

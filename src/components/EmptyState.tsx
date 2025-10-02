import { Container } from "react-bootstrap";

interface EmptyStateProps {
  username: string;
}

function EmptyState({ username }: EmptyStateProps) {
  return (
    <Container className="text-center py-5">
      <div className="mb-4">
        <svg
          width="120"
          height="120"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          className="text-muted"
        >
          <path d="M9 12l2 2 4-4" />
          <path d="M21 12c.552 0 1-.448 1-1V5c0-.552-.448-1-1-1H3c-.552 0-1 .448-1 1v6c0 .552.448 1 1 1h18z" />
          <path d="M3 8h18" />
          <path d="M3 12h18" />
        </svg>
      </div>
      <h4 className="text-muted mb-3">No repositories found</h4>
      <p className="text-muted mb-4">
        <strong>@{username}</strong> doesn't have any public repositories yet.
      </p>
      <p className="text-muted small">
        Try searching for a different user or check back later.
      </p>
    </Container>
  );
}

export default EmptyState;

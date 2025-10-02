import { useState } from "react";
import { Button, Dropdown, DropdownItem, DropdownMenu } from "react-bootstrap";
import { useSearchHistory } from "../hooks/useSearchHistory";

interface SearchHistoryProps {
  onSelect: (username: string) => void;
}

function SearchHistory({ onSelect }: SearchHistoryProps) {
  const { history, clearHistory, removeFromHistory } = useSearchHistory();
  const [show, setShow] = useState(false);

  if (history.length === 0) return null;

  return (
    <div className="mb-3">
      <Dropdown show={show} onToggle={setShow}>
        <Dropdown.Toggle variant="outline-secondary" size="sm">
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="currentColor"
            className="me-1"
          >
            <path d="M8 0a8 8 0 1 1 0 16A8 8 0 0 1 8 0ZM1.5 8a6.5 6.5 0 1 0 13 0 6.5 6.5 0 0 0-13 0Z" />
            <path d="M8 3.5a.5.5 0 0 0-1 0V9a.5.5 0 0 0 .252.434l3.5 2a.5.5 0 0 0 .496-.868L8 8.71V3.5Z" />
          </svg>
          Search History ({history.length})
        </Dropdown.Toggle>
        <DropdownMenu>
          {history
            .filter((username) => username && username.trim())
            .map((username) => (
              <DropdownItem
                key={username}
                onClick={() => {
                  onSelect(username);
                  setShow(false);
                }}
                className="d-flex justify-content-between align-items-center"
              >
                <span>@{username}</span>
                <Button
                  variant="link"
                  size="sm"
                  className="p-0 text-muted"
                  onClick={(e) => {
                    e.stopPropagation();
                    removeFromHistory(username);
                  }}
                >
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 16 16"
                    fill="currentColor"
                  >
                    <path d="M2.146 2.854a.5.5 0 1 1 .708-.708L8 7.293l5.146-5.147a.5.5 0 0 1 .708.708L8.707 8l5.147 5.146a.5.5 0 0 1-.708.708L8 8.707l-5.146 5.147a.5.5 0 0 1-.708-.708L7.293 8 2.146 2.854Z" />
                  </svg>
                </Button>
              </DropdownItem>
            ))}
          <Dropdown.Divider />
          <DropdownItem onClick={clearHistory} className="text-danger">
            Clear All History
          </DropdownItem>
        </DropdownMenu>
      </Dropdown>
    </div>
  );
}

export default SearchHistory;

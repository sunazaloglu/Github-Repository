import { useState } from "react";
import { Dropdown, DropdownMenu } from "react-bootstrap";
import { useFavorites } from "../hooks/useFavorites";
import RepoList from "./RepoList";

function FavoritesList() {
  const { favorites } = useFavorites();
  const [show, setShow] = useState(false);

  if (favorites.length === 0) return null;

  return (
    <div className="mb-3">
      <Dropdown show={show} onToggle={setShow}>
        <Dropdown.Toggle variant="outline-warning" size="sm">
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="currentColor"
            className="me-1"
          >
            <path d="M8 .25a.75.75 0 0 1 .673.418l1.882 3.815 4.21.612a.75.75 0 0 1 .416 1.279l-3.046 2.97.719 4.192a.75.75 0 0 1-1.088.791L8 12.347l-3.766 1.98a.75.75 0 0 1-1.088-.79l.72-4.194L.818 6.374a.75.75 0 0 1 .416-1.28l4.21-.611L7.327.668A.75.75 0 0 1 8 .25Z" />
          </svg>
          Favorites ({favorites.length})
        </Dropdown.Toggle>
        <DropdownMenu className="p-0" style={{ minWidth: "400px" }}>
          <div className="p-3">
            <h6 className="mb-3">Your Favorite Repositories</h6>
            {favorites.length > 0 ? (
              <RepoList repos={favorites} />
            ) : (
              <p className="text-muted mb-0">
                No favorites yet. Star some repos to see them here!
              </p>
            )}
          </div>
        </DropdownMenu>
      </Dropdown>
    </div>
  );
}

export default FavoritesList;

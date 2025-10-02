import {
  Alert,
  Button,
  ButtonGroup,
  Container,
  Spinner,
} from "react-bootstrap";
import SearchBar from "./components/SearchBar";
import { useEffect, useRef, useState, useCallback } from "react";
import type { RepoProps } from "./components/RepoItem";
import RepoList from "./components/RepoList";
import ThemeToggle from "./components/ThemeToggle";

function App() {
  const [username, setUserName] = useState("facebook");
  const [repos, setRepos] = useState<RepoProps[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState("");
  const [hasMore, setHasMore] = useState(false);
  const pageRef = useRef(1);

  const fetchRepos = useCallback(async () => {
    try {
      setLoading(true);
      setError("");
      const response = await fetch(
        `https://api.github.com/users/${username}/repos?page=${pageRef.current}&per_page=6`
      );
      const data = await response.json();
      console.log(data);
      setRepos(data);
      setHasMore(data.length === 6);
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : "Unknown error";
      setError(message);
    } finally {
      setLoading(false);
    }
  }, [username]);

  useEffect(() => {
    fetchRepos();
  }, [fetchRepos]);

  const handlePrev = () => {
    if (pageRef.current > 1) {
      pageRef.current -= 1;
      fetchRepos();
    }
  };

  const handleNext = () => {
    pageRef.current += 1;
    fetchRepos();
  };

  return (
    <>
      <div className="app-header py-3">
        <Container className="d-flex justify-content-between align-items-center">
          <h1 className="h4 m-0">Github Repo Explorer</h1>
          <ThemeToggle />
        </Container>
      </div>
      <Container className="d-flex flex-column align-items-center mt-5 app-content">
        <div className="w-100">
          <SearchBar onSearch={setUserName} />
          {loading && (
            <div className="d-flex justify-content-center mt-3">
              <Spinner animation="border" role="status">
                <span className="visually-hidden">Loading...</span>
              </Spinner>
            </div>
          )}
          {error && <Alert variant="danger">{error}</Alert>}
          {!loading && !error && (
            <div className="mt-4">
              <RepoList repos={repos} />
            </div>
          )}
          {!loading && repos.length > 0 && (
            <div className="d-flex justify-content-center mt-4">
              <ButtonGroup className="gap-2">
                <Button onClick={handlePrev} disabled={pageRef.current === 1}>
                  Last
                </Button>
                <Button onClick={handleNext} disabled={!hasMore}>
                  Next
                </Button>
              </ButtonGroup>
            </div>
          )}
        </div>
      </Container>
    </>
  );
}

export default App;

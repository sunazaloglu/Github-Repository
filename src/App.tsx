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
import SkeletonLoader from "./components/SkeletonLoader";
import EmptyState from "./components/EmptyState";
import SearchHistory from "./components/SearchHistory";
import FavoritesList from "./components/FavoritesList";
import { useSearchHistory } from "./context/SearchHistoryContext";
import { cache } from "./utils/cache";

function App() {
  const [username, setUserName] = useState("facebook");
  const [repos, setRepos] = useState<RepoProps[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState("");
  const [hasMore, setHasMore] = useState(false);
  const pageRef = useRef(1);
  const { addToHistory } = useSearchHistory();

  const fetchRepos = useCallback(async () => {
    try {
      setLoading(true);
      setError("");
      
      const cacheKey = `repos-${username}-${pageRef.current}`;
      
      // Check cache first
      const cachedData = cache.get<RepoProps[]>(cacheKey);
      if (cachedData) {
        setRepos(cachedData);
        setHasMore(cachedData.length === 6);
        setLoading(false);
        return;
      }
      
      const response = await fetch(
        `https://api.github.com/users/${username}/repos?page=${pageRef.current}&per_page=6`
      );
      const data = await response.json();
      
      // Cache the data
      cache.set(cacheKey, data);
      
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

  // Add username to history when it changes
  useEffect(() => {
    if (username) {
      addToHistory(username);
    }
  }, [username, addToHistory]);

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
          <div className="d-flex gap-2 mb-3">
            <SearchHistory onSelect={setUserName} />
            <FavoritesList />
          </div>
          <SearchBar onSearch={setUserName} />
          {loading && <SkeletonLoader />}
          {error && (
            <Alert variant="danger" className="d-flex align-items-center justify-content-between">
              <div>
                <strong>Error:</strong> {error}
              </div>
              <Button 
                variant="outline-danger" 
                size="sm" 
                onClick={fetchRepos}
                className="ms-3"
              >
                Retry
              </Button>
            </Alert>
          )}
          {!loading && !error && repos.length === 0 && (
            <EmptyState username={username} />
          )}
          {!loading && !error && repos.length > 0 && (
            <div className="mt-4">
              <RepoList repos={repos} />
            </div>
          )}
          {!loading && repos.length > 0 && (
            <div className="d-flex justify-content-center mt-4">
              <ButtonGroup className="gap-2">
                <Button onClick={handlePrev} disabled={pageRef.current === 1}>
                  Previous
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

import { Container } from "react-bootstrap";
import SearchBar from "./components/SearchBar";
import { useEffect, useRef, useState } from "react";
import type { RepoProps } from "./components/RepoItem";

function App() {
  const [username, setUserName] = useState("facebook");
  const [repos, setRepos] = useState<RepoProps[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState("");
  const [hasMore, setHasMore] = useState(false);
  const pageRef = useRef(1);

  const fetchRepos = async () => {
    try {
      setLoading(true);
      setError("");
      const response = await fetch(
        `https://api.github.com/users/${username}/repos?page=${pageRef.current}&per_page=6`
      );
      const data = await response.json();
      console.log(data);
    } catch (error) {}
  };

  useEffect(() => {
    fetchRepos();
  }, [username]);

  return (
    <>
      <Container>
        <h1>Github Repo Explorer</h1>
        <SearchBar onSearch={setUserName} />
      </Container>
    </>
  );
}

export default App;

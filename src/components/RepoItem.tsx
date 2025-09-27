export interface RepoProps {
  id: number;
  name: string;
  html_url: string;
  description: string;
}

function RepoItem({ repo }: { repo: RepoProps }) {
  return (
    <div>
      <a href={repo.html_url} target="_blank" rel="norefferer"></a>
      <p>{repo.description || "Dont have a description"}</p>
    </div>
  );
}

export default RepoItem;

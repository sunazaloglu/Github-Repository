import { useEffect, useState } from "react";
import {
  Button,
  Col,
  Dropdown,
  DropdownItem,
  DropdownMenu,
  Form,
  Row,
  Spinner,
} from "react-bootstrap";

interface SearchBarProps {
  onSearch: (username: string) => void;
}
function SearchBar({ onSearch }: SearchBarProps) {
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [shopDropDown, setShowDropDown] = useState<boolean>(false);

  useEffect(() => {
    if (input.length < 3) {
      setSuggestions([]);
      setShowDropDown(false);
      return;
    }

    //  abortcontroller bu sinyali iptal et ki birden fazla istek atmasin
    // kullanici hizli hizli yazarsa her yazdiginda fetch istegi aticak
    //  ust uste birikirse sikinti olucak o yuzden bir cleanup yazicaz
    // controller bortu cagiricaz o da bir onceki fetch istegini iptal edicek.
    // burdaki signal de onu iptal edilebilir olmasini sagliyor.
    const controller = new AbortController();

    const fetchSuggestions = async () => {
      try {
        setLoading(true);
        const response = await fetch(
          `https://api.github.com/search/users?q=${input}&per_page=5`,
          { signal: controller.signal }
        );
        const data = await response.json();
        if (data.items) {
          const users = data.items.map((user: { login: string }) => user.login);
          setSuggestions(users);
          setShowDropDown(users.length > 0);
        }
      } catch (error) {
        console.error("Error", error);
      } finally {
        setLoading(false);
      }
    };

    const timeout = setTimeout(fetchSuggestions, 500);
    return () => {
      clearTimeout(timeout);
      controller.abort();
    };
  }, [input]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim()) {
      onSearch(input.trim());
      setSuggestions([]);
      setShowDropDown(false);
    }
  };

  const handleSelect = (username: string) => {
    setInput(username);
    setSuggestions([]);
    setShowDropDown(false);
    onSearch(username);
  };
  return (
    <Form onSubmit={handleSubmit} className="d-flex justify-content-center">
      <Row className="w-100 g-2">
        <Col>
          <Dropdown show={shopDropDown}>
            <Form.Control
              type="text"
              placeholder="Search GitHub users..."
              autoComplete="off"
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
            <DropdownMenu className="w-100 p-0">
              {suggestions.map((suggestion) => (
                <DropdownItem
                  key={suggestion}
                  onClick={() => handleSelect(suggestion)}
                >
                  {suggestion}
                </DropdownItem>
              ))}
            </DropdownMenu>
          </Dropdown>
        </Col>
        <Col xs="auto">
          {loading ? (
            <Button variant="primary" disabled>
              <Spinner
                as="span"
                animation="border"
                size="sm"
                role="status"
                aria-hidden="true"
              />
              <span className="visually-hidden">Loading...</span>
            </Button>
          ) : (
            <Button type="submit">Search</Button>
          )}
        </Col>
      </Row>
    </Form>
  );
}

export default SearchBar;

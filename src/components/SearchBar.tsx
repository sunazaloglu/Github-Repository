import { useEffect, useRef, useState } from "react";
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
import { cache } from "../utils/cache";

interface SearchBarProps {
  onSearch: (username: string) => void;
}
function SearchBar({ onSearch }: SearchBarProps) {
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [shopDropDown, setShowDropDown] = useState<boolean>(false);
  const [isFocused, setIsFocused] = useState<boolean>(false);
  const inputRef = useRef<HTMLInputElement | null>(null);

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

        const cacheKey = `suggestions-${input}`;
        const cachedSuggestions = cache.get<string[]>(cacheKey);

        if (cachedSuggestions) {
          setSuggestions(cachedSuggestions);
          setShowDropDown(cachedSuggestions.length > 0 && isFocused);
          setLoading(false);
          return;
        }

        const response = await fetch(
          `https://api.github.com/search/users?q=${input}&per_page=5`,
          { signal: controller.signal }
        );
        const data = await response.json();
        if (data.items) {
          const users = data.items.map((user: { login: string }) => user.login);
          setSuggestions(users);
          setShowDropDown(users.length > 0 && isFocused);
          // Reset selection when new suggestions arrive

          // Cache suggestions for 2 minutes
          cache.set(cacheKey, users, 2 * 60 * 1000);
        }
      } catch (error) {
        // Ignore AbortError - it's expected when component unmounts or new request starts
        if (error instanceof Error && error.name !== "AbortError") {
          console.error("Error", error);
        }
      } finally {
        setLoading(false);
      }
    };

    // Debounce: 500ms bekle ve sonra istegi at
    const timeout = setTimeout(fetchSuggestions, 500);
    return () => {
      clearTimeout(timeout);
      controller.abort();
    };
  }, [input, isFocused]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (input.trim()) {
      onSearch(input.trim());
      setSuggestions([]);
      setShowDropDown(false);
    }
    return false;
  };

  const handleSelect = (username: string) => {
    setInput(username);
    setSuggestions([]);
    setShowDropDown(false);
    onSearch(username);
    // Close keyboard/focus to prevent dropdown reopening via effect
    if (inputRef.current) {
      inputRef.current.blur();
    }
  };

  return (
    <Form
      onSubmit={handleSubmit}
      className="d-flex justify-content-center"
      noValidate
    >
      <Row className="w-100 g-2">
        <Col>
          <Dropdown
            show={shopDropDown}
            onToggle={(isOpen) => setShowDropDown(isOpen)}
          >
            <Form.Control
              type="text"
              placeholder="Search GitHub users..."
              autoComplete="off"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
              ref={inputRef}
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

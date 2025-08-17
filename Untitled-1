// filepath: /Users/austin/Vault/my-vue-app/src/App.tsx
import React, { useState } from "react";
import { LinkItem } from "./types";
import { useLocalStorage } from "./hooks/useLocalStorage";
import LinkForm from "./components/LinkForm";
import LinkList from "./components/LinkList";
import SearchBar from "./components/SearchBar";
import "./styles/App.css";

const App: React.FC = () => {
  const [links, setLinks] = useLocalStorage<LinkItem[]>("links", []);
  const [search, setSearch] = useState("");

  // ...handlers for add, edit, delete, search...

  return (
    <div className="app-container">
      <h1>Links Vault</h1>
      <SearchBar search={search} setSearch={setSearch} />
      <LinkForm onAdd={/* handler */} />
      <LinkList
        links={links}
        search={search}
        onEdit={/* handler */}
        onDelete={/* handler */}
      />
    </div>
  );
};

export default App;
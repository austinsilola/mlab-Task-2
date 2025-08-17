import React, { useState, useEffect } from "react";
import "./App.css";
import LinkForm from "./components/LinkForm";
import SearchBar from "./components/SearchBar";
import LinkList from "./components/LinkList";

type Link = {
  id: string;
  title: string;
  url: string;
  description: string;
  tags: string[];
};

const getLinksFromStorage = (): Link[] => {
  const data = localStorage.getItem("links");
  return data ? JSON.parse(data) : [];
};

const saveLinksToStorage = (links: Link[]) => {
  localStorage.setItem("links", JSON.stringify(links));
};

function App() {
  const [links, setLinks] = useState<Link[]>(getLinksFromStorage());
  const [form, setForm] = useState<Omit<Link, "id">>({
    title: "",
    url: "",
    description: "",
    tags: [],
  });
  const [search, setSearch] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);

  useEffect(() => {
    saveLinksToStorage(links);
  }, [links]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: name === "tags" ? value.split(",").map(t => t.trim()) : value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title || !form.url) return;
    if (editingId) {
      setLinks(links.map(link => link.id === editingId ? { ...link, ...form } : link));
      setEditingId(null);
    } else {
      setLinks([{ ...form, id: Date.now().toString() }, ...links]);
    }
    setForm({ title: "", url: "", description: "", tags: [] });
  };

  const handleEdit = (id: string) => {
    const link = links.find(l => l.id === id);
    if (link) {
      setForm({ title: link.title, url: link.url, description: link.description, tags: link.tags });
      setEditingId(id);
    }
  };

  const handleDelete = (id: string) => {
    setLinks(links.filter(link => link.id !== id));
    if (editingId === id) setEditingId(null);
  };

  const filteredLinks = links.filter(link =>
    link.title.toLowerCase().includes(search.toLowerCase()) ||
    link.url.toLowerCase().includes(search.toLowerCase()) ||
    link.description.toLowerCase().includes(search.toLowerCase()) ||
    link.tags.some(tag => tag.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="container">
      <h1>Links Vault</h1>
      <LinkForm
        form={form}
        editingId={editingId}
        onChange={handleChange}
        onSubmit={handleSubmit}
        onCancel={() => { setEditingId(null); setForm({ title: "", url: "", description: "", tags: [] }); }}
      />
      <SearchBar search={search} setSearch={setSearch} />
      <LinkList links={filteredLinks} onEdit={handleEdit} onDelete={handleDelete} />
    </div>
  );
}

export default App;

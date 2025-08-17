import React from "react";
type Props = {
  form: { title: string; url: string; description: string; tags: string[] };
  editingId: string | null;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  onSubmit: (e: React.FormEvent) => void;
  onCancel: () => void;
};
const LinkForm: React.FC<Props> = ({ form, editingId, onChange, onSubmit, onCancel }) => (
  <form className="link-form" onSubmit={onSubmit}>
    <input name="title" placeholder="Title" value={form.title} onChange={onChange} required />
    <input name="url" placeholder="URL" value={form.url} onChange={onChange} required />
    <textarea name="description" placeholder="Description" value={form.description} onChange={onChange} />
    <input name="tags" placeholder="Tags (comma separated)" value={form.tags.join(", ")} onChange={onChange} />
    <button type="submit">{editingId ? "Update" : "Add"} Link</button>
    {editingId && <button type="button" onClick={onCancel}>Cancel</button>}
  </form>
);
export default LinkForm;
import React from "react";
type Link = {
  id: string;
  title: string;
  url: string;
  description: string;
  tags: string[];
};
type Props = {
  links: Link[];
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
};
const LinkList: React.FC<Props> = ({ links, onEdit, onDelete }) => (
  <div className="links-list">
    {links.length === 0 && <p>No links found.</p>}
    {links.map(link => (
      <div className="link-item" key={link.id}>
        <div>
          <a href={link.url} target="_blank" rel="noopener noreferrer"><strong>{link.title}</strong></a>
          <p>{link.description}</p>
          <div className="tags">
            {link.tags.map((tag, idx) => (
              <span className="tag" key={idx}>{tag}</span>
            ))}
          </div>
        </div>
        <div className="actions">
          <button onClick={() => onEdit(link.id)}>Edit</button>
          <button onClick={() => onDelete(link.id)}>Delete</button>
        </div>
      </div>
    ))}
  </div>
);
export default LinkList;
import { useState } from "react";

function ListGroup() {
  let items = [{label:'About Me', href: '#about-me'},
      {label:'Projects', href: '#projects'},
      {label:'Hobbies', href: '#hobbies' },
      {label:'Classes', href: '#classes'},
      {label:'Fun', href: '#fun'}];
  const [selectedIndex, setSelectedIndex] = useState(-1);

  return (
    <div className="menu-bar">
      <ul className="menu-list">
  {items.map((item, index) => (
    <li
      className={
        selectedIndex === index
          ? "list-group-item active"
          : "list-group-item"
      }
      key={item.label}
      onClick={() => setSelectedIndex(index)}
      style={{ cursor: "pointer" }}
    >
      <a
        href={item.href}
        style={{ color: "inherit", textDecoration: "none" }}
      >
        {item.label}
      </a>
    </li>
  ))}
</ul>
    </div>
  );
}

export default ListGroup;
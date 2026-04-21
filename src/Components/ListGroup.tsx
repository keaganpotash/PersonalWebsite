import { useState, useEffect, useRef } from "react";

function ListGroup() {
  let items = [{ label: 'About Me', href: '#about-me' },
  { label: 'Projects', href: '#projects' },
  { label: 'Hobbies', href: '#hobbies' },
  { label: 'Classes', href: '#classes' },
  { label: 'Fun', href: '#fun' }];
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const [hidden, setHidden] = useState(false);
  const lastY = useRef(typeof window !== 'undefined' ? window.scrollY : 0);

  useEffect(() => {
    let ticking = false;

    function onScroll() {
      const currentY = window.scrollY;
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const delta = currentY - lastY.current;
          if (Math.abs(delta) > 5) {
            if (delta > 0 && currentY > 80) {
              setHidden(true);
            } else {
              setHidden(false);
            }
            lastY.current = currentY;
          }
          ticking = false;
        });
        ticking = true;
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className={`menu-bar ${hidden ? 'menu-hidden' : ''}`}>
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
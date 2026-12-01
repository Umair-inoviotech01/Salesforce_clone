function Chevron({ open }) {
  return (
    <svg
      width="12"
      height="12"
      viewBox="0 0 12 12"
      aria-hidden="true"
      className={`transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
    >
      <path
        d="M2.5 4.5L6 8l3.5-3.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

function DesktopNav({ items, openMenuId, onToggle }) {
  return (
    <nav className="hidden lg:block" aria-label="Primary">
      <ul className="m-0 flex list-none items-center gap-1 p-0 xl:gap-2">
        {items.map((item) => {
          const isOpen = openMenuId === item.id;
          const panelId = `menu-panel-${item.id}`;

          return (
            <li key={item.id}>
              <button
                type="button"
                className="nav-link inline-flex items-center gap-1 rounded-md px-2.5 py-2"
                aria-expanded={isOpen}
                aria-controls={panelId}
                aria-haspopup="true"
                onClick={() => onToggle(item.id)}
              >
                {item.label}
                <Chevron open={isOpen} />
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

export default DesktopNav;

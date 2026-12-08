import { useTranslation } from '../../lib/i18n.js';

function DesktopNav({ items, openMenuId, onOpen }) {
  const { t } = useTranslation();

  return (
    <nav className="hidden lg:block" aria-label="Primary">
      <ul className="m-0 flex list-none items-center gap-0.5 p-0 xl:gap-1">
        {items.map((item) => {
          const isOpen = openMenuId === item.id;
          const panelId = `menu-panel-${item.id}`;

          return (
            <li key={item.id}>
              <button
                type="button"
                className="nav-link inline-flex items-center rounded-md px-2.5 py-2"
                aria-expanded={isOpen}
                aria-controls={panelId}
                aria-haspopup="true"
                onClick={() => onOpen(item.id)}
                onMouseEnter={() => onOpen(item.id)}
              >
                {t.nav[item.id] || item.label}
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

export default DesktopNav;

import PropTypes from 'prop-types'
import DropdownButton from './DropdownButton.jsx'

export default function Sidebar({
  items,
  activeItem,
  onSelect,
  isOpen,
  onClose,
  title,
  closeAria,
  navAria,
  dropdownLabel,
  dropdownOptions,
  onDropdownSelect,
}) {
  const resolvedDropdownLabel = dropdownLabel ?? 'Komponen Dropdown'

  return (
    <>
      <aside className={`sidebar ${isOpen ? 'sidebar-open' : ''}`}>
        <div className="sidebar-header">
          <span className="sidebar-title">{title}</span>
          <button
            type="button"
            className="sidebar-close"
            aria-label={closeAria}
            onClick={onClose}
          >
            X
          </button>
        </div>

        <nav className="sidebar-nav" aria-label={navAria}>
          {items.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`nav-item ${activeItem === item.id ? 'active' : ''}`}
              onClick={() => onSelect(item.id)}
            >
              {item.label}
            </button>
          ))}
          <div className="dropdown-wrapper">
            <DropdownButton
              label={resolvedDropdownLabel}
              options={dropdownOptions}
              onSelect={onDropdownSelect}
              align="start"
              fullWidth
            />
          </div>
        </nav>
      </aside>

      <div
        className={`sidebar-overlay ${isOpen ? 'overlay-visible' : ''}`}
        onClick={onClose}
        aria-hidden={!isOpen}
      />
    </>
  )
}

Sidebar.propTypes = {
  items: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string.isRequired,
      label: PropTypes.string.isRequired,
    }),
  ).isRequired,
  activeItem: PropTypes.string.isRequired,
  onSelect: PropTypes.func.isRequired,
  isOpen: PropTypes.bool,
  onClose: PropTypes.func,
  title: PropTypes.string,
  closeAria: PropTypes.string,
  navAria: PropTypes.string,
  dropdownLabel: PropTypes.string,
  dropdownOptions: PropTypes.arrayOf(
    PropTypes.shape({
      label: PropTypes.string.isRequired,
      value: PropTypes.string.isRequired,
    }),
  ),
  onDropdownSelect: PropTypes.func,
}

Sidebar.defaultProps = {
  isOpen: false,
  onClose: () => {},
  title: 'Template Catatan',
  closeAria: 'Tutup menu',
  navAria: 'Navigasi utama',
  dropdownOptions: [],
  onDropdownSelect: () => {},
}

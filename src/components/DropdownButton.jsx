import { useEffect, useRef, useState } from 'react'
import PropTypes from 'prop-types'

export default function DropdownButton({ label, options, onSelect, align, fullWidth }) {
  const [isOpen, setIsOpen] = useState(false)
  const menuRef = useRef(null)

  useEffect(() => {
    const handleClickAway = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickAway)
    return () => document.removeEventListener('mousedown', handleClickAway)
  }, [])

  const handleSelect = (value) => {
    onSelect(value)
    setIsOpen(false)
  }

  return (
    <div
      className={`dropdown ${fullWidth ? 'dropdown-full' : ''}`}
      ref={menuRef}
    >
      <button
        type="button"
        className={`dropdown-trigger ${fullWidth ? 'dropdown-trigger-full' : ''}`}
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-haspopup="true"
      >
        {label}
        <span className={`dropdown-icon ${isOpen ? 'rotate' : ''}`}>⌄</span>
      </button>

      <ul
        className={`dropdown-menu dropdown-menu-${align} ${isOpen ? 'show' : ''}`}
        role="menu"
      >
        {options.map((option) => (
          <li key={option.value}>
            <button
              type="button"
              className="dropdown-option"
              role="menuitem"
              onClick={() => handleSelect(option.value)}
            >
              {option.label}
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

DropdownButton.propTypes = {
  label: PropTypes.string,
  options: PropTypes.arrayOf(
    PropTypes.shape({
      label: PropTypes.string.isRequired,
      value: PropTypes.string.isRequired,
    }),
  ),
  onSelect: PropTypes.func,
  align: PropTypes.oneOf(['start', 'end']),
  fullWidth: PropTypes.bool,
}

DropdownButton.defaultProps = {
  label: 'Aksi',
  options: [],
  onSelect: () => {},
  align: 'end',
  fullWidth: false,
}

function Option({ option, isSelected, onSelect }) {
  return (
    <button
      type="button"
      className={isSelected ? 'option-button selected-option' : 'option-button'}
      aria-pressed={isSelected}
      onClick={() => onSelect(option)}
    >
      {option}
    </button>
  )
}

export default Option

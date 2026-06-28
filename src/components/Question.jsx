import Option from './Option'

function Question({ question, selectedOption, onSelectOption }) {
  return (
    <section className="question-section">
      <h1>{question.question}</h1>
      <div className="options-grid">
        {question.options.map((option) => (
          <Option
            key={option}
            option={option}
            isSelected={selectedOption === option}
            onSelect={onSelectOption}
          />
        ))}
      </div>
    </section>
  )
}

export default Question

function FormField({
  label,
  type = 'text',
  name,
  placeholder,
  value,
  error,
  onChange,
}) {
  return (
    <label className="form-field" htmlFor={name}>
      <span>{label}</span>
      <input
        id={name}
        name={name}
        type={type}
        placeholder={placeholder}
        value={value}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? name + '-error' : undefined}
        onChange={onChange}
      />
      {error && (
        <span className="form-error" id={name + '-error'}>
          {error}
        </span>
      )}
    </label>
  )
}

export default FormField

import styles from "./FormInput.module.css";

export default function FormInput({
  label,
  name,
  placeholder,
  maxLength,
  value,
  handleChange,
  type = "text",
}) {
  return (
    <div className={styles.inputContainer}>
      <label htmlFor={name} className={styles.label}>
        {label}
      </label>
      <input
        type={type}
        id={name}
        name={name}
        className={styles.input}
        placeholder={placeholder}
        maxLength={maxLength}
        required
        value={value}
        onChange={handleChange}
      />
    </div>
  );
}

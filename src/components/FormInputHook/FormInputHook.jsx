import styles from "./FormInputHook.module.css";

export default function FormInputHook({
  label,
  id,
  placeholder,
  register,
  type = "text",
}) {
  return (
    <div className={styles.inputContainer}>
      <label htmlFor={id} className={styles.label}>
        {label}
      </label>
      <input
        type={type}
        id={id}
        className={styles.input}
        placeholder={placeholder}
        {...register}
      />
    </div>
  );
}

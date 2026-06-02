import styles from "./CardCadastro.module.css";

export default function CardCadastro({ nome, telefone }) {
  return (
    <div className={styles.cadastrosContainer}>
      <p>Nome: {nome}</p>
      <p>Telefone: {telefone}</p>
    </div>
  );
}

import styles from "./CardCep.module.css";

export default function CardCep({ dadosCep }) {
  return (
    <div className={styles.cadastrosContainer}>
      {dadosCep.cep && (
        <p>
          <span className={styles.realce}>CEP:</span> {dadosCep.cep}
        </p>
      )}
      {dadosCep.logradouro && (
        <p>
          <span className={styles.realce}>Logradouro:</span>{" "}
          {dadosCep.logradouro}
        </p>
      )}
      {dadosCep.completo && (
        <p>
          <span className={styles.realce}>Complemento:</span>{" "}
          {dadosCep.completo}
        </p>
      )}
      {dadosCep.bairro && (
        <p>
          <span className={styles.realce}>Bairro:</span> {dadosCep.bairro}
        </p>
      )}
      {dadosCep.localidade && (
        <p>
          <span className={styles.realce}>Localidade:</span>{" "}
          {dadosCep.localidade}
        </p>
      )}
      {dadosCep.uf && (
        <p>
          <span className={styles.realce}>UF:</span> {dadosCep.uf}
        </p>
      )}
      {dadosCep.estado && (
        <p>
          <span className={styles.realce}>Estado:</span> {dadosCep.estado}
        </p>
      )}
      {dadosCep.regiao && (
        <p>
          <span className={styles.realce}>Região:</span> {dadosCep.regiao}
        </p>
      )}
    </div>
  );
}

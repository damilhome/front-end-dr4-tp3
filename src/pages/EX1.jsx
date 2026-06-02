import { useState } from "react";
import styles from "../css/EX1.module.css";
import FormInput from "../components/FormInput/FormInput";
import CardCadastro from "../components/CardCadastro/CardCadastro";

export default function EX1() {
  const [dados, setDados] = useState({ nome: "", telefone: "" });
  const [listaCadastros, setListaCadastros] = useState([]);

  const maskPhone = (value) => {
    if (!value) return "";

    let formattedValue = value.replace(/\D/g, "");
    formattedValue = formattedValue.replace(/^(\d{2})(\d)/g, "($1) $2");
    formattedValue = formattedValue.replace(/(\d)(\d{4})$/, "$1-$2");

    return formattedValue;
  };

  function handleChange(e) {
    const { name, value } = e.target;
    const finalValue = name === "telefone" ? maskPhone(value) : value;
    setDados({ ...dados, [name]: finalValue });
  }

  function handleSubmit(e) {
    e.preventDefault();
    setListaCadastros((prevState) => [
      ...prevState,
      { nome: dados.nome, telefone: dados.telefone },
    ]);
    setDados({ nome: "", telefone: "" });
  }

  return (
    <div className={styles.container}>
      <h2>Exercício 1: Cadastrar nome e telefone</h2>

      <form className={styles.form} onSubmit={handleSubmit}>
        <FormInput
          label="Nome"
          name="nome"
          placeholder="Seu nome completo"
          maxLength="50"
          value={dados.nome}
          handleChange={handleChange}
        />
        <FormInput
          label="Telefone"
          name="telefone"
          placeholder="(99) 99999-9999"
          maxLength="15"
          value={dados.telefone}
          handleChange={handleChange}
          type="tel"
        />
        <input type="submit" value="Cadastrar" className={styles.btn} />
      </form>

      {listaCadastros.length >= 1 &&
        listaCadastros.map((item, index) => (
          <CardCadastro key={index} nome={item.nome} telefone={item.telefone} />
        ))}
    </div>
  );
}

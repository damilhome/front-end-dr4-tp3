import { useState } from "react";
import { useForm } from "react-hook-form";
import styles from "../css/EX1.module.css";
import FormInputHook from "../components/FormInputHook/FormInputHook";
import CardCadastro from "../components/CardCadastro/CardCadastro";

export default function EX6() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({ mode: "onBlur" });
  const [listaCadastros, setListaCadastros] = useState([]);

  const maskPhone = (value) => {
    if (!value) return "";

    let formattedValue = value.replace(/\D/g, "");
    formattedValue = formattedValue.replace(/^(\d{2})(\d)/g, "($1) $2");
    formattedValue = formattedValue.replace(/(\d)(\d{4})$/, "$1-$2");

    return formattedValue;
  };

  function onSubmit(dados) {
    setListaCadastros((prevState) => [
      ...prevState,
      { nome: dados.nome, telefone: dados.telefone },
    ]);
    alert(JSON.stringify(dados));

    reset();
  }

  return (
    <div className={styles.container}>
      <h2>Exercício 6: Cadastrar nome e telefone com useForm</h2>

      <form className={styles.form} onSubmit={handleSubmit(onSubmit)}>
        <div>
          <FormInputHook
            label="Nome"
            id="nome"
            placeholder="Seu nome completo"
            register={register("nome", {
              required: "O nome é obrigatório",
              maxLength: {
                value: 50,
                message: "O nome deve ter, no máximo, 50 caracteres.",
              },
            })}
          />
          {errors.nome?.message && (
            <p className={styles.erros}>{errors.nome?.message}</p>
          )}
        </div>
        <div>
          <FormInputHook
            label="Telefone"
            id="telefone"
            placeholder="(99) 99999-9999"
            type="tel"
            register={register("telefone", {
              required: "O telefone é obrigatório",
              maxLength: {
                value: 15,
                message: "O telefone deve ter, no máximo, 15 caracteres.",
              },
              minLength: {
                value: 14,
                message: "O número de telefone está incompleto.",
              },
              onChange: (e) => {
                e.target.value = maskPhone(e.target.value);
              },
            })}
          />
          {errors.telefone?.message && (
            <p className={styles.erros}>{errors.telefone?.message}</p>
          )}
        </div>
        <input type="submit" value="Cadastrar" className={styles.btn} />
      </form>

      {listaCadastros.length >= 1 &&
        listaCadastros.map((item, index) => (
          <CardCadastro key={index} nome={item.nome} telefone={item.telefone} />
        ))}
    </div>
  );
}

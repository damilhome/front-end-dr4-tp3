import { useState } from "react";
import FormInputHook from "../components/FormInputHook/FormInputHook";
import styles from "../css/EX16.module.css";
import { useForm } from "react-hook-form";
import CardCep from "../components/CardCep/CardCep";

const URL_PARCIAL = "https://viacep.com.br/ws/";

export default function EX16() {
  const [dadosCep, setDadosCep] = useState({});
  const [carregando, setCarregando] = useState(false);
  const [sucesso, setSucesso] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();

  function deixarApenasDigitos(valor) {
    return valor.replace(/\D/g, "");
  }

  const maskCEP = (valor) => {
    if (!valor) return "";

    let valorFormatado = deixarApenasDigitos(valor);
    valorFormatado = valorFormatado.replace(/^(\d{5})(\d)/, "$1-$2");

    return valorFormatado;
  };

  async function onSubmit(dados) {
    setCarregando(true);
    const url_completa = `${URL_PARCIAL}${deixarApenasDigitos(dados.cep)}/json/`;
    try {
      const response = await fetch(url_completa);
      const dados = await response.json();
      setDadosCep(dados);
      setSucesso(true);
      console.log("sucesso!");
    } catch (error) {
      console.error(error);
    } finally {
      setCarregando(false);
    }
  }

  return (
    <div className={styles.container}>
      <h2>Exercício 16: Buscar CEP</h2>
      <form className={styles.form} onSubmit={handleSubmit(onSubmit)}>
        <div className={styles.inputContainer}>
          <FormInputHook
            label="CEP"
            id="cep"
            placeholder="00000-000"
            register={register("cep", {
              required: "CEP necessário.",
              minLength: {
                value: 9,
                message: "CEP inválido.",
              },
              maxLength: {
                value: 9,
                message: "CEP inválido.",
              },
              onChange: (e) => {
                e.target.value = maskCEP(e.target.value);
              },
            })}
          />
          {errors.cep?.message && (
            <p className={styles.erros}>{errors.cep?.message}</p>
          )}
        </div>
        <input type="submit" value="Buscar" className={styles.btn} />
      </form>
      {sucesso &&
        (dadosCep.erro ? (
          <div className={styles.cadastrosContainer}>
            <p>Erro ao buscar ou CEP inexistente.</p>
          </div>
        ) : (
          <CardCep dadosCep={dadosCep} />
        ))}
    </div>
  );
}

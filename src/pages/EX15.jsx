import { useForm } from "react-hook-form";
import FormInputHook from "../components/FormInputHook/FormInputHook";
import styles from "../css/EX15.module.css";
import { regexEmail } from "../utils/Regex";
import { logarUsuario } from "../services/autenticarFirebase";
import { useState } from "react";

/* 
Credenciais para testar o código:
- E-mail: danilo1@gmail.com
- Senha: 123456
*/

export default function EX15() {
  const [carregando, setCarregando] = useState(false);
  const [sucesso, setSucesso] = useState(false);
  const [falha, setFalha] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();

  async function onSubmit(dados) {
    setCarregando(true);

    try {
      await logarUsuario(dados.email, dados.password);
      setSucesso(true);
      setFalha(false);
      reset();
    } catch (error) {
      console.log(error);
      setSucesso(false);
      setFalha(true);
    } finally {
      setCarregando(false);
    }
  }

  return (
    <div className={styles.container}>
      <h2>Exercício 15: Login</h2>
      <form className={styles.form} onSubmit={handleSubmit(onSubmit)}>
        {sucesso && <p className={styles.sucesso}>Login feito com sucesso!</p>}
        {falha && <p className={styles.falha}>Erro ao realizar login.</p>}
        <div>
          <FormInputHook
            label="E-mail"
            id="email"
            placeholder="Digite seu e-mail"
            type="email"
            register={register("email", {
              required: "E-mail necessário.",
              pattern: {
                value: regexEmail,
                message: "E-mail inválido.",
              },
            })}
          />
          {errors.email?.message && (
            <p className={styles.erros}>{errors.email?.message}</p>
          )}
        </div>
        <div>
          <FormInputHook
            label="Senha"
            id="senha"
            placeholder="Digite sua senha"
            type="password"
            register={register("password", {
              required: "Senha necessária.",
            })}
          />
          {errors.password?.message && !errors.email?.message && (
            <p className={styles.erros}>{errors.password?.message}</p>
          )}
        </div>
        <input
          type="submit"
          value={carregando ? "Entrando..." : "Entrar"}
          disabled={carregando}
          className={styles.btn}
        />
      </form>
    </div>
  );
}

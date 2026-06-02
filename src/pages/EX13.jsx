import { useForm } from "react-hook-form";
import { regexEmail } from "../utils/Regex";
import {
  colunas,
  opcoes,
  estilosCustomizados,
} from "../utils/DataTableConfigs";
import {
  inserirCadastro,
  listarCadastros,
  deletarCadastro,
} from "../services/cadastros";
import { useEffect, useState } from "react";
import DataTable from "react-data-table-component";
import FormInputHook from "../components/FormInputHook/FormInputHook";
import CardCadastro from "../components/CardCadastro/CardCadastro";
import styles from "../css/EX7.module.css";

export default function EX13() {
  const [cadastros, setCadastros] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [idSelecionado, setIdSelecionado] = useState("");

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitSuccessful },
    reset,
  } = useForm({
    mode: "onBlur",
    defaultValues: {
      nome: "",
      email: "",
      telefone: "",
    },
  });

  const maskPhone = (value) => {
    if (!value) return "";

    let formattedValue = value.replace(/\D/g, "");
    formattedValue = formattedValue.replace(/^(\d{2})(\d)/g, "($1) $2");
    formattedValue = formattedValue.replace(/(\d)(\d{4})$/, "$1-$2");

    return formattedValue;
  };

  async function onSubmit(dados) {
    const novoId = await inserirCadastro(dados);
    setCadastros((prevState) => [{ ...dados, id: novoId }, ...prevState]);
  }

  function resetar() {
    reset();
    setIdSelecionado("");
  }

  function handleSelectedRowChange({ selectedRows }) {
    const id = selectedRows[0]?.id;
    if (id) {
      setIdSelecionado(id);
      const cadastro = cadastros.find((cad) => cad.id === id);
      setValue("nome", cadastro.nome, {
        shouldValidate: true,
        shouldTouch: true,
      });
      setValue("email", cadastro.email, {
        shouldValidate: true,
        shouldTouch: true,
      });
      setValue("telefone", cadastro.telefone, {
        shouldValidate: true,
        shouldTouch: true,
      });
    } else {
      resetar();
    }
  }

  function handleExcluir() {
    deletarCadastro(idSelecionado);
    setCadastros((prevState) =>
      prevState.filter((cad) => cad.id !== idSelecionado),
    );
    resetar();
  }

  useEffect(() => {
    if (isSubmitSuccessful) {
      reset();
    }
  }, [isSubmitSuccessful, reset]);

  useEffect(() => {
    async function carregarDados() {
      const dados = await listarCadastros();
      setCadastros(dados);
      setCarregando(false);
    }

    carregarDados();
  }, []);

  return (
    <div className={styles.container}>
      <h2>Exercício 13: Cadastro</h2>
      <form className={styles.form} onSubmit={handleSubmit(onSubmit)}>
        <div className={styles.inputContainer}>
          <FormInputHook
            label="Nome"
            id="nome"
            placeholder="Digite seu nome"
            register={register("nome", {
              required: "O nome é obrigatório.",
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
        <div className={styles.inputContainer}>
          <FormInputHook
            label="Email"
            id="email"
            placeholder="Digite seu email"
            type="email"
            register={register("email", {
              required: "O e-mail é obrigatório.",
              maxLength: {
                value: 50,
                message: "O e-mail deve ter, no máximo, 50 caracteres.",
              },
              pattern: {
                value: regexEmail,
                message: "O campo e-mail é inválido.",
              },
            })}
          />
          {errors.email?.message && (
            <p className={styles.erros}>{errors.email?.message}</p>
          )}
        </div>
        <div className={styles.inputContainer}>
          <FormInputHook
            label="Telefone"
            id="telefone"
            placeholder="Digite seu telefone"
            type="tel"
            register={register("telefone", {
              required: "O telefone é obrigatório.",
              maxLength: {
                value: 15,
                message: "O telefone deve ter, no máximo, 50 caracteres.",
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

        {idSelecionado ? (
          <input
            key="btn-excluir"
            type="button"
            value="Excluir"
            className={`${styles.btn} ${styles.excluir}`}
            onClick={handleExcluir}
          />
        ) : (
          <input
            key="btn-cadastrar"
            type="submit"
            value="Cadastrar"
            className={styles.btn}
          />
        )}
      </form>

      <div style={{ marginTop: "20px" }}>
        {carregando ? (
          <p>Carregando...</p>
        ) : (
          <DataTable
            title="Lista de Cadastros"
            columns={colunas}
            data={cadastros}
            pagination
            dense
            responsive
            striped
            highlightOnHover
            selectableRows
            selectableRowsSingle
            onSelectedRowsChange={handleSelectedRowChange}
            paginationComponentOptions={opcoes}
            customStyles={estilosCustomizados}
            noDataComponent="Nenhum cadastro encontrado."
          />
        )}
      </div>
    </div>
  );
}

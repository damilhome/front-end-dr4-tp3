export const colunas = [
  {
    name: "Nome",
    selector: (row) => row.nome,
    sortable: true,
  },
  {
    name: "E-mail",
    selector: (row) => row.email,
    sortable: true,
  },
  {
    name: "Telefone",
    selector: (row) => row.telefone,
  },
];

export const opcoes = {
  rowsPerPageText: "Linhas por página:",
  rangeSeparatorText: "de",
};

export const estilosCustomizados = {
  tableWrapper: {
    style: {
      borderRadius: "1rem",
      backgroundColor: "var(--bg-container)",
      width: "51rem",
    },
  },

  headRow: {
    style: {
      backgroundColor: "var(--bg-container)",
      borderBottom: "1px solid var(--border-color)",
      padding: "1.5rem 0 1rem 0",
    },
  },
  headCells: {
    style: {
      color: "var(--text-primary)",
      fontSize: "1.6rem",
      fontWeight: "bold",
    },
  },

  rows: {
    style: {
      backgroundColor: "var(--bg-container)",
      color: "var(--text-secondary)",
      fontSize: "1.4rem",
      borderBottom: "1px solid var(--border-color)",
    },
    stripedStyle: {
      backgroundColor: "var(--bg-input)",
    },
  },

  pagination: {
    style: {
      backgroundColor: "var(--bg-container)",
      color: "var(--text-secondary)",
      borderTop: "1px solid var(--border-color)",
      borderBottomLeftRadius: "1rem",
      borderBottomRightRadius: "1rem",
      fontSize: "1.4rem",
    },
    pageButtonsStyle: {
      color: "var(--text-secondary)",
      fill: "var(--text-secondary)",
      backgroundColor: "transparent",
      borderRadius: "0.5rem",
      cursor: "pointer",
      transition: "0.2s",
      padding: "0.6rem",

      "&:disabled": {
        cursor: "not-allowed",
        color: "var(--border-color)",
        fill: "var(--border-color)",
      },

      "&:hover:not(:disabled)": {
        backgroundColor: "var(--bg-main)",
        fill: "var(--btn-primary)",
      },
    },
  },

  noData: {
    style: {
      backgroundColor: "var(--bg-container)",
      color: "var(--text-secondary)",
      fontSize: "1.6rem",
      padding: "3rem",
    },
  },
};

import {
  doc,
  addDoc,
  collection,
  getDocs,
  updateDoc,
  deleteDoc,
  query,
  orderBy,
  serverTimestamp,
} from "firebase/firestore";
import { db } from "./firebase";

export async function inserirCadastro(novoCadastro) {
  const dadosComData = { ...novoCadastro, criadoEm: serverTimestamp() };
  const docRef = await addDoc(collection(db, "cadastros"), dadosComData);
  return docRef.id;
}

export async function listarCadastros() {
  const regraBusca = query(
    collection(db, "cadastros"),
    orderBy("criadoEm", "desc"),
  );

  const querySnapshot = await getDocs(regraBusca);
  const retorno = querySnapshot.docs.map((doc) => ({
    ...doc.data(),
    id: doc.id,
  }));

  return retorno;
}

export async function atualizarCadastro(idDoCadastro, dadosAtualizados) {
  await updateDoc(doc(db, "cadastros", idDoCadastro), dadosAtualizados);
}

export async function deletarCadastro(idDoCadastro) {
  await deleteDoc(doc(db, "cadastros", idDoCadastro));
}

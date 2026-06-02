import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "./firebase";

export async function logarUsuario(email, senha) {
  await signInWithEmailAndPassword(auth, email, senha);
}

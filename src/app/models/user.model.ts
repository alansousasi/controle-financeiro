import { Perfil } from "./perfil.model";

export interface User {
  id?: string;
  name: string;
  email: string;
  password?: string;
  perfil?: Perfil;
  dataNascimento?: Date;
}

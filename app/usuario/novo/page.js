import { cadastrousuario } from "../../../database/tables";
import { redirect } from "next/navigation";

async function saveUsuario(formData) {
    'use server';

    const dados = {
        nome: formData.get('nome'),
        email: formData.get('email'),
        senha: formData.get('senha'),
        perfil: formData.get('perfil')
    };

    await cadastrousuario.create(dados);   
    redirect('/usuario');
}
function TelaNovoUsuario() {
    return (
        <form action={saveUsuario}>

<label>Nome do Usuario</label><br/>
<input type="text" name="nome" /><br/>

<label>Email</label><br/>
<input type="text" name="email" /><br/>    

<label>Senha</label><br/>
<input type="text" name="senha" /><br/>      

<label>Perfil</label><br/>
<input type="text" name="perfil" /><br/>  

<hr />

<button type="submit">Cadastrar</button>
</form>
    );
}

export default TelaNovoUsuario;
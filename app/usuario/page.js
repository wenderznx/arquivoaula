import { cadastrousuario } from '../../database/tables';
import './style2.css'
async function UsuarioPage() {
    const cu = await cadastrousuario.findAll();
    console.log(cu);

    return (
        <>
           <h1>Usuario</h1>

           
           <a href='/usuario/novo'>Cadastrar Usuario</a>
           <table border="1">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>NOME</th>
                        <th>EMAIL</th>
                        <th>SENHA</th>
                        <th>PERFIL</th>
                    </tr>
                </thead>
                <tbody>
                    {cu.map((fil) => (
                        <tr key={fil.id}>
                            <td>{fil.id}</td>
                            <td>{fil.nome}</td>                            
                            <td>{fil.email}</td>
                            <td>{fil.senha}</td>                            
                            <td>{fil.perfil}</td>

                        </tr>
                    ))}
                </tbody>
           </table>
        </>
    );
}

export default UsuarioPage;

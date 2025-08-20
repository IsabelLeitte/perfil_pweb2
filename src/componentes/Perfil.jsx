import styles from "./Perfil.module.css";

function Perfil (props) {
    return (
        <div className={styles.pessoaContainer}>
            <h2 className={styles.pessoaContent}> Meu Perfil </h2>
            <img src={props.Foto} alt={props.Nome}/>
            <p> Nome: {props.Nome} </p>
            <p> Idade: {props.Idade} </p>
            <p> Estado Civil: {props.EstadoCivil} </p>
            <p> Telefone: {props.Telefone} </p>
            <p> Cidade: {props.Cidade} </p>
            <p> Bairro: {props.Bairro} </p>
            <h3> Hobbies </h3>
            <ul>
                <li> Ler </li>
                <li> Dormir </li>
                <li> Comer </li>
                <li> Escrever historias </li>
            </ul> 
            <h3> Filmes Favoritos </h3>
            <p> {props.Filmes} </p>
        </div>
    )
}

export default Perfil
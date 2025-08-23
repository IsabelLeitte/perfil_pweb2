import styles from "./Perfil.module.css";

function Perfil (props) {
    return (
        <div className={styles.pessoaContainer}>
            <h2 className={styles.pessoaContent}> Meu Perfil </h2>
            <img src={props.Foto} alt={props.Nome}/>
            <div class= "bloco">
                <p> Nome: {props.Nome} </p>
                <p> Idade: {props.Idade} </p>
                <p> Estado Civil: {props.EstadoCivil} </p>
                <p> Telefone: {props.Telefone} </p>
                <p> Cidade: {props.Cidade} </p>
                <p> Bairro: {props.Bairro} </p>
                <h3> Hobbies </h3>
                <ul>
                    <li> Ler romances </li>
                    <li> Dormir bastante </li>
                    <li> Comer </li>
                    <li> Escrever historias aleatorias </li>
                    <li> Estudar </li>
                    <li> Assistir animes </li>
                    <li> Doces </li>
                </ul> 
                <h3> Filmes Favoritos </h3>
                <p> {props.Filme1} </p>
                <p>{props.Filme2}  </p>
                <p>{props.Filme3}</p>
            </div>
        </div>
    )
}

export default Perfil
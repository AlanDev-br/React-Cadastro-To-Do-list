import { useState } from "react";

function App() {
  //Cadastro

  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [idade, setIdade] = useState("");

  const [user, setUser] = useState("");

  //Tarefas

  const [input, setInput] = useState([]);
  const [tarefas, setTarefas] = useState([]);

  // Botão de registro de Usuário

  function handleRegister(e) {
    e.preventDefault();
    alert("Usuário Registrado");
    setUser({
      nome: nome,
      idade: idade,
      email: email,
    });
  }

  // Botão adicionar na Lista

  function handleList(e) {
    e.preventDefault();

    setTarefas([...tarefas, input]);
    setInput("");
  }

  return (
    <div>
      <h1>Cadastro de Usuário</h1>
      <form onSubmit={handleRegister}>
        <label>Nome: </label>
        <br></br>
        <input
          placeholder="Digite seu nome:"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
        ></input>
        <br></br>

        <label>Email: </label>
        <br></br>
        <input
          placeholder="Digite seu email:"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        ></input>
        <br></br>
        <label>Idade: </label>
        <br></br>
        <input
          placeholder="Digite seu idade:"
          value={idade}
          onChange={(e) => setIdade(e.target.value)}
        ></input>
        <br></br>
        <br></br>
        <button type="submit">Registrar</button>
      </form>
      <br></br>
      <div>
        <span>Bem vindo: {user.nome} </span>
        <br></br>
        <span>Email: {user.email}</span>
        <br></br>
        <span>Idade: {user.idade}</span>
        <br></br>
      </div>

      <div>
        <h2>Digite sua Tarefa:</h2>
        <form onSubmit={handleList}>
          <input
            placeholder="Registre uma tarefa"
            value={input}
            onChange={(e) => setInput(e.target.value)}
          ></input>
          <br></br>
          <br></br>
          <button type="Submit">Registrar tarefa</button>
          <ul>
            {tarefas.map((tarefa) => (
              <li key={tarefa}>{tarefa}</li>
            ))}
          </ul>
        </form>
      </div>
    </div>
  );
}

export default App;

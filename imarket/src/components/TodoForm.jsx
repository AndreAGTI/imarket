import {useState} from 'react'

const TodoForm = ({ addTodo }) => {
    const [value, setValue] = useState("");
    const [category, setCategory] = useState("");

    const handleSubmit = (e) => {

        e.preventDefault();
        if (!value || !category) return;
        addTodo(value, category)
        setValue("");
        setCategory("");
    };
  return (
    <div className='todo-form'>
      <h2>Inserir Produto</h2>
      <form onSubmit={handleSubmit} >
        <input type="text" placeholder='Digite o nome do produto' value={value} onChange={(e) => setValue(e.target.value)} />
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
            <option value="">Selecione uma categoria</option>
            <option value="Hortifruti">Hortifrúti</option>
            <option value="Mercearia">Mercearia</option>
            <option value="Pereciveis">Perecíveis</option>
            <option value="Açougue">Açougue</option>
            <option value="Padaria">Padaria</option>
            <option value="Higiene Pessoal">Higiene Pessoal</option>
            <option value="Limpeza e Utilidades">Limpeza e Utilidades</option>

        </select>
        <button type='submit'>Inserir</button>
      </form>
    </div>
  )
}

export default TodoForm

import { useState } from 'react'

const App = () => {
  const [persons, setPersons] = useState([
    { name: 'Arto Hellas'}
  ]);
  const [newName, setNewName] = useState('');

  const handleNameChange = (event) => {
    console.log('event', event.target.value);
    setNewName(event.target.value);
  }

  const handleNewnameSubmit = (event) => {

    event.preventDefault();

    // trim and normalize string's internal spaces
    const name = newName.trim().replace(/\s+/g, " ");

    const nameExist = persons.find( person =>
      person.name.toLowerCase() === name.toLowerCase()
    )

    if ( nameExist )
    {
      alert(`${newName} is already added to the phone book`)
      return;
    }

    setPersons(persons.concat({'name': name}));
  }

  return (
    <>
      <h2>Phonebook</h2>

      <form name="submitNew" onSubmit={handleNewnameSubmit}>
        <div>
         name: <input name="addName" value={newName} onChange={handleNameChange}></input>
        </div>
        <div>
         number: <input type="text
         "></input>
        </div>
        <div>
         <button type="submit">add</button>
        </div>
      </form>

      <h2>Numbers</h2>

      <div>
        {persons.map(person => person.name)}
      </div>

      <div>debug: {newName}</div>
    </>
  )
}

export default App

import { useState } from 'react'

const App = () => {
    const [persons, setPersons] = useState([
      /*
    { name: 'Arto Hellas', number: '040-123456', id: 1 },
    { name: 'Ada Lovelace', number: '39-44-5323523', id: 2 },
    { name: 'Dan Abramov', number: '12-43-234345', id: 3 },
    { name: 'Mary Poppendieck', number: '39-23-6423122', id: 4 }
     */
  ]);

  const [newName, setNewName] = useState('');
  const [phoneNum, setPhoneNum] = useState('');
  const [filter, setFilter] = useState('');

  const handleNameChange = (event) => {
    setNewName(event.target.value);
  }

  const handlePhoneNumber = (event) => {
    setPhoneNum(event.target.value);
  }

  const handleFilter = (event) => {
    setFilter(event.target.value);
  }

  let filtered = persons.filter( (person) => person.name.toLowerCase().includes(filter.toLowerCase()) );

  /*
   * submit
   */
  const handleNewnameSubmit = (event) => {
    event.preventDefault();

     /* clean up the name entered */
    const name = newName.trim().replace(/\s+/g, " ");

    /* make sure the name does not exist in our saved entry already */
    const nameExist = persons.find( person =>
      person.name.toLowerCase() === name.toLowerCase()
    )
    if ( nameExist ) {
      alert(`${newName} is already added to the phone book`)
      return;
    }

    /* add the entry to the phone book */
    const newEntry = {
      name: newName,
      number: phoneNum,
    }
    setPersons(persons.concat(newEntry));

    /* reset inputs */
    setNewName("");
    setPhoneNum("");
  }

  return (
    <>
      <h2>Phonebook</h2>

      <form name="search">
        <label htmlFor="filter">Filter shown with</label>
        <input
         type="text"
         id="filter"
         value={filter}
         onChange={handleFilter}
         autoComplete='on'></input>
      </form>

      <h3>Filtered results:</h3>
      <h4>Debug: {filter}</h4>

      { !filtered.length ? (<p>No results found</p>) :
        ( filtered.map(item => <p key={item.name}>{item.name} {item.number}</p> ))
      }

      <form name="submitNew" onSubmit={handleNewnameSubmit}>
        <div>
         <label htmlFor="name">Enter name:</label>
         <input
           id="name"
           type="text"
           value={newName}
           onChange={handleNameChange}
           autoComplete='on'
           required>
         </input>
        </div>
        <div>
          <label htmlFor="number">Enter phone number:</label>
          <input
            type="tel"
            id="number"
            value={phoneNum}
            onChange={handlePhoneNumber}
            pattern="[0-9]{3}-[0-9]{3}-[0-9]{4}"
            maxLength={12}
            placeholder="###-###-####"
            title="Enter 3 digits, a '-', 3 digits, a '-', then 4 digits"
            autoComplete='on'
            required>
            </input>
        </div>
        <div>
         <button type="submit">add</button>
        </div>
      </form>

      <h2>Numbers</h2>
      <div>
          {persons.map(person => <p key={person.name}>{person.name} {person.number}</p>)}
      </div>

      <div>debug: {newName} {phoneNum}</div>
    </>
  )
}

export default App

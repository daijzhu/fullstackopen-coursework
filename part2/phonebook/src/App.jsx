import { useState } from 'react'
import Filter from './components/Filter'
import PersonForm from './components/PersonForm'
import Persons from './components/Persons'

const App = () => {
    const [persons, setPersons] = useState([]);
    {/*
    { name: 'Arto Hellas', number: '040-123456', id: 1 },
    { name: 'Ada Lovelace', number: '39-44-5323523', id: 2 },
    { name: 'Dan Abramov', number: '12-43-234345', id: 3 },
    { name: 'Mary Poppendieck', number: '39-23-6423122', id: 4 }
  ]);
  */}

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

      <Filter persons={persons}
              filter={filter}
              handleFilter={handleFilter}
      ></Filter>

      <h3>Add a new contact</h3>
      <PersonForm newName={newName}
                  phoneNum={phoneNum}
                  handleNameChange={handleNameChange}
                  handlePhoneNumber={handlePhoneNumber}
                  handleNewnameSubmit={handleNewnameSubmit}
                  ></PersonForm>

      <h2>Numbers</h2>
      <Persons persons={persons} />

    </>
  )
}

export default App

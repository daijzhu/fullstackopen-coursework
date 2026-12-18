const Filter = ({persons, filter, handleFilter}) => {

  let filtered = persons.filter( (person) => person.name.toLowerCase().includes(filter.toLowerCase()) );

 return (
  <>
  <form name="search">
    <label htmlFor="filter">Filter shown with</label>
    <input
      type="text"
      id="filter"
      value={filter}
      onChange={handleFilter}
      autoComplete='on'>
    </input>
  </form>


  <h3>Filtered results:</h3>

   { !filtered.length ? (<p>No results found</p>) :
      ( filtered.map(item => <p key={item.name}>{item.name} {item.number}</p> ))
   }

  </>
 )
}

export default Filter;

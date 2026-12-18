
const PersonForm = ({newName,
                      phoneNum,
                      handleNameChange,
                      handlePhoneNumber,
                      handleNewnameSubmit
}) => {
  return (
    <>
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
    </>
  )
}

export default PersonForm;
import './App.css'

function App() {
  return (
    <section className='section'>
      <div className="card">
        <h1>Registration Form</h1>
        <hr />
        <table>
          <tr>
            <td style={{width: '100%'}}>
              <label htmlFor="">Full Name:</label>
            </td>
            <td colSpan={2}>
              <input type="text" value={'John Doe'} />
            </td>
          </tr>
          <tr>
            <td>
              <label htmlFor="">Email:</label>
            </td>
            <td colSpan={2}>
              <input type="email" value={'john@example.com'} />
            </td>
          </tr>
          <tr>
            <td>
              <label htmlFor="">Age:</label>
            </td>
            <td colSpan={2}>
              <input type="number" value={28} />
            </td>
          </tr>
          <tr>
            <td>
              <label htmlFor="">Gender:</label>
            </td>
            <td>
              <input type="radio" />
              <label htmlFor="">Male</label>
            </td>
            <td>
              <input type="radio" />
              <label htmlFor="">Female</label>
            </td>
          </tr>
          <tr>
            <td>
              <label htmlFor="">Role:</label>
            </td>
            <td colSpan={2}>
              <select name="" id="">
                <option value="">Teacher</option>
                <option value="">Student</option>
              </select>
            </td>
          </tr>
          <tr>
            <td colSpan={3}>
              <input type="checkbox" />
              <label htmlFor="">Accpet Terms and Conditions</label>
            </td>
          </tr>
          <tr>
            <td colSpan={3}>
              <button type='submit'>Submit</button>
            </td>
          </tr>
        </table>
        <hr />
        <span>Please complete all required fields.</span>
      </div>
      <div className="card"></div>
    </section>
  )
}

export default App

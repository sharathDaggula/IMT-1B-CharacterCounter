import './App.css'
import {v4 as uuidv4} from 'uuid'
import {Component} from 'react'

// Replace your code here
class App extends Component {
  state = {
    charList: [],
    searchInput: '',
  }

  onChangeSearchInput = event => {
    this.setState({
      searchInput: event.target.value,
    })
  }

  onAddListItem = () => {
    const {charList, searchInput} = this.state
    if (searchInput.trim() !== '') {
      const newItem = {
        id: uuidv4(),
        name: searchInput,
        length: searchInput.length,
      }
      this.setState({
        charList: [...charList, newItem],
        searchInput: '',
      })
    }
  }

  render() {
    const {charList, searchInput} = this.state
    return (
      <div className="bg-container">
        <div>
          <h1>Count the characters like a Boss...</h1>
          {charList.length > 0 ? (
            <ul>
              {charList.map(each => (
                <li key={each.name}>
                  {each.name}
                  <span> : </span>
                  <p>{each.length}</p>
                </li>
              ))}
            </ul>
          ) : (
            <img
              src="https://assets.ccbp.in/frontend/react-js/no-user-inputs-img.png"
              alt="no user inputs"
            />
          )}
        </div>
        <div>
          <h1>Character Counter</h1>
          <form>
            <input
              type="text"
              placeholder="Enter the Characters here"
              value={searchInput}
              onChange={this.onChangeSearchInput}
            />
            <button type="button" onClick={this.onAddListItem}>
              Add
            </button>
          </form>
        </div>
      </div>
    )
  }
}

export default App

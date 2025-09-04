import { useState } from 'react'
import './App.css'
import {nanoid} from "nanoid"

function App() {
  const [string, setString] = useState("")
  const [bookmarks, setBookmarks] = useState([])
  const categories = {
   move : "фильм"
  }
  const handleChange = (e) => {
    setString(e.target.value)
  }
  const handleAdd = () => {
    const bookmark = {
      name: string,
      date: new Date,
      ready: false,
      category: "",
      id: nanoid()
    }
    setBookmarks((val) => [bookmark, ...val])
    console.log(bookmarks);

  }

  const handleCatChange = (e) => {

  }

  return (
    <div className="bookmarks">
      <div className="input">
        <input onChange={handleChange} value={string} type="text" />
        <select onChange={handleCatChange} Name="" id=""> 
          {Object.entries(categories).map((el) =>(
            <option value={el[0]}>{el[1]}</option>
          ))}


        </select>
        <button onClick={handleAdd}>ДОбавить</button>
      </div>
      <div className="bookmark-list">
        {bookmarks.map((el) => (
          <div>
          <span className="bookmark_name">{el.name} </span>
          <span className="bookmark_cat">{el.category} </span>
          <span className="bookmark_date">{el.date.toISOString()} </span>
        </div>
        ))}


      </div>
    </div>
  )
}
export default App

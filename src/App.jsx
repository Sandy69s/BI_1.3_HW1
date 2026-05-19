import './App.css'
import Books from "./components/Books";
import { useState } from 'react';

function App() {

  const [ formData, setFormData ] = useState({
    title:"",
    author:"",
    publishedYear:"",
    genre:"",
    language:"",
    country:"",
    rating:"",
    summary:"",
    coverImageUrl:"",
  });

  const handleChange = (e) => {
    const {name, value} = e.target;
    setFormData( (prevData) => ({ ...prevData, [name]: name==="publishedYear" || name==="rating" ? parseInt(value) : value }) );
  }

  const handleSubmit = async(e) => {
    e.preventDefault();
    try{
      const response = await fetch("https://be-4-assignment1-new.vercel.app/books", {
        method:"Post",
        headers:{
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if(!response.ok){
        throw "failed to add Movie";
      }

      const data = await response.json();
      console.log("Added data", data);
    }
    catch(error){
      console.log("error adding data", error);
    }
  }

  return (
    <>
      <h1>Add New Book</h1>
      <form onSubmit={ handleSubmit }>
        <br />
        <label htmlFor="title">Title:</label>
        <br />
        <input type="text" name='title' id='title' onChange={ handleChange }/>
        <br />
        <br />
        <label htmlFor="author">Author:</label>
        <br />
        <input type="text" name='author' id='author' onChange={ handleChange }/>
        <br />
        <br />
        <label htmlFor="publishedYear">Published Year:</label>
        <br />
        <input type="text" name='publishedYear' id='publishedYear' onChange={ handleChange }/>
        <br />
        <br />
        <label htmlFor="genre">Genre:</label>
        <br />
        <input type="text" name='genre' id='genre' onChange={ handleChange }/>
        <br />
        <br />
        <label htmlFor="language">Language:</label>
        <br />
        <input type="text" name='language' id='language' onChange={ handleChange }/>
        <br />
        <br />
        <label htmlFor="country">Country:</label>
        <br />
        <input type="text" name='country' id='country' onChange={ handleChange }/>
        <br />
        <br />
        <label htmlFor="rating">Rating:</label>
        <br />
        <input type="text" name='rating' id='rating' onChange={ handleChange }/>
        <br />
        <br />
        <label htmlFor="summary">Summary:</label>
        <br />
        <input type="text" name='summary' id='summary' onChange={ handleChange }/>
        <br />
        <br />
        <label htmlFor="coverImageUrl">Cover Image URL:</label>
        <br />
        <input type="text" name='coverImageUrl' id='coverImageUrl' onChange={ handleChange }/>
        <br />
        <br />
        <button type='submit'>Submit</button>
      </form>

      <h1>All books</h1>
      <Books/>
    </>
  )
}

export default App

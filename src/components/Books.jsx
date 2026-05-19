import useFetch from "../useFetch";
import { useState } from "react";

const Books = () => {
    const { data, loading, error } = useFetch("https://be-4-assignment1-new.vercel.app/books");

    const [ deleteMessage, setDeleteMessage ] = useState("");
    
    const handleDelete = async( bookId ) => {
        try{
            const response = await fetch(`https://be-4-assignment1-new.vercel.app/books/${bookId}`, 
                {
                    method: "DELETE",
                }
            );

            if(!response.ok){
                console.log("Failed to delete book");
            }
            const data = await response.json();

            if(data){
                setDeleteMessage("Book deleted Successfully");
            }
        }
        catch(error){
            console.log("Error deleting book", error);
        }
    }

    return (
        <>
          <ul>
            {
                data?.map(book => (
                    <li key={ book._id }>{ book.title } <button onClick={ () => handleDelete( book._id ) }>Delete</button> </li>
                ))
            }
          </ul>
          <p>{deleteMessage}</p>
        </>
    )
}

export default Books;
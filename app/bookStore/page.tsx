'use client'
import {useEffect,useState} from 'react'

type Book={
id:number,
title:string,
author:string
}


export default function BookStorePage(){

    const [books,setBooks]=useState<Book[]> ([]);
    const [title,setTitle]=useState('');
    const [author,setAuthor]=useState('');


    async function fetchBooks(){

const response= await fetch('/api/books'); 
const data= await response.json();
setBooks(data);
}

useEffect(()=>{
    fetchBooks();
},[])

async function addBook(){

await fetch('/api/books',{
method:'POST',
headers:{
    'Content-type':'application/json'
},
body: JSON.stringify({
    title,author
})

})

setTitle('');
setAuthor('');
fetchBooks();

}

async function  deleteBook(id:number) {
    
await fetch(`/api/books/${id}`,{
    method: 'DELETE'
})
fetchBooks();
}

async function updateBook(id:number){

await fetch(`/api/books/${id}`,
{
method:'PUT',
headers:{
'Content-type': 'application/json',
},
body:JSON.stringify({
    title:'updatedBook',
    author:'updatedAuthor'
})


}
)
fetchBooks();

}

return (
    <div className="p-10">
      <h1 className="text-3xl font-bold mb-6">
        Book Store
      </h1>

      <div className="flex flex-col gap-4 max-w-md">
        <input
          type="text"
          placeholder="Book title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="border p-2"
        />

        <input
          type="text"
          placeholder="Author"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
          className="border p-2"
        />

        <button
          onClick={addBook}
          className="bg-blue-500 text-black p-2 rounded"
        >
          Add Book
        </button>
      </div>

      <div className="mt-10 flex flex-col gap-4">
        {books.map((book) => (
          <div
            key={book.id}
            className="border p-4 rounded"
          >
            <h2 className="font-bold text-xl">
              {book.title}
            </h2>

            <p>{book.author}</p>

            <div className="flex gap-4 mt-4">
              <button
                onClick={() => updateBook(book.id)}
                className="bg-blue-500 text-black px-4 py-2 rounded"
              >
                Update
              </button>

              <button
                onClick={() => deleteBook(book.id)}
                className="bg-red-400 text-black px-4 py-2 rounded"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
 





}




  

import { NextResponse } from "next/server";
export let books = [
  {
    id: 1,
    title: 'Atomic Habits',
    author: 'James Clear'
  },
  {
    id: 2,
    title: 'Deep Work',
    author: 'Cal Newport'
  },
  {
    id: 3,
    title: 'Clean Code',
    author: 'Robert C. Martin'
  }
]

export async function GET(){
return NextResponse.json(books);
}

export async function POST(request:Request){

const body= await request.json();

const newBook={
id:Date.now(),
title:body.title,
author:body.author,
}

books.push(newBook);

return NextResponse.json({
message:"book added",
book:newBook,
})

}

import { NextResponse } from "next/server";
import { books } from "../route";

export async function PUT(request:Request,{params}:
{params: Promise<{id:string}>}
){

    const {id}=await params;

const body= await request.json();

const bookIndex=books.findIndex((book)=>( book.id ==Number(id)
))

if(bookIndex===-1){
    return  NextResponse.json(
{message:"book not found"},
{status:404}
    )
}

books[bookIndex]={
...books[bookIndex],
title:body.title,
author:body.author
}

return NextResponse.json(
    {message:'book updated',
    book:books[bookIndex]
    }
    
)

}

export async function DELETE(request:Request,{params}:{params:Promise<{id:string}>}) {
    
const {id}= await params;

const bookIndex=books.findIndex((book)=>(
    book.id===Number(id)
));

if(bookIndex===1){
return NextResponse.json(
    {message:"couldnt find the book"},
{status:404}
)

}

const deleteBook=books.splice(bookIndex,1);
return NextResponse.json({
 message:"book deleted",
 deleteBook   
})


} 
import React from "react";

const Book = ({book}) => {
    return (
    <div>
<h2>{book.title}</h2>
<p>Author: {book.author}</p>
<p>Year: {book.year}</p>
<p>Available: {book.available ? "Yes" : "No"}</p>
<p>Gengres: {book.genres.join(",")}</p>
    </div>
    )
}

export default Book;
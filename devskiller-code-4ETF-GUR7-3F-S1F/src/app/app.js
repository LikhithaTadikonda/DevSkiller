export const parseBooksData = (books, reviews) => {
    if (!books || !reviews) {
        console.error("Input data for books or reviews is missing.");
        return [];
    }

    return books.map(book => {
        const bookReviews = reviews.filter(review => review.bookId === book.id);

        return {
            id: book.id,
            title: book.title,
            reviews: bookReviews
        };
    });
};

export const displayBooksWithReviews = (parentNode, booksWithReviews) => {
    if (!parentNode) {
        console.error("parentNode is not defined. Cannot render output.");
        return;
    }
    
    parentNode.innerHTML = '';

    if (!booksWithReviews || booksWithReviews.length === 0) {
        return; 
    }

    const ol = document.createElement('ol');

    booksWithReviews.forEach(book => {
        const li = document.createElement('li');

        const titleSpan = document.createElement('span');
        titleSpan.textContent = book.title;
        li.appendChild(titleSpan);

        if (book.reviews && book.reviews.length > 0) {
            const ul = document.createElement('ul');

            book.reviews.forEach(review => {
                const reviewLi = document.createElement('li');
                reviewLi.textContent = `${review.review} by ${review.author}`;
                ul.appendChild(reviewLi);
            });

            li.appendChild(ul);
        }
        
        ol.appendChild(li);
    });

    parentNode.appendChild(ol);
};
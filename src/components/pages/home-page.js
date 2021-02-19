import React from 'react';
import BookList from '../book-list';

const HomePage = () => {
  const books = [{ id: 1,
    title: 'Production-Ready',
    author: 'Susan J. Fowler'
},
{ id: 2,
    title: 'Release It!',
    author: 'Michael T. Nygard'
}];

console.log(books);
  return (
    <BookList books={books} />
  );
};

export default HomePage;

import React, { useState } from 'react';
import logo from './logo.svg';
import './App.css';

const App = () => {
  const items = Array.from({ length: 50 }, (_, i) => `Item ${i}`);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;
  const totalPages = Math.ceil(items.length / itemsPerPage);
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = items.slice(indexOfFirstItem, indexOfLastItem);
  const goForward = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
  }

  const goBack = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  }

  console.log(items);
  return (
    <>
      PAGINATION&nbsp;
      {currentItems.map((item, index) => (
        <>{item} </>
      ))}
      <div>
        <button onClick={goBack}>Go Back</button>
        <button onClick={goForward}>Go Forward</button>
      </div>
    </>
  )
};

export default App;

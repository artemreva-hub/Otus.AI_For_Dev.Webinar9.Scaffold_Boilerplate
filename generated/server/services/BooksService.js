/* eslint-disable no-unused-vars */
const Service = require('./Service');

/**
* Create a book
*
* createBook CreateBook 
* returns Book
* */
const createBook = ({ createBook }) => new Promise(
  async (resolve, reject) => {
    try {
      resolve(Service.successResponse({
        createBook,
      }));
    } catch (e) {
      reject(Service.rejectResponse(
        e.message || 'Invalid input',
        e.status || 405,
      ));
    }
  },
);
/**
* Delete a book
*
* bookId UUID 
* no response value expected for this operation
* */
const deleteBook = ({ bookId }) => new Promise(
  async (resolve, reject) => {
    try {
      resolve(Service.successResponse({
        bookId,
      }));
    } catch (e) {
      reject(Service.rejectResponse(
        e.message || 'Invalid input',
        e.status || 405,
      ));
    }
  },
);
/**
* Return a book by ID
*
* bookId UUID 
* returns Book
* */
const getBook = ({ bookId }) => new Promise(
  async (resolve, reject) => {
    try {
      resolve(Service.successResponse({
        bookId,
      }));
    } catch (e) {
      reject(Service.rejectResponse(
        e.message || 'Invalid input',
        e.status || 405,
      ));
    }
  },
);
/**
* Return all books
*
* returns List
* */
const listBooks = () => new Promise(
  async (resolve, reject) => {
    try {
      resolve(Service.successResponse([]));
    } catch (e) {
      reject(Service.rejectResponse(
        e.message || 'Invalid input',
        e.status || 405,
      ));
    }
  },
);

module.exports = {
  createBook,
  deleteBook,
  getBook,
  listBooks,
};

/**
 * The BooksController file is a very simple one, which does not need to be changed manually,
 * unless there's a case where business logic routes the request to an entity which is not
 * the service.
 * The heavy lifting of the Controller item is done in Request.js - that is where request
 * parameters are extracted and sent to the service, and where response is handled.
 */

const Controller = require('./Controller');
const service = require('../services/BooksService');
const createBook = async (request, response) => {
  await Controller.handleRequest(request, response, service.createBook);
};

const deleteBook = async (request, response) => {
  await Controller.handleRequest(request, response, service.deleteBook);
};

const getBook = async (request, response) => {
  await Controller.handleRequest(request, response, service.getBook);
};

const listBooks = async (request, response) => {
  await Controller.handleRequest(request, response, service.listBooks);
};


module.exports = {
  createBook,
  deleteBook,
  getBook,
  listBooks,
};

# BooksApi

All URIs are relative to *http://localhost:3000*

| Method | HTTP request | Description |
|------------- | ------------- | -------------|
| [**createBook**](BooksApi.md#createbook) | **POST** /books | Create a book |
| [**deleteBook**](BooksApi.md#deletebook) | **DELETE** /books/{bookId} | Delete a book |
| [**getBook**](BooksApi.md#getbook) | **GET** /books/{bookId} | Return a book by ID |
| [**listBooks**](BooksApi.md#listbooks) | **GET** /books | Return all books |



## createBook

> Book createBook(createBook)

Create a book

### Example

```ts
import {
  Configuration,
  BooksApi,
} from '@demo/bookstore-client';
import type { CreateBookRequest } from '@demo/bookstore-client';

async function example() {
  console.log("🚀 Testing @demo/bookstore-client SDK...");
  const api = new BooksApi();

  const body = {
    // CreateBook
    createBook: ...,
  } satisfies CreateBookRequest;

  try {
    const data = await api.createBook(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **createBook** | [CreateBook](CreateBook.md) |  | |

### Return type

[**Book**](Book.md)

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **201** | Created book |  -  |
| **400** | Invalid request |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## deleteBook

> deleteBook(bookId)

Delete a book

### Example

```ts
import {
  Configuration,
  BooksApi,
} from '@demo/bookstore-client';
import type { DeleteBookRequest } from '@demo/bookstore-client';

async function example() {
  console.log("🚀 Testing @demo/bookstore-client SDK...");
  const api = new BooksApi();

  const body = {
    // string
    bookId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
  } satisfies DeleteBookRequest;

  try {
    const data = await api.deleteBook(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **bookId** | `string` |  | [Defaults to `undefined`] |

### Return type

`void` (Empty response body)

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **204** | Book deleted |  -  |
| **404** | Resource not found |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## getBook

> Book getBook(bookId)

Return a book by ID

### Example

```ts
import {
  Configuration,
  BooksApi,
} from '@demo/bookstore-client';
import type { GetBookRequest } from '@demo/bookstore-client';

async function example() {
  console.log("🚀 Testing @demo/bookstore-client SDK...");
  const api = new BooksApi();

  const body = {
    // string
    bookId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
  } satisfies GetBookRequest;

  try {
    const data = await api.getBook(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **bookId** | `string` |  | [Defaults to `undefined`] |

### Return type

[**Book**](Book.md)

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Book |  -  |
| **404** | Resource not found |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## listBooks

> Array&lt;Book&gt; listBooks()

Return all books

### Example

```ts
import {
  Configuration,
  BooksApi,
} from '@demo/bookstore-client';
import type { ListBooksRequest } from '@demo/bookstore-client';

async function example() {
  console.log("🚀 Testing @demo/bookstore-client SDK...");
  const api = new BooksApi();

  try {
    const data = await api.listBooks();
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters

This endpoint does not need any parameter.

### Return type

[**Array&lt;Book&gt;**](Book.md)

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | List of books |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)



# Book


## Properties

Name | Type
------------ | -------------
`id` | string
`title` | string
`author` | string
`price` | number

## Example

```typescript
import type { Book } from '@demo/bookstore-client'

// TODO: Update the object below with actual values
const example = {
  "id": null,
  "title": Dune,
  "author": Frank Herbert,
  "price": 14.99,
} satisfies Book

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as Book
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)



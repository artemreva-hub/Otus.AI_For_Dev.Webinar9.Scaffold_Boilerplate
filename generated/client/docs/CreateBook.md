
# CreateBook


## Properties

Name | Type
------------ | -------------
`title` | string
`author` | string
`price` | number

## Example

```typescript
import type { CreateBook } from '@demo/bookstore-client'

// TODO: Update the object below with actual values
const example = {
  "title": null,
  "author": null,
  "price": null,
} satisfies CreateBook

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as CreateBook
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)



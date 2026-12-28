# Experiment 4: Basic GraphQL API using `express-graphql`

## Aim
Set up a basic GraphQL API using Express and `express-graphql` with GraphiQL enabled.

## Setup & Run
```bash
npm install
npm start
```
Open http://localhost:4000/graphql in your browser.

## Sample Queries & Mutations

### Query: Greeting & All Books
```graphql
query {
  hello
  books {
    id
    title
    author
    year
  }
}
```

### Query: Single Book
```graphql
query {
  book(id: "1") {
    title
    author
  }
}
```

### Mutation: Add a Book
```graphql
mutation {
  addBook(title: "You Don't Know JS", author: "Kyle Simpson", year: 2020) {
    id
    title
    author
    year
  }
}
```

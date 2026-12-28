const express = require("express");
const { graphqlHTTP } = require("express-graphql");
const { buildSchema } = require("graphql");

const app = express();
const PORT = process.env.PORT || 4000;

// In-memory data store
const books = [
  { id: "1", title: "Node.js Design Patterns", author: "Mario Casciaro", year: 2020 },
  { id: "2", title: "Eloquent JavaScript", author: "Marijn Haverbeke", year: 2018 },
];

// GraphQL schema definition
const schema = buildSchema(`
  type Book {
    id: ID!
    title: String!
    author: String!
    year: Int!
  }

  type Query {
    hello: String!
    books: [Book!]!
    book(id: ID!): Book
  }

  type Mutation {
    addBook(title: String!, author: String!, year: Int!): Book!
  }
`);

// Root resolver functions
const root = {
  hello: () => "Hello from GraphQL API (FSD Workshop-I)!",
  books: () => books,
  book: ({ id }) => books.find((b) => b.id === id) || null,
  addBook: ({ title, author, year }) => {
    const newBook = { id: String(books.length + 1), title, author, year };
    books.push(newBook);
    return newBook;
  },
};

app.use(
  "/graphql",
  graphqlHTTP({
    schema,
    rootValue: root,
    graphiql: true,
  })
);

app.get("/", (req, res) => {
  res.send('GraphQL server is running. Visit <a href="/graphql">/graphql</a> for GraphiQL.');
});

app.listen(PORT, () => {
  console.log(`GraphQL server running at http://localhost:${PORT}/graphql`);
});

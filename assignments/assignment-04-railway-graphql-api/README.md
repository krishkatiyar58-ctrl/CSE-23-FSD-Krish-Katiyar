# Assignment 4: Railway Ticket Booking GraphQL API

## Objective
Build a multi-relational GraphQL API using Express and `express-graphql` to manage trains, passengers, and ticket bookings with nested queries, enums (`SeatClass`), and seat-availability validation.

## Setup & Run
```bash
npm install
npm start
```
Open http://localhost:4000/graphql for GraphiQL.

## Sample Operations

### 1. Search Trains
```graphql
query {
  searchTrains(source: "New Delhi", destination: "Mumbai") {
    id
    trainNumber
    name
    source
    destination
    availableSeats
  }
}
```

### 2. Book a Ticket
```graphql
mutation {
  bookTicket(input: {
    trainId: "T1",
    passengerName: "Kabir Singh",
    passengerAge: 25,
    seatClass: AC_2
  }) {
    pnr
    seatClass
    status
    train {
      name
      availableSeats
    }
    passenger {
      id
      name
      bookings {
        pnr
        status
      }
    }
  }
}
```

### 3. Lookup Booking by PNR (Nested Resolution)
```graphql
query {
  bookingByPNR(pnr: "PNR100001") {
    pnr
    seatClass
    status
    train {
      trainNumber
      name
      source
      destination
    }
    passenger {
      id
      name
      age
    }
  }
}
```

### 4. Cancel a Ticket (Restores Seat Count)
```graphql
mutation {
  cancelTicket(pnr: "PNR100001") {
    pnr
    status
    train {
      name
      availableSeats
    }
  }
}
```

### 5. Test Seat-Availability Validation
Try booking on `trainId: "T3"` (which starts with `availableSeats: 0`) to see the custom `NO_SEATS_AVAILABLE` GraphQL error.

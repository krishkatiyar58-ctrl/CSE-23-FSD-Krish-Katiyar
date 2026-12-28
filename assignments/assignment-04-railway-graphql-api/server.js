const express = require("express");
const { graphqlHTTP } = require("express-graphql");
const {
  GraphQLSchema,
  GraphQLObjectType,
  GraphQLInputObjectType,
  GraphQLEnumType,
  GraphQLString,
  GraphQLInt,
  GraphQLID,
  GraphQLList,
  GraphQLNonNull,
  GraphQLError,
} = require("graphql");

const app = express();
const PORT = process.env.PORT || 4000;

// In-memory relational data stores
const trains = [
  { id: "T1", trainNumber: "12952", name: "Rajdhani Express", source: "New Delhi", destination: "Mumbai", availableSeats: 3 },
  { id: "T2", trainNumber: "12002", name: "Shatabdi Express", source: "New Delhi", destination: "Bhopal", availableSeats: 2 },
  { id: "T3", trainNumber: "12424", name: "Dibrugarh Rajdhani", source: "New Delhi", destination: "Guwahati", availableSeats: 0 },
  { id: "T4", trainNumber: "12622", name: "Tamil Nadu Express", source: "New Delhi", destination: "Chennai", availableSeats: 5 },
];

const passengers = [
  { id: "P1", name: "Aarav Verma", age: 22 },
  { id: "P2", name: "Diya Sharma", age: 24 },
];

const bookings = [
  {
    pnr: "PNR100001",
    trainId: "T1",
    passengerId: "P1",
    seatClass: "AC_3",
    status: "CONFIRMED",
  },
];

let pnrCounter = 100002;
let passengerCounter = 3;

function generatePNR() {
  return `PNR${pnrCounter++}`;
}

// Enum: SeatClass
const SeatClassEnum = new GraphQLEnumType({
  name: "SeatClass",
  description: "Available coach classes for railway bookings",
  values: {
    SLEEPER: { value: "SLEEPER" },
    AC_3: { value: "AC_3" },
    AC_2: { value: "AC_2" },
  },
});

// Forward-declared object types for nested relationships
const TrainType = new GraphQLObjectType({
  name: "Train",
  fields: () => ({
    id: { type: new GraphQLNonNull(GraphQLID) },
    trainNumber: { type: new GraphQLNonNull(GraphQLString) },
    name: { type: new GraphQLNonNull(GraphQLString) },
    source: { type: new GraphQLNonNull(GraphQLString) },
    destination: { type: new GraphQLNonNull(GraphQLString) },
    availableSeats: { type: new GraphQLNonNull(GraphQLInt) },
  }),
});

const PassengerType = new GraphQLObjectType({
  name: "Passenger",
  fields: () => ({
    id: { type: new GraphQLNonNull(GraphQLID) },
    name: { type: new GraphQLNonNull(GraphQLString) },
    age: { type: new GraphQLNonNull(GraphQLInt) },
    bookings: {
      type: new GraphQLNonNull(new GraphQLList(new GraphQLNonNull(BookingType))),
      resolve: (passenger) => bookings.filter((b) => b.passengerId === passenger.id),
    },
  }),
});

const BookingType = new GraphQLObjectType({
  name: "Booking",
  fields: () => ({
    pnr: { type: new GraphQLNonNull(GraphQLString) },
    train: {
      type: new GraphQLNonNull(TrainType),
      resolve: (booking) => trains.find((t) => t.id === booking.trainId),
    },
    passenger: {
      type: new GraphQLNonNull(PassengerType),
      resolve: (booking) => passengers.find((p) => p.id === booking.passengerId),
    },
    seatClass: { type: new GraphQLNonNull(SeatClassEnum) },
    status: { type: new GraphQLNonNull(GraphQLString) },
  }),
});

// Input type: BookingInput
const BookingInputType = new GraphQLInputObjectType({
  name: "BookingInput",
  fields: {
    trainId: { type: new GraphQLNonNull(GraphQLID) },
    passengerId: { type: GraphQLID },
    passengerName: { type: GraphQLString },
    passengerAge: { type: GraphQLInt },
    seatClass: { type: new GraphQLNonNull(SeatClassEnum) },
  },
});

// Root Query
const RootQueryType = new GraphQLObjectType({
  name: "Query",
  fields: {
    searchTrains: {
      type: new GraphQLNonNull(new GraphQLList(new GraphQLNonNull(TrainType))),
      args: {
        source: { type: GraphQLString },
        destination: { type: GraphQLString },
      },
      resolve: (_, { source, destination }) => {
        return trains.filter((train) => {
          const matchesSource = !source || train.source.toLowerCase() === source.trim().toLowerCase();
          const matchesDestination =
            !destination || train.destination.toLowerCase() === destination.trim().toLowerCase();
          return matchesSource && matchesDestination;
        });
      },
    },
    bookingByPNR: {
      type: BookingType,
      args: {
        pnr: { type: new GraphQLNonNull(GraphQLString) },
      },
      resolve: (_, { pnr }) => {
        const booking = bookings.find((b) => b.pnr.toUpperCase() === pnr.trim().toUpperCase());
        if (!booking) {
          throw new GraphQLError(`No booking found for PNR '${pnr}'.`, {
            extensions: { code: "BOOKING_NOT_FOUND" },
          });
        }
        return booking;
      },
    },
  },
});

// Root Mutation
const RootMutationType = new GraphQLObjectType({
  name: "Mutation",
  fields: {
    bookTicket: {
      type: new GraphQLNonNull(BookingType),
      args: {
        input: { type: new GraphQLNonNull(BookingInputType) },
      },
      resolve: (_, { input }) => {
        const { trainId, passengerId, passengerName, passengerAge, seatClass } = input;

        const train = trains.find((t) => t.id === trainId);
        if (!train) {
          throw new GraphQLError(`Train with ID '${trainId}' does not exist.`, {
            extensions: { code: "TRAIN_NOT_FOUND" },
          });
        }

        if (train.availableSeats <= 0) {
          throw new GraphQLError(
            `Booking failed: No seats available on ${train.name} (${train.trainNumber}).`,
            { extensions: { code: "NO_SEATS_AVAILABLE" } }
          );
        }

        let passenger;
        if (passengerId) {
          passenger = passengers.find((p) => p.id === passengerId);
          if (!passenger) {
            throw new GraphQLError(`Passenger with ID '${passengerId}' not found.`, {
              extensions: { code: "PASSENGER_NOT_FOUND" },
            });
          }
        } else {
          if (!passengerName || passengerAge === undefined || passengerAge === null) {
            throw new GraphQLError(
              "Provide either 'passengerId' or both 'passengerName' and 'passengerAge'.",
              { extensions: { code: "INVALID_PASSENGER_INPUT" } }
            );
          }
          if (passengerAge < 1) {
            throw new GraphQLError("'passengerAge' must be a positive integer.", {
              extensions: { code: "INVALID_PASSENGER_AGE" },
            });
          }
          passenger = {
            id: `P${passengerCounter++}`,
            name: passengerName.trim(),
            age: passengerAge,
          };
          passengers.push(passenger);
        }

        // Deduct seat and create booking
        train.availableSeats -= 1;
        const newBooking = {
          pnr: generatePNR(),
          trainId: train.id,
          passengerId: passenger.id,
          seatClass,
          status: "CONFIRMED",
        };
        bookings.push(newBooking);
        return newBooking;
      },
    },
    cancelTicket: {
      type: new GraphQLNonNull(BookingType),
      args: {
        pnr: { type: new GraphQLNonNull(GraphQLString) },
      },
      resolve: (_, { pnr }) => {
        const booking = bookings.find((b) => b.pnr.toUpperCase() === pnr.trim().toUpperCase());
        if (!booking) {
          throw new GraphQLError(`Cannot cancel: Booking with PNR '${pnr}' not found.`, {
            extensions: { code: "BOOKING_NOT_FOUND" },
          });
        }
        if (booking.status === "CANCELLED") {
          throw new GraphQLError(`Booking '${booking.pnr}' is already cancelled.`, {
            extensions: { code: "ALREADY_CANCELLED" },
          });
        }

        booking.status = "CANCELLED";
        const train = trains.find((t) => t.id === booking.trainId);
        if (train) {
          train.availableSeats += 1;
        }
        return booking;
      },
    },
  },
});

const schema = new GraphQLSchema({
  query: RootQueryType,
  mutation: RootMutationType,
});

app.use(
  "/graphql",
  graphqlHTTP({
    schema,
    graphiql: true,
    customFormatErrorFn: (error) => ({
      message: error.message,
      code: error.originalError?.extensions?.code || "GRAPHQL_ERROR",
      locations: error.locations,
      path: error.path,
    }),
  })
);

app.get("/", (req, res) => {
  res.send('Railway Ticket Booking GraphQL API is running. Visit <a href="/graphql">/graphql</a>.');
});

app.listen(PORT, () => {
  console.log(`Railway GraphQL API running at http://localhost:${PORT}/graphql`);
});

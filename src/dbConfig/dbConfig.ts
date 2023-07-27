import mongoose from "mongoose";
export async function connect() {
  try {
  mongoose.connect(process.env.MONGO_URI! );
   

    mongoose.connection.on("connected", () => {
      console.log("MongoDB connected successfully");
    });
    mongoose.connection.on("error", (err) => {
      console.log("operation unsuccessful" + err);
      process.exit();
    });
  } catch (error) {
    console.log("check kr kuch galat kiya h ");
    console.log(error);
  }
}

// import mongoose from "mongoose";

// export async function connect() {
//   try {
//     console.log("MONGO_URI:", process.env.MONGO_URI); // Check if this displays the correct MongoDB URI

//     await mongoose.connect(process.env.MONGO_URI!, {
//       useNewUrlParser: true,
//       useUnifiedTopology: true,
//     });

//     // Rest of the connection code...
//   } catch (error) {
//     console.error("Error connecting to MongoDB:", error);
//     process.exit(1); // Exit with an error code
//   }
// }




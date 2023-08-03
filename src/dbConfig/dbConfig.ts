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
    console.log("Something went wrong !");
    console.log(error);
  }
}


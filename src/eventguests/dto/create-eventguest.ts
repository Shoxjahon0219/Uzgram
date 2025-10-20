import mongoose from "mongoose";

export class CreateEventguestDto {
  eventId: mongoose.Schema.Types.ObjectId;
  userId: mongoose.Schema.Types.ObjectId;
}

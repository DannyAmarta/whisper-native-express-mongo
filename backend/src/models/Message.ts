import mongoose, {Schema, type Document} from "mongoose";

export interface IMessage{
    chat: mongoose.Types.ObjectId;
    sender: mongoose.Types.ObjectId;
    text: string,
    createdAt: Date,
    updatedAt: Date
}

const MessageSchema = new Schema<IMessage>(
    {
        chat:{
            type: Schema.Types.ObjectId,
            ref: "Chat",
            required: true
        },
        sender:{
            type: Schema.Types.ObjectId,
            ref :"User",
            default: null
        },
        text:{
            type: String,
            required: true,
            trim: true
        }
    },
    {
        timestamps: true
    }
)
MessageSchema.index({ chat: 1, createdAt: 1 })// oldest one first
// 1 asc
// -1 desc
export const Message = mongoose.model("Message", MessageSchema)

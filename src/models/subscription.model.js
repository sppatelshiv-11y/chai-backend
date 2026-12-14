import mongoose, {Schema} from "mongoose"

const subscriptionSchema = new Schema ({
    subscriber:{
         type: Schema.Types.ObjectId, /// one who is subscrbing 
            ref:"user"
    },
    channel:{
         type: Schema.Types.ObjectId, /// one whom is 'subscriber' is subscribing
            ref:"user"
    }

},{timestamps: true})


export const  Subscription = mongoose.model("Subscription",
    subscriptionSchem)
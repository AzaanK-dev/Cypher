import { getServerSession } from "next-auth";
import { authOptions } from "../auth/[...nextauth]/options";
import { dbConnect } from "@/lib/dbConnect";
import UserModel from "@/models/user";


async function GET(request: Request) {
    await dbConnect()

    const session = await getServerSession(authOptions)
    if(!session || !session.user){
        return Response.json({
            success: false,
            message: "Not authnticated"
        },{ status:405 })
    }
    try {
        const user = await UserModel.findById(session.user._id).select("messages");
        
        if(!user){
            return Response.json({
                success: false,
                message: "User not found"
            },{ status:404 })
        }
        return Response.json({
            success: true,
            messages: user.messages.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
        },{ status:200 })

    } catch (error) {
        console.log("Error while getting messages");
        return Response.json({
            success: false,
            message: "Error while getting messages"
        },{ status:500 })
        
    }
}

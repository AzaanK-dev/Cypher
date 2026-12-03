import { getServerSession } from "next-auth";
import mongoose from "mongoose";

import { authOptions } from "@/app/api/auth/[...nextauth]/options";
import { dbConnect } from "@/lib/dbConnect";
import UserModel from "@/models/user";

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ messageId: string }> }
) {
  const session = await getServerSession(authOptions);
  if (!session?.user?._id) {
    return Response.json(
      { success: false, message: "Not authenticated" },
      { status: 401 }
    );
  }

  const { messageId } = await params;
  if (!mongoose.isValidObjectId(messageId)) {
    return Response.json(
      { success: false, message: "Invalid message ID" },
      { status: 400 }
    );
  }

  await dbConnect();
  const user = await UserModel.findOneAndUpdate(
    { _id: session.user._id, "messages._id": messageId },
    { $pull: { messages: { _id: messageId } } },
    { new: true }
  );

  if (!user) {
    return Response.json(
      { success: false, message: "Message not found" },
      { status: 404 }
    );
  }

  return Response.json(
    { success: true, message: "Message deleted successfully" },
    { status: 200 }
  );
}

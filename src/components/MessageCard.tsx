"use client"
import { Button } from "@/components/ui/button"
import {
    Card,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { X } from "lucide-react"
import { toast } from "@/components/ui/toast"
import type { ApiResponse } from "@/types/ApiResponse"
import type { Message } from "@/types/message"
import axios from "axios"

type MessageCardProps = {
    message: Message;
    onMessageDelete: (messageId: string) => void;
}

export const MessageCard = ({ message, onMessageDelete}: MessageCardProps) => {
    const handleConfirmDelete = async () => {
        try {
            const response = await axios.delete<ApiResponse>(`/api/delete-message/${message._id}`)
            toast.add({
                title: response.data.message,
                description: "The message was removed.",
                type: "success",
            })
            onMessageDelete(message._id)
        } catch {
            toast.add({
                title: "Could not delete message",
                description: "Please try again.",
                type: "error",
            })
        }
    }
    return (
        <Card>
            <CardHeader>
                <CardTitle>Message</CardTitle>
                <CardDescription>{message.content}</CardDescription>
                <AlertDialog>
                    <AlertDialogTrigger render={<Button variant="destructive" />}>
                        <X className="h-4 w-4" />
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                        <AlertDialogHeader>
                            <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                            <AlertDialogDescription>
                                This will permanently delete this message.
                            </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                            <AlertDialogCancel>Cancel</AlertDialogCancel>
                            <AlertDialogAction
                                onClick={handleConfirmDelete}
                            >
                                Delete message
                            </AlertDialogAction>
                        </AlertDialogFooter>
                    </AlertDialogContent>
                </AlertDialog>
            </CardHeader>
        </Card>
    )
}

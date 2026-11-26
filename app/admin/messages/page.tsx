import { getContactMessages } from "@/lib/data";
import { MessagesManagerClient } from "@/components/admin/MessagesManagerClient";

export default async function AdminMessagesPage() {
  const messages = await getContactMessages();
  return <MessagesManagerClient initialMessages={messages} />;
}

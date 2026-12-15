import { useGetMe } from "@/features/user/api/useGetMe";

const ChatsPage = () => {
  const { data: user, error } = useGetMe();

  if (error) {
    return;
  }

  return <h1>{`Hello, I'm ${user?.data.id}`}</h1>;
};

export default ChatsPage;

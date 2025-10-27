import { Button } from "@/components/ui/button";

export default function Home() {
  // const [getUser, { data: user, error, isLoading }] = useLazyGetUserQuery();

  // console.log("🚀 ~ index.tsx:7 ~ Home ~ user:", user);

  // const handleGetUser = async () => {
  //   const user = await getUser().unwrap();

  //   console.log("🚀 ~ index.tsx:10 ~ handleGetUser ~ user:", user);
  // };

  return (
    <div className="flex min-h-svh flex-col items-center justify-center">
      <Button>Click me</Button>
    </div>
  );
}

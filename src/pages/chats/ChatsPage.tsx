import { useMutation, useQueryClient } from "@tanstack/react-query";
import { GetMeContract } from "@/features/user/api/getMe.contract";
import { useGetMe } from "@/features/user/api/useGetMe";
import request, { AppError } from "@/shared/api/axios";

const cats = import.meta.glob<string>("./cats/*.gif", {
  eager: true,
  import: "default",
  query: "?no-inline",
});
const gifs = Object.keys(cats).sort();

const ChatsPage = () => {
  const { data: user, error } = useGetMe();
  const queryClient = useQueryClient();
  const logout = useMutation({
    mutationFn: async () => {
      try {
        await request<void>({ method: "POST", url: "auth/logout" });
      } catch (error) {
        if (!(error instanceof AppError && error.status === 401)) throw error;
      }
    },
    onSuccess: async () => {
      const queryKey = [GetMeContract.QUERY_KEY];
      await queryClient.cancelQueries({ queryKey });
      queryClient.setQueryData(queryKey, null);
    },
  });

  if (error) {
    return;
  }

  return (
    <main className="mx-auto flex h-dvh max-w-6xl flex-col gap-4 p-3 sm:p-6">
      <header className="flex flex-wrap items-center gap-3">
        <h1 className="type-subtitle-3 mr-auto wrap-anywhere sm:type-h4">
          {`Hello, I'm ${user?.data.id}`}
        </h1>
        <div className="flex items-center gap-3">
          <button
            type="button"
            disabled={logout.isPending}
            onClick={() => logout.mutate()}
            className="type-subtitle-2 rounded-full bg-primary px-6 py-3 text-white disabled:opacity-50"
          >
            {logout.isPending ? "Logging out…" : "Log out"}
          </button>
        </div>
      </header>
      {logout.isError && <p role="alert">Couldn’t log out. Try again.</p>}
      <section
        tabIndex={0}
        aria-label="Pixel cats playing music, dancing, napping and more"
        className="grid auto-rows-max grid-cols-2 gap-2 overflow-y-auto sm:grid-cols-4 sm:gap-4"
      >
        {gifs.map((path) => {
          console.log(path);
          return (
            <img
              key={path}
              src={cats[path]}
              alt=""
              width={96}
              height={72}
              className="w-full rounded-xl [image-rendering:pixelated]"
            />
          );
        })}
      </section>
    </main>
  );
};

export default ChatsPage;

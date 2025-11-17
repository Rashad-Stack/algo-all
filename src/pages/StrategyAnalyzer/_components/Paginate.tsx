import Icon from "@/components/Icon";
import useModal from "@/components/Modal/useModal";

export default function Paginate({ totalPages = 7 }) {
  const { open, getParams } = useModal();
  const pageParam = getParams("page");
  const currentPage = pageParam ? parseInt(pageParam, 10) : 1;

  const handlePagination = (type: "next" | "previous" | "first" | "last") => {
    switch (type) {
      case "next":
        open([
          {
            modalId: "page",
            openId: String(
              totalPages > currentPage ? currentPage + 1 : totalPages,
            ),
          },
        ]);
        break;
      case "previous":
        open([
          {
            modalId: "page",
            openId: String(currentPage > 1 ? currentPage - 1 : 1),
          },
        ]);
        break;
      case "first":
        open([
          {
            modalId: "page",
            openId: "1",
          },
        ]);
        break;
      case "last":
        open([
          {
            modalId: "page",
            openId: String(totalPages),
          },
        ]);
        break;
    }
  };

  return (
    <div className="flex items-center gap-7.5">
      <p className="text-symbol-xs font-medium">
        Page {currentPage} of {totalPages}
      </p>
      <div className="flex items-center gap-[13px]">
        <button
          className="cursor-pointer disabled:cursor-not-allowed disabled:opacity-50"
          onClick={() => handlePagination("first")}
          disabled={currentPage === 1}
        >
          <Icon src="/icons/first-page.svg" className="size-7.5" />
        </button>

        <button
          className="cursor-pointer disabled:cursor-not-allowed disabled:opacity-50"
          onClick={() => handlePagination("previous")}
          disabled={currentPage === 1}
        >
          <Icon src="/icons/previous.svg" className="size-7.5" />
        </button>

        <button
          className="cursor-pointer disabled:cursor-not-allowed disabled:opacity-50"
          onClick={() => handlePagination("next")}
          disabled={currentPage === totalPages}
        >
          <Icon src="/icons/next.svg" className="size-7.5" />
        </button>

        <button
          className="cursor-pointer disabled:cursor-not-allowed disabled:opacity-50"
          onClick={() => handlePagination("last")}
          disabled={currentPage === totalPages}
        >
          <Icon src="/icons/last-page.svg" className="size-7.5" />
        </button>
      </div>
    </div>
  );
}

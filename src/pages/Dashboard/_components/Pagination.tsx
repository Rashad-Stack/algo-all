import Icon from "@/components/Icon";

interface PaginationProps {
    currentPage: number;
    totalPages: number;
    onPageChange: (page: number) => void;
}

export default function Pagination({
    currentPage,
    totalPages,
    onPageChange,
}: PaginationProps) {
    const goToPage = (page: number) => {
        const validPage = Math.max(1, Math.min(page, totalPages));
        onPageChange(validPage);
    };

    return (
        <div className="flex items-center gap-7.5">
            <p className="text-[15px] font-medium">
                Page {currentPage} of {totalPages}
            </p>

            <div className="flex items-center gap-[13px]">
                <button
                    className="cursor-pointer disabled:cursor-not-allowed disabled:opacity-50"
                    onClick={() => goToPage(1)}
                    disabled={currentPage === 1}
                >
                    <Icon src="/icons/first-page.svg" className="size-7.5" />
                </button>

                <button
                    className="cursor-pointer disabled:cursor-not-allowed disabled:opacity-50"
                    onClick={() => goToPage(currentPage - 1)}
                    disabled={currentPage === 1}
                >
                    <Icon src="/icons/previous.svg" className="size-7.5" />
                </button>

                <button
                    className="cursor-pointer disabled:cursor-not-allowed disabled:opacity-50"
                    onClick={() => goToPage(currentPage + 1)}
                    disabled={currentPage === totalPages}
                >
                    <Icon src="/icons/next.svg" className="size-7.5" />
                </button>

                <button
                    className="cursor-pointer disabled:cursor-not-allowed disabled:opacity-50"
                    onClick={() => goToPage(totalPages)}
                    disabled={currentPage === totalPages}
                >
                    <Icon src="/icons/last-page.svg" className="size-7.5" />
                </button>
            </div>
        </div>
    );
}

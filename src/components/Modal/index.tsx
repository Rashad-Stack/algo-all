import useModal from "./useModal";

export default function Modals() {
  const { Modal, getParams } = useModal();

  const strategyAnalyzerParams = getParams("strategy-analyzer");

  if (!strategyAnalyzerParams) return null;

  console.log(
    "🚀 ~ index.tsx:8 ~ Modals ~ strategyAnalyzerParams:",
    strategyAnalyzerParams,
  );

  return (
    <>
      <Modal
        modalId="modal"
        openId="authentication"
        closeModals={["tab", "redirect"]}
        className="sm:w-[45dvw]"
      >
        <div className="flex flex-col gap-4 p-6">
          <h3 className="text-lg leading-6 font-medium text-gray-900 dark:text-gray-100">
            Authentication Required
          </h3>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Please log in to access this feature.
          </p>
        </div>
      </Modal>

      <Modal
        modalId="strategy-analyzer"
        openId={strategyAnalyzerParams}
        className="sm:w-[65dvw] md:w-[55dvw] lg:w-[45dvw]"
      >
        <div className="flex flex-col gap-4 p-6">
          <h3 className="text-lg leading-6 font-medium text-gray-900 dark:text-gray-100">
            Strategy Analyzer
          </h3>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Detailed analysis of the selected strategy will be displayed here.
          </p>
        </div>
      </Modal>
    </>
  );
}

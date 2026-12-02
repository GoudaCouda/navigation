import InfoCard from "../components/InfoCard";
import PageNav from "../components/PageNav";
function Future() {
  return (
    <>
    <PageNav prevLabel="First iPhone" prevTo="/"/>
    <div className="container my-4">
      <h1 className="text-center mb-4">Future of Phones</h1>
      <div className="row g-4 justify-content-center">
        <InfoCard
          image="./galaxy_fold.webp"
          title="Foldable Smartphones (Samsung Galaxy Z Fold)"
          summary="Foldable devices use flexible OLED displays and precision hinges to transform a standard pocket-sized phone into a mini-tablet—allowing multi-window multitasking, wider media screens, and AI-powered productivity without carrying a laptop."
        />
        <InfoCard
          image="./smart_glasses.webp"
          title="AI & AR Smart Glasses (Meta Glasses)"
          summary="Many tech leaders believe smart glasses could eventually replace handheld smartphones altogether. By combining lightweight frames with built-in cameras, open-ear audio, real-time AI assistants, and transparent lens displays, glasses bring digital information straight into your line of sight hands-free."
        />
      </div>
    </div>
    </>
  );
}

export default Future;
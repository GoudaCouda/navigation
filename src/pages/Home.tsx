import InfoCard from "../components/InfoCard";
import PageNav from "../components/PageNav"
function Home(){
    return (
        <>
        <PageNav nextLabel="Future of Phones" nextTo="/future" prevLabel="Origin of Phones" prevTo="/origin"/>
        <div className="container my-4">
            <h1 className='text-center mb-4'>First iPhone</h1>
            <div className="row g-4 justify-content-center">
                <InfoCard
                    image="./iphone.webp"
                    title="Iphone 1"
                    summary="Released on June 29, 2007, the original iPhone combined a widescreen iPod, a mobile phone, and an internet browser into a single pocket-sized device. Its 3.5-inch multitouch glass screen eliminated the physical keyboard and changed how people interact with everyday technology."
                    />
                <InfoCard
                image="./iphone_case.webp"
                title="Original iPhone on Display"
                summary="Sealed in its glass display case, the first-generation iPhone marked a turning point in consumer electronics—replacing physical buttons with a 3.5-inch multitouch screen and setting the blueprint for modern smartphones."
                />
            </div>
        </div>
        </>
    );
}

export default Home;
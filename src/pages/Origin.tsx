import InfoCard from "../components/InfoCard";
import PageNav from "../components/PageNav";
function Origin(){
    return (
        <>
        <PageNav nextLabel="First iPhone" nextTo="/"/>
        <div className="container my-4">
            <h1 className='text-center mb-4'>Origin of the Telephone</h1>
            <div className="row g-4 justify-content-center">
                <InfoCard
                image="./first_phone.webp"
                title="The First Telephone (1876)"
                summary="Patented by Alexander Graham Bell in 1876, the earliest telephone converted sound vibrations into electrical signals over a wire, making real-time voice communication across distances possible for the first time."
                />
                <InfoCard
                image="./motorola.webp"
                title="First Handheld Mobile Phone (1973)"
                summary="Developed by Motorola engineer Martin Cooper, the DynaTAC prototype freed phone calls from wall cords and car mounts, weighing roughly 2.5 pounds and paving the way for modern wireless phones and devices."
                />
            </div>
        </div>
        </>
    );
}

export default Origin;
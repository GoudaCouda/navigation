type InfoCardProps = {
    image: string;
    title: string;
    summary: string;
}

function InfoCard({image,title,summary}: InfoCardProps){

    return (
        <>
            <div className="col-md-8">
                <div className="card h-100 shadow-sm">
                    <img src={image} className="card-img-top" />
                    <div className="cardbody text-center">
                        <h3 className="card-title">{title}</h3>
                        <p className="card-text">{summary}</p>
                    </div>
                </div>
            </div>
        </>
    );
}
export default InfoCard
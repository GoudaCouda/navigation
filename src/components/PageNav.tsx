import {Link} from 'react-router-dom';


type PageNavProps = {
    prevTo?: string;
    prevLabel?: string;
    nextTo?: string
    nextLabel?: string
}


function PageNav({ prevTo, prevLabel, nextTo, nextLabel }: PageNavProps) {

    return(
        <div className="d-flex justify-content-between mt-4 pt-3 border-top">
        {prevTo ? (
            <Link to={prevTo} className='btn btn-outline-secondary'>
            &larr; {prevLabel}
            </Link>
        ): (
            <div />
        )}
        {nextTo && (
        <Link to={nextTo} className="btn btn-primary">
          {nextLabel} &rarr;
        </Link>
      )}
        </div>

    );
}

export default PageNav;
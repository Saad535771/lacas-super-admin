import React from 'react'
import {Link,NavLink} from 'react-router-dom';
 function MarketingUpdates() {
  return (
    <>
    <section className=' shadow m-2'>
        <p className='text-center fw-bold display-4 text-muted'>Marketing Updates</p>
        <div className="container d-flex justify-content-center align-items-center flex-wrap gap-4" style={{height:'60vh',}}>
    <NavLink to='/' type="button" className="btn btn-lg w-25 btn-theme btn-lg text-white py-2 rounded-pill border border-3 shadow fs-4 py-3 fw-light">Facebook</NavLink>
    <NavLink to='/' type="button" className="btn btn-lg w-25 btn-theme btn-lg text-white py-2 rounded-pill border border-3 shadow fs-4 py-3 fw-light">Linkedin</NavLink>
    <NavLink to='/' type="button" className="btn btn-lg w-25 btn-theme btn-lg text-white py-2 rounded-pill border border-3 shadow fs-4 py-3 fw-light">Instagram</NavLink>
    <NavLink to='/' type="button" className="btn btn-lg w-25 btn-theme btn-lg text-white py-2 rounded-pill border border-3 shadow fs-4 py-3 fw-light">Indeed</NavLink>
    <NavLink to='/' type="button" className="btn btn-lg w-25 btn-theme btn-lg text-white py-2 rounded-pill border border-3 shadow fs-4 py-3 fw-light">Tiktok</NavLink>
    <NavLink to='/' type="button" className="btn btn-lg w-25 btn-theme btn-lg text-white py-2 rounded-pill border border-3 shadow fs-4 py-3 fw-light">Snapchat</NavLink>
    <NavLink to='/' type="button" className="btn btn-lg w-25 btn-theme btn-lg text-white py-2 rounded-pill border border-3 shadow fs-4 py-3 fw-light">Pintrest</NavLink>
</div>
    </section>
    </>
  )
}
export default MarketingUpdates;
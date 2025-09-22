import React from 'react'
import {NavLink} from 'react-router-dom';
export default function SocialMediaLinks() {
  return (
    <>
    <div className="box">
    <div className="container">
     	<div className="row">
			    <div className="col-lg-4 col-md-4 col-sm-4 col-xs-12">
					<div className="box-part text-center">
                        <i className="fa fa-instagram fa-3x" aria-hidden="true"></i>
						<div className="title">
							<h4>Instagram</h4>
						</div>
						<div className="text">
							<span>Lorem ipsum dolor sit amet, id quo eruditi eloquentiam. Assum decore te sed. Elitr scripta ocurreret qui ad.</span>
						</div>
                        <div className='py-3'>
						<NavLink to='' className='btn btn-theme'>Connect</NavLink>
                        </div>
					 </div>
				</div>	 
				 <div className="col-lg-4 col-md-4 col-sm-4 col-xs-12">
					<div className="box-part text-center"> 
					    <i className="fa fa-twitter fa-3x" aria-hidden="true"></i>
						<div className="title">
							<h4>Twitter</h4>
						</div>
						<div className="text">
							<span>Lorem ipsum dolor sit amet, id quo eruditi eloquentiam. Assum decore te sed. Elitr scripta ocurreret qui ad.</span>
						</div>
					<div className='py-3'>
						<NavLink to='' className='btn btn-theme'>Connect</NavLink>
                        </div>
					 </div>
				</div>	 
				 <div className="col-lg-4 col-md-4 col-sm-4 col-xs-12">
					<div className="box-part text-center">
                        <i className="fa fa-facebook fa-3x" aria-hidden="true"></i>
						<div className="title">
							<h4>Facebook</h4>
						</div>
						<div className="text">
							<span>Lorem ipsum dolor sit amet, id quo eruditi eloquentiam. Assum decore te sed. Elitr scripta ocurreret qui ad.</span>
						</div>
						<div className='py-3'>
						<NavLink to='' className='btn btn-theme'>Connect</NavLink>
                        </div>
					 </div>
				</div>	 
				<div className="col-lg-4 col-md-4 col-sm-4 col-xs-12">
					<div className="box-part text-center">   
                        <i className="fa fa-pinterest-p fa-3x" aria-hidden="true"></i> 
						<div className="title">
							<h4>Pinterest</h4>
						</div>
						<div className="text">
							<span>Lorem ipsum dolor sit amet, id quo eruditi eloquentiam. Assum decore te sed. Elitr scripta ocurreret qui ad.</span>
						</div>
						<div className='py-3'>
						<NavLink to='' className='btn btn-theme'>Connect</NavLink>
                        </div>
					 </div>
				</div>	 
				 <div className="col-lg-4 col-md-4 col-sm-4 col-xs-12">
					<div className="box-part text-center">   
					    <i className="fa fa-google-plus fa-3x" aria-hidden="true"></i>
						<div className="title">
							<h4>Google</h4>
						</div>
						<div className="text">
							<span>Lorem ipsum dolor sit amet, id quo eruditi eloquentiam. Assum decore te sed. Elitr scripta ocurreret qui ad.</span>
						</div>
                        
						<div className='py-3'>
						<NavLink to='' className='btn btn-theme'>Connect</NavLink>
                        </div>
                        
					 </div>
				</div>	 
				
				 <div className="col-lg-4 col-md-4 col-sm-4 col-xs-12">
               
					<div className="box-part text-center">
                        
                        <i className="fa fa-github fa-3x" aria-hidden="true"></i>
                        
						<div className="title">
							<h4>Github</h4>
						</div>
                        
						<div className="text">
							<span>Lorem ipsum dolor sit amet, id quo eruditi eloquentiam. Assum decore te sed. Elitr scripta ocurreret qui ad.</span>
						</div>
                        
						<div className='py-3'>
						<NavLink to='' className='btn btn-theme'>Connect</NavLink>
                        </div>
                        
					 </div>
				</div>
		
		</div>		
    </div>
</div>
    </>
  )
}

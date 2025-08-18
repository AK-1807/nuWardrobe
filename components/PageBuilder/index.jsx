import React from 'react'
import HeroBanner from '../HeroBanner/HeroBanner';


export default function index({blades}) {
   

    let bladeList = pageBuilder(blades)

  return (
    <>
        
        {bladeList.map((blade, index) => {
				return (
						<React.Fragment key={index}>
							{blade}
						</React.Fragment>
				);
			})}
            
    </>
  )
}


function pageBuilder(data, pageID) {
	let blades = [];
	
	data?.map((blade, index) => {
		if (blade?.fieldGroupName?.replace('PageBuilderSections', '') === 'HeroBannerLayout') {
			blades.push(<HeroBanner hb={blade}/>);
		}
	});

	return blades;
}

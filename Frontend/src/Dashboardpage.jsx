import React, { useState } from 'react';
import Sidebarnav from './navigations/Sidebarnav';
import Emptysection from './sections/Emptysection';
import DashboardTobarNew from './navigations/DashboardTobarNew';
import CollapsedSidebarnav from './navigations/CollapsedSidebarnav';
import TableDemo from './reusables/TableDemo';

function Dashboardpage() {
  const [isCollapsed, setIsCollapsed] = useState(false);

  const handleClose = () => setIsCollapsed(true);   // collapse
  const handleOpen = () => setIsCollapsed(false);   // expand

  return (
    <div className='w-full h-screen'>
      <DashboardTobarNew 
        isCollapsed={isCollapsed} 
        onOpen={handleOpen} 
        onClose={handleClose} 
      />

      <div className='flex flex-row gap-0'>
        {isCollapsed ? <CollapsedSidebarnav /> : <Sidebarnav />}

        <Emptysection>
          <div className='border border-white/10 w-full lg:mx-24'>
            <TableDemo />
          </div>
        </Emptysection>
      </div>
    </div>
  );
}

export default Dashboardpage;

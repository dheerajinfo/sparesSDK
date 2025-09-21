import React from 'react';
import CollapsedSidebar from '../library/components/Sidebar/CollapsedSidebar';
import CollapsedsidebarContent from '../library/components/Sidebar/CollapsedsidebarContent';
import SidebarGroup from '../library/components/Sidebar/SidebarGroup';
import CollapsedsidebarIconbutton from '../library/components/Sidebar/CollapsedsidebarIconbutton';

function CollapsedSidebarnav() {
  const icon = (
  <svg width="18" height="16" viewBox="0 0 18 16" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M9 1L10.7961 6.52786H16.6085L11.9062 9.94427L13.7023 15.4721L9 12.0557L4.29772 15.4721L6.09383 9.94427L1.39155 6.52786H7.20389L9 1Z" stroke="white" strokeLinejoin="round"/>
  </svg>
  );
  return (
    <div className=''>
    <CollapsedSidebar className='bg-black border-r border-white/10 noscrollbar'>
        <CollapsedsidebarContent className='pt-6 pl-1'>
          <SidebarGroup className='flex flex-col gap-4'>
            <CollapsedsidebarIconbutton tooltipText='Home' className='bg-surface'>
              {icon}
            </CollapsedsidebarIconbutton>
            <CollapsedsidebarIconbutton tooltipText='Link' className='bg-surface'>
              {icon}
            </CollapsedsidebarIconbutton>
            <CollapsedsidebarIconbutton tooltipText='Link' className='bg-surface'>
              {icon}
            </CollapsedsidebarIconbutton>
            <CollapsedsidebarIconbutton tooltipText='Link' className='bg-surface'>
              {icon}
            </CollapsedsidebarIconbutton>
          </SidebarGroup>
        </CollapsedsidebarContent>
    </CollapsedSidebar>
    </div>
  )
}

export default CollapsedSidebarnav;

import React from 'react';
import Sidebar from '../library/components/Sidebar/Sidebar';
import SidebarContent from '../library/components/Sidebar/SidebarContent';
import SidebarGroup from '../library/components/Sidebar/SidebarGroup';
import SidebargroupHeader from '../library/components/Sidebar/SidebargroupHeader';
import SidebarLink from '../library/components/Sidebar/SidebarLink';


function Sidebarnav() {
  const icon = (
  <svg width="18" height="16" viewBox="0 0 18 16" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M9 1L10.7961 6.52786H16.6085L11.9062 9.94427L13.7023 15.4721L9 12.0557L4.29772 15.4721L6.09383 9.94427L1.39155 6.52786H7.20389L9 1Z" stroke="white" strokeLinejoin="round"/>
  </svg>
  );
  return (
    <div className=''>
    <Sidebar className='bg-black border-r border-white/10 noscrollbar w-44'>
      <SidebarContent className='text-white'>
        <SidebarGroup className='pt-6 mb-1'>
          <SidebarLink>
            {icon}
            Home
          </SidebarLink>
        </SidebarGroup>
        <SidebarGroup className='pt-8 flex flex-col gap-2'>
          <SidebargroupHeader className='mb-2'>
            MENU
          </SidebargroupHeader>
          <SidebarLink>
            {icon}
            Link
          </SidebarLink>
          <SidebarLink>
            {icon}
            Link
          </SidebarLink>
          <SidebarLink>
            {icon}
            Link
          </SidebarLink>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
    </div>
  )
}

export default Sidebarnav;

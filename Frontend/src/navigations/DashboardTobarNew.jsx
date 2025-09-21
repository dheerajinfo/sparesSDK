import React, {useState, useEffect, useRef} from 'react';
import Sidebaropen from '../library/components/Sidebar/Sidebaropen';
import Sidebarclose from '../library/components/Sidebar/Sidebarclose';
import Dropdown from '../library/components/Dropdown/Dropdown';
import DropdownButton from '../library/components/Dropdown/DropdownButton';
import Avatar from '../library/components/Avatar/Avatar';
import AvatarIcon from '../library/components/Avatar/AvatarIcon';
import DropdownPanel from '../library/components/Dropdown/DropdownPanel';
import DropdownItem from '../library/components/Dropdown/DropdownItem';
import DrawerButton from '../library/components/Drawer/DrawerButton';
import DrawerPanel from '../library/components/Drawer/DrawerPanel';
import DrawerLink from '../library/components/Drawer/DrawerLink';
import { logoutUser } from '../services/api';
import { useNavigate } from 'react-router-dom';


function DashboardTobarNew({ isCollapsed, onOpen, onClose }) {
    const [openPanel, setOpenPanel] = useState(false);
    const dropdownRef = useRef(null);
    useEffect (() => {function handleClickOutside(event) {
        if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setOpenPanel(false);
        }
    }
    
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
        document.removeEventListener("mousedown", handleClickOutside);
    };
    }, []);



    const [openDrawer, setOpenDrawer] = useState(false);
    const drawerRef = useRef(null);
    
      useEffect(() => {
        if (!openDrawer) return;
    
        function handleClickOutside(event) {
          if (drawerRef.current && !drawerRef.current.contains(event.target)) {
            setOpenDrawer(false);
          }
        }
    
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
      }, [openDrawer]);


    const navigate = useNavigate();

    const handleLogout = async () => {
    try {
        await logoutUser(); 
        navigate('/login'); 
    } catch (err) {
        console.error('Logout failed:', err);
    }
    };


  return (
    <div ref={dropdownRef} className='bg-black text-white w-full flex flex-row items-center justify-between px-5 h-12 border-b border-white/10'>
        {!isCollapsed ? (
          <div className='lg:flex hidden flex-row items-center justify-between w-40'>  
            <div className='flex flex-row items-center gap-2'>
                <h3 className='text-white text-base font-normal tracking-wider'>Logo</h3>
                <p className='text-white/60 text-xs font-normal tracking-wider'>/ Subtitle</p>
            </div>
            <Sidebarclose
                icon={
                <svg width="5" height="9" viewBox="0 0 5 9" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M4.5 1L1 4.5L4.5 8" stroke="white" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                }
                size={14}
                className='opacity-100'
                onClick={onClose}
            />
          </div>
        ) : (
          <div className='lg:flex hidden flex-row items-center justify-between w-10'>  
            <div className='flex flex-row items-center gap-2'>
                <h3 className='h-6 w-6 rounded-4 flex items-center justify-center bg-white/30 text-white text-sm font-semibold tracking-wider'>Lo</h3>
            </div>
            <Sidebaropen
                icon={
                <svg width="5" height="9" viewBox="0 0 5 9" fill="none" xmlns="http://www.w3.org/2000/svg"
                className="rotate-180">
                <path d="M4.5 1L1 4.5L4.5 8" stroke="white" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                }
                size={14}
                className='opacity-100'
                onClick={onOpen}
            />
           </div> 
        )}
        <div className="relative lg:inline-block hidden">
            <Dropdown>
                <DropdownButton className='w-fit h-fit px-0 rounded-full' onClick={() => setOpenPanel(!openPanel)}>
                    <Avatar className='bg-elevation rounded-full h-8 w-8'>
                        <AvatarIcon size={10}/>
                    </Avatar>   
                </DropdownButton>
                {openPanel && (
                    <DropdownPanel className='text-white bg-surface border border-white/5 px-4 py-6 mt-3 w-fit absolute left-full -translate-x-full top-full z-50'>
                        <DropdownItem className='text-sm w-full py-2 px-2 hover:bg-elevation hover:rounded-4 font-normal tracking-widest'>
                            Account
                        </DropdownItem>
                        <DropdownItem className='text-sm w-full py-2 px-2 hover:bg-elevation hover:rounded-4 font-normal tracking-widest'>
                            Settings
                        </DropdownItem>
                        <button className='text-sm w-full py-2 px-2 hover:bg-elevation hover:rounded-4 font-normal tracking-widest' onClick={handleLogout}>
                            Logout
                        </button>
                    </DropdownPanel> 
                )}
            </Dropdown>
        </div>
        <div className='flex flex-row items-center justify-between w-full lg:hidden'>
            <div className='flex flex-row items-center gap-2'>
                <h3 className='h-6 w-6 rounded-4 flex items-center justify-center bg-white/30 text-white text-sm font-semibold tracking-wider'>Lo</h3>
            </div>
            <div>
            <DrawerButton className="bg-black border-none px-0 text-white" onClick={() => setOpenDrawer(true)}>
                <svg width="16" height="4" viewBox="0 0 16 4" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="2" cy="2" r="1.6" fill="white"/>
                    <circle cx="8" cy="2" r="1.6" fill="white"/>
                    <circle cx="14" cy="2" r="1.6" fill="white"/>
                </svg>
            </DrawerButton>
            {openDrawer && (
                <div ref={drawerRef}>
                    <DrawerPanel className="px-6 border-t border-white/20 rounded-t-2xl bg-black" isOpen={openDrawer} onClick={() => setOpenDrawer(false)}>
                        <DrawerLink className="w-full text-white text-tiny  font-normal py-2 tracking-widest flex items-center justify-start" link={'/dashboard'}>
                            Account
                        </DrawerLink>
                        <DrawerLink className="w-full text-white text-tiny  font-normal py-2 tracking-widest flex items-center justify-start" link={'/dashboard'}>
                            Settings
                        </DrawerLink>
                        <button className='w-full text-white text-tiny  font-normal py-2 tracking-widest flex items-center justify-start' onClick={handleLogout}>
                            Logout
                        </button>
                    </DrawerPanel>
                </div>
                )}
            </div>
        </div>
    </div>
  );
}

export default DashboardTobarNew;

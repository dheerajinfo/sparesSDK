import React, { useEffect, useRef, useState } from 'react';
import Inline from '../library/layouts/Inline';
import Dropdown from '../library/components/Dropdown/Dropdown';
import DropdownIcon from '../library/components/Dropdown/DropdownIcon';
import DropdownButton from '../library/components/Dropdown/DropdownButton';
import DropdownPanel from '../library/components/Dropdown/DropdownPanel';
import DropdownItem from '../library/components/Dropdown/DropdownItem';
import LinkButton from '../library/components/LinkButton';
import Button from '../library/components/Button';
import { Link } from 'react-router-dom';

function Header() {

    const [openExplore, setOpenExplore] = useState(false);
    const [openMobile, setOpenMobile] = useState(false);
    const [openMore, setOpenMore] = useState(false);

    const exploreRef = useRef(null);
    const moreRef = useRef(null);
    const mobileRef = useRef(null);    
    
   
    useEffect(() => {
        function handleClickOutside(event) {
        if (exploreRef.current && !exploreRef.current.contains(event.target)) {
            setOpenExplore(false);
        }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    useEffect(() => {
        function handleClickOutside(event) {
        if (moreRef.current && !moreRef.current.contains(event.target)) {
            setOpenMore(false);
        }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    useEffect(() => {
        function handleClickOutside(event) {
        if (mobileRef.current && !mobileRef.current.contains(event.target)) {
            setOpenMobile(false);
        }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);     

  return (
    <Inline className='relative h-16 text-white w-full justify-between'>
        <Link to='/'>
            <p>Logo</p>
        </Link>
        <div className='sm:flex lg:hidden'>
            <div ref={mobileRef}> 
                <DropdownButton className='px-5' onClick={() => setOpenMobile((prev) => !prev)}>
                    <svg width="18" height="9" viewBox="0 0 18 9" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M1 1H9" stroke="white" strokeLinecap="round"/>
                        <path d="M1 8.5H17" stroke="white" strokeLinecap="round"/>
                    </svg>
                </DropdownButton>
                {openMobile && (
                    <div className='text-white flex flex-col gap-4 w-full absolute left-0 bg-black z-50 top-16 py-6 border-b border-white/10'>
                        <DropdownItem className='opacity-50'>
                            Explore
                        </DropdownItem>
                        <DropdownItem>
                            Page
                        </DropdownItem>
                        <DropdownItem>
                            Page
                        </DropdownItem>
                        <DropdownItem className='opacity-50 mt-4'>
                            More
                        </DropdownItem>
                        <DropdownItem>
                            <Link to='/pricing'>
                                Pricing
                            </Link>
                        </DropdownItem>
                        <DropdownItem>
                            <Link to='/about'>
                                About
                            </Link>
                        </DropdownItem>
                        <DropdownItem>
                            <Link to='/contact'>
                                Contact
                            </Link>
                        </DropdownItem>
                    </div>
                )}
            </div>
        </div>
        <div className='lg:flex items-center gap-4 sm:hidden'>
            <LinkButton className='px-5' link={'/'}>
                Home
            </LinkButton>
            <div ref={exploreRef} className="relative inline-block">
                <Dropdown>
                    <DropdownButton className='px-5' onClick={() => setOpenExplore(!openExplore)}>
                        Explore
                        <DropdownIcon />
                    </DropdownButton>
                    {openExplore && (
                        <DropdownPanel className='bg-black text-white border border-white/10 p-6'>
                            <DropdownItem>
                                Page
                            </DropdownItem>
                            <DropdownItem>
                                Page
                            </DropdownItem>
                        </DropdownPanel>
                    )}
                </Dropdown>
            </div>
            <LinkButton className='px-5' link={'/pricing'}>
                Pricing
            </LinkButton>
            <div ref={moreRef} className="relative inline-block"> 
                <Dropdown>
                    <DropdownButton className='px-5' onClick={() => setOpenMore(!openMore)}>
                        <svg width="16" height="4" viewBox="0 0 16 4" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <circle cx="2" cy="2" r="2" fill="white"/>
                            <circle cx="8" cy="2" r="2" fill="white"/>
                            <circle cx="14" cy="2" r="2" fill="white"/>
                        </svg>
                    </DropdownButton>
                    {openMore && (
                        <DropdownPanel className='bg-black text-white border border-white/10 p-6'>
                            <DropdownItem>
                                <Link to='/about'>
                                    About
                                </Link>
                            </DropdownItem>
                            <DropdownItem>
                                <Link to='/contact'>
                                    Contact
                                </Link>
                            </DropdownItem>
                        </DropdownPanel>
                    )}
                </Dropdown>
            </div>
        </div>
        <div className='lg:flex sm:hidden'> 
            <Link to={'/createaccount'}>
                <Button className='bg-elevation h-8 px-5'>Free Trial</Button>
            </Link>
        </div>
    </Inline>
  )
}

export default Header;
